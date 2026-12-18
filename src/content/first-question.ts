/**
 * First Question — the first mandate of The Fourth R, at `/first-question`
 * (DECISIONS.md #33). It dives straight into learning: none of the
 * institutions framing on `/`. Notes are shared with the manifesto
 * (content/manifesto.ts NOTES) and written under the same rules.
 */

import type { Clause } from "./manifesto";

export const FQ = {
  path: "/first-question",
  label: "The first work of The Fourth R",
  name: "First Question",
  tagline: "Learning that starts where you’re curious.",
  lede: "For most of us, school was a place to give the right answer. Our questions waited at the door. First Question opens it: learning that starts from what the learner wants to know, on solid foundations, with teachers who have time to teach.",
  /** DECISIONS.md #47: the page leads with the first build. */
  buildLine:
    "The first build is open source and working: a tutor that won’t hand over the answer. It finds where your understanding ends, teaches one step at a time, and moves on only when you can show you’ve got it.",
  seeProblems: "See the fourteen problems",
  description:
    "The first work of The Fourth R: learning that starts where you’re curious. An open-source tutor that asks before it tells, tested in public, and fourteen open problems for capable people to help build.",
} as const;

export const FQ_CLAUSES: Clause[] = [
  {
    id: "taught-to-answer",
    numeral: "I",
    title: "We were taught to answer",
    paragraphs: [
      "A high-stakes exam rewards the answer you were told to give. Years of a young life narrow to one paper on one morning. When that paper leaks, the years leak with it. In 2026, students in India took to the streets over exactly that.[1]",
      "Now a machine gives answers to anyone, instantly. Handed over freely, it lifted students’ practice scores and cut what they could later do on their own by 17%. Built to ask instead of tell, it largely stopped the harm.[3]",
      "An answer is now the cheapest thing in the room. A good question is not.",
    ],
  },
  {
    id: "foundations",
    numeral: "II",
    title: "Foundations first",
    paragraphs: [
      "Curiosity is no shortcut past the basics. In rural India, more than half of children in Class 5 still cannot read a Class 2 text.[4] A child who can’t yet read can’t follow a question very far.",
      "So the foundations come first, and we count who gains.",
    ],
  },
  {
    id: "build-first",
    numeral: "III",
    title: "What we build first",
    paragraphs: [
      "One open prototype: a map of a single subject, and a tutor that answers a question with a better one. Small enough to finish. Open enough that anyone can check it.",
    ],
  },
];

export const PRINCIPLES_TITLE = "What we hold to";

/** DECISIONS.md #36–41. */
export const PRINCIPLES: { lead: string; rest: string }[] = [
  {
    lead: "The record belongs to the learner.",
    rest: "And to a guardian while they’re young. Not to a school, and not to a company.",
  },
  {
    lead: "Open to research.",
    rest: "With the learner’s consent, and a guardian’s while they’re young, anonymised learning data is open to approved researchers, who can test their own ideas about what works on the platform itself. We publish what fails along with what works.",
  },
  {
    lead: "Equity, by name.",
    rest: "Gender, caste, class, disability, language and place, and where they meet. We measure who gains by each, and build first for the learners the current system leaves furthest behind.",
  },
  {
    lead: "Built with the people who use it.",
    rest: "Every prototype is tried with learners, of any age, before we call it working. We publish who took part and what changed because of them.",
  },
  {
    lead: "Every rupee traced to what it did.",
    rest: "Funders may stay anonymous. What their money achieved may not.",
  },
  {
    lead: "Held in common.",
    rest: "Open source, and owned by no one. There’s no organisation behind this yet. We’ll choose its form in the open, and it will be one that can’t be sold.",
  },
];

/** The fourteen, in full: they live here now (/problems redirects). */
export const PROBLEMS_INTRO = {
  label: "The fourteen problems",
  hook: "Fourteen hard problems stand between us and a school built on *curiosity*. Bring what you know.",
  lead: "We don’t have the blueprint, and we won’t pretend to. These are the questions, not the answers. Each one names the work others have already done, so you can start where they stopped.",
  /** DECISIONS.md #43: the list is open. */
  missing: {
    title: "Missing a problem?",
    body: "Fourteen is where we start, not where we stop. If something hard stands in the way and it isn’t here, name it. If it belongs on the list, it goes on the list.",
    cta: "Propose a problem",
  },
} as const;
