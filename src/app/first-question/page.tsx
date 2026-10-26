import type { Metadata } from "next";

import { Atlas } from "@/components/Atlas";
import { Clauses, Principles } from "@/components/Manifesto";
import { ProblemsSection } from "@/components/ProblemsSection";
import { SignBlock } from "@/components/SignBlock";
import { FQ, FQ_CLAUSES, PRINCIPLES, PRINCIPLES_TITLE } from "@/content/first-question";
import { ASK } from "@/content/join";

export const metadata: Metadata = {
  title: `${FQ.name}: ${FQ.tagline}`,
  description: FQ.description,
  alternates: { canonical: FQ.path },
  openGraph: { title: `${FQ.name} — ${FQ.tagline}`, description: FQ.description, url: FQ.path },
  twitter: { title: `${FQ.name} — ${FQ.tagline}`, description: FQ.description },
};

/**
 * The first mandate, and the home of the fourteen problems (DECISIONS.md #33,
 * #42). It dives straight into learning: none of the institutions framing on `/`.
 */
export default function FirstQuestionPage() {
  return (
    <main id="main">
      <section className="fq-hero" aria-labelledby="fq-title">
        <div className="wrap fq-hero-grid">
          <div className="fq-hero-text">
            <p className="label">{FQ.label}</p>
            <h1 id="fq-title" className="fq-name">
              {FQ.name}
            </h1>
            <p className="fq-tag">{FQ.tagline}</p>
            <p className="lead fq-lede">{FQ.lede}</p>
            <div className="hero-actions">
              <a href="#sign" className="btn btn-primary">
                {ASK.button} <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="#problems" className="textlink">
                {FQ.seeProblems} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Atlas hrefFor={(id) => `#${id}`} className="atlas-hero" />
        </div>
      </section>

      <Clauses id="why" label="Why we start here" clauses={FQ_CLAUSES} />
      <ProblemsSection />
      <section className="section fq-ask" aria-label="The ask">
        <div className="wrap">
          <div className="fq-ask-inner">
            <p className="ask">
              {ASK.line}{" "}
              <a href="#sign" className="textlink">
                {ASK.link} <span aria-hidden="true">→</span>
              </a>
            </p>
            <p className="ask-sub">{ASK.skills}</p>
          </div>
        </div>
      </section>
      <Principles numeral="IV" title={PRINCIPLES_TITLE} items={PRINCIPLES} />
      <SignBlock />
    </main>
  );
}
