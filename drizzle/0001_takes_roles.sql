-- DECISIONS.md #35: step 2 asks what you do. Additive and safe on a live table:
-- existing rows get an empty list. Apply by hand, as with 0000 (DECISIONS.md #28):
--   psql "$DATABASE_URL" -1 -f drizzle/0001_takes_roles.sql
ALTER TABLE "takes" ADD COLUMN IF NOT EXISTS "roles" text[] DEFAULT '{}' NOT NULL;
