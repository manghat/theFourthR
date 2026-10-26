import Link from "next/link";

import { PROBLEMS_INTRO } from "@/content/first-question";
import { GROUPS, problemsIn } from "@/content/problems";
import { OTHER } from "@/content/take";
import { PROBLEM_NUMBER } from "./Atlas";
import { Inline } from "./Inline";
import { ProblemsControls } from "./ProblemsControls";

/**
 * The fourteen, in full, on /first-question (they used to live on /problems).
 * Every problem is a native <details>: readable as a scannable index when
 * closed, the whole argument when open, and fully usable without JavaScript.
 * `ProblemsControls` only adds conveniences: open-on-#hash, open/close all,
 * and the rail's "you are here".
 */
export function ProblemsSection() {
  return (
    <section id="problems" className="section fq-problems" aria-labelledby="problems-title">
      <div className="wrap">
        <header className="section-head">
          <p className="label">{PROBLEMS_INTRO.label}</p>
          <h2 id="problems-title" className="h2 hook">
            <Inline text={PROBLEMS_INTRO.hook} />
          </h2>
        </header>

        <div className="pb-layout">
          <aside className="pb-rail" aria-label="The four groups">
            <p className="pb-rail-lead">{PROBLEMS_INTRO.lead}</p>
            <nav className="pb-nav">
              <ol>
                {GROUPS.map((g, i) => (
                  <li key={g.id}>
                    <a href={`#g-${g.id}`} data-group={g.id}>
                      <span className="pb-nav-i" aria-hidden="true">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="pb-nav-name">{g.name}</span>
                      <span className="pb-nav-count">{problemsIn(g.id).length}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <ProblemsControls />
          </aside>

          <div className="pb-groups">
            {GROUPS.map((g, i) => (
              <section key={g.id} id={`g-${g.id}`} className="pb-group" aria-labelledby={`g-${g.id}-t`}>
                <header className="pb-group-head">
                  <span className="pb-group-i" aria-hidden="true">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <h3 id={`g-${g.id}-t`}>{g.name}</h3>
                  <p>{g.line}</p>
                </header>
                <ol className="pb-list">
                  {problemsIn(g.id).map((p) => (
                    <li key={p.id}>
                      <details id={p.id} className="pb">
                        <summary>
                          <span className="pb-n" aria-hidden="true">
                            {PROBLEM_NUMBER.get(p.id)}
                          </span>
                          <span className="pb-head">
                            <span className="pb-name">{p.name}</span>
                            <span className="pb-one">{p.oneLiner}</span>
                          </span>
                          <span className="pb-toggle" aria-hidden="true" />
                        </summary>
                        <div className="pb-body">
                          <div className="pb-hard">
                            <p className="label">What makes it hard</p>
                            <p>{p.hard}</p>
                          </div>
                          <div className="pb-art">
                            <p className="label">Start where others stopped</p>
                            <ul>
                              {p.priorArt.map((a) => (
                                <li key={a.href}>
                                  <a href={a.href} rel="noopener" target="_blank">
                                    {a.label}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="pb-act">
                            <Link prefetch={false} href={`/problems/take?p=${p.id}`} className="btn btn-primary btn-small">
                              I can help with this<span className="sr-only">: {p.name}</span>{" "}
                              <span className="arrow" aria-hidden="true">→</span>
                            </Link>
                            <a href={`#${p.id}`} className="pb-permalink">
                              Link to this problem
                            </a>
                          </div>
                        </div>
                      </details>
                    </li>
                  ))}
                </ol>
              </section>
            ))}

            <aside className="pb-missing" aria-labelledby="pb-missing-t">
              <span className="pb-missing-n" aria-hidden="true">
                15?
              </span>
              <div>
                <h3 id="pb-missing-t">{PROBLEMS_INTRO.missing.title}</h3>
                <p>{PROBLEMS_INTRO.missing.body}</p>
              </div>
              <Link prefetch={false} href={`/problems/take?p=${OTHER.id}`} className="btn btn-ghost btn-small">
                {PROBLEMS_INTRO.missing.cta} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
