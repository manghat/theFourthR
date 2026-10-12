import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Two signed tokens, one secret, distinct purposes so neither can stand in for
 * the other:
 *   - `unsubscribe` signs an email address (links in our email);
 *   - `take` signs a signup id (returned once by `/api/sign`), so only the
 *     browser that just signed can link a taken problem to that signature.
 */

type Purpose = "unsubscribe" | "take";

function secret(): string {
  const value = process.env.UNSUBSCRIBE_SECRET;
  if (!value) throw new Error("UNSUBSCRIBE_SECRET is not configured");
  return value;
}

function sign(purpose: Purpose, value: string): string {
  return createHmac("sha256", secret())
    .update(`${purpose}:${value}`)
    .digest("base64url");
}

function verify(purpose: Purpose, value: string, token: string): boolean {
  let expected: string;
  try {
    expected = sign(purpose, value);
  } catch {
    return false;
  }
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

const norm = (email: string) => email.trim().toLowerCase();

export const signEmail = (email: string) => sign("unsubscribe", norm(email));
export const verifyEmail = (email: string, token: string) =>
  verify("unsubscribe", norm(email), token);

export const signTake = (id: string) => sign("take", id);
export const verifyTake = (id: string, token: string) =>
  verify("take", id, token);

/**
 * Points at the route handler, not the page, so the same URL serves a human
 * clicking (GET) and a mail client's RFC 8058 one-click (POST).
 */
export function unsubscribeUrl(base: string, email: string): string {
  const url = new URL("/api/unsubscribe", base);
  url.searchParams.set("e", norm(email));
  url.searchParams.set("t", signEmail(email));
  return url.toString();
}
