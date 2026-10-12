import type { Metadata } from "next";

import { PageHead } from "@/components/PageHead";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "What we keep and why",
  description:
    "Plain-language data page for The Fourth R: everything we collect — including what you didn’t type — why, where it lives, and how to make us delete it.",
  alternates: { canonical: "/privacy" },
};

/**
 * Describes what the code actually does (src/app/api/sign, src/app/api/take,
 * src/lib/request-meta.ts). If the code changes, this page changes with it.
 * There is no legal entity yet; the legal review is CONTENT-GAPS.md #3.
 */
export default function PrivacyPage() {
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;
  return (
    <main id="main">
      <PageHead
        label="Your data"
        title="What we keep and why"
        lead="Plain language, no legalese. If anything here reads like it’s hiding something, tell us and we’ll fix it."
      />
      <div className="wrap doc doc-grid">
        <div>
          <h2>What you give us</h2>
          <p>When you sign: your name, your email address, the city if you add one, and which of the two boxes you ticked.</p>
          <p>
            When you take a problem: which one, what you wrote, the link if you gave one, and the time you said you can give. If you
            take one without signing, also your email and the name or handle you chose — which can be anything.
          </p>

          <h2>Who reads what you write</h2>
          <p>
            Signing and taking a problem are different on purpose. Your signature can be public, if you tick the box. What you
            write when you take a problem is private: only we read it, and none of it is ever published.
          </p>
          <p>
            <strong>An AI model reads those answers first</strong>, to sort and summarise them; a person decides who we contact.
            If you tick “I wrote this myself”, no AI reads it — a person does, start to finish. We’ll name the AI service on this
            page before we start reading, and we’ll only use one that doesn’t train on what you send.
          </p>

          <h2>What we collect without you typing it</h2>
          <p>
            Two things, named so you don’t have to guess: the <strong>referring page</strong> you came from, and any{" "}
            <strong><code>utm_</code> campaign tags</strong> in the link you followed. We keep them to learn which conversations
            the manifesto reached people in. They’re never sold, never joined to anything you do elsewhere, and never used to
            profile you.
          </p>
          <p>
            We count visits with Vercel Web Analytics, which is cookieless and aggregate. There is no cookie banner on this site
            because there are no cookies to consent to.
          </p>

          <h2>What we do with it</h2>
          <ul>
            <li>Send you one email to confirm you signed.</li>
            <li>Write to you when the first open prototype has work in it.</li>
            <li>Work out who to introduce to whom.</li>
          </ul>

          <h2>What we never do</h2>
          <ul>
            <li>Sell it, rent it, or hand it to anyone to market to you.</li>
            <li>Publish anything you didn’t tick a box for. Your email address is never published, in any circumstance.</li>
            <li>Send you a newsletter or a fundraising appeal you didn’t ask for.</li>
          </ul>

          <h2>The public list</h2>
          <p>
            Only if you tick the box: your first name and your city — and, if you also ticked “show what I’m working on” after
            taking a problem, that problem’s name. Never what you wrote. You can be removed at any time by asking.
          </p>

          <h2>Age</h2>
          <p>
            Signing is for people aged 16 and over. If you’re younger and signed anyway, or you’re a parent who’s found your
            child’s name here, email {mail} and we’ll delete it — no questions.
          </p>

          <h2>Where it lives</h2>
          <p>
            In a Postgres database run by Neon (Singapore region), on a site hosted by Vercel, with email sent through Resend.
            There is no legal entity behind this yet: {SITE.signer} holds this data personally and is accountable for it.
          </p>

          <h2>How long we keep it</h2>
          <p>Until you ask us to delete it, or until this effort ends — at which point the list is deleted, not handed on.</p>

          <h2>Your controls</h2>
          <ul>
            <li>Every email we send has a working one-click unsubscribe.</li>
            <li>Email {mail} to see, correct, delist or delete everything we hold about you. A person reads that address.</li>
          </ul>
          <p style={{ color: "var(--ink-2)", fontSize: "var(--t-small)", marginTop: "var(--s7)" }}>
            Written in the spirit of India’s Digital Personal Data Protection Act and the EU’s GDPR. Last updated October 2026.
          </p>
        </div>
      </div>
    </main>
  );
}
