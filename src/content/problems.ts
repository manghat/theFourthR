/**
 * The fourteen open problems. Verbatim from COPY.md §3.
 *
 * These do double duty: the `/problems` page renders all fourteen with stable
 * anchors, and the join panel’s second tier renders them as selectable
 * sub-pieces (8 under `build`, 6 under `teach`).
 */

export type PieceId = "teach" | "build" | "tell" | "fund" | "else";

export type Problem = {
  /** Stable anchor + the value persisted in `signups.sub_pieces`. */
  id: string;
  /** Which piece’s second tier this belongs to. */
  piece: Extract<PieceId, "build" | "teach">;
  /** Sub-heading it sits under, from COPY.md §3. */
  group: string;
  name: string;
  oneLiner: string;
  hard: string;
  tag: string;
};

export const PROBLEMS: Problem[] = [
  // ---- Build it — the frontier problems ------------------------------------
  {
    id: "tracing",
    piece: "build",
    group: "Learning intelligence",
    name: "Knowledge tracing without tests",
    oneLiner:
      "Infer what a learner actually knows, and what’s next, from messy self-directed activity — no exams, no fixed syllabus.",
    hard: "Model per-learner mastery over a concept graph from unstructured activity — no item bank, no pre-tagged skills. DKT/BKT successors that work with no test, and stay honest when a machine assisted the work.",
    tag: "knowledge tracing · ML",
  },
  {
    id: "proof",
    piece: "build",
    group: "Learning intelligence",
    name: "Proof of real learning in the AI era",
    oneLiner:
      "Tell genuine understanding from “the model did it” — and assess the new skill of directing AI toward an outcome.",
    hard: "Capture the process — drafts, prompts, reasoning traces — and score how well the learner directed the machine, not just the artifact. Detect ghost-written work. Assessment without a test, with AI in the loop.",
    tag: "provenance · evals",
  },
  {
    id: "graph",
    piece: "build",
    group: "Learning intelligence",
    name: "The knowledge graph itself",
    oneLiner:
      "Build and maintain a navigable graph of concepts and skills with real prerequisite structure — at planetary scale.",
    hard: "Extract and curate concept/skill nodes and their prerequisite and adjacency edges from open corpora; keep it live and correct as knowledge grows; make “what lights up next” computable and renderable for a wandering learner.",
    tag: "graphs · knowledge extraction",
  },
  {
    id: "identity",
    piece: "build",
    group: "Ownership & identity",
    name: "Identity and key recovery for kids",
    oneLiner:
      "Learner-owned data with guardian custody, recovery, and consent a 10-year-old and their parent can actually use.",
    hard: "The hard part is custody and UX, not the cryptography: guardian-gated access, family recovery nobody loses, control that graduates to the learner as they age — with no company holding a master key.",
    tag: "identity · key recovery · UX",
  },
  {
    id: "disclosure",
    piece: "build",
    group: "Ownership & identity",
    name: "Selective disclosure",
    oneLiner:
      "Prove “I learned/built X” to an employer without handing over your whole record.",
    hard: "Minimal, verifiable claims drawn from a learner-owned trajectory — reveal exactly one competency, provably, and keep the rest private. Privacy-preserving proofs a non-expert can actually trigger.",
    tag: "privacy-preserving proofs",
  },
  {
    id: "coldstart",
    piece: "build",
    group: "Trust & money",
    name: "The credential cold-start",
    oneLiner:
      "Make a self-issued, learner-owned record that employers and peers actually trust.",
    hard: "The chicken-and-egg no digital credential has cracked: why rely on it before anyone else does? Attestation networks, reputation staking, provenance of authorship — what bootstraps real-world trust with no accreditor in the middle?",
    tag: "reputation · attestation",
  },
  {
    id: "tracing-money",
    piece: "build",
    group: "Trust & money",
    name: "Dollar-level fund tracing",
    oneLiner:
      "Pooled donation → the specific learning it bought, past the “grant-wallet” gap.",
    hard: "The hard part is the milestone oracle: who or what attests that an outcome happened, without becoming a new gatekeeper? Traceable to end-use, private for minors, cheap at scale.",
    tag: "fund accounting · attestation",
  },
  {
    id: "funding",
    piece: "build",
    group: "Trust & money",
    name: "Capture- and Sybil-resistant funding",
    oneLiner:
      "Community-directed funding that survives fake identities and gaming, at Wikimedia scale.",
    hard: "Proof-of-personhood without surveillance; measuring impact well enough to reward it retroactively; a treasury design that stays perpetual and un-capturable.",
    tag: "mechanism design · anti-Sybil",
  },

  // ---- Teach & design — the learning-design pieces --------------------------
  {
    id: "map-design",
    piece: "teach",
    group: "The territory",
    name: "Designing the map",
    oneLiner:
      "Turn a domain into an explorable territory a curious learner can actually wander.",
    hard: "What are the regions and how do they connect? What makes two things “adjacent,” how granular is a node, what does “a thread” look like? Curriculum design reimagined as cartography — the substrate the whole model rides on.",
    tag: "curriculum · cartography",
  },
  {
    id: "depth-bar",
    piece: "teach",
    group: "The territory",
    name: "What counts as depth",
    oneLiner:
      "Define what “really knowing it” looks like — the evidence that lights a region.",
    hard: "The rubric problem: what artifact, defense, or Socratic exchange proves genuine mastery without re-importing the exam? Where learning-science expertise pours in.",
    tag: "assessment design",
  },
  {
    id: "socratic",
    piece: "teach",
    group: "The experience",
    name: "The Socratic layer",
    oneLiner:
      "Design the questions that deepen understanding and catch hollow “the-AI-did-it” learning.",
    hard: "Dialogue design for the Socratic mirror — when to push, when to hint, how to surface what a learner skipped. The pedagogy the tutor actually runs on.",
    tag: "pedagogy · dialogue",
  },
  {
    id: "incentives",
    piece: "teach",
    group: "The experience",
    name: "Incentives that don’t become exams",
    oneLiner:
      "Design what makes a learner want to go deeper — without ranking them against each other.",
    hard: "Motivation design: visible progress, real-world consequence, Illich-style skill exchange — pulls that ignite curiosity without smuggling extrinsic ranking back in.",
    tag: "motivation design",
  },
  {
    id: "mentor",
    piece: "teach",
    group: "The human & the world",
    name: "The mentor, reimagined",
    oneLiner:
      "Reimagine the teacher’s day when grading and crowd control are gone.",
    hard: "What does great mentoring look like at scale — spotting a thin map, modeling what deep looks like, provoking better questions — and how many learners can one human truly hold?",
    tag: "mentoring · practice",
  },
  {
    id: "consequence",
    piece: "teach",
    group: "The human & the world",
    name: "Real-world consequence",
    oneLiner:
      "Connect learning to real outcomes — projects, contribution, a place in the world.",
    hard: "How does a trajectory produce genuine social, economic, and cultural relevance — not just a portfolio? Apprenticeship, contribution, the bridge to dignified work in an AI world.",
    tag: "apprenticeship · outcomes",
  },
];

export const PROBLEM_IDS = PROBLEMS.map((p) => p.id);

export function problemsFor(piece: "build" | "teach"): Problem[] {
  return PROBLEMS.filter((p) => p.piece === piece);
}

/** COPY.md §3 — the two top-level sections of the `/problems` page. */
export const PROBLEM_SECTIONS: {
  piece: "build" | "teach";
  title: string;
  groups: string[];
}[] = [
  {
    piece: "build",
    title: "Build it — the frontier problems",
    groups: ["Learning intelligence", "Ownership & identity", "Trust & money"],
  },
  {
    piece: "teach",
    title: "Teach & design — the learning-design pieces",
    groups: ["The territory", "The experience", "The human & the world"],
  },
];
