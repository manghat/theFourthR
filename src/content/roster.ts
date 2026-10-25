/** `/signed` — the public list. */
export const ROSTER = {
  eyebrow: "The list",
  h1: "Who’s in",
  standfirst:
    "Everyone here is taking part in The Fourth R and asked to be listed: first name, where they are, and, if they chose, the problem they’re helping with. Never an email address. Most recent first.",
  count: (n: number) => (n === 1 ? "1 name" : `${n} names`),
  empty: "No one has asked to be listed publicly yet.",
  emptyCta: "Be the first",
  foot: "Not on it yet?",
  footCta: "Count me in",
  removalLead: "Want off the list? Write to",
  removalTail: "and it’s gone — the list is opt-in and stays that way.",
} as const;
