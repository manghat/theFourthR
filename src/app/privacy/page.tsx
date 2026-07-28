import type { Metadata } from "next";

import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "What we keep and why",
  description:
    "Plain-language data page for The Fourth R: everything we collect, including the things you didn’t type.",
  alternates: { canonical: "/privacy" },
};

/**
 * COPY.md §8. Ticket 10 owns the final entity/legal review; the words here are
 * the honest description of what the code actually does.
 *
 * The "what you didn't type" section is not optional. Collecting referrer and
 * UTM silently, on a site whose second pillar is consent-governed data, would
 * be the single most quotable hypocrisy available to a critic.
 */
export default function PrivacyPage() {
  return (
    <main id="main">
      <div className="column page-head">
        <p className="eyebrow">Data</p>
        <h1 className="page-h1">What we keep and why</h1>
        <p className="standfirst">
          Plain language, no legalese. If anything here reads like it’s hiding
          something, tell us and we’ll fix it.
        </p>
      </div>

      <div className="column prose" style={{ paddingBottom: "5rem" }}>
        <h2>What you give us</h2>
        <p>When you sign, we keep exactly what the form asked for:</p>
        <ul>
          <li>Your name and email address.</li>
          <li>
            The piece or pieces you picked, and — if you chose one — the specific
            problem you said was yours.
          </li>
          <li>
            Anything you typed into “what would you bring”, “show us your work”,
            and “where you are”.
          </li>
          <li>
            Whether you ticked the funding box, the public-list box, and the
            consent box.
          </li>
        </ul>

        <h2>What we collect without you typing it</h2>
        <p>
          Two things arrive with your signup that you didn’t enter, and we’d
          rather name them than have you find them:
        </p>
        <ul>
          <li>
            <strong>The referrer</strong> — the page you were on when you
            clicked through to us.
          </li>
          <li>
            <strong>Campaign tags</strong> — the <code>utm_*</code> parameters in
            the link you followed, if it had any.
          </li>
        </ul>
        <p>
          We keep them for one reason: to know which rooms this actually reached
          people in, so we can spend our time where it works. They are never
          sold, never joined to anything you do elsewhere, and never used to
          build a profile of you.
        </p>
        <p>
          Page traffic is measured with Vercel Web Analytics, which is
          cookieless and aggregate. There is no cookie banner on this site
          because there are no cookies to consent to — no advertising pixels, no
          cross-site trackers, no session recording.
        </p>

        <h2>What we do with it</h2>
        <ul>
          <li>Send you one confirmation email when you sign.</li>
          <li>
            Email you when the first build is far enough along to join. That is
            the whole plan — no newsletter, no drip sequence.
          </li>
          <li>
            Work out who to introduce to whom, and which problems have people on
            them.
          </li>
        </ul>

        <h2>What we never do</h2>
        <ul>
          <li>Sell it. Ever. To anyone.</li>
          <li>
            Publish anything you didn’t explicitly tick a box for. Your email
            address is never published, in any circumstance.
          </li>
          <li>Send you anything you didn’t agree to receive.</li>
        </ul>

        <h2>The public list</h2>
        <p>
          The list at <a href="/signed">who’s signed</a> is opt-in. If you ticked
          that box, it shows your first name, the piece you’re bringing, and the
          city you gave — nothing more. Untick it, or ask us later, and you’re
          off it.
        </p>

        <h2>Where it lives</h2>
        <p>
          Your record sits in a Postgres database hosted by Neon, on
          infrastructure operated by Vercel. Confirmation email is sent through
          Resend. Those three companies process this data on our behalf and do
          nothing else with it.
        </p>
        <p className="muted">
          There is no legal entity behind this yet — {SITE.signer} holds this
          data personally and is accountable for it. When there is an entity,
          this page will say so and you’ll be told.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Until you ask us to delete it, or until this effort ends — at which
          point the list is deleted, not handed on.
        </p>

        <h2>Your controls</h2>
        <ul>
          <li>Every email has a working unsubscribe link. One click, done.</li>
          <li>
            Email{" "}
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> to
            see everything we hold on you, correct it, take yourself off the
            public list, or have the whole record deleted. A person reads that
            address.
          </li>
        </ul>
      </div>
    </main>
  );
}
