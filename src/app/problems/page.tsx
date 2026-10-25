import type { Metadata } from "next";

import Link from "next/link";

import { PageHead, SignBand } from "@/components/PageHead";
import { GROUPS, PROBLEMS, problemsIn } from "@/content/problems";

export const metadata: Metadata = {
  title: "The fourteen open problems",
  description:
    "Fourteen open problems between here and a learning system worth trusting — from AI tutors that teach rather than tell, to working offline in every language. No architecture committed.",
  alternates: { canonical: "/problems" },
};

const number = new Map(PROBLEMS.map((p, i) => [p.id, String(i + 1).padStart(2, "0")]));

export default function ProblemsPage() {
  return (
    <main id="main">
      <PageHead
        label="Open problems"
        title="What we don’t know yet"
        lead="Fourteen problems between here and a learning system worth trusting. No architecture is committed — these are the questions, not the answers. Each names the work others have already done, so you can start where they stopped. If you can help with one, say how. That part is private."
      />
      <div className="wrap">
        {GROUPS.map((g) => (
          <section key={g.id} className="prob-group" aria-labelledby={`g-${g.id}`}>
            <header className="prob-group-head">
              <h2 id={`g-${g.id}`}>{g.name}</h2>
              <p>{g.line}</p>
            </header>
            <ol className="prob-list">
              {problemsIn(g.id).map((p) => (
                <li key={p.id} id={p.id} className="prob">
                  <span className="pid" aria-hidden="true">
                    {number.get(p.id)}
                  </span>
                  <h3>
                    <a href={`#${p.id}`}>{p.name}</a>
                  </h3>
                  <p className="one">{p.oneLiner}</p>
                  <p className="hard">
                    <b>What makes it hard</b>
                    {p.hard}
                  </p>
                  <ul className="art" aria-label="Prior art">
                    {p.priorArt.map((a) => (
                      <li key={a.href}>
                        <a href={a.href} rel="noopener" target="_blank">
                          {a.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <Link prefetch={false} href={`/problems/take?p=${p.id}`} className="take-link">
                    Help with this one<span className="sr-only">: {p.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <SignBand
        text="Your best skills, put to use beyond just making money. Add your name to The Fourth R, publicly if you choose, or just tell us privately how you’d help. Do either, or both."
        secondary={{ href: "/problems/take", label: "Say how you’d help" }}
      />
    </main>
  );
}
