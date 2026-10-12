import Link from "next/link";

import {
  CLAUSES,
  MANIFESTO_TITLE,
  NEXT,
  NOTES,
  PRINCIPLES,
  PRINCIPLES_TITLE,
  UNKNOWN,
} from "@/content/manifesto";
import { GROUPS, problemsIn } from "@/content/problems";
import { Inline } from "./Inline";

const ACCENT = ["Reimagine", "curiosity"];

function notesFor(paragraphs: string[]) {
  const ns = new Set<number>();
  for (const p of paragraphs) for (const m of p.matchAll(/\[(\d+)\]/g)) ns.add(Number(m[1]));
  return NOTES.filter((n) => ns.has(n.n));
}

export function Manifesto() {
  return (
    <>
      <section id="manifesto" className="section" aria-labelledby="manifesto-title">
        <div className="wrap">
          <header className="section-head">
            <p className="label">The manifesto</p>
            <h2 id="manifesto-title" className="h2">
              {MANIFESTO_TITLE}
            </h2>
          </header>

          <div className="clauses">
            {CLAUSES.map((clause) => {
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

      <section id="principles" className="section" aria-labelledby="principles-title">
        <div className="wrap">
          <header className="section-head">
            <p className="num" aria-hidden="true">V</p>
            <h2 id="principles-title" className="h2">
              {PRINCIPLES_TITLE}
            </h2>
          </header>
          <ol className="principles">
            {PRINCIPLES.map((p) => (
              <li key={p.lead} className="principle" data-reveal>
                <h3 className="lead-in">{p.lead}</h3>
                <p className="rest">{p.rest}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="unknown" className="section" aria-labelledby="unknown-title">
        <div className="wrap">
          <header className="section-head">
            <p className="num" aria-hidden="true">VI</p>
            <h2 id="unknown-title" className="h2">
              {UNKNOWN.title}
            </h2>
          </header>
          <div className="unknown-body">
            <p className="lead">{UNKNOWN.body}</p>
            <div className="problem-index">
              {GROUPS.map((group) => (
                <div key={group.id} className="pi-group" data-reveal>
                  <h3 className="label">{group.name}</h3>
                  <ol>
                    {problemsIn(group.id).map((p) => (
                      <li key={p.id}>
                        <Link prefetch={false} href={`/problems#${p.id}`}>
                          <span>{p.name}</span>
                          <span className="go" aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <p className="unknown-cta">
              <Link prefetch={false} href="/problems" className="textlink">
                {UNKNOWN.link} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section id="next" className="section" aria-labelledby="next-title">
        <div className="wrap">
          <header className="section-head">
            <p className="num" aria-hidden="true">VII</p>
            <h2 id="next-title" className="h2">
              {NEXT.title}
            </h2>
          </header>
          <ol className="steps">
            {NEXT.steps.map((s) => (
              <li key={s.lead} className="step" data-reveal>
                <p>
                  <span className="lead-in">{s.lead}</span> {s.rest}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
