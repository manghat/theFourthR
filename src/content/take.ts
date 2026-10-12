/**
 * Taking a problem — the private half of joining (DECISIONS.md #24).
 *
 * Signing is public: a stance, with your name on it. Taking a problem is
 * private: a commitment to work, read by us and no one else. The same form
 * runs standalone at `/problems/take` and as step 2 after signing.
 *
 * Every field says why it's asked. An AI reads answers first, and we say so
 * up front — unless the writer ticks "wrote it myself", in which case a person
 * reads it in full and no AI ever sees it (`takes.hand_written`).
 */

import { PROBLEMS } from "./problems";

/** Not a problem — the door for funders, storytellers, organisers. */
export const OTHER = {
  id: "other",
  name: "Something not on this list",
} as const;

export const HOURS = [
  { id: "lt2", label: "Under 2 hours a week" },
  { id: "2to5", label: "2 to 5 hours a week" },
  { id: "5plus", label: "More than 5 hours a week" },
] as const;

export type HoursId = (typeof HOURS)[number]["id"];

export const TAKE = {
  page: {
    label: "Take a problem",
    title: "Take a problem",
    lead: "Signing is public. This isn’t. Tell us which problem you can move and what you’ve done that’s closest to it. Only we read it, and nothing about you is published unless you choose.",
  },
  stepTitle: "Is one of the problems yours?",
  stepLede: "Optional, and private. This is how we’ll know who to put in a room together.",

  problems: {
    legend: "Which problem?",
    hint: "One or two. Focus beats range.",
    full: "Two chosen.",
  },

  ai: {
    title: "An AI reads this first",
    body: "It sorts and summarises; a person decides who we contact. So don’t polish. Open the AI you already use, let it interview you, and paste what it writes. Rambling into a voice note is fine. We’re after substance, not prose — it saves your time and ours.",
    promptToggle: "A prompt to start with",
    copy: "Copy prompt",
    copied: "Copied",
  },

  account: {
    label: "What have you done that’s closest to this — and what would you try first?",
    why: "Why we ask: it’s how we judge fit. Specific beats impressive.",
    placeholder: "Paste from your AI, or write it yourself.",
  },
  link: {
    label: "A link to your work",
    why: "Optional. Code, a paper, a lesson plan, a portfolio — it saves you describing it.",
  },
  hours: {
    legend: "Time you can really give",
    why: "Why we ask: so we never hand you more than you offered.",
  },
  handWritten:
    "I wrote this myself, without AI. Please have a person read it, start to finish.",
  handle: {
    label: "What should we call you?",
    why: "Optional. A first name or a handle is fine.",
  },
  email: {
    label: "Email",
    why: "Why we ask: it’s the only way to reach you. Never public, never shared.",
  },
  consent:
    "I’m 16 or older, and you can email me about the problem I chose. Nothing else.",
  showOnList:
    "Show what I’m working on next to my name on the public list.",

  submit: "Take it",
  submitting: "Sending…",
  skip: "Skip for now",

  errors: {
    problems: "Pick a problem — or “Something not on this list”.",
    tooMany: "Two at most.",
    account: "Say a little more — two or three sentences at least.",
    link: "That link doesn’t look right. It should start with https://",
    hours: "Pick how much time you can give.",
    email: "That email doesn’t look right.",
    consent: "Tick this so we can write to you about it.",
    network: "That didn’t go through. Check your connection and try again.",
  },

  done: {
    eyebrow: "Taken",
    title: "Got it{comma}{first}.",
    readByAi: "An AI reads it first, then a person decides.",
    readByPerson: "A person will read it, start to finish.",
    fit: "If it’s a fit, we’ll write to you about {problems}.",
    signTitle: "One more thing, if you’re willing.",
    signBody: "Taking a problem is private. Signing is public — your name next to the stance, which keeps all of us accountable, us included.",
    signCta: "Sign the manifesto",
    problemsLink: "Back to the problems",
  },
} as const;

/** The interview prompt people paste into their own AI. Plain text on purpose. */
export function interviewPrompt(problemIds: string[]): string {
  const chosen = PROBLEMS.filter((p) => problemIds.includes(p.id));
  const which =
    chosen.length > 0
      ? chosen.map((p) => `“${p.name}” — ${p.oneLiner}`).join("\n")
      : "(I haven’t picked one yet — help me choose from thefourthr.now/problems.)";
  return [
    "Interview me, one question at a time, so I can volunteer for an open problem in The Fourth R (thefourthr.now) — a non-partisan, public-good effort to rebuild how people learn.",
    "",
    `The problem:\n${which}`,
    "",
    "Ask me what I’ve done that’s closest to this, what I’d try first, and what I’d need. Push for specifics: what I built, taught or studied, for whom, and what happened.",
    "",
    "Then write it up in my voice, plainly, in under 300 words. Don’t add or inflate anything I didn’t say.",
  ].join("\n");
}
