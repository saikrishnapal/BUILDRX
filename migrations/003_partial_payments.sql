-- BuildRx Partial Payments Migration (Neon PostgreSQL)
-- Safely adds partial payment tracking columns to existing buildrx_entries.
-- Existing rows are preserved without data loss.

ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS paid_amount DOUBLE PRECISION DEFAULT 0;
ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS partial_id TEXT DEFAULT '';
ALTER TABLE buildrx_entries ADD COLUMN IF NOT EXISTS payments JSONB DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS buildrx_entries_partial_id_idx ON buildrx_entries (partial_id) WHERE partial_id <> '';
