/**
 * `/signed` — the public roster page. COPY.md specifies the route and the
 * three fields but not the page framing; these strings were written by the
 * build (ticket 08) and mirrored into COPY.md §7.
 */
export const ROSTER = {
  eyebrow: "The list",
  h1: "Who’s signed",
  standfirst:
    "Everyone here asked to be listed. First name, the piece they’re bringing, and where they are — never an email address, and never anything they didn’t tick a box for. Most recent first.",
  caption: "the people who’ve signed so far.",
  empty: "No one has asked to be listed publicly yet.",
  emptyCta: "Be the first →",
  foot: "Not on it yet?",
  footCta: "Sign it →",
  removal:
    "Want off the list? Ask, and it’s gone — the list is opt-in and stays that way.",
} as const;
