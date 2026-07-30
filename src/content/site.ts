/**
 * Site-wide constants and the four fill-in placeholders from COPY.md.
 *
 * COPY.md (`.scratch/manifesto/COPY.md`) is the authoritative source of every
 * string this site ships. Anything still written as `[[…]]` below is a
 * placeholder that MUST be filled before a production deploy — ticket 08's
 * acceptance criterion 7. `scripts/check-placeholders.mjs` enforces it.
 */

export const SITE = {
  name: "The Fourth R",
  tagline: "the R they left off the list",
  url: "https://thefourthr.now",

  /** COPY.md §1 meta */
  title: "The Fourth R — the R they left off the list",
  description:
    "Reading, writing, arithmetic — and the one they left off the list: curiosity. A manifesto, and an invitation to build the replacement for the exam factory.",

  /** COPY.md §1 signature block — ticket 10 */
  signer: "Ashwin Manghat",
  city: "Bengaluru",
  contactEmail: "hello@thefourthr.now",

  /**
   * The open work surface — ticket 11 owns this decision. Provisionally the
   * site's own repo, since the manifesto promises "open source from the first
   * commit" and this is the only public surface the effort has.
   */
  repoUrl: "https://github.com/manghat/theFourthR",
} as const;

/** Every value that may still carry a `[[PLACEHOLDER]]`. */
export const PLACEHOLDER_FIELDS = [
  "signer",
  "city",
  "contactEmail",
  "repoUrl",
] as const;

export function unfilledPlaceholders(): string[] {
  return PLACEHOLDER_FIELDS.filter((key) => SITE[key].includes("[["));
}
