import { GROUPS, PROBLEMS, type GroupId } from "@/content/problems";

/**
 * The atlas: the fourteen problems drawn as a star chart around the first
 * question. Code-drawn (DESIGN.md: no stock imagery), server-rendered, and
 * interactive with CSS alone — hovering or focusing a star names it in the
 * caption via `:has()`. Each star links to its problem on /first-question.
 *
 * Positions are hand-placed on a 600 × 600 grid, one quadrant per group, so
 * the chart reads as four constellations around one centre.
 */

type Pt = readonly [number, number];

const POS: Record<string, Pt> = {
  tracing: [168, 152],
  evidence: [246, 92],
  map: [112, 240],
  tutor: [404, 108],
  "tutor-eval": [500, 150],
  teacher: [432, 218],
  motivation: [520, 262],
  access: [452, 404],
  language: [536, 352],
  equity: [392, 486],
  safety: [508, 500],
  record: [148, 400],
  trust: [216, 488],
  funding: [92, 506],
};

const CENTRE: Pt = [300, 300];

/** Links that mean something: each pair shares a dependency named in its `hard` text. */
const EDGES: [string, string][] = [
  ["tracing", "evidence"],
  ["tracing", "map"],
  ["evidence", "map"],
  ["tutor", "tutor-eval"],
  ["tutor", "teacher"],
  ["teacher", "motivation"],
  ["tutor-eval", "motivation"],
  ["access", "language"],
  ["access", "equity"],
  ["equity", "safety"],
  ["language", "safety"],
  ["record", "trust"],
  ["trust", "funding"],
  ["record", "funding"],
  // Across constellations: knowing the learner is what a tutor needs first
  ["tracing", "tutor"],
];

/** The centre reaches one star in each constellation. */
const SPOKES = ["tracing", "teacher", "access", "trust"];

const LABEL: Record<GroupId, { x: number; y: number; anchor: "start" | "end" }> = {
  understanding: { x: 24, y: 40, anchor: "start" },
  teaching: { x: 576, y: 40, anchor: "end" },
  reach: { x: 576, y: 572, anchor: "end" },
  record: { x: 24, y: 572, anchor: "start" },
};

export const PROBLEM_NUMBER = new Map(PROBLEMS.map((p, i) => [p.id, String(i + 1).padStart(2, "0")]));

const line = (a: Pt, b: Pt) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;

export function Atlas({
  hrefFor = (id) => `/first-question#${id}`,
  className = "",
}: {
  hrefFor?: (id: string) => string;
  className?: string;
}) {
  return (
    <figure className={`atlas ${className}`}>
      <svg
        viewBox="0 0 600 600"
        role="group"
        aria-label="A chart of the fourteen open problems, in four groups, around the first question"
      >
        <g className="atlas-grid" aria-hidden="true">
          <circle cx={CENTRE[0]} cy={CENTRE[1]} r="120" />
          <circle cx={CENTRE[0]} cy={CENTRE[1]} r="220" />
          <path d="M300 20 V580 M20 300 H580" />
        </g>

        <g className="atlas-spokes" aria-hidden="true">
          {SPOKES.map((id, i) => (
            <path key={id} d={line(CENTRE, POS[id]!)} pathLength={1} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </g>

        <g className="atlas-edges" aria-hidden="true">
          {EDGES.map(([a, b], i) => (
            <path
              key={`${a}-${b}`}
              d={line(POS[a]!, POS[b]!)}
              pathLength={1}
              data-a={a}
              data-b={b}
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}
        </g>

        <g className="atlas-labels" aria-hidden="true">
          {GROUPS.map((g) => {
            const l = LABEL[g.id];
            return (
              <text key={g.id} x={l.x} y={l.y} textAnchor={l.anchor} className={`atlas-label g-${g.id}`}>
                {g.name}
              </text>
            );
          })}
        </g>

        <g className="atlas-centre" aria-hidden="true">
          <circle cx={CENTRE[0]} cy={CENTRE[1]} r="34" />
          <text x={CENTRE[0]} y={CENTRE[1]} dy="0.36em" textAnchor="middle">
            ?
          </text>
        </g>

        {PROBLEMS.map((p, i) => {
          const [x, y] = POS[p.id]!;
          return (
            <a
              key={p.id}
              href={hrefFor(p.id)}
              className={`star star-${p.id} g-${p.group}`}
              aria-label={`${PROBLEM_NUMBER.get(p.id)}. ${p.name}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <circle className="star-halo" cx={x} cy={y} r="29" />
              <circle className="star-dot" cx={x} cy={y} r="19" />
              <text x={x} y={y} dy="0.36em" textAnchor="middle">
                {PROBLEM_NUMBER.get(p.id)}
              </text>
            </a>
          );
        })}
      </svg>

      <figcaption className="atlas-cap" aria-hidden="true">
        <span className="atlas-cap-idle">Fourteen open problems. Point at a star to read it.</span>
        {PROBLEMS.map((p) => (
          <span key={p.id} className={`atlas-cap-item cap-${p.id}`}>
            <span className="n">{PROBLEM_NUMBER.get(p.id)}</span> {p.name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
