-- DECISIONS.md #45: "Something else" under What you do, in their own words.
-- Additive and safe on a live table: existing rows get null. Apply by hand, as
-- with 0000–0002 (DECISIONS.md #28), e.g. in Neon's SQL Editor.
ALTER TABLE "takes" ADD COLUMN IF NOT EXISTS "role_other" text;
