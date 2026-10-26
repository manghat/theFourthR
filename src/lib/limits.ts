/**
 * Limits and the email check, kept free of zod so the client bundle can
 * import them without pulling the schema library into the browser.
 * `validate.ts` (server + schemas) re-exports these.
 */
export const MAX = {
  name: 120,
  email: 200,
  location: 120,
  handle: 80,
  /** Room for an AI-written account; a pasted transcript is welcome. */
  account: 6000,
  link: 500,
  problems: 2,
  /** A problem not on the list, named in the person's own words. */
  proposal: 2000,
  /** "Something else" under What you do. */
  roleOther: 200,
} as const;

/** "Two or three sentences at least" — the cheapest seriousness filter. */
export const MIN_ACCOUNT = 80;

/** Enough to name a problem, not to argue it: a sentence will do. */
export const MIN_PROPOSAL = 20;

/** Deliberately permissive — the RFC-correct regex rejects real addresses. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length > 0 && v.length <= MAX.email && EMAIL_RE.test(v);
}

/** http(s) only; a bare domain gets https:// added by `normaliseLink`. */
export function normaliseLink(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}
