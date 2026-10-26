"use client";

import { useCallback, useState } from "react";

import { ASK, SIGN } from "@/content/join";
import { SIGNATURE } from "@/content/manifesto";
import { SITE } from "@/content/site";

import { JoinForm } from "./JoinForm";

function today() {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
}

/**
 * The join block on `/` and `/first-question`: the ask and the author's line
 * on one side, the one form on the other (DECISIONS.md #44). Your line fills
 * in beside the author's as you type your name.
 */
export function SignBlock() {
  const [preview, setPreview] = useState({ name: "", city: "" });
  const [joinedOn, setJoinedOn] = useState<string | null>(null);
  const onPreview = useCallback((p: { name: string; city: string }) => setPreview(p), []);
  const onDone = useCallback(() => setJoinedOn(today()), []);

  const name = preview.name.trim();
  const city = preview.city.trim();
  const joined = joinedOn !== null;

  return (
    <section className="sign" aria-labelledby="sign-title">
      <div className="wrap sign-grid">
        <div className="sign-doc">
          <p className="label">{SIGN.label}</p>
          <h2 id="sign-title" className="h2">
            {SIGN.title}
          </h2>
          <p className="ask">{ASK.line}</p>
          <p className="ask-sub">
            {ASK.skills} {ASK.roles}
          </p>

          <div className="signatures">
            <div className="sigline">
              <p className="sig">{SITE.signer}</p>
              <p className="meta">
                <span>
                  {SIGNATURE.writtenBy} · {SITE.city}
                </span>
                <span>{SITE.signedOn}</span>
              </p>
            </div>

            <div className={`sigline sigline-doc${joined ? " is-signed" : ""}`} aria-hidden="true">
              <p className={`sig ${name ? "is-you" : "is-placeholder"}`}>{name || SIGN.previewEmpty}</p>
              <p className="meta">
                <span>
                  {joined ? "Taking part" : "Your name"}
                  {city ? ` · ${city}` : ""}
                </span>
                <span>{joinedOn ? <span className="stamp">{joinedOn}</span> : null}</span>
              </p>
            </div>
          </div>

          <p className="sign-note">
            {SIGNATURE.noOrg} <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </p>
        </div>

        {/* The anchor sits on the form, not the section: on phones the author's
            line comes first, and "Join" should land on the fields. */}
        <div id="sign" className="sign-form-col">
          <noscript>
            <p className="form-error" style={{ marginBottom: "var(--s5)" }}>
              This form needs JavaScript. Or email {SITE.contactEmail} with your name, your city and what you’re good at, and we’ll add you by hand.
            </p>
          </noscript>
          <p className="form-lede join-lede">{SIGN.lede}</p>
          <JoinForm onPreview={onPreview} onDone={onDone} />
        </div>
      </div>
    </section>
  );
}
