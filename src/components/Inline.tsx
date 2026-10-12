import { Fragment, type ReactNode } from "react";

/**
 * The only parser for content strings: `**strong**`, `*em*`, and `[n]` note
 * references. Anything else is literal text — no HTML, ever.
 */
const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[\d+\])/g;

export function Inline({
  text,
  accent = [],
  noteHref = (n) => `#note-${n}`,
}: {
  text: string;
  /** Words that, when strong, take the accent (e.g. "Reimagine"). */
  accent?: string[];
  noteHref?: (n: number) => string;
}): ReactNode {
  const parts = text.split(TOKEN).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**")) {
      const inner = part.slice(2, -2);
      return accent.includes(inner) ? (
        <strong key={i} className="accent">
          {inner}
        </strong>
      ) : (
        <strong key={i}>{inner}</strong>
      );
    }
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    const ref = /^\[(\d+)\]$/.exec(part);
    if (ref) {
      const n = Number(ref[1]);
      return (
        <a
          key={i}
          id={`ref-${n}`}
          className="ref"
          href={noteHref(n)}
          aria-label={`Note ${n}`}
        >
          {n}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
