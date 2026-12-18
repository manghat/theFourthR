import Link from "next/link";

import { Atlas } from "@/components/Atlas";
import { Hero } from "@/components/Hero";
import { Clauses } from "@/components/Manifesto";
import { RosterList } from "@/components/RosterList";
import { SignBlock } from "@/components/SignBlock";
import { listRoster } from "@/db/queries";
import { FQ } from "@/content/first-question";
import { CLAUSES, MANDATE, MANIFESTO_TITLE } from "@/content/manifesto";
import { SITE } from "@/content/site";

/** The roster preview is real data; refresh it every minute. */
export const revalidate = 60;

export default async function Home() {
  const roster = await listRoster(6).catch(() => []);

  // A work by a named person — not an Organization: there is no entity yet,
  // and the page says so.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: SITE.title,
    headline: MANIFESTO_TITLE,
    description: SITE.description,
    url: SITE.url,
    inLanguage: "en",
    dateCreated: "2026-10",
    author: { "@type": "Person", name: SITE.signer, homeLocation: { "@type": "Place", name: SITE.city }, email: SITE.contactEmail },
  };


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
      <SignBlock />
      {roster.length > 0 ? (
        <section className="section" aria-labelledby="signed-title" style={{ paddingTop: "var(--section)" }}>
          <div className="wrap">
            <header className="section-head">
              <p className="label">The list</p>
              <h2 id="signed-title" className="h2">
                Taking part so far
              </h2>
            </header>
            <RosterList entries={roster} />
            <p style={{ marginTop: "var(--s5)" }}>
              <Link prefetch={false} href="/signed" className="textlink">
                Everyone who’s in <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
