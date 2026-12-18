/**
 * Site-wide constants. Every string on the site lives in `src/content/*` —
 * these files are the copy, not a transcription of it.
 */

export const SITE = {
  name: "The Fourth R",
  /** The canonical host — the apex redirects here (Vercel domain settings). */
  url: "https://www.thefourthr.now",

  title: "The Fourth R — an open-source manifesto for learning with AI",
  description:
    "An open, non-partisan effort to rebuild public institutions for a world with AI, starting with learning. The first build is an open-source tutor that asks before it tells. See it work, read the code, take a problem.",

  signer: "Ashwin Manghat",
  /** Shown on the author’s signature line. */
  signedOn: "October 2026",
  city: "Bengaluru",
  contactEmail: "hello@thefourthr.now",

  /**
   * The open work repo (public since 2026-12-17, CONTENT-GAPS.md #1).
   * Set to `null` to hide every "the work" link.
   */
  repoUrl: "https://github.com/manghat/theFourthR" as string | null,
} as const;

/** Every value that may still carry a `[[PLACEHOLDER]]`. */
export const PLACEHOLDER_FIELDS = ["signer", "city", "contactEmail"] as const;

export function unfilledPlaceholders(): string[] {
  return PLACEHOLDER_FIELDS.filter((key) => SITE[key].includes("[["));
}
