import { NOTES, type Clause } from "@/content/manifesto";
import { Inline } from "./Inline";

const ACCENT = ["Reimagine", "curiosity"];

function notesFor(paragraphs: string[]) {
  const ns = new Set<number>();
  for (const p of paragraphs) for (const m of p.matchAll(/\[(\d+)\]/g)) ns.add(Number(m[1]));
  return NOTES.filter((n) => ns.has(n.n));
}

/** Numbered clauses with their sources in the margin. Used by `/` and `/first-question`. */
export function Clauses({
  id,
  label,
  title,
  clauses,
}: {
  id: string;
  label: string;
  title?: string;
  clauses: Clause[];
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section-head">
          <p className="label" id={title ? undefined : `${id}-title`}>{label}</p>
          {title ? (
            <h2 id={`${id}-title`} className="h2">
              {title}
            </h2>
          ) : null}
        </header>

          <div className="clauses">
            {clauses.map((clause) => {
              const notes = notesFor(clause.paragraphs);
              return (
                <article key={clause.id} id={clause.id} className="clause" aria-labelledby={`${clause.id}-t`}>
                  <p className="clause-num" aria-hidden="true">
                    <a href={`#${clause.id}`} tabIndex={-1}>
                      {clause.numeral}
                    </a>
                  </p>
                  <h3 id={`${clause.id}-t`} className="clause-title">
                    <span className="sr-only">{clause.numeral}. </span>
                    {clause.title}
                  </h3>
                  <div className="clause-body">
                    {clause.paragraphs.map((p, i) => (
                      <p key={i}>
                        <Inline text={p} accent={ACCENT} />
                      </p>
                    ))}
                  </div>
                  {notes.length > 0 ? (
                    <ol className="notes" aria-label={`Sources for ${clause.title}`}>
                      {notes.map((note) => (
                        <li key={note.n} id={`note-${note.n}`} className="note">
                          <span className="note-n">
                            <a href={`#ref-${note.n}`} aria-label={`Back to note ${note.n} in the text`}>
                              {note.n}
                            </a>
                          </span>
                          <span>
                            {note.text}
                            <span className="note-src">
                              {note.sources.map((s) => (
                                <a key={s.href} href={s.href} rel="noopener" target="_blank">
                                  {s.label}
                                  <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                              ))}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>
  );
}

export function Principles({
  numeral,
  title,
  items,
}: {
  numeral: string;
  title: string;
  items: { lead: string; rest: string }[];
}) {
  return (
    <section id="principles" className="section" aria-labelledby="principles-title">
      <div className="wrap">
        <header className="section-head">
          <p className="num" aria-hidden="true">{numeral}</p>
          <h2 id="principles-title" className="h2">
            {title}
          </h2>
        </header>
        <ol className="principles">
          {items.map((p) => (
            <li key={p.lead} className="principle" data-reveal>
              <h3 className="lead-in">{p.lead}</h3>
              <p className="rest">{p.rest}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
