/**
 * The sign flow. Two steps, deliberately (DECISIONS.md #3, #24):
 *   1. sign — name, email, city, two ticks. Public, if you choose. The stance.
 *   2. take a problem — private, optional (content/take.ts). The work.
 * Step 2 is saved separately, so leaving at step 2 never costs a signature.
 */

export const SIGN = {
  title: "Sign it",
  lede: "Your name, where you are, and an email we’ll use sparingly.",
  name: { label: "Your name", autocomplete: "name" },
  email: {
    label: "Email",
    hint: "Never shown publicly.",
  },
  city: { label: "City", hint: "Optional." },
  publicOptIn:
    "Show my first name and city on the public list.",
  consent:
    "I’m 16 or older, and you can email me about this. Nothing else, ever.",
  privacy: "What we keep and why",
  submit: "Sign the manifesto",
  submitting: "Signing…",
  previewEmpty: "Your name",
  errors: {
    name: "Add your name.",
    email: "That email doesn’t look right.",
    consent: "Tick this so we can write to you — it’s the only thing we’ll use your email for.",
    network: "That didn’t go through. Check your connection and try again.",
  },
} as const;

export const DONE = {
  eyebrow: "You’re on the list",
  title: "That’s it, {first}.",
  reflectProblems: "You’re taking on {problems}.",
  reflectNone: "If one of the problems is yours, you can take it any time — privately.",
  next: "We’ll write when the first prototype has work in it. Until then:",
  problemsLink: "Read the fourteen problems",
  takeLink: "Take a problem",
  listLink: "See who’s signed",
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
