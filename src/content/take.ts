/**
 * How you'd help — the private half of the one join form (DECISIONS.md #24,
 * #44). Your name can be public; what you write here never is. The form runs
 * in the join block and alone at `/problems/take?p=…`.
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
  /** Opens a field to say what, in their words (`takes.role_other`, DECISIONS.md #45). */
  { id: "other", label: "Something else" },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];

/**
 * A problem we haven't named. Picking it opens a field to name it in your own
 * words (`takes.proposal`); the fourteen are where we start, not a closed list
 * (DECISIONS.md #43).
 */
export const OTHER = {
  id: "other",
  name: "A problem that isn’t here",
} as const;

export const HOURS = [
  { id: "lt2", label: "Under 2 hours a week" },
  { id: "2to5", label: "2 to 5 hours a week" },
  { id: "5plus", label: "More than 5 hours a week" },
] as const;

export type HoursId = (typeof HOURS)[number]["id"];

export const TAKE = {
  page: {
    label: "Join the work",
    title: "Count me in",
    lead: "Your best skills, put to use beyond just making money. Tell us what you do, which problem you could help with, and what you’ve done that’s closest to it. Only Ashwin reads it, and nothing about you is published unless you choose.",
  },

  roles: {
    legend: "What you do",
    hint: "Pick any that fit.",
  },
  roleOther: {
    label: "What else do you do?",
    why: "In a few words. Law, policy, illustration, running events: anything you’d bring.",
  },
  problems: {
    legend: "Which problem could you help with?",
    hint: "Optional: one or two, if one is yours. Funders and storytellers often help across all of them.",
    full: "Two chosen.",
  },
  proposal: {
    label: "What’s the problem we’re missing?",
    why: "Name it in your own words: what’s hard about it, and who it holds back. If it belongs on the list, it goes on the list.",
    placeholder: "A sentence or two is enough.",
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

  errors: {
    roles: "Pick at least one thing you do.",
    roleOther: "Say what else you do, in a few words.",
    tooMany: "Two at most.",
    proposal: "Name the problem in a sentence or two.",
    account: "Say a little more. Two or three sentences at least.",
    link: "That link doesn’t look right. It should start with https://",
    hours: "Pick how much time you can give.",
  },

  done: {
    readByPerson: "A person will read it, start to finish.",
    fit: "When there are enough people on {problems}, we’ll put you in a room together and start.",
    fitNone: "When there’s a room your skills fit, we’ll write.",
    proposed: "We’ll read the problem you named too. If it belongs on the list, it goes up.",
  },
} as const;

/** The interview prompt people paste into their own AI. Plain text on purpose. */
export function interviewPrompt(problemIds: string[]): string {
  const chosen = PROBLEMS.filter((p) => problemIds.includes(p.id)).map((p) => `“${p.name}” — ${p.oneLiner}`);
  if (problemIds.includes(OTHER.id)) {
    chosen.push("One that isn’t on the list yet. Help me name it clearly: what’s hard about it, and who it holds back.");
  }
  const which =
    chosen.length > 0
      ? chosen.join("\n")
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
