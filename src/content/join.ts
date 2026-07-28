/**
 * The join panel, confirmation, and standing strings. Verbatim from COPY.md
 * §2, §4 and §5 (straight quotes set as typographic ones).
 */

import type { PieceId } from "./problems";

export const JOIN = {
  headline: ["What would you ", "bring", "?"] as const,
  sub: "We’re assembling the people who’ll build this. Pick the piece that’s most you — or a couple, if you genuinely span them.",
  sectionLabel: "Your piece",
} as const;

export type Piece = {
  id: PieceId;
  label: string;
  subLine: string;
  /**
   * The label as it reads inside "you said you’d help by ___" — the checkbox
   * labels are imperatives ("Build it"), which don't fit that sentence.
   * Added by ticket 08; mirrored into COPY.md §2.
   */
  reflectAs: string;
};

/** COPY.md §2 — the five pieces. */
export const PIECES: Piece[] = [
  {
    id: "teach",
    label: "Teach & design learning",
    subLine:
      "Teacher, mentor, or learning designer — then: which piece of the model?",
    reflectAs: "teaching and designing learning",
  },
  {
    id: "build",
    label: "Build it",
    subLine: "A full-stack builder — then: which unsolved problem is yours?",
    reflectAs: "building it",
  },
  {
    id: "tell",
    label: "Tell the story",
    subLine: "Writer, filmmaker, or organizer who helps it spread.",
    reflectAs: "telling the story",
  },
  {
    id: "fund",
    label: "Fund it as a public good",
    subLine: "Back it with capital or stewardship — not equity.",
    reflectAs: "funding it as a public good",
  },
  {
    id: "else",
    label: "Something else",
    subLine: "Researcher, policy, ops, or something we haven’t named — tell us.",
    reflectAs: "something we haven’t named yet",
  },
];

/** Pieces that open a second tier of specific problems. */
export const TIERED_PIECES = ["build", "teach"] as const;

export const SECOND_TIER: Record<
  "build" | "teach",
  { prompt: [string, string]; escapeResult: [string, string, string] }
> = {
  build: {
    prompt: ["Build it — ", "which unsolved problem is yours?"],
    escapeResult: [
      "No rush — you’re in as ",
      "a builder",
      ", and we’ll find your exact spot together.",
    ],
  },
  teach: {
    prompt: ["Teach & design — ", "which piece of the model is yours?"],
    escapeResult: [
      "No rush — you’re in as ",
      "an educator",
      ", and we’ll find your exact spot together.",
    ],
  },
};

export const ESCAPE_HATCH = {
  offer: "feels like a lot? skip →",
  back: "actually, let me pick a piece →",
} as const;

/** COPY.md §2 — the `else` free-text prompt. */
export const ELSE_PROMPT = "What’s yours? A few words is plenty.";

/** COPY.md §2 — fields. */
export const FIELDS = {
  name: { label: "Name", placeholder: "Your name" },
  email: { label: "Email", placeholder: "you@email.com" },
  bring: {
    label: "What would you bring?",
    placeholder:
      "What you’d contribute, or something you’ve already made that’s relevant. A sentence is plenty.",
  },
  work: {
    label: "Show us your work",
    placeholder: "LinkedIn / GitHub / portfolio — paste whatever’s yours",
  },
  location: { label: "Where you are", placeholder: "City / timezone" },
} as const;

export const FUND_ADDON = {
  label: "I’d also be open to helping fund this as a public good.",
  note: "Not equity, not a return — a public good, funded like Wikipedia. There’s no entity to give to yet; we’ll come to you when there is.",
} as const;

export const PUBLIC_OPT_IN = {
  label: "Add my first name to the public list of people who’ve signed.",
  note: "First name, piece, and city only. Never your email. You can ask us to remove it any time.",
} as const;

export const CONSENT = {
  label: "It’s fine to email me about this. No spam, ever.",
  linkText: "How we handle your data",
} as const;

export const SUBMIT = {
  button: "Count me in →",
  hints: {
    noPiece: "Pick at least one piece, and add your name & email.",
    noConsent: "One box left — the consent tick — and you’re in.",
    invalid: "Add your name & a valid email.",
    ready: "Ready when you are.",
  },
} as const;

/** COPY.md §4 — confirmation. */
export const CONFIRMATION = {
  eyebrow: "You’re in",
  heading: ["Welcome to ", "The Fourth R", "."] as const,
  reflectSubPieces:
    " You’re taking on {subPieces} — some of the hardest, most important pieces we have to figure out.",
  reflectNoSubPieces: " That’s exactly the kind of person this needs.",
  reflectFund: " And you’re open to backing it as a public good — thank you.",
  rosterCaption: "the people who’ve signed so far.",
  primaryCta: "Read the problems and argue with us →",
  primaryNote:
    "We keep the work in the open. Pick the problem you chose, and tell us what we’ve got wrong.",
  secondary: "We’ll email you when the first build is far enough along to join.",
} as const;

/** COPY.md §5 — standing strings. */
export const STANDING = {
  privacyOneLiner:
    "We keep what you tell us so we can build a team with you. Nothing is sold, ever.",
  privacyLinkText: "What we keep and why",
  notFound: ["Nothing here. There is, however, ", "a fourth R", "."] as const,
  footerBrand: "The Fourth R",
  footerSub: "a manifesto in progress",
} as const;
