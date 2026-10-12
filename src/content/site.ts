/**
 * Site-wide constants. Every string on the site lives in `src/content/*` —
 * these files are the copy, not a transcription of it.
 */

export const SITE = {
  name: "The Fourth R",
  /** The canonical host — the apex redirects here (Vercel domain settings). */
  url: "https://www.thefourthr.now",

  title: "The Fourth R — Resist. Reform. Re-create. Reimagine.",
  description:
    "A non-partisan manifesto for reimagining public institutions with the people who use them — starting with how we learn. Read it in four minutes. Sign it. Pick a problem.",

  signer: "Ashwin Manghat",
  /** Shown on the author’s signature line. */
  signedOn: "October 2026",
  city: "Bengaluru",
  contactEmail: "hello@thefourthr.now",

  /**
   * The open work repo. `null` while `github.com/manghat/theFourthR` is
   * private: a link that 404s for strangers is worse than no link
   * (CONTENT-GAPS.md #1). Set it and every "the work" link appears.
   */
  repoUrl: null as string | null,
} as const;

/** Every value that may still carry a `[[PLACEHOLDER]]`. */
export const PLACEHOLDER_FIELDS = ["signer", "city", "contactEmail"] as const;

export function unfilledPlaceholders(): string[] {
  return PLACEHOLDER_FIELDS.filter((key) => SITE[key].includes("[["));
}
