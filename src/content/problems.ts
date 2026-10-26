/**
 * The fourteen open problems. Rewritten for the redo from
 * `research/claims-vetting.md`: four groups by theme, stack vocabulary kept
 * out of names and one-liners (it may appear only in `hard`), every problem
 * carrying real, named prior art so a reader can check we did our homework.
 *
 * Ids are stable — they are stored in `signups.sub_pieces` and used as
 * `/first-question#id` anchors (and the atlas).
 */

export type GroupId = "understanding" | "teaching" | "reach" | "record";

export type PriorArt = { label: string; href: string };

export type Problem = {
  id: string;
  group: GroupId;
  name: string;
  oneLiner: string;
  hard: string;
  priorArt: PriorArt[];
};

export const GROUPS: { id: GroupId; name: string; line: string }[] = [
  {
    id: "understanding",
    name: "Understanding the learner",
    line: "Knowing what someone knows, without turning them into a score.",
  },
  {
    id: "teaching",
    name: "Teaching well with AI",
    line: "Tools that make people think harder, not less.",
  },
  {
    id: "reach",
    name: "Reaching every learner",
    line: "Where most learners actually are: cheap phones, many languages, no head start.",
  },
  {
    id: "record",
    name: "Trust and money",
    line: "What a learner can show for it, who keeps it, and who pays.",
  },
];

export const PROBLEMS: Problem[] = [
  {
    id: "tracing",
    group: "understanding",
    name: "Knowing what someone knows, without exams",
    oneLiner:
      "Estimate what a learner understands, and what to explore next, from everyday work instead of tests.",
    hard: "Standard knowledge-tracing models need pre-tagged questions and a fixed syllabus. Open-ended work is messy, AI help blurs whose understanding is being measured, and the model must be honest about its uncertainty — never a hidden score on a child.",
    priorArt: [
      {
        label: "Corbett & Anderson, Knowledge Tracing (1995)",
        href: "https://doi.org/10.1007/BF01099821",
      },
      {
        label: "Piech et al., Deep Knowledge Tracing (2015)",
        href: "https://arxiv.org/abs/1506.05908",
      },
    ],
  },
  {
    id: "evidence",
    group: "understanding",
    name: "Evidence of real understanding",
    oneLiner:
      "Tell understanding from outsourcing, and agree what knowing something well looks like — without bringing back the exam.",
    hard: "AI-text detectors are unreliable and biased against non-native writers, so detection is out. The alternatives — a record of the process, an oral defence, live questioning — cost teacher time and can be unfair. Rubrics must be reliable enough to trust and light enough to survive a real classroom.",
    priorArt: [
      {
        label:
          "Liang et al., GPT detectors are biased against non-native English writers (2023)",
        href: "https://arxiv.org/abs/2304.02819",
      },
      {
        label: "New York Performance Standards Consortium",
        href: "https://www.performanceassessment.org",
      },
    ],
  },
  {
    id: "map",
    group: "understanding",
    name: "A shared map of what connects to what",
    oneLiner:
      "An open, explorable map of ideas that a curious learner can wander — in more than one language.",
    hard: "Experts disagree about prerequisites, and they differ from learner to learner. A map built by machine is full of errors; a map built by hand doesn’t scale. Who maintains it, and how it stays right as knowledge changes, is unsolved.",
    priorArt: [
      {
        label: "Doignon & Falmagne, Knowledge Space Theory",
        href: "https://en.wikipedia.org/wiki/Knowledge_space",
      },
      { label: "Wikidata", href: "https://www.wikidata.org" },
    ],
  },
  {
    id: "tutor",
    group: "teaching",
    name: "Tutors that teach, not tell",
    oneLiner:
      "AI tutoring that asks, hints and lets a learner struggle productively, instead of handing over the answer.",
    hard: "Knowing when to push and when to help is the craft of the best teachers. Language models tend to over-explain and to agree with whoever they’re talking to. The pedagogy has to be tuned by age, subject and language, and judged by learning, not engagement.",
    priorArt: [
      {
        label:
          "Kestin et al., AI tutoring outperforms in-class active learning (2025)",
        href: "https://doi.org/10.1038/s41598-025-97652-6",
      },
      {
        label:
          "Bastani et al., Generative AI without guardrails can harm learning (2025)",
        href: "https://doi.org/10.1073/pnas.2422633122",
      },
    ],
  },
  {
    id: "tutor-eval",
    group: "teaching",
    name: "Testing tutors for harm",
    oneLiner:
      "Check, independently, whether an AI tutor is correct, safe, and building understanding rather than dependence.",
    hard: "Practice scores can rise while later unaided learning falls. Accuracy, bias, flattery and long-term effects need ongoing studies that no vendor controls — and the results have to be published, the negative ones included.",
    priorArt: [
      {
        label: "Bastani et al., PNAS (2025)",
        href: "https://doi.org/10.1073/pnas.2422633122",
      },
      {
        label: "OECD Digital Education Outlook 2026",
        href: "https://www.oecd.org/en/publications/2026/01/oecd-digital-education-outlook-2026_940e0dd8.html",
      },
    ],
  },
  {
    id: "teacher",
    group: "teaching",
    name: "The teacher’s changed day",
    oneLiner:
      "Make AI lighten a teacher’s work and sharpen their judgement — and find out whether teachers want it at all.",
    hard: "Education technology has a long record of adding work. Teachers need training, trust and a say in the design. How many learners one person can truly mentor, and what to hand to software, has to be tested in real classrooms with the people who work in them.",
    priorArt: [
      {
        label: "Wang et al., Tutor CoPilot (2024)",
        href: "https://arxiv.org/abs/2410.03017",
      },
      {
        label: "Big Picture Learning — the advisory model",
        href: "https://www.bigpicture.org",
      },
    ],
  },
  {
    id: "motivation",
    group: "teaching",
    name: "Motivation that doesn’t become ranking",
    oneLiner:
      "Keep learners wanting to go deeper without points, grades or leaderboards becoming the goal.",
    hard: "Visible progress motivates, but external rewards can crowd out interest — and the evidence is mixed by age and context. The real test is the learner who isn’t curious yet: what sustains their effort?",
    priorArt: [
      {
        label: "Ryan & Deci, Self-Determination Theory",
        href: "https://selfdeterminationtheory.org",
      },
    ],
  },
  {
    id: "access",
    group: "reach",
    name: "Working offline, on cheap phones",
    oneLiner:
      "Make it work on low-cost and shared devices and patchy connections — where most learners actually are.",
    hard: "Good AI tutoring wants fast networks and expensive compute; models small enough to run offline are weaker. The cost per learner has to fall far enough for public systems to pay it, and the design has to work for a child with no device of their own.",
    priorArt: [
      {
        label: "Kolibri, by Learning Equality",
        href: "https://learningequality.org/kolibri/",
      },
      { label: "DIKSHA", href: "https://diksha.gov.in" },
    ],
  },
  {
    id: "language",
    group: "reach",
    name: "Every language, not just English",
    oneLiner:
      "Teach and understand learners in their own languages and dialects, including where there is little data.",
    hard: "AI quality drops sharply in languages with little written text, and everyday speech mixes languages freely. Errors fall hardest on the learners already least served. Content and evaluation need native speakers and local data.",
    priorArt: [
      { label: "AI4Bharat", href: "https://ai4bharat.iitm.ac.in" },
      { label: "Bhashini", href: "https://bhashini.gov.in" },
    ],
  },
  {
    id: "equity",
    group: "reach",
    name: "Curiosity that leaves no one behind",
    oneLiner:
      "Make sure self-directed learning helps children without strong foundations or adult support — not just the already-advantaged.",
    hard: "Minimal-guidance teaching can widen gaps, and curiosity feeds on what you already know. Any design has to build foundations first, and measure who gains and who doesn’t.",
    priorArt: [
      {
        label:
          "Kirschner, Sweller & Clark, Why minimal guidance during instruction does not work (2006)",
        href: "https://doi.org/10.1207/s15326985ep4102_1",
      },
      {
        label: "Teaching at the Right Level",
        href: "https://www.teachingattherightlevel.org",
      },
    ],
  },
  {
    id: "safety",
    group: "reach",
    name: "Children’s safety, privacy and consent",
    oneLiner:
      "Protect minors from data misuse, unsafe content and manipulation, with consent a child and a parent can actually use.",
    hard: "Children can’t give meaningful consent, and parents differ in access and literacy. A record of how a child learns is rich enough to identify them. The rules differ by country, and the safeguards have to hold while the project is small, not just later.",
    priorArt: [
      {
        label: "UNICEF, Policy Guidance on AI for Children",
        href: "https://www.unicef.org/innocenti/reports/policy-guidance-ai-children",
      },
      {
        label: "UK ICO, the Children’s Code",
        href: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/",
      },
    ],
  },
  {
    id: "record",
    group: "record",
    name: "A record the learner keeps",
    oneLiner:
      "Let learners hold their own record, show it’s genuine, and share one claim at a time.",
    hard: "Proving whose work it is and deciding who holds the trace are one problem: a provable record nobody controls is surveillance; a controlled record nobody can trust is worthless. Custody is the hard part, not cryptography — lost keys, changing guardians, control passing to the learner at the right age.",
    priorArt: [
      {
        label: "W3C Verifiable Credentials 2.0",
        href: "https://www.w3.org/TR/vc-data-model-2.0/",
      },
      { label: "Solid", href: "https://solidproject.org" },
    ],
  },
  {
    id: "trust",
    group: "record",
    name: "A record the world trusts",
    oneLiner:
      "Make a learner-held record count for work and further study, without one gatekeeper deciding.",
    hard: "The technology to issue credentials exists; trust and use are the bottleneck. Employers rely on institutions they know. A new kind of record needs reputable people to vouch for it, a clear meaning, and a route to real opportunity — apprenticeship, contribution, work.",
    priorArt: [
      {
        label: "Open Badges 3.0, 1EdTech",
        href: "https://www.imsglobal.org/spec/ob/v3p0",
      },
      {
        label: "Digital Credentials Consortium",
        href: "https://digitalcredentials.mit.edu",
      },
    ],
  },
  {
    id: "funding",
    group: "record",
    name: "Funding that stays public and accountable",
    oneLiner:
      "Fund learning in the open, show what the money achieved, and resist capture and fake accounts.",
    hard: "Ledgers show where money went, not what it bought; outcomes need trusted checks. Small-donor funding has to withstand fake identities without surveilling anyone. Paying for results can distort what gets taught. And tutoring at scale has running costs someone must meet for decades.",
    priorArt: [
      {
        label: "Wikimedia Foundation fundraising reports",
        href: "https://meta.wikimedia.org/wiki/Fundraising",
      },
      {
        label: "Buterin, Hitzig & Weyl, A Flexible Design for Funding Public Goods (2019)",
        href: "https://arxiv.org/abs/1809.06421",
      },
    ],
  },
];

export const PROBLEM_IDS = PROBLEMS.map((p) => p.id);

export const problemsIn = (group: GroupId) =>
  PROBLEMS.filter((p) => p.group === group);
