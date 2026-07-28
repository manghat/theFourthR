import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

/**
 * Postgres (Neon via the Vercel Marketplace in production; any Postgres URL
 * locally). `prepare: false` because Neon's pooled endpoint sits behind
 * PgBouncer in transaction mode, which cannot hold prepared statements.
 *
 * The client is lazy and nullable on purpose: a missing `DATABASE_URL` must
 * degrade — `/signed` renders an empty roster, `/api/join` returns a clean
 * 503 — rather than crash the build or the whole page.
 */

declare global {
  var __fourthRSql: ReturnType<typeof postgres> | undefined;
}

export const isDbConfigured = Boolean(process.env.DATABASE_URL);

function client() {
  if (!process.env.DATABASE_URL) return null;
  // reuse across hot reloads in dev and across warm lambda invocations
  globalThis.__fourthRSql ??= postgres(process.env.DATABASE_URL, {
    prepare: false,
    max: 1,
    idle_timeout: 20,
  });
  return globalThis.__fourthRSql;
}

export function getDb() {
  const sql = client();
  if (!sql) return null;
  return drizzle(sql, { schema });
}

export { schema };
