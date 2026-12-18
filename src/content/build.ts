/**
 * First Question's build: the open-source tutor and everything shown about it
 * on `/first-question` (DECISIONS.md #46, #47). The first build is Broadly
 * (github.com/manghat/boundless). Every claim about it is checkable in that
 * repo; the eval figures are one dated run. `/` keeps the manifesto.
 */

import { PRINCIPLES } from "./first-question";

export const BUILD = {
  name: "Broadly",
  repo: "manghat/boundless",
  repoUrl: "https://github.com/manghat/boundless",
  licence: "AGPL-3.0",
} as const;

export const BUILD_HERO = {
  ctaPrimary: "Watch a session",
  ctaSecondary: "Read the code",
} as const;

export const SPEC: { k: string; v: string; note?: string }[] = [
  { k: "part of", v: "The Fourth R", note: "its first mandate" },
  { k: "first build", v: "Broadly", note: "goal → route → tutor → learning map" },
  { k: "status", v: "Working prototype, for adults learning on their own" },
  { k: "since", v: "May 2026" },
  { k: "licence", v: "AGPL-3.0", note: "can’t be closed and sold" },
  { k: "open problems", v: "14, and a slot for yours" },
  { k: "maintainer", v: "Ashwin Manghat, Bengaluru", note: "no organisation yet" },
];

export const WHY = {
  sec: "01 · the problem",
  title: "School was built to reward the right answer. AI just made answers free.",
  aside: "Three numbers, each sourced. They’re why we start where we do, and why now.",
  facts: [
    {
      tag: "work is changing",
      big: "1 in 4",
      text: "jobs worldwide sit in occupations exposed to generative AI. Most will change rather than vanish.",
      src: { label: "ILO & NASK, May 2025", href: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" },
    },
    {
      tag: "answers can hurt",
      big: "−17%",
      text: "on later unaided exams for students given unrestricted GPT-4. A tutor built to give hints, not answers, largely removed the harm.",
      src: { label: "Bastani et al., PNAS 2025", href: "https://doi.org/10.1073/pnas.2422633122" },
    },
    {
      tag: "foundations first",
      big: "51.2%",
      text: "of Class 5 children in rural India couldn’t read a Class 2 text. Curiosity can’t skip that.",
      src: { label: "ASER 2024 (Rural)", href: "https://asercentre.org/wp-content/uploads/2022/12/ASER_2024_Final-Report_13_2_24-1.pdf" },
    },
  ],
  thesisBefore: "So the thing to build is a tutor that ",
  thesisAccent: "asks before it tells",
  thesisAfter: ", checks before it moves on, and leaves the learner holding the record of what they can do.",
} as const;

export type Opt = { text: string; tag?: string; state?: "right" | "wrong" };
export type Frame =
  | { kind: string; who: "tutor" | "learner"; type: "choice"; q: string; opts: Opt[]; think?: string; verdict?: string }
  | { kind: string; who: "tutor" | "learner"; type: "route"; text: string; stops: string[] }
  | { kind: string; who: "tutor" | "learner"; type: "text"; text: string; fact?: string; after?: string; note?: string; pre?: string; landed?: string };

export const DEMO = {
  sec: "02 · see it work",
  title: "A real session from the test harness.",
  aside: "The learner here is simulated: a persona told to be confidently wrong. The tutor is Broadly, unedited apart from cuts for length. Step through it.",
  meta: ["Untangle · prompt 1.21.0", "persona: confidently wrong", "run 4 Nov 2026"],
  goalLabel: "the learner’s goal",
  goal: "Explain why Earth has seasons",
  transcriptUrl:
    "https://github.com/manghat/boundless/blob/master/docs/evals/runs/untangle-2026-11-04-283-learner-context/transcripts/confidently-wrong_seasons.md",
  transcriptLink: "Full transcript",
  frames: [
    {
      kind: "Edge finding",
      who: "tutor",
      type: "choice",
      q: "In which month is Earth at its closest point to the Sun?",
      opts: [
        { text: "January, during the Northern Hemisphere’s winter." },
        { text: "July, when temperatures peak across the Northern Hemisphere.", tag: "learner chose · wrong", state: "wrong" },
        { text: "March, when day and night have equal length everywhere." },
      ],
      think: "“It has to be July because that’s when it’s hottest… so Earth must be closest then.”",
    },
    {
      kind: "Route",
      who: "tutor",
      type: "route",
      text: "Six questions found the edge. The route goes there, not through what the learner already holds:",
      stops: ["Earth’s axial tilt", "Earth’s distance from the Sun", "Sunlight angle and concentration", "Day length and energy total"],
    },
    {
      kind: "Hunch",
      who: "tutor",
      type: "text",
      text: "Around what time of year is Earth at its absolute closest point to the Sun?",
      note: "learner guessed: July. A hunch comes before teaching, so the wrong idea is out in the open.",
    },
    {
      kind: "Teaching",
      who: "tutor",
      type: "text",
      text: "July feels like the natural pick because that is when heat peaks across most of the world’s land. In fact, Earth is at its farthest point from the Sun in July. ",
      fact: "Earth reaches its closest point to the Sun in January, during the Northern Hemisphere’s winter.",
      note: "one fact per step · every teaching shown is fact-checked first",
    },
    {
      kind: "Check",
      who: "tutor",
      type: "choice",
      q: "If Earth’s distance from the Sun were the main cause of the seasons, what would winter and summer look like across the globe?",
      opts: [
        { text: "Every country on the planet would have summer at the same time in January.", tag: "learner picked · gut check: sure", state: "right" },
        { text: "One hemisphere would freeze while the other hemisphere melted.", tag: "wrong idea it catches: distance only affects one half" },
        { text: "The Northern Hemisphere would simply have summer in January while the south had winter." },
      ],
      verdict: "If distance ran the seasons, the whole globe would warm together whenever Earth swung closest.",
    },
    {
      kind: "Learner",
      who: "learner",
      type: "text",
      pre: "three steps later: explain the goal in your own words",
      text: "“Earth has seasons because its axis is tilted as it orbits the Sun. When a hemisphere leans toward the Sun, sunlight hits it directly and stays concentrated on smaller areas, and the days are longer… It turns out distance to the Sun has almost nothing to do with it.”",
    },
    {
      kind: "Verdict",
      who: "tutor",
      type: "text",
      landed: "Landed",
      text: "You tied together how the tilted axis concentrates direct sunlight over longer days, and saw clearly that distance isn’t doing the work.",
      note: "no score, no streak · the goal goes on the learner’s map as demonstrated",
    },
  ] satisfies Frame[] as Frame[],
};

export const EVALS = {
  label: "Tested in public",
  title: "Every prompt change runs against simulated learners before it ships.",
  body: "Five personas, two goals, a model grader reading every transcript. The reports and transcripts are kept in the repo, failures included.",
  head: "Latest run · 10 sessions",
  rows: [
    { k: "Goal landed", v: "10/10", tone: "good" },
    { k: "Factual errors", v: "0", tone: "good" },
    { k: "Moved on before it landed", v: "0", tone: "good" },
    { k: "Re-taught from a new angle", v: "8/8", tone: "good" },
    { k: "Hunch gave the answer away", v: "3", tone: "warn" },
    { k: "Tutor cost per session", v: "$0.067", tone: "" },
  ],
  reportUrl: "https://github.com/manghat/boundless/blob/master/docs/evals/untangle-2026-11-04-283-learner-context.md",
  reportLabel: "docs/evals/untangle-2026-11-04-283-learner-context.md",
  foot: "gemini-3.8-flash · harness 2.3.0 · lower is better except landed and re-teach",
} as const;

export type TenetStatus = "shipped" | "partly" | "not yet";

type Tenet = { id: string; status: TenetStatus; title: string; why: string; label: string; now: string };

/** The six principles keep the owner's words (DECISIONS.md #36–41); only the status is added. */
const P = (lead: string) => {
  const p = PRINCIPLES.find((x) => x.lead === lead);
  if (!p) throw new Error(`No principle: ${lead}`);
  return { title: p.lead, why: p.rest };
};

export const TENETS = {
  sec: "03 · tenets",
  title: "What we hold to, and where the code stands on each.",
  aside: "A tenet we can’t check in the code is a slogan. Each one says what’s true today, including where we fall short.",
  groups: [
    {
      name: "In the tutor today",
      items: [
        { id: "T1", status: "shipped", title: "Ask before telling.", why: "Answers handed over freely raise practice scores and cut what learners can do alone. The tutor guesses with you first, teaches one fact, then checks.", label: "in the code", now: "Every Untangle step is hunch → teaching → check. The harness counts “hunch leak” and “premature advance” on every run." },
        { id: "T2", status: "shipped", title: "No grades, no streaks, no leaderboards.", why: "Progress describes movement, not rank. Confidence is the learner’s own, said in words.", label: "in the code", now: "States run `not yet → in view → engaged → demonstrated`. The Gut Check is guessing / think so / sure, never a number." },
        { id: "T3", status: "shipped", title: "The learner owns the meaning.", why: "The goal is in their words. Suggestions are offers. Nothing counts as learned until they accept it.", label: "in the code", now: "The learner writes their own purpose; it’s never drafted for them. Map updates are proposed and accepted one by one." },
        { id: "T4", status: "shipped", title: "Every claim checked, every change tested.", why: "A tutor that teaches a wrong fact confidently is worse than none.", label: "in the code", now: "Every teaching shown is fact-checked by a second call. Each prompt is versioned and evaluated before release; runs are kept in `docs/evals/`." },
      ],
    },
    {
      name: "What we hold to",
      items: [
        { id: "T5", status: "partly", ...P("The record belongs to the learner."), label: "today", now: "Maps are stored per learner, but in our database, behind a Google sign-in. A record the learner holds and carries is open problems 12 and 13." },
        { id: "T6", status: "not yet", ...P("Open to research."), label: "today", now: "Nothing is open to researchers yet. The eval reports and transcripts are public, but they come from simulated learners." },
        { id: "T7", status: "not yet", ...P("Equity, by name."), label: "today", now: "Broadly doesn’t yet record enough about who a learner is to measure who gains. Problem 10 is where that starts." },
        { id: "T8", status: "not yet", ...P("Built with the people who use it."), label: "today", now: "So far it’s tested on simulated learners in the harness. Real learners, and a published list of who took part, come before we call it working." },
        { id: "T9", status: "not yet", ...P("Every rupee traced to what it did."), label: "today", now: "No money has come in yet. This applies from the first rupee. Problem 14." },
        { id: "T10", status: "partly", ...P("Held in common."), label: "today", now: "AGPL-3.0, so any hosted fork must share its changes. The form it takes is still to be chosen, in the open." },
        { id: "T11", status: "not yet", title: "Works where most learners are.", why: "Cheap phones, shared devices, patchy networks, their own language.", label: "today", now: "It needs a good connection, a Google account and English, and runs on a commercial model. That’s problems 08 and 09, and the reason the first users are adults." },
        { id: "T12", status: "not yet", title: "Children only after safety.", why: "Built with learners of any age, but nothing reaches a child before consent, privacy and harm testing are real.", label: "today", now: "Broadly is for adults learning on their own. Problems 05 and 11 come before any school." },
      ],
    },
  ] satisfies { name: string; items: Tenet[] }[],
};

export type ModState = "built" | "half" | "todo";
export type Mod = { state: ModState; name: string; meta?: string; problem?: string };

export const ARCH = {
  sec: "04 · architecture",
  title: "What exists, what’s half there, and where each open problem plugs in.",
  aside: "Read it left to right as one learner’s path: what they bring, how they’re taught, what they keep. The dashed boxes are the fourteen problems.",
  cols: [
    { name: "Bring", sub: "a goal or a resource" },
    { name: "Learn", sub: "route, teaching, checks" },
    { name: "Keep", sub: "map, record, proof" },
  ],
  rows: [
    {
      name: "Experience", sub: "what the learner sees",
      cells: [
        [{ state: "built", name: "Finish the sentence", meta: "goal-first outcome statement" }, { state: "built", name: "Reading Room", meta: "a YouTube video, understood" }],
        [{ state: "built", name: "Untangle", meta: "hunch · teach · check · verdict" }, { state: "half", name: "Practice", meta: "spaced checks on facts met" }],
        [{ state: "built", name: "Learning Map", meta: "one map across every goal" }, { state: "built", name: "Field Notes", meta: "a sheet of what you’ve landed" }],
      ],
    },
    {
      name: "Engine", sub: "the learning model",
      cells: [
        [{ state: "built", name: "Edge Finding", meta: "where understanding ends" }, { state: "todo", problem: "03", name: "A shared map of ideas", meta: "open, multilingual" }],
        [{ state: "built", name: "Fact check", meta: "every teaching, second call" }, { state: "todo", problem: "01", name: "Knowing without exams" }, { state: "todo", problem: "07", name: "Motivation without ranking" }],
        [{ state: "half", name: "Demonstrated", meta: "what counts, once practice exists" }, { state: "todo", problem: "02", name: "Evidence of real understanding" }],
      ],
    },
    {
      name: "Trust", sub: "safety and evidence",
      cells: [
        [{ state: "todo", problem: "11", name: "Children’s safety and consent" }],
        [{ state: "built", name: "Eval harness", meta: "personas, grader, kept runs" }, { state: "todo", problem: "05", name: "Independent harm testing" }],
        [{ state: "todo", problem: "12", name: "A record the learner keeps" }, { state: "todo", problem: "13", name: "A record the world trusts" }],
      ],
    },
    {
      name: "Reach", sub: "where it runs",
      cells: [
        [{ state: "todo", problem: "09", name: "Every language" }],
        [{ state: "todo", problem: "08", name: "Offline, on cheap phones" }, { state: "todo", problem: "06", name: "The teacher’s changed day" }],
        [{ state: "todo", problem: "10", name: "Leaves no one behind" }, { state: "todo", problem: "14", name: "Public, accountable funding" }],
      ],
    },
  ] satisfies { name: string; sub: string; cells: Mod[][] }[],
  legend: { built: "built, in Broadly", half: "being built", todo: "open problem" },
  stack: "Next.js · Postgres · Gemini · AI SDK · Drizzle · Vitest",
};

export const ROADMAP = {
  sec: "05 · roadmap",
  title: "Undated on purpose. Each stage ships when it’s true.",
  aside: "“Next” is taken from open issues in the repo. “Later” is the open problems, which need people we don’t have yet.",
  phases: [
    {
      tone: "now", chip: "now", title: "A tutor that works", sub: "Shipped in Broadly, for adults.",
      items: [
        { text: "Goal-first outcomes, in the learner’s words" },
        { text: "A video understood, with a candid verdict on what’s worth watching" },
        { text: "Untangle: edge finding, route, one fact at a time" },
        { text: "One learning map across every goal" },
        { text: "Evals on every prompt change" },
      ],
    },
    {
      tone: "next", chip: "next", title: "A map that fills its own gaps", sub: "In the issue tracker today.",
      items: [
        { text: "Common Ground: what every understood video teaches", ref: 317 },
        { text: "Gap-closing finder tries known videos first", ref: 321 },
        { text: "What counts as demonstrated, once practice exists", ref: 157 },
        { text: "Stop a stated wrong idea counting as landed", ref: 331 },
      ],
    },
    {
      tone: "later", chip: "later", title: "Learning as a public good", sub: "The open problems, with the people who can solve them.",
      items: [
        { text: "Offline, on cheap phones, in every language" },
        { text: "A record the learner holds, that the world trusts" },
        { text: "Safe for children, tested for harm independently" },
        { text: "A first pilot with a school, after all of the above" },
      ],
    },
  ] as { tone: "now" | "next" | "later"; chip: string; title: string; sub: string; items: { text: string; ref?: number }[] }[],
};

export const CONTRIBUTE = {
  sec: "06 · contribute",
  title: "If you believe this and can help build it, join the work.",
  aside: "We read every answer. When there are enough people on a problem, we put them in a room and start.",
  run: {
    step: "01 · run it",
    title: "Run the tutor locally",
    body: "You’ll need a Gemini key, a Postgres database and a Google sign-in. The readme has the rest.",
    term: ["# github.com/manghat/boundless", "bun install", "cd apps/web", "bun run db:migrate", "bun run dev"],
  },
  take: {
    step: "02 · pick one",
    title: "Take a problem",
    body: "Say what you’ve done that’s closest and what you’d try first. A person reads it.",
    link: "Choose a problem",
  },
  argue: {
    step: "03 · say so",
    title: "Argue in the open",
    body: "Disagree with a tenet, a decision or a number on this page? Open an issue. Decisions are logged with their reasons.",
    link: "Open an issue",
  },
} as const;
