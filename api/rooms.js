const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');

function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured. Connect your Neon database in Vercel Storage.');
  }
  return neon(url);
}

let roomSchemaReady = false;
async function ensureRoomSchema(sql) {
  if (roomSchemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS buildrx_rooms (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      owner_id TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS buildrx_room_members (
      room_id TEXT NOT NULL REFERENCES buildrx_rooms(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL,
      user_name TEXT DEFAULT '',
      user_email TEXT DEFAULT '',
      role TEXT NOT NULL DEFAULT 'member',
      joined_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (room_id, user_id)
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS buildrx_room_suggestions (
      room_id TEXT NOT NULL REFERENCES buildrx_rooms(id) ON DELETE CASCADE,
      type TEXT NOT NULL,
      value TEXT NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (room_id, type, value)
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS buildrx_room_members_user_idx ON buildrx_room_members (user_id)`;
  await sql`CREATE INDEX IF NOT EXISTS buildrx_rooms_code_idx ON buildrx_rooms (code)`;
  roomSchemaReady = true;
}

async function getAuthenticatedSession(req) {
  const [{ auth }, { fromNodeHeaders }] = await Promise.all([
    import('../lib/auth.mjs'),
    import('better-auth/node')
  ]);
  return auth.api.getSession({
    headers: fromNodeHeaders(req.headers)
  });
}

function generateRoomCode() {
  const digits = crypto.randomInt(100000, 1000000);
  return `BRX-${digits}`;
}

function normalizeCode(raw) {
  return String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    const session = await getAuthenticatedSession(req);
    if (!session || !session.user) {
      return res.status(401).json({ error: 'Authentication required. Please sign in.' });
    }

    const user = session.user;
    const sql = getSql();
    await ensureRoomSchema(sql);

    if (req.method === 'GET') {
      const roomRows = await sql`
        SELECT r.id, r.code, r.name, r.owner_id, r.created_at, m.role,
               (SELECT COUNT(*)::int FROM buildrx_room_members cm WHERE cm.room_id = r.id) AS member_count
        FROM buildrx_rooms r
        INNER JOIN buildrx_room_members m ON m.room_id = r.id
        WHERE m.user_id = ${user.id}
        ORDER BY m.joined_at DESC
      `;

      const rooms = [];
      for (const r of roomRows) {
        const members = await sql`
          SELECT user_id, user_name, user_email, role, joined_at
          FROM buildrx_room_members
          WHERE room_id = ${r.id}
          ORDER BY CASE WHEN role = 'owner' THEN 0 ELSE 1 END, joined_at ASC
        `;
        rooms.push({
          id: r.id,
          code: r.code,
          name: r.name,
          ownerId: r.owner_id,
          role: r.role,
          memberCount: r.member_count,
          createdAt: r.created_at ? new Date(r.created_at).toISOString() : '',
          members: members.map((mb) => ({
            userId: mb.user_id,
            name: mb.user_name || mb.user_email || 'Member',
            email: mb.user_email || '',
            role: mb.role
          }))
        });
      }

      return res.status(200).json({ rooms });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (req.method === 'POST') {
      const action = body.action || 'create';

      if (action === 'create') {
        const name = String(body.name || '').trim();
        if (!name || name.length > 80) {
          return res.status(400).json({ error: 'Please enter a valid room name (1-80 characters).' });
        }

        const roomId = 'rm_' + crypto.randomBytes(8).toString('hex');
        let code = generateRoomCode();

        // Retry on rare code collision
        for (let attempt = 0; attempt < 5; attempt++) {
          const exists = await sql`SELECT 1 FROM buildrx_rooms WHERE code = ${code} LIMIT 1`;
          if (exists.length === 0) break;
          code = generateRoomCode();
        }

        await sql`
          INSERT INTO buildrx_rooms (id, code, name, owner_id, created_at, updated_at)
          VALUES (${roomId}, ${code}, ${name}, ${user.id}, NOW(), NOW())
        `;
        await sql`
          INSERT INTO buildrx_room_members (room_id, user_id, user_name, user_email, role, joined_at)
          VALUES (${roomId}, ${user.id}, ${user.name || ''}, ${user.email || ''}, 'owner', NOW())
        `;

        return res.status(201).json({
          room: {
            id: roomId,
            code,
            name,
            ownerId: user.id,
            role: 'owner',
            memberCount: 1,
            members: [{ userId: user.id, name: user.name || user.email || 'Owner', email: user.email || '', role: 'owner' }]
          }
        });
      }

      if (action === 'join') {
        const code = normalizeCode(body.code);
        if (!code) {
          return res.status(400).json({ error: 'Please enter a room code (e.g. BRX-829461).' });
        }

        const found = await sql`SELECT id, code, name, owner_id FROM buildrx_rooms WHERE code = ${code} LIMIT 1`;
        if (found.length === 0) {
          return res.status(404).json({ error: 'Room not found. Check the code and try again.' });
        }

        const room = found[0];
        const existing = await sql`
          SELECT role FROM buildrx_room_members WHERE room_id = ${room.id} AND user_id = ${user.id} LIMIT 1
        `;

        let role = existing.length > 0 ? existing[0].role : 'member';
        if (existing.length === 0) {
          await sql`
            INSERT INTO buildrx_room_members (room_id, user_id, user_name, user_email, role, joined_at)
            VALUES (${room.id}, ${user.id}, ${user.name || ''}, ${user.email || ''}, 'member', NOW())
          `;
        }

        const members = await sql`
          SELECT user_id, user_name, user_email, role
          FROM buildrx_room_members
          WHERE room_id = ${room.id}
          ORDER BY CASE WHEN role = 'owner' THEN 0 ELSE 1 END, joined_at ASC
        `;

        return res.status(200).json({
          room: {
            id: room.id,
            code: room.code,
            name: room.name,
            ownerId: room.owner_id,
            role,
            memberCount: members.length,
            members: members.map((mb) => ({
              userId: mb.user_id,
              name: mb.user_name || mb.user_email || 'Member',
              email: mb.user_email || '',
              role: mb.role
            }))
          }
        });
      }

      if (action === 'leave') {
        const roomId = String(body.roomId || '').trim();
        if (!roomId) return res.status(400).json({ error: 'Missing roomId.' });

        const mem = await sql`
          SELECT role FROM buildrx_room_members WHERE room_id = ${roomId} AND user_id = ${user.id} LIMIT 1
        `;
        if (mem.length === 0) return res.status(404).json({ error: 'You are not a member of this room.' });

        if (mem[0].role === 'owner') {
          const others = await sql`
            SELECT COUNT(*)::int AS cnt FROM buildrx_room_members WHERE room_id = ${roomId} AND user_id <> ${user.id}
          `;
          if (others[0].cnt > 0) {
            return res.status(400).json({ error: 'Owner cannot leave while other members are in the room. Delete the room instead.' });
          }
          await sql`DELETE FROM buildrx_entries WHERE room_id = ${roomId}`;
          await sql`DELETE FROM buildrx_rooms WHERE id = ${roomId}`;
          return res.status(200).json({ ok: true, deleted: true });
        }

        await sql`DELETE FROM buildrx_room_members WHERE room_id = ${roomId} AND user_id = ${user.id}`;
        return res.status(200).json({ ok: true, deleted: false });
      }

      return res.status(400).json({ error: 'Unknown action.' });
    }

    if (req.method === 'DELETE') {
      const roomId = (req.query && req.query.id) || body.id;
      if (!roomId) return res.status(400).json({ error: 'Missing room id.' });

      const room = await sql`SELECT owner_id FROM buildrx_rooms WHERE id = ${roomId} LIMIT 1`;
      if (room.length === 0) return res.status(404).json({ error: 'Room not found.' });
      if (room[0].owner_id !== user.id) {
        return res.status(403).json({ error: 'Only the room owner can delete this room.' });
      }

      await sql`DELETE FROM buildrx_entries WHERE room_id = ${roomId}`;
      await sql`DELETE FROM buildrx_rooms WHERE id = ${roomId}`;
      return res.status(200).json({ ok: true, id: roomId });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('BuildRx Rooms API error:', err);
    return res.status(500).json({ error: err.message || 'Database error' });
  }
};
