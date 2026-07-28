#!/usr/bin/env node
/**
 * Ticket 08, acceptance criterion 7: the site does not deploy to production
 * with a `[[PLACEHOLDER]]` in it.
 *
 * Fails the build only on a Vercel production deploy — previews and local
 * builds warn instead, so the site stays buildable while ticket 10 and ticket
 * 11 settle the signer's city, the contact address and the work-surface URL.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src/content/site.ts"), "utf8");

const unfilled = [...source.matchAll(/^\s*(\w+):\s*"(\[\[[A-Z_]+\]\])"/gm)].map(
  ([, key, value]) => `${key} = ${value}`,
);

const isProduction = process.env.VERCEL_ENV === "production";

if (unfilled.length === 0) {
  console.log("✓ no placeholders left in src/content/site.ts");
  process.exit(0);
}

const lines = unfilled.map((entry) => `  · ${entry}`).join("\n");

if (isProduction) {
  console.error(
    `\n✗ Refusing to build for production with unfilled placeholders:\n${lines}\n\nFill them in src/content/site.ts (source of truth: .scratch/manifesto/COPY.md).\n`,
  );
  process.exit(1);
}

console.warn(
  `\n⚠ ${unfilled.length} placeholder(s) still unfilled — fine for local and preview builds, fatal for production:\n${lines}\n`,
);
