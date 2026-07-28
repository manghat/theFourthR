import type { Metadata } from "next";
import Link from "next/link";

import { Roster } from "@/components/Roster";
import { ROSTER } from "@/content/roster";
import { listRoster } from "@/db/queries";

export const metadata: Metadata = {
  title: ROSTER.h1,
  description:
    "The people who’ve signed The Fourth R and asked to be listed. First name, the piece they’re bringing, and where they are.",
  alternates: { canonical: "/signed" },
};

/** Re-read every 30s — new signers should appear without a redeploy. */
export const revalidate = 30;

export default async function SignedPage() {
  const entries = await listRoster().catch(() => []);

  return (
    <main id="main">
      <div className="column page-head">
        <p className="eyebrow">{ROSTER.eyebrow}</p>
        <h1 className="page-h1" id="roster-heading">
          {ROSTER.h1}
        </h1>
        <p className="standfirst">{ROSTER.standfirst}</p>
      </div>

      <div className="column">
        <Roster entries={entries} labelledBy="roster-heading" />
        {entries.length > 0 ? (
          <p className="caption">{ROSTER.caption}</p>
        ) : null}

        <p className="check-note" style={{ margin: "2.5rem 0 1rem" }}>
          {ROSTER.foot}{" "}
          <Link className="link" href="/#join">
            {ROSTER.footCta}
          </Link>
        </p>
        <p className="check-note" style={{ marginBottom: "4rem" }}>
          {ROSTER.removal}
        </p>
      </div>
    </main>
  );
}
