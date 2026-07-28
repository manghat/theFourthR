/**
 * A quiet figure for beat 5: a learner's own question, and the regions that
 * light up as they follow it.
 *
 * Static inline SVG, `aria-hidden`, no motion — ticket 05 floated a
 * living-map texture as a possible second visual moment, and decision #28
 * requires the reading body to stay in document register. So this is a figure
 * in a document, not wallpaper: no canvas, no rAF, nothing to pause.
 *
 * Coordinates are hand-placed and deterministic — never randomised, or server
 * and client would render different graphs.
 */

const LIT: [number, number][] = [
  [60, 96],
  [152, 68],
  [246, 104],
  [336, 60],
  [432, 92],
  [548, 56],
];

/** two threads that open off the main one */
const BRANCHES: [number, number][][] = [
  [
    [246, 104],
    [304, 152],
  ],
  [
    [432, 92],
    [508, 140],
  ],
];

const DIM: [number, number][] = [
  [112, 150],
  [204, 28],
  [362, 146],
  [472, 26],
  [604, 122],
  [664, 62],
  [722, 142],
  [762, 88],
  [624, 18],
  [692, 106],
  [30, 42],
  [96, 18],
];

/* Kept sparse and non-crossing on purpose: these read as unlit territory the
   thread has not reached, not as a second graph competing with it. */
const DIM_EDGES: [number, number][][] = [
  [
    [604, 122],
    [664, 62],
  ],
  [
    [664, 62],
    [624, 18],
  ],
  [
    [664, 62],
    [692, 106],
  ],
  [
    [692, 106],
    [722, 142],
  ],
  [
    [692, 106],
    [762, 88],
  ],
  [
    [30, 42],
    [96, 18],
  ],
];

const line = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");

export function MapFigure() {
  return (
    <div className="figure breakout" aria-hidden="true">
      <svg viewBox="0 0 800 180" role="presentation" focusable="false">
        {/* the unlit territory */}
        {DIM_EDGES.map((edge, i) => (
          <path
            key={`de${i}`}
            d={line(edge)}
            stroke="#9fb0d0"
            strokeOpacity="0.16"
            strokeWidth="1"
            fill="none"
          />
        ))}
        {DIM.map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r="2.4" fill="#9fb0d0" fillOpacity="0.3" />
        ))}

        {/* the branches that open off the thread */}
        {BRANCHES.map((branch, i) => (
          <path
            key={`b${i}`}
            d={line(branch)}
            stroke="#f7c56b"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            fill="none"
          />
        ))}
        {BRANCHES.map((branch, i) => {
          const [x, y] = branch[1];
          return (
            <circle key={`bn${i}`} cx={x} cy={y} r="3.2" fill="#f7c56b" fillOpacity="0.4" />
          );
        })}

        {/* the thread the learner actually followed */}
        <path
          d={line(LIT)}
          stroke="#f7c56b"
          strokeOpacity="0.62"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        {LIT.map(([x, y], i) => (
          <g key={`l${i}`}>
            <circle cx={x} cy={y} r={i === 0 ? 13 : 9} fill="#f7c56b" fillOpacity="0.1" />
            <circle cx={x} cy={y} r={i === 0 ? 5.5 : 3.6} fill="#f7c56b" />
          </g>
        ))}
      </svg>
    </div>
  );
}
