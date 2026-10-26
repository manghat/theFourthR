import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed tokens. One purpose today: `unsubscribe` signs an email address for
 * the links in our email. The purpose is part of what's signed, so a token
 * minted for one use can never stand in for another added later.
 */

type Purpose = "unsubscribe";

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
