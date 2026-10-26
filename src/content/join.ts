/**
 * Joining, in one form (DECISIONS.md #44, replacing the two steps of #3/#24):
 *   i.  how you'd help — what you do, where you'd start, what you've done
 *       (content/take.ts). Private.
 *   ii. who you are — name, email, city, two ticks. Public only if you tick.
 * Code still says "sign" in places (the `signups` table, SignBlock); the
 * words on screen don't.
 */

/** The ask, said the same way everywhere it appears (DECISIONS.md #35). */
export const ASK = {
  line: "If you believe this and can help build it, join the work.",
  skills: "Your best skills, put to use beyond just making money.",
  roles:
    "We’re looking for people who build software, design learning, teach, research, fund, tell the story, or open doors to schools and government.",
  button: "Join the work",
  link: "Count me in",
} as const;

export const SIGN = {
  label: "Join the work",
  title: "Count me in",
  lede: "Tell us what you’re good at and where you’d start. A person reads every word, and we put you where your skills count most.",
  parts: {
    help: "How you’d help",
    you: "Who you are",
  },
  name: { label: "Your name", autocomplete: "name" },
  email: {
    label: "Email",
    hint: "Never shown publicly.",
  },
  city: { label: "City", hint: "Optional." },
  publicOptIn:
    "Show my first name, my city and the problem I chose on the list of people taking part. Never what I wrote.",
  consent:
    "I’m 16 or older, and you can email me about this. Nothing else, ever.",
  privacy: "What we keep and why",
  submit: "Count me in",
  submitting: "Adding you…",
  previewEmpty: "Your name",
  errors: {
    name: "Add your name.",
    email: "That email doesn’t look right.",
    consent: "Tick this so we can write to you — it’s the only thing we’ll use your email for.",
    network: "That didn’t go through. Check your connection and try again.",
  },
} as const;

export const DONE = {
  eyebrow: "You’re in",
  title: "You’re in, {first}.",
  reflectProblems: "Thank you for saying how you’d help with {problems}.",
  reflectRoles: "Thank you for saying what you’re good at.",
  problemsLink: "Back to the problems",
  listLink: "See who’s taking part",
} as const;

export const STANDING = {
  privacyOneLiner:
    "We keep what you tell us so we can build a team with you. Nothing is sold, ever.",
  notFound: {
    title: "Nothing here.",
    body: "This page doesn’t exist — yet. The manifesto does.",
    link: "Read the manifesto",
  },
  footerLine: "A manifesto in progress. Non-partisan. Not for sale.",
} as const;
