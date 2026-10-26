-- DECISIONS.md #43: people can propose a problem that isn't on the list. Additive
-- and safe on a live table: existing rows get null. Apply by hand, as with 0000
-- and 0001 (DECISIONS.md #28):
--   psql "$DATABASE_URL" -1 -f drizzle/0002_takes_proposal.sql
ALTER TABLE "takes" ADD COLUMN IF NOT EXISTS "proposal" text;
