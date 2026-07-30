#!/usr/bin/env node
/**
 * Reports any `[[PLACEHOLDER]]` still unfilled in `src/content/site.ts`.
 *
 * **This no longer blocks a deploy** (changed 2026-07-30, decision #43, at the
 * signer's request). Ticket 08's acceptance criterion 7 originally said the site
 * must not deploy to production with a `[[PLACEHOLDER]]` in it, and this script
 * enforced it by exiting non-zero when `VERCEL_ENV=production`. It worked — it
 * caught the real thing and failed three deploys for it — but the cost was that
 * one missing human input took the entire pipeline down, so there was no way to
 * see the deployed site at all until someone filled a string.
 *
 * The trade now runs the other way: a placeholder *can* reach production, where
 * it renders literally as `[[CITY]]` to a visitor. So this warns loudly on every
 * build instead, and the warning is the thing to read in the log. AC 7 becomes
 * advisory rather than enforced. If it ever needs teeth again, restore the
 * `process.exit(1)` behind a `VERCEL_ENV === "production"` check.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src/content/site.ts"), "utf8");

const unfilled = [...source.matchAll(/^\s*(\w+):\s*"(\[\[[A-Z_]+\]\])"/gm)].map(
  ([, key, value]) => `${key} = ${value}`,
);

if (unfilled.length === 0) {
  console.log("✓ no placeholders left in src/content/site.ts");
  process.exit(0);
}

const lines = unfilled.map((entry) => `  · ${entry}`).join("\n");
const severity =
  process.env.VERCEL_ENV === "production"
    ? "THIS IS A PRODUCTION BUILD — these will render literally to visitors"
    : "harmless locally; they would render literally in production";

console.warn(
  [
    "",
    "┌────────────────────────────────────────────────────────────────────┐",
    "│  ⚠  UNFILLED PLACEHOLDERS                                          │",
    "└────────────────────────────────────────────────────────────────────┘",
    lines,
    "",
    `  ${severity}.`,
    "  Fill them in src/content/site.ts (source: .scratch/manifesto/COPY.md).",
    "  Not fatal, by choice — see the header of scripts/check-placeholders.mjs.",
    "",
  ].join("\n"),
);

// Deliberately exit 0: a missing string must not be able to fail a deploy.
process.exit(0);
