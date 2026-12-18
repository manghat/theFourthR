import type { Metadata } from "next";

import { Atlas } from "@/components/Atlas";
import {
  BuildArchitecture,
  BuildContribute,
  BuildDemo,
  BuildRoadmap,
  BuildSpec,
  BuildTenets,
  BuildWhy,
} from "@/components/Build";
import { ProblemsSection } from "@/components/ProblemsSection";
import { SignBlock } from "@/components/SignBlock";
import { BUILD, BUILD_HERO } from "@/content/build";
import { FQ } from "@/content/first-question";
import { ASK } from "@/content/join";
import "./build.css";

/** The repo bar's numbers are cached for an hour (lib/github.ts). */
export const revalidate = 3600;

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
 * Since #47 it leads with the first build, the open-source tutor, shown working.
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
            <p className="fq-build">{FQ.buildLine}</p>
            <div className="hero-actions">
              <a href="#demo" className="btn btn-primary">
                {BUILD_HERO.ctaPrimary} <span aria-hidden="true">↓</span>
              </a>
              <a href={BUILD.repoUrl} className="btn btn-ghost">
                {BUILD_HERO.ctaSecondary} <span aria-hidden="true">↗</span>
              </a>
              <a href="#problems" className="textlink">
                {FQ.seeProblems} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Atlas hrefFor={(id) => `#${id}`} className="atlas-hero" />
        </div>
      </section>

      <div className="pm">
        <BuildSpec />
        <BuildWhy />
        <BuildDemo />
        <BuildTenets />
        <BuildArchitecture />
        <BuildRoadmap />
      </div>
      <ProblemsSection />
      <div className="pm">
        <BuildContribute />
      </div>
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
      <SignBlock />
    </main>
  );
}
