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
      user_id TEXT NOT NULL DEFAULT 'shared',
      material TEXT NOT NULL,
      cost DOUBLE PRECISION NOT NULL,
      qty DOUBLE PRECISION NOT NULL,
      unit TEXT DEFAULT '',
      date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'paid',
      paid_date TEXT DEFAULT '',
      supplier TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  // Safe migration for tables created before Google Sign-In was added
  await sql`
    ALTER TABLE buildrx_entries
    ADD COLUMN IF NOT EXISTS user_id TEXT NOT NULL DEFAULT 'shared'
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS buildrx_suggestions (
      type TEXT NOT NULL,
      value TEXT NOT NULL,
      user_id TEXT NOT NULL DEFAULT 'shared',
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (type, value, user_id)
    )
  `;
  await sql`
    ALTER TABLE buildrx_suggestions
    ADD COLUMN IF NOT EXISTS user_id TEXT NOT NULL DEFAULT 'shared'
  `;
  schemaReady = true;
}

async function resolveUserId(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    return null;
  }
  const token = auth.slice(7).trim();
  if (!token) return null;

  try {
    const resp = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`);
    if (!resp.ok) return null;
    const info = await resp.json();
    const expectedAud = process.env.GOOGLE_CLIENT_ID;
    if (expectedAud && info.aud !== expectedAud) return null;
    if (!info.sub) return null;
    return String(info.sub);
  } catch (err) {
    return null;
  }
}

function mapRow(r) {
  return {
    id: r.id,
    material: r.material,
    cost: Number(r.cost),
    qty: Number(r.qty),
    unit: r.unit || '',
    date: r.date,
    status: r.status || 'paid',
    paidDate: r.paid_date || '',
    supplier: r.supplier,
    updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : ''
  };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    const userId = await resolveUserId(req);
    if (!userId) {
      return res.status(401).json({ error: 'Please sign in with Google to sync cloud data.' });
    }

    const sql = getSql();
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const [rows, sugRows] = await Promise.all([
        sql`SELECT * FROM buildrx_entries WHERE user_id = ${userId} ORDER BY date DESC, created_at DESC`,
        sql`SELECT type, value FROM buildrx_suggestions WHERE user_id = ${userId} ORDER BY updated_at DESC LIMIT 120`
      ]);
      const materials = [];
      const suppliers = [];
      for (const s of sugRows) {
        if (s.type === 'materials') materials.push(s.value);
        else if (s.type === 'suppliers') suppliers.push(s.value);
      }
      return res.status(200).json({
        entries: rows.map(mapRow),
        suggestions: { materials, suppliers },
        serverTime: new Date().toISOString()
      });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (req.method === 'POST') {
      const e = body;
      if (!e.id || !e.material || !e.supplier) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      await sql`
        INSERT INTO buildrx_entries (id, user_id, material, cost, qty, unit, date, status, paid_date, supplier, updated_at)
        VALUES (${e.id}, ${userId}, ${e.material}, ${Number(e.cost) || 0}, ${Number(e.qty) || 0}, ${e.unit || ''}, ${e.date}, ${e.status || 'paid'}, ${e.paidDate || ''}, ${e.supplier}, NOW())
        ON CONFLICT (id) DO UPDATE SET
          material = EXCLUDED.material,
          cost = EXCLUDED.cost,
          qty = EXCLUDED.qty,
          unit = EXCLUDED.unit,
          date = EXCLUDED.date,
          status = EXCLUDED.status,
          paid_date = EXCLUDED.paid_date,
          supplier = EXCLUDED.supplier,
          updated_at = NOW()
        WHERE buildrx_entries.user_id = ${userId}
      `;
      await Promise.all([
        sql`
          INSERT INTO buildrx_suggestions (type, value, user_id, updated_at)
          VALUES ('materials', ${e.material}, ${userId}, NOW())
          ON CONFLICT (type, value, user_id) DO UPDATE SET updated_at = NOW()
        `,
        sql`
          INSERT INTO buildrx_suggestions (type, value, user_id, updated_at)
          VALUES ('suppliers', ${e.supplier}, ${userId}, NOW())
          ON CONFLICT (type, value, user_id) DO UPDATE SET updated_at = NOW()
        `
      ]);
      return res.status(200).json({ ok: true, id: e.id });
    }

    if (req.method === 'PUT') {
      const e = body;
      if (!e.id) return res.status(400).json({ error: 'Missing entry id' });
      await sql`
        UPDATE buildrx_entries
        SET material = ${e.material},
            cost = ${Number(e.cost) || 0},
            qty = ${Number(e.qty) || 0},
            unit = ${e.unit || ''},
            date = ${e.date},
            status = ${e.status || 'paid'},
            paid_date = ${e.paidDate || ''},
            supplier = ${e.supplier},
            updated_at = NOW()
        WHERE id = ${e.id} AND user_id = ${userId}
      `;
      if (e.material) {
        await sql`
          INSERT INTO buildrx_suggestions (type, value, user_id, updated_at)
          VALUES ('materials', ${e.material}, ${userId}, NOW())
          ON CONFLICT (type, value, user_id) DO UPDATE SET updated_at = NOW()
        `;
      }
      if (e.supplier) {
        await sql`
          INSERT INTO buildrx_suggestions (type, value, user_id, updated_at)
          VALUES ('suppliers', ${e.supplier}, ${userId}, NOW())
          ON CONFLICT (type, value, user_id) DO UPDATE SET updated_at = NOW()
        `;
      }
      return res.status(200).json({ ok: true, id: e.id });
    }

    if (req.method === 'DELETE') {
      const id = (req.query && req.query.id) || body.id;
      if (!id) return res.status(400).json({ error: 'Missing entry id' });
      await sql`DELETE FROM buildrx_entries WHERE id = ${id} AND user_id = ${userId}`;
      return res.status(200).json({ ok: true, id });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('BuildRx API error:', err);
    return res.status(500).json({ error: err.message || 'Database error' });
  }
};
