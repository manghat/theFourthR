/**
 * A per-IP fixed-window limiter held in process memory.
 *
 * Honest about its limits: on serverless this is per-instance, so a
 * distributed flood can exceed the nominal rate. It is friction against the
 * scripted case, and it is deliberately NOT a CAPTCHA — the ticket rules that
 * out, because friction at the exact moment of commitment is what we're
 * trying to avoid. Swap in a Redis/Upstash counter if abuse becomes real.
 */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

type Bucket = { count: number; resetAt: number };

declare global {
  var __fourthRRateLimit: Map<string, Bucket> | undefined;
}

const buckets = (globalThis.__fourthRRateLimit ??= new Map<string, Bucket>());

export type RateLimitResult = {
  ok: boolean;
  retryAfterSeconds: number;
};

export function rateLimit(key: string): RateLimitResult {
  const now = Date.now();

  // opportunistic sweep so the map cannot grow without bound
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > MAX_PER_WINDOW) {
    return {
      ok: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  return { ok: true, retryAfterSeconds: 0 };
}

/** Vercel sets `x-forwarded-for`; the left-most entry is the client. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}
