const { neon } = require('@neondatabase/serverless');

function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured. Connect your Neon database in Vercel Storage.');
  }
  return neon(url);
}

let schemaReady = false;
async function ensureSchema(sql) {
  if (schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS buildrx_entries (
      id TEXT PRIMARY KEY,
      material TEXT NOT NULL,
      cost DOUBLE PRECISION NOT NULL,
      qty DOUBLE PRECISION NOT NULL,
      unit TEXT DEFAULT '',
      date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'paid',
      paid_date TEXT DEFAULT '',
      paid_amount DOUBLE PRECISION DEFAULT 0,
      partial_id TEXT DEFAULT '',
      payments JSONB DEFAULT '[]'::jsonb,
      supplier TEXT NOT NULL,
      room_id TEXT,
      created_by TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  await sql`ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS room_id TEXT`;
  await sql`ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS created_by TEXT`;
  await sql`ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS paid_amount DOUBLE PRECISION DEFAULT 0`;
  await sql`ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS partial_id TEXT DEFAULT ''`;
  await sql`ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS payments JSONB DEFAULT '[]'::jsonb`;
  await sql`CREATE INDEX IF NOT EXISTS buildrx_entries_room_idx ON buildrx_entries (room_id)`;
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
  schemaReady = true;
}

function mapRow(r) {
  const cost = Number(r.cost) || 0;
  const status = r.status || 'paid';
  let payments = [];
  if (Array.isArray(r.payments)) {
    payments = r.payments;
  } else if (typeof r.payments === 'string') {
    try { payments = JSON.parse(r.payments) || []; } catch (e) { payments = []; }
  }
  const hasPaidAmt = r.paid_amount !== null && r.paid_amount !== undefined && Number(r.paid_amount) > 0;
  const paidAmount = status === 'paid' ? cost : (hasPaidAmt ? Number(r.paid_amount) : 0);
  return {
    id: r.id,
    material: r.material,
    cost,
    qty: Number(r.qty),
    unit: r.unit || '',
    date: r.date,
    status,
    paidDate: r.paid_date || '',
    paidAmount,
    partialId: r.partial_id || '',
    payments,
    supplier: r.supplier,
    roomId: r.room_id || '',
    createdBy: r.created_by || '',
    updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : ''
  };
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

async function assertRoomMember(sql, roomId, userId) {
  const rows = await sql`
    SELECT role FROM buildrx_room_members
    WHERE room_id = ${roomId} AND user_id = ${userId}
    LIMIT 1
  `;
  return rows.length > 0 ? rows[0].role : null;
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
    await ensureSchema(sql);

    const body = req.method === 'GET'
      ? {}
      : (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}));

    const roomId = String((req.query && req.query.roomId) || body.roomId || '').trim();
    if (!roomId) {
      return res.status(400).json({ error: 'Missing roomId. Create or join a room first.' });
    }

    // Server-side room membership authorization
    const role = await assertRoomMember(sql, roomId, user.id);
    if (!role) {
      return res.status(403).json({ error: 'You do not have access to this room.' });
    }

    if (req.method === 'GET') {
      const [rows, sugRows] = await Promise.all([
        sql`SELECT * FROM buildrx_entries WHERE room_id = ${roomId} ORDER BY date DESC, created_at DESC`,
        sql`SELECT type, value FROM buildrx_room_suggestions WHERE room_id = ${roomId} ORDER BY updated_at DESC LIMIT 120`
      ]);
      const materials = [];
      const suppliers = [];
      for (const s of sugRows) {
        if (s.type === 'materials') materials.push(s.value);
        else if (s.type === 'suppliers') suppliers.push(s.value);
      }
      return res.status(200).json({
        roomId,
        entries: rows.map(mapRow),
        suggestions: { materials, suppliers },
        serverTime: new Date().toISOString()
      });
    }

    if (req.method === 'POST') {
      const e = body;
      if (!e.id || !e.material || !e.supplier) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      const costNum = Number(e.cost) || 0;
      const statusVal = e.status || 'paid';
      const paidAmtVal = statusVal === 'paid' ? costNum : (Number(e.paidAmount) || 0);
      const partialIdVal = String(e.partialId || '');
      const paymentsJson = JSON.stringify(Array.isArray(e.payments) ? e.payments : []);
      await sql`
        INSERT INTO buildrx_entries (id, material, cost, qty, unit, date, status, paid_date, paid_amount, partial_id, payments, supplier, room_id, created_by, updated_at)
        VALUES (${e.id}, ${e.material}, ${costNum}, ${Number(e.qty) || 0}, ${e.unit || ''}, ${e.date}, ${statusVal}, ${e.paidDate || ''}, ${paidAmtVal}, ${partialIdVal}, ${paymentsJson}::jsonb, ${e.supplier}, ${roomId}, ${user.id}, NOW())
        ON CONFLICT (id) DO UPDATE SET
          material = EXCLUDED.material,
          cost = EXCLUDED.cost,
          qty = EXCLUDED.qty,
          unit = EXCLUDED.unit,
          date = EXCLUDED.date,
          status = EXCLUDED.status,
          paid_date = EXCLUDED.paid_date,
          paid_amount = EXCLUDED.paid_amount,
          partial_id = EXCLUDED.partial_id,
          payments = EXCLUDED.payments,
          supplier = EXCLUDED.supplier,
          updated_at = NOW()
        WHERE buildrx_entries.room_id = ${roomId}
      `;
      await Promise.all([
        sql`
          INSERT INTO buildrx_room_suggestions (room_id, type, value, updated_at)
          VALUES (${roomId}, 'materials', ${e.material}, NOW())
          ON CONFLICT (room_id, type, value) DO UPDATE SET updated_at = NOW()
        `,
        sql`
          INSERT INTO buildrx_room_suggestions (room_id, type, value, updated_at)
          VALUES (${roomId}, 'suppliers', ${e.supplier}, NOW())
          ON CONFLICT (room_id, type, value) DO UPDATE SET updated_at = NOW()
        `
      ]);
      return res.status(200).json({ ok: true, id: e.id });
    }

    if (req.method === 'PUT') {
      const e = body;
      if (!e.id) return res.status(400).json({ error: 'Missing entry id' });
      const costNum = Number(e.cost) || 0;
      const statusVal = e.status || 'paid';
      const paidAmtVal = statusVal === 'paid' ? costNum : (Number(e.paidAmount) || 0);
      const partialIdVal = String(e.partialId || '');
      const paymentsJson = JSON.stringify(Array.isArray(e.payments) ? e.payments : []);
      await sql`
        UPDATE buildrx_entries
        SET material = ${e.material},
            cost = ${costNum},
            qty = ${Number(e.qty) || 0},
            unit = ${e.unit || ''},
            date = ${e.date},
            status = ${statusVal},
            paid_date = ${e.paidDate || ''},
            paid_amount = ${paidAmtVal},
            partial_id = ${partialIdVal},
            payments = ${paymentsJson}::jsonb,
            supplier = ${e.supplier},
            updated_at = NOW()
        WHERE id = ${e.id} AND room_id = ${roomId}
      `;
      if (e.material) {
        await sql`
          INSERT INTO buildrx_room_suggestions (room_id, type, value, updated_at)
          VALUES (${roomId}, 'materials', ${e.material}, NOW())
          ON CONFLICT (room_id, type, value) DO UPDATE SET updated_at = NOW()
        `;
      }
      if (e.supplier) {
        await sql`
          INSERT INTO buildrx_room_suggestions (room_id, type, value, updated_at)
          VALUES (${roomId}, 'suppliers', ${e.supplier}, NOW())
          ON CONFLICT (room_id, type, value) DO UPDATE SET updated_at = NOW()
        `;
      }
      return res.status(200).json({ ok: true, id: e.id });
    }

    if (req.method === 'DELETE') {
      const id = (req.query && req.query.id) || body.id;
      if (!id) return res.status(400).json({ error: 'Missing entry id' });
      await sql`DELETE FROM buildrx_entries WHERE id = ${id} AND room_id = ${roomId}`;
      return res.status(200).json({ ok: true, id });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('BuildRx API error:', err);
    return res.status(500).json({ error: err.message || 'Database error' });
  }
};
