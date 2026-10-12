import type { Metadata } from "next";
import Link from "next/link";

import { PageHead, SignBand } from "@/components/PageHead";
import { RosterList } from "@/components/RosterList";
import { ROSTER } from "@/content/roster";
import { SITE } from "@/content/site";
import { listRoster } from "@/db/queries";

export const metadata: Metadata = {
  title: "Who’s signed",
  description: "The public list of people who have signed The Fourth R. Opt-in, first names only.",
  alternates: { canonical: "/signed" },
};

export const revalidate = 60;

export default async function SignedPage() {
  const roster = await listRoster().catch(() => []);
  return (
    <main id="main">
      <PageHead label={ROSTER.eyebrow} title={ROSTER.h1} lead={ROSTER.standfirst} />
      <div className="wrap doc doc-grid">
        <div>
          {roster.length > 0 ? (
            <>
              <p className="label" style={{ marginBottom: "var(--s3)" }}>
                {ROSTER.count(roster.length)}
              </p>
              <RosterList entries={roster} />
            </>
          ) : (
            <p className="roster-empty">
              {ROSTER.empty}{" "}
              <Link prefetch={false} href="/#sign">{ROSTER.emptyCta}</Link>.
            </p>
          )}
          <p style={{ marginTop: "var(--s7)", color: "var(--ink-2)", fontSize: "var(--t-small)" }}>
            {ROSTER.removalLead}{" "}
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>{" "}
            {ROSTER.removalTail}
          </p>
        </div>
      </div>
      <SignBand text={`${ROSTER.foot} It takes a minute, and your name is only shown if you say so.`} />
    </main>
  );
}
