/**
 * The manifesto — the authoritative source of every word on `/`.
 *
 * Rules this file is written under (DECISIONS.md, research/claims-vetting.md):
 *   - every factual sentence carries a numbered note with a dated source;
 *   - nothing partisan: no party, person, or institution is accused;
 *   - no overclaim vocabulary ("every child", "never", "obsolete", "solve");
 *   - no numbers that didn't come from a cited source.
 *
 * Inline markup is deliberately tiny: `*em*`, `**strong**`, and `[n]` for a
 * note reference. `renderInline` in components/Prose.tsx is the only parser.
 */

export type Note = {
  n: number;
  text: string;
  sources: { label: string; href: string }[];
};

export type Clause = {
  id: string;
  numeral: string;
  title: string;
  paragraphs: string[];
};

export const HERO = {
  ladder: ["Resist", "Reform", "Re-create", "Reimagine"] as const,
  lede: "The streets are doing the first two, and they should. The fourth is slower and harder: deciding what our institutions are *for*, then building it in the open, with the people they serve.",
  /** A first-time visitor knows nothing yet, so the hero never asks them to join (DECISIONS.md #34). */
  ctaPrimary: "See where we begin",
  ctaSecondary: "Read the manifesto",
  readingTime: "a three-minute read",
} as const;

export const MANIFESTO_TITLE = "A manifesto for reimagining public institutions";

export const CLAUSES: Clause[] = [
  {
    id: "the-question",
    numeral: "I",
    title: "The question is shared",
    paragraphs: [
      "In Kenya, in Nepal, in India, young people have filled the streets. The banners differ: a finance bill, a social-media ban, a leaked exam. The doubt beneath them is the same. *Can the institutions that raised us still carry us?*[1]",
      "We take no side in those arguments. We build alongside schools and governments, against no one. We would rather spend our years on the answer.",
    ],
  },
  {
    id: "the-ground",
    numeral: "II",
    title: "The ground is moving",
    paragraphs: [
      "AI is rewriting what work asks of people. One job in four worldwide sits in an occupation exposed to it, and most will change rather than vanish.[2]",
      "The schools that teach us, the exams that certify us and the money that pays for our learning were all made for the world before this one.",
    ],
  },
  {
    id: "the-fourth",
    numeral: "III",
    title: "Resisting and reforming are not enough",
    paragraphs: [
      "Resistance says no. Reform says better. Both are needed, and both are under way. Neither can say what to build once the world an institution was made for has gone.",
      "**Re-create** builds something new beside the old, and lets people judge it by what it does. **Reimagine** goes first. It asks what the thing is *for*, because nothing we build will be better than the idea behind it.",
    ],
  },
];

/** The hand-off from `/` to the first mandate (DECISIONS.md #33). */
export const MANDATE = {
  label: "Where we begin",
  body: "We begin where all of us began: learning. Every other institution inherits what school made of us.",
  link: "Read why we start here",
  later: "Health, justice, the way we govern ourselves: later, and only once the first is real.",
} as const;

export const NOTES: Note[] = [
  {
    n: 1,
    text: "Kenya, June 2024, over a finance bill; Nepal, September 2025, over a social-media ban; India, 2026, over a leaked medical-entrance exam and, from September, over the revision of electoral rolls. The triggers differ; analysts point to shared grievances — few opportunities, and institutions seen as unresponsive.",
    sources: [
      {
        label: "Al Jazeera, 16 June 2026",
        href: "https://www.aljazeera.com/news/2026/6/16/my-voice-is-being-heard-a-month-of-indias-cockroach-janta-party",
      },
      {
        label: "Al Jazeera, 25 September 2026",
        href: "https://www.aljazeera.com/news/2026/9/25/indias-cockroach-movement-demands-election-chiefs-resignation",
      },
      {
        label: "Council on Foreign Relations",
        href: "https://www.cfr.org/articles/how-global-gen-z-protests-have-shocked-and-transformed-governments",
      },
      {
        label: "Atlantic Council",
        href: "https://www.atlanticcouncil.org/blogs/new-atlanticist/gen-z-protests-have-spread-to-seven-countries-what-do-they-all-have-in-common",
      },
    ],
  },
  {
    n: 2,
    text: "ILO and NASK, May 2025: about 25% of global employment is in occupations potentially exposed to generative AI; transformation of jobs is the most likely effect. Exposure is not job loss.",
    sources: [
      {
        label: "ILO working paper",
        href: "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
      },
    ],
  },
  {
    n: 3,
    text: "In a field study of about 1,000 high-school students, unrestricted GPT-4 raised practice scores but lowered later unaided exam scores by 17% compared with students who never had it; a tutor designed to give hints, not answers, largely removed the harm. A 2025 Harvard trial found a carefully designed AI tutor beat an active-learning class. Both are small and early.",
    sources: [
      {
        label: "Bastani et al., PNAS 2025",
        href: "https://doi.org/10.1073/pnas.2422633122",
      },
      {
        label: "Kestin et al., Scientific Reports 2025",
        href: "https://doi.org/10.1038/s41598-025-97652-6",
      },
    ],
  },
  {
    n: 4,
    text: "ASER 2024 (Rural): 48.8% of children in Std V could read a Std II-level text — so 51.2% could not. ASER is run by ASER Centre, the research arm of Pratham.",
    sources: [
      {
        label: "ASER 2024 report",
        href: "https://asercentre.org/wp-content/uploads/2022/12/ASER_2024_Final-Report_13_2_24-1.pdf",
      },
    ],
  },
];

export const SIGNATURE = {
  writtenBy: "Written by",
  noOrg: "There’s no organisation behind this yet. For now, “we” is me. That’s what the list is for.",
} as const;
