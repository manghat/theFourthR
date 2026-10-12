"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { DONE, SIGN, STANDING } from "@/content/join";
import { SIGNATURE } from "@/content/manifesto";
import { SITE } from "@/content/site";
import { TAKE } from "@/content/take";
import { firstNameOf, problemPhrase } from "@/lib/phrases";
import { isValidEmail, MAX } from "@/lib/limits";

import { TakeForm, type TakeResult } from "./TakeForm";

type Stage =
  | { kind: "sign" }
  | { kind: "take"; id: string; token: string; first: string; isPublic: boolean }
  | { kind: "done"; first: string; taken: TakeResult | null }
  | { kind: "already"; first: string };

type Errors = Partial<Record<"name" | "email" | "consent" | "form", string>>;

const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

function today() {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
}

async function post(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok && data.ok === true, data };
}

export function SignBlock() {
  const [stage, setStage] = useState<Stage>({ kind: "sign" });
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [signedOn, setSignedOn] = useState<string | null>(null);

  const yourName = name.trim();
  const signed = stage.kind !== "sign";

  return (
    <section id="sign" className="sign" aria-labelledby="sign-title">
      <div className="wrap sign-grid">
        <div className="sign-doc">
          <p className="num" aria-hidden="true">VIII</p>
          <h2 id="sign-title" className="h2">
            {SIGN.title}
          </h2>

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

            <YourLine name={yourName} city={city} signed={signed} signedOn={signedOn} className={`sigline-doc${signed ? " is-signed" : ""}`} />
          </div>

          <p className="sign-note">
            {SIGNATURE.noOrg} <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </p>
        </div>

        <div className="sign-form-col">
          <noscript>
            <p className="form-error" style={{ marginBottom: "var(--s5)" }}>
              Signing needs JavaScript. Or email {SITE.contactEmail} with your name and city, and we’ll add you by hand.
            </p>
          </noscript>
          {stage.kind === "sign" ? (
            <SignForm
              name={name}
              setName={setName}
              city={city}
              setCity={setCity}
              onSigned={(next) => {
                setSignedOn(today());
                setStage(next);
              }}
            />
          ) : stage.kind === "take" ? (
            <TakeStep stage={stage} onDone={setStage} />
          ) : stage.kind === "already" ? (
            <Already first={stage.first} />
          ) : (
            <Done stage={stage} />
          )}
        </div>
      </div>
    </section>
  );
}

/** The live signature. Rendered twice — beside the author's on wide screens,
 *  and inside the form on phones, so it is always in view while you type. */
function YourLine({
  name,
  city,
  signed,
  signedOn,
  className,
}: {
  name: string;
  city: string;
  signed: boolean;
  signedOn: string | null;
  className: string;
}) {
  return (
    <div className={`sigline ${className}`} aria-hidden="true">
      <p className={`sig ${name ? "is-you" : "is-placeholder"}`}>{name || SIGN.previewEmpty}</p>
      <p className="meta">
        <span>
          {signed ? "Signed" : "Your signature"}
          {city.trim() ? ` · ${city.trim()}` : ""}
        </span>
        <span>{signedOn ? <span className="stamp">{signedOn}</span> : null}</span>
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 1                                                                      */
/* -------------------------------------------------------------------------- */

function SignForm({
  name,
  setName,
  city,
  setCity,
  onSigned,
}: {
  name: string;
  setName: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  onSigned: (stage: Stage) => void;
}) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [publicOptIn, setPublicOptIn] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const formErrRef = useRef<HTMLParagraphElement>(null);
  const focusField = (k: keyof Errors) =>
    ({ name: nameRef, email: emailRef, consent: consentRef, form: formErrRef })[k].current?.focus();

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = SIGN.errors.name;
    if (!isValidEmail(email)) e.email = SIGN.errors.email;
    if (!consent) e.consent = SIGN.errors.consent;
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (["name", "email", "consent"] as const).find((k) => e[k]);
    if (first) {
      focusField(first);
      return;
    }

    setBusy(true);
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries([...params].filter(([k]) => k.startsWith("utm_")));
    const website = (ev.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const { ok, data } = await post("/api/sign", {
        name,
        email,
        location: city,
        publicOptIn,
        consent,
        website,
        referrer: document.referrer || null,
        utm,
      });
      if (!ok) {
        const field = data.field as keyof Errors | null;
        const message = typeof data.error === "string" ? data.error : SIGN.errors.network;
        if (field === "name" || field === "email" || field === "consent") {
          setErrors({ [field]: message });
          focusField(field);
        } else {
          setErrors({ form: message });
          requestAnimationFrame(() => focusField("form"));
        }
        return;
      }
      const first = firstNameOf(name);
      if (data.already) onSigned({ kind: "already", first });
      else if (typeof data.id === "string" && typeof data.token === "string")
        onSigned({ kind: "take", id: data.id, token: data.token, first, isPublic: publicOptIn });
      else onSigned({ kind: "done", first, taken: null });
    } catch {
      setErrors({ form: SIGN.errors.network });
      requestAnimationFrame(() => focusField("form"));
    } finally {
      setBusy(false);
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? `${uid}-${k}-err` : undefined);

  return (
    <form className="form" onSubmit={submit} noValidate aria-describedby={`${uid}-lede`}>
      <h3 className="sr-only">Your details</h3>
      <p id={`${uid}-lede`} className="form-lede" style={{ marginTop: 0 }}>
        {SIGN.lede}
      </p>

      {errors.form ? (
        <p ref={formErrRef} tabIndex={-1} className="form-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="field">
        <label htmlFor={`${uid}-name`}>{SIGN.name.label}</label>
        <input
          ref={nameRef}
          id={`${uid}-name`}
          className="input"
          name="name"
          autoComplete="name"
          maxLength={MAX.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={err("name")}
          required
        />
        {errors.name ? <p id={err("name")} className="error">{errors.name}</p> : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-email`}>{SIGN.email.label}</label>
        <span id={`${uid}-email-hint`} className="hint">
          {SIGN.email.hint}
        </span>
        <input
          ref={emailRef}
          id={`${uid}-email`}
          className="input"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          maxLength={MAX.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={[`${uid}-email-hint`, err("email")].filter(Boolean).join(" ")}
          required
        />
        {errors.email ? <p id={err("email")} className="error">{errors.email}</p> : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-city`}>
          {SIGN.city.label} <span className="hint">— {SIGN.city.hint}</span>
        </label>
        <input
          id={`${uid}-city`}
          className="input"
          name="city"
          autoComplete="address-level2"
          maxLength={MAX.location}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <label className="check">
        <input type="checkbox" checked={publicOptIn} onChange={(e) => setPublicOptIn(e.target.checked)} />
        <span>{SIGN.publicOptIn}</span>
      </label>

      <div className="field">
        <label className="check" data-invalid={errors.consent ? true : undefined}>
          <input
            ref={consentRef}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) setErrors((x) => ({ ...x, consent: undefined }));
            }}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={err("consent")}
            required
          />
          <span>{SIGN.consent}</span>
        </label>
        {errors.consent ? <p id={err("consent")} className="error">{errors.consent}</p> : null}
      </div>

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <YourLine name={name.trim()} city={city} signed={false} signedOn={null} className="sigline-form" />

      <div className="form-foot">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? SIGN.submitting : SIGN.submit}
          {busy ? null : <span className="arrow" aria-hidden="true">→</span>}
        </button>
        <p className="privacy">
          {STANDING.privacyOneLiner}{" "}
          <Link prefetch={false} href="/privacy">{SIGN.privacy}</Link>.
        </p>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Step 2                                                                      */
/* -------------------------------------------------------------------------- */

function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return ref;
}

function TakeStep({
  stage,
  onDone,
}: {
  stage: Extract<Stage, { kind: "take" }>;
  onDone: (s: Stage) => void;
}) {
  const head = useFocusOnMount<HTMLHeadingElement>();
  const finish = (taken: TakeResult | null) => onDone({ kind: "done", first: stage.first, taken });
  return (
    <div className="take-step">
      <div className="take-head">
        <p className="signed-line">
          <span aria-hidden="true">✓</span> Thank you, {stage.first}. Your name is on it.
        </p>
        <h3 ref={head} tabIndex={-1} className="form-title take-title">
          {TAKE.stepTitle}
        </h3>
        <p className="form-lede" style={{ marginTop: 0 }}>
          {TAKE.stepLede}
        </p>
      </div>
      <TakeForm
        mode={{ kind: "linked", id: stage.id, token: stage.token, first: stage.first, isPublic: stage.isPublic }}
        onDone={finish}
        onSkip={() => finish(null)}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* After                                                                       */
/* -------------------------------------------------------------------------- */

function Done({ stage }: { stage: Extract<Stage, { kind: "done" }> }) {
  const head = useFocusOnMount<HTMLHeadingElement>();
  const taken = stage.taken;
  return (
    <div className="done" aria-live="polite">
      <p className="label">{DONE.eyebrow}</p>
      <h3 ref={head} tabIndex={-1}>
        {fill(DONE.title, { first: stage.first })}
      </h3>
      <p>
        {taken
          ? `${fill(DONE.reflectProblems, { problems: problemPhrase(taken.problems) })} ${
              taken.handWritten ? TAKE.done.readByPerson : TAKE.done.readByAi
            }`
          : DONE.reflectNone}
      </p>
      <p>{DONE.next}</p>
      <div className="links">
        {taken ? (
          <Link prefetch={false} href="/problems" className="textlink">
            {DONE.problemsLink} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link prefetch={false} href="/problems/take" className="textlink">
            {DONE.takeLink} <span aria-hidden="true">→</span>
          </Link>
        )}
        <Link prefetch={false} href="/signed" className="textlink">
          {DONE.listLink} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

function Already({ first }: { first: string }) {
  const head = useFocusOnMount<HTMLHeadingElement>();
  return (
    <div className="done" aria-live="polite">
      <p className="label">{DONE.eyebrow}</p>
      <h3 ref={head} tabIndex={-1}>
        You’d already signed, {first}.
      </h3>
      <p>
        That email is on the list, so we’ve left your signature exactly as it was. To change whether your name is
        public, write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>. You can still take a
        problem — that part is private.
      </p>
      <div className="links">
        <Link prefetch={false} href="/problems/take" className="textlink">
          {DONE.takeLink} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
