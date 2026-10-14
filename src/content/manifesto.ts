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
  lede: "Resisting a broken institution is necessary. So is reforming it. The fourth R asks the question beneath both: what is the institution *for*? Then we build the answer, in the open, with the people it serves.",
  first: "We’re starting with how people learn.",
  ctaPrimary: "Sign the manifesto",
  ctaSecondary: "Read it first",
  /** 854 words incl. notes at ~230 wpm = 3.7 min (BUILD_NOTES.md). */
  readingTime: "a four-minute read",
} as const;

export const MANIFESTO_TITLE =
  "A manifesto for reimagining public institutions, starting with learning";

export const CLAUSES: Clause[] = [
  {
    id: "the-question",
    numeral: "I",
    title: "The question is shared",
    paragraphs: [
      "For more than two years, young people in Kenya, Nepal, India and beyond have taken to the streets over different grievances. Underneath them runs a common doubt: *can the institutions that shaped us still serve us?*[1]",
      "We take no side in those arguments. We want to work on the answer.",
    ],
  },
  {
    id: "the-ground",
    numeral: "II",
    title: "The ground is moving",
    paragraphs: [
      "At the same time, AI is changing what work asks of people. The International Labour Organization estimates that one job in four worldwide is in an occupation exposed to generative AI — and that the likeliest effect is that jobs are transformed rather than eliminated.[2]",
      "The same tool can help a student learn, or quietly stop them learning, depending on how it is built.[3] The institutions that teach us, certify us and fund our learning were designed for neither.",
    ],
  },
  {
    id: "the-fourth",
    numeral: "III",
    title: "Resisting and reforming are not enough",
    paragraphs: [
      "Resistance confronts an institution. Reform changes it from inside. Both are needed, and both are under way. Neither says what to build when the world the institution was made for has moved on.",
      "That is the work of the other two Rs. **Re-create**: build new systems alongside what already exists, and let people judge them by what they do. **Reimagine**: decide what those systems are *for* before building them. We take our name from the fourth because it shapes the third: nothing gets built better than the idea behind it.[5]",
    ],
  },
  {
    id: "learning-first",
    numeral: "IV",
    title: "We start with learning",
    paragraphs: [
      "Every other institution inherits what school made of us. And the ability AI makes most valuable — asking a better question than the one you were given — is the one a high-stakes exam rewards least.",
      "So reimagining starts with **curiosity**: learning that begins from the learner’s own question, on solid foundations, with teachers who have time to teach.",
      "Curiosity is not a substitute for those foundations. In rural India, more than half of children in Class 5 still cannot read a Class 2 text.[4] A system built on curiosity has to fix that first — and measure who gains.",
      "Education is the first institution we’re taking on. It won’t be the last.",
    ],
  },
];

export const PRINCIPLES_TITLE = "What we hold to";

export const PRINCIPLES: { lead: string; rest: string }[] = [
  {
    lead: "The learner’s question comes first.",
    rest: "On strong foundations, with teachers — never instead of them.",
  },
  {
    lead: "Both kinds of skill count.",
    rest: "What you can do on your own, and what you can do with the best tools. We assess both and don’t confuse them.",
  },
  {
    lead: "The record belongs to the learner.",
    rest: "And to a guardian while they’re young. Not to a school, and not to a company.",
  },
  {
    lead: "Money in the open.",
    rest: "Anyone can see where it went and what it achieved.",
  },
  {
    lead: "A public good.",
    rest: "Open source, funded by many so that no single funder controls it. Never for sale.",
  },
  {
    lead: "Non-partisan.",
    rest: "We build alongside schools and governments, not against anyone.",
  },
  {
    lead: "Tested in public.",
    rest: "We publish what fails along with what works.",
  },
];

export const UNKNOWN = {
  title: "What we don’t know yet",
  body: "We don’t have the blueprint, and we won’t pretend to. Between here and a learning system worth trusting are fourteen open problems — from tutors that teach instead of tell, to working offline on a cheap phone, in every language.",
  link: "Read the fourteen problems",
} as const;

export const NEXT = {
  title: "What happens when you sign",
  steps: [
    {
      lead: "Your name joins the list.",
      rest: "Publicly only if you tick the box — first name and city, never your email.",
    },
    {
      lead: "You can take a problem.",
      rest: "Privately: what you’ve done that’s closest to it, and what you’d try first. For now, a person reads every word.",
    },
    {
      lead: "We start small, in public.",
      rest: "One open prototype: a map of a single subject, with a tutor that asks rather than tells. We’ll write when there’s work to do. No newsletter, no fundraising pitch.",
    },
  ],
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
  {
    n: 5,
    text: "Resist, reform, re-create and reimagine are a theory of change used by organisers, credited to Spirit in Action and to Jodi Lasseter’s work with YES!. Re-create means building new systems; reimagine, conceiving them. In it the four are complementary: none outranks the others.",
    sources: [
      {
        label: "Grassroots Fund (Spirit in Action)",
        href: "https://grassrootsfund.org/node/30916",
      },
      {
        label: "Side With Love, January 2024",
        href: "https://www.sidewithlove.org/newsroom/2024/1/19/wk2",
      },
      {
        label: "Prism of Wisdom (Jodi Lasseter, YES!)",
        href: "https://prismofwisdom.substack.com/p/the-four-rs",
      },
    ],
  },
];

export const SIGNATURE = {
  writtenBy: "Written and signed",
  noOrg: "There’s no organisation behind this yet. For now, “we” is me. That’s what the list is for.",
} as const;
