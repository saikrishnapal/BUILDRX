-- BuildRx Room System Migration (Neon PostgreSQL)
-- Adds shared project rooms with ownership & membership using one Neon database.
-- Existing buildrx_entries and buildrx_suggestions rows are preserved.

CREATE TABLE IF NOT EXISTS buildrx_rooms (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  owner_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS buildrx_room_members (
  room_id TEXT NOT NULL REFERENCES buildrx_rooms(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL,
  user_name TEXT DEFAULT '',
  user_email TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member',
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (room_id, user_id)
);

CREATE TABLE IF NOT EXISTS buildrx_room_suggestions (
  room_id TEXT NOT NULL REFERENCES buildrx_rooms(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (room_id, type, value)
);

ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS room_id TEXT;
ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS created_by TEXT;

CREATE INDEX IF NOT EXISTS buildrx_entries_room_idx ON buildrx_entries (room_id);
CREATE INDEX IF NOT EXISTS buildrx_room_members_user_idx ON buildrx_room_members (user_id);
CREATE INDEX IF NOT EXISTS buildrx_rooms_code_idx ON buildrx_rooms (code);
