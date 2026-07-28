import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed unsubscribe links. The email itself carries the address, so the token
 * only has to prove the link came from us — nobody can unsubscribe a stranger
 * by guessing.
 */

function secret(): string {
  const value = process.env.UNSUBSCRIBE_SECRET;
  if (!value) throw new Error("UNSUBSCRIBE_SECRET is not configured");
  return value;
}

export function signEmail(email: string): string {
  return createHmac("sha256", secret())
    .update(email.trim().toLowerCase())
    .digest("base64url");
}

export function verifyEmail(email: string, token: string): boolean {
  let expected: string;
  try {
    expected = signEmail(email);
  } catch {
    return false;
  }
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Points at the route handler, not the page, so the same URL can serve both a
 * human clicking a link (GET) and a mail client's RFC 8058 one-click (POST).
 */
export function unsubscribeUrl(base: string, email: string): string {
  const url = new URL("/api/unsubscribe", base);
  url.searchParams.set("e", email.trim().toLowerCase());
  url.searchParams.set("t", signEmail(email));
  return url.toString();
}
