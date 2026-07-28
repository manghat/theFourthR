import type { Metadata } from "next";
import Link from "next/link";

import { PROBLEMS, PROBLEM_SECTIONS } from "@/content/problems";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "The problems we can’t solve alone",
  description:
    "Fourteen open problems between here and a learning system built on curiosity. No architecture is committed — these are the questions, not the answers.",
  alternates: { canonical: "/problems" },
};

/**
 * COPY.md §3. Server-rendered and fully expanded — every word here is meant to
 * be indexed, deep-linked and argued with, so nothing hides behind a toggle.
 */
export default function ProblemsPage() {
  return (
    <main id="main">
      <div className="column-wide page-head">
        <p className="eyebrow">Fourteen open problems</p>
        <h1 className="page-h1">The problems we can’t solve alone</h1>
        <p className="standfirst">
          Fourteen open problems between here and a learning system built on
          curiosity. No architecture is committed — these are the questions, not
          the answers. If one of them is yours,{" "}
          <Link className="link" href="/#join">
            say so
          </Link>
          .
        </p>
      </div>

      <div className="column-wide">
        {PROBLEM_SECTIONS.map((section) => (
          <section key={section.piece}>
            <h2 className="section-title">{section.title}</h2>

            {section.groups.map((group) => (
              <div key={group}>
                <h3 className="group-title">{group}</h3>
                <div className="problem-grid">
                  {PROBLEMS.filter(
                    (p) => p.piece === section.piece && p.group === group,
                  ).map((problem) => {
                    const number = PROBLEMS.indexOf(problem) + 1;
                    return (
                      <article
                        className="problem-entry"
                        id={problem.id}
                        key={problem.id}
                      >
                        <span className="problem-num">
                          {String(number).padStart(2, "0")}
                        </span>
                        <h3>
                          <span>{problem.name}</span>
                          <a
                            className="anchor"
                            href={`#${problem.id}`}
                            aria-label={`Link to ${problem.name}`}
                          >
                            #{problem.id}
                          </a>
                        </h3>
                        <p className="problem-lede">{problem.oneLiner}</p>
                        <p className="problem-hard">
                          <em>What makes it hard:</em> {problem.hard}
                        </p>
                        <p className="tag">{problem.tag}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}

        <p
          className="check-note"
          style={{ margin: "clamp(3rem,8vh,4.5rem) 0 4rem" }}
        >
          Each of these has a page in the open{" "}
          <a className="link" href={SITE.repoUrl} rel="noreferrer">
            work repo
          </a>
          . Arguments welcome there.
        </p>
      </div>
    </main>
  );
}
