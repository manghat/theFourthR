/**
 * Taking a problem — the private half of joining (DECISIONS.md #24).
 *
 * Signing is public: a stance, with your name on it. Taking a problem is
 * private: a commitment to work, read by us and no one else. The same form
 * runs standalone at `/problems/take` and as step 2 after signing.
 *
 * Every field says why it's asked. For now a person reads every answer, and no
 * AI sees it: every take is saved `hand_written` so that stays true for it even
 * after an AI is named on /privacy (CONTENT-GAPS #11).
 */

import { PROBLEMS } from "./problems";

/**
 * What you do — the plain door for people who don't think in problems: a
 * funder or a teacher won't pick "problem 07" (DECISIONS.md #35; partly
 * reverses #24). Ids are stable: they're stored in `takes.roles`.
 */
export const ROLES = [
  { id: "build", label: "Build software" },
  { id: "design", label: "Design learning" },
  { id: "teach", label: "Teach" },
  { id: "research", label: "Research" },
  { id: "fund", label: "Fund" },
  { id: "story", label: "Tell the story" },
  { id: "doors", label: "Open doors to schools or government" },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];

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
    label: "Say how you’d help",
    title: "What are you good at?",
    lead: "Your best skills, put to use beyond just making money. Tell us what you do, which problem you could help with, and what you’ve done that’s closest to it. Only Ashwin reads it, and nothing about you is published unless you choose.",
  },
  stepTitle: "What are you good at?",
  stepLede: "Private. Only Ashwin reads it. We use it to put your skills where they’ll count most, next to people whose skills complete yours.",

  roles: {
    legend: "What you do",
    hint: "Pick any that fit.",
  },
  problems: {
    legend: "Which problem could you help with?",
    hint: "Optional: one or two, if one is yours. Funders and storytellers often help across all of them.",
    full: "Two chosen.",
  },

  ai: {
    title: "A person reads this",
    body: "Every word, no AI in between. So don’t polish: rough notes are fine. If it helps you think, let an AI interview you first — then write the answer yourself.",
    promptToggle: "A prompt to start with",
    copy: "Copy prompt",
    copied: "Copied",
  },

  account: {
    label: "What have you done that’s closest to it?",
    why: "A project, a class you taught, a study, a fund you ran. A few honest lines tell us more than a CV.",
    placeholder: "In your own words. Rough notes are fine.",
  },
  link: {
    label: "A link to your work",
    why: "Optional. Code, a paper, a lesson plan, a portfolio — it saves you describing it.",
  },
  hours: {
    legend: "Time you can really give",
    why: "Why we ask: so we never hand you more than you offered.",
  },
  handle: {
    label: "What should we call you?",
    why: "Optional. A first name or a handle is fine.",
  },
  email: {
    label: "Email",
    why: "Why we ask: it’s the only way to reach you. Never public, never shared.",
  },
  consent:
    "I’m 16 or older, and you can email me about this. Nothing else.",
  showOnList:
    "Show the problem I chose next to my name on the list of people taking part.",

  submit: "Send",
  submitting: "Sending…",
  skip: "Skip for now",

  errors: {
    roles: "Pick at least one thing you do.",
    tooMany: "Two at most.",
    account: "Say a little more. Two or three sentences at least.",
    link: "That link doesn’t look right. It should start with https://",
    hours: "Pick how much time you can give.",
    email: "That email doesn’t look right.",
    consent: "Tick this so we can write to you about it.",
    network: "That didn’t go through. Check your connection and try again.",
  },

  done: {
    eyebrow: "Sent",
    title: "Got it{comma}{first}.",
    readByPerson: "A person will read it, start to finish.",
    fit: "When there are enough people on {problems}, we’ll put you in a room together and start.",
    fitNone: "When there’s a room your skills fit, we’ll write.",
    signTitle: "One more thing, if you’re willing.",
    signBody: "What you sent is private. Adding your name to The Fourth R, publicly if you choose, is how the list of people taking part grows.",
    signCta: "Count me in",
    problemsLink: "Back to the problems",
  },
} as const;

/** The interview prompt people paste into their own AI. Plain text on purpose. */
export function interviewPrompt(problemIds: string[]): string {
  const chosen = PROBLEMS.filter((p) => problemIds.includes(p.id));
  const which =
    chosen.length > 0
      ? chosen.map((p) => `“${p.name}” — ${p.oneLiner}`).join("\n")
      : "(I haven’t picked one yet — help me choose from thefourthr.now/first-question#problems.)";
  return [
    "Interview me, one question at a time, so I can volunteer for First Question, the first work of The Fourth R (thefourthr.now): a non-partisan, public-good effort to rebuild learning around the learner’s own question.",
    "",
    `The problem:\n${which}`,
    "",
    "Ask me what I’m good at, what I’ve done that’s closest to this, and what I’d need. Push for specifics: what I built, taught, studied or funded, for whom, and what happened.",
    "",
    "Don’t write my answer for me. When we’re done, list the specifics I mentioned, so I can write it myself in under 300 words.",
  ].join("\n");
}
