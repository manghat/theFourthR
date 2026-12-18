import type { Metadata } from "next";
import Link from "next/link";

import { Atlas } from "@/components/Atlas";
import { Hero } from "@/components/Hero";
import { Clauses } from "@/components/Manifesto";
import { FQ } from "@/content/first-question";
import { CLAUSES, MANDATE, MANIFESTO_TITLE } from "@/content/manifesto";

export const metadata: Metadata = {
  title: "The manifesto",
  description: "Resist, reform, re-create, reimagine: why The Fourth R exists, in three clauses with their sources. A three-minute read.",
  alternates: { canonical: "/manifesto" },
};

/** The original argument, kept whole: `/` now leads with the build (DECISIONS.md #46). */
export default function ManifestoPage() {
  return (
    <main id="main">
      <Hero />
      <Clauses id="manifesto" label="The manifesto" title={MANIFESTO_TITLE} clauses={CLAUSES} />
      <section id="first" className="section" aria-labelledby="first-title">
        <div className="wrap">
          <header className="section-head">
            <p className="label" id="first-title">{MANDATE.label}</p>
          </header>
          <div className="mandate">
            <Link prefetch={false} href={FQ.path} className="mandate-text">
              <span className="mandate-name">{FQ.name}</span>
              <span className="mandate-tag">{FQ.tagline}</span>
              <span className="mandate-body">{MANDATE.body}</span>
              <span className="mandate-go">
                {MANDATE.link} <span aria-hidden="true">→</span>
              </span>
            </Link>
            <Atlas className="atlas-panel" />
          </div>
          <p className="mandate-later">{MANDATE.later}</p>
        </div>
      </section>
    </main>
  );
}
