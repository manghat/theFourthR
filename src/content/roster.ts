/** `/signed` — the public list. */
export const ROSTER = {
  eyebrow: "The list",
  h1: "Who’s signed",
  standfirst:
    "Everyone here asked to be listed: first name, where they are, and — if they chose — the problem they’re working on. Never an email address. Most recent first.",
  count: (n: number) => (n === 1 ? "1 name" : `${n} names`),
  empty: "No one has asked to be listed publicly yet.",
  emptyCta: "Be the first",
  foot: "Not on it yet?",
  footCta: "Sign the manifesto",
  removalLead: "Want off the list? Write to",
  removalTail: "and it’s gone — the list is opt-in and stays that way.",
} as const;
