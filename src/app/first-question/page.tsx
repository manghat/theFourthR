import type { Metadata } from "next";

import { Clauses, Principles, Unknown } from "@/components/Manifesto";
import { SignBlock } from "@/components/SignBlock";
import { FQ, FQ_CLAUSES, PRINCIPLES, PRINCIPLES_TITLE, UNKNOWN } from "@/content/first-question";
import { ASK } from "@/content/join";

export const metadata: Metadata = {
  title: `${FQ.name}: ${FQ.tagline}`,
  description: FQ.description,
  alternates: { canonical: FQ.path },
};

/** The first mandate: straight into learning, no institutions framing (DECISIONS.md #33). */
export default function FirstQuestionPage() {
  return (
    <main id="main">
      <section className="hero fq-hero" aria-labelledby="fq-title">
        <div className="wrap grid">
          <p className="label hero-label">{FQ.label}</p>
          <h1 id="fq-title" className="fq-name">
            {FQ.name}
          </h1>
          <p className="fq-tag">{FQ.tagline}</p>
          <div className="hero-copy fq-copy">
            <p className="lead">{FQ.lede}</p>
            <div className="hero-actions">
              <a href="#sign" className="btn btn-primary">
                {ASK.button} <span className="arrow" aria-hidden="true">→</span>
              </a>
              <span className="ask-inline">If you believe this and can help build it.</span>
            </div>
          </div>
        </div>
      </section>

      <Clauses id="why" label="Why we start here" clauses={FQ_CLAUSES} />
      <Principles numeral="IV" title={PRINCIPLES_TITLE} items={PRINCIPLES} />
      <Unknown
        label={UNKNOWN.label}
        hook={UNKNOWN.hook}
        link={UNKNOWN.link}
        after={
          <div className="unknown-ask">
            <p className="ask">
              {ASK.line}{" "}
              <a href="#sign" className="textlink">
                {ASK.link} <span aria-hidden="true">→</span>
              </a>
            </p>
            <p className="ask-sub">{ASK.skills}</p>
          </div>
        }
      />
      <SignBlock />
    </main>
  );
}
