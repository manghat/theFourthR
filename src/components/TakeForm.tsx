"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { GROUPS, problemsIn } from "@/content/problems";
import { HOURS, interviewPrompt, OTHER, ROLES, TAKE, type HoursId, type RoleId } from "@/content/take";
import { isValidEmail, MAX, MIN_ACCOUNT, normaliseLink } from "@/lib/limits";
import { problemPhrase } from "@/lib/phrases";

/**
 * Taking a problem (content/take.ts). One form, two homes:
 *   - `linked`: step 2 of signing — the sign token proves who you are, so no
 *     email or consent is asked again, and you may show it on the public list;
 *   - `standalone`: `/problems/take` — no signature needed, email + consent;
 *   - `carried`: step 2 for an email that had already signed. It posts as
 *     standalone with the email and consent just given, but looks like
 *     `linked`, so the page never reveals whether an email was on the list.
 */
export type TakeMode =
  | { kind: "linked"; id: string; token: string; first: string; isPublic: boolean }
  | { kind: "standalone"; initial: string[] }
  | { kind: "carried"; email: string; first: string };

export type TakeResult = { roles: RoleId[]; problems: string[]; handWritten: boolean; handle: string };

type Field = "roles" | "account" | "link" | "hours" | "email" | "consent" | "form";
type Errors = Partial<Record<Field, string>>;
const ORDER: Field[] = ["roles", "account", "link", "hours", "email", "consent"];

const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

export function TakeForm({
  mode,
  onDone,
  onSkip,
}: {
  mode: TakeMode;
  onDone?: (r: TakeResult) => void;
  onSkip?: () => void;
}) {
  const uid = useId();
  const linked = mode.kind !== "standalone";
  const [roles, setRoles] = useState<RoleId[]>([]);
  const [problems, setProblems] = useState<string[]>(mode.kind === "standalone" ? mode.initial : []);
  const [account, setAccount] = useState("");
  const [link, setLink] = useState("");
  const [hours, setHours] = useState<HoursId | null>(null);
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [showOnList, setShowOnList] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<TakeResult | null>(null);

  const rolesRef = useRef<HTMLParagraphElement>(null);
  const accountRef = useRef<HTMLTextAreaElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);
  const hoursRef = useRef<HTMLParagraphElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLParagraphElement>(null);
  // Focus after paint: error paragraphs only exist once the errors render.
  const focusField = (k: Field) =>
    requestAnimationFrame(() =>
      ({
        roles: rolesRef,
        account: accountRef,
        link: linkRef,
        hours: hoursRef,
        email: emailRef,
        consent: consentRef,
        form: formRef,
      })[k].current?.focus(),
    );

  const full = problems.length >= MAX.problems;
  const toggle = (id: string) => {
    setProblems((x) => (x.includes(id) ? x.filter((v) => v !== id) : [...x, id]));
  };
  const toggleRole = (id: RoleId) => {
    setRoles((x) => (x.includes(id) ? x.filter((v) => v !== id) : [...x, id]));
    setErrors((e) => ({ ...e, roles: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (roles.length === 0) e.roles = TAKE.errors.roles;
    if (account.trim().length < MIN_ACCOUNT) e.account = TAKE.errors.account;
    if (link.trim() && !normaliseLink(link)) e.link = TAKE.errors.link;
    if (!hours) e.hours = TAKE.errors.hours;
    if (!linked && !isValidEmail(email)) e.email = TAKE.errors.email;
    if (!linked && !consent) e.consent = TAKE.errors.consent;
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) {
      focusField(first);
      return;
    }

    setBusy(true);
    const website = (ev.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries([...params].filter(([k]) => k.startsWith("utm_")));
    const who =
      mode.kind === "linked"
        ? { id: mode.id, token: mode.token }
        : mode.kind === "carried"
          ? { email: mode.email, consent: true, handle: mode.first.slice(0, MAX.handle) }
          : { email, consent, handle };

    try {
      const res = await fetch("/api/take", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...who,
          roles,
          problems,
          account,
          link,
          hours,
          // A person reads every take for now (content/take.ts), so each is saved
          // hand-written: no AI may read it later, even once one is named.
          handWritten: true,
          showOnList,
          website,
          referrer: document.referrer || null,
          utm,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok || data.ok !== true) {
        const field = data.field as Field | null;
        const message = typeof data.error === "string" ? data.error : TAKE.errors.network;
        // A carried take shows no email or consent fields, so their errors go to the form.
        const shown = mode.kind !== "carried" || (field !== "email" && field !== "consent");
        if (field && shown && (ORDER as string[]).includes(field)) {
          setErrors({ [field]: message });
          focusField(field);
        } else {
          setErrors({ form: message });
          focusField("form");
        }
        return;
      }
      const result = { roles, problems, handWritten: true, handle: handle.trim() };
      if (onDone) onDone(result);
      else setDone(result);
    } catch {
      setErrors({ form: TAKE.errors.network });
      focusField("form");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <TakeDone result={done} />;

  const err = (k: Field) => (errors[k] ? `${uid}-${k}-err` : undefined);
  const why = (k: string) => `${uid}-${k}-why`;
  const describe = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;

  return (
    <form className="take" onSubmit={submit} noValidate>
      {errors.form ? (
        <p ref={formRef} tabIndex={-1} className="form-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <fieldset aria-describedby={describe(why("roles"), err("roles"))}>
        <legend className="legend">{TAKE.roles.legend}</legend>
        <p id={why("roles")} className="why">
          {TAKE.roles.hint}
        </p>
        <div className="chips">
          {ROLES.map((r) => (
            <Chip key={r.id} label={r.label} on={roles.includes(r.id)} full={false} onToggle={() => toggleRole(r.id)} />
          ))}
        </div>
        {errors.roles ? (
          <p ref={rolesRef} tabIndex={-1} id={err("roles")} className="error">
            {errors.roles}
          </p>
        ) : null}
      </fieldset>

      <fieldset aria-describedby={why("problems")}>
        <legend className="legend">{TAKE.problems.legend}</legend>
        <p id={why("problems")} className="why">
          {TAKE.problems.hint} {full ? <strong>{TAKE.problems.full}</strong> : null}
        </p>
        <div className="chip-groups">
          {GROUPS.map((g) => (
            <div key={g.id} className="chip-group" role="group" aria-label={g.name}>
              <span className="label" aria-hidden="true">
                {g.name}
              </span>
              <div className="chips">
                {problemsIn(g.id).map((p) => (
                  <Chip key={p.id} label={p.name} on={problems.includes(p.id)} full={full} onToggle={() => toggle(p.id)} />
                ))}
              </div>
            </div>
          ))}
          <div className="chip-group" role="group" aria-label="Or">
            <span className="label" aria-hidden="true">
              Or
            </span>
            <div className="chips">
              <Chip label={OTHER.name} on={problems.includes(OTHER.id)} full={full} onToggle={() => toggle(OTHER.id)} />
            </div>
          </div>
        </div>
      </fieldset>

      <ReadNote problems={problems} />

      <div className="field">
        <label htmlFor={`${uid}-account`}>{TAKE.account.label}</label>
        <span id={why("account")} className="hint">
          {TAKE.account.why}
        </span>
        <textarea
          ref={accountRef}
          id={`${uid}-account`}
          className="input account"
          maxLength={MAX.account}
          placeholder={TAKE.account.placeholder}
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          aria-invalid={errors.account ? true : undefined}
          aria-describedby={describe(why("account"), err("account"))}
          required
        />
        {errors.account ? <p id={err("account")} className="error">{errors.account}</p> : null}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-link`}>{TAKE.link.label}</label>
        <span id={why("link")} className="hint">
          {TAKE.link.why}
        </span>
        <input
          ref={linkRef}
          id={`${uid}-link`}
          className="input"
          type="url"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          maxLength={MAX.link}
          value={link}
          onChange={(e) => setLink(e.target.value)}
          aria-invalid={errors.link ? true : undefined}
          aria-describedby={describe(why("link"), err("link"))}
        />
        {errors.link ? <p id={err("link")} className="error">{errors.link}</p> : null}
      </div>

      <fieldset aria-describedby={describe(why("hours"), err("hours"))}>
        <legend className="legend">{TAKE.hours.legend}</legend>
        <p id={why("hours")} className="why">
          {TAKE.hours.why}
        </p>
        <div className="choices">
          {HOURS.map((h) => (
            <label key={h.id} className="choice">
              <input
                type="radio"
                name={`${uid}-hours`}
                checked={hours === h.id}
                onChange={() => {
                  setHours(h.id);
                  setErrors((e) => ({ ...e, hours: undefined }));
                }}
              />
              <span className="t">{h.label}</span>
            </label>
          ))}
        </div>
        {errors.hours ? (
          <p ref={hoursRef} tabIndex={-1} id={err("hours")} className="error">
            {errors.hours}
          </p>
        ) : null}
      </fieldset>

      {linked ? (
        mode.kind === "linked" && mode.isPublic ? (
          <label className="check">
            <input type="checkbox" checked={showOnList} onChange={(e) => setShowOnList(e.target.checked)} />
            <span>{TAKE.showOnList}</span>
          </label>
        ) : null
      ) : (
        <>
          <div className="field">
            <label htmlFor={`${uid}-handle`}>{TAKE.handle.label}</label>
            <span id={why("handle")} className="hint">
              {TAKE.handle.why}
            </span>
            <input
              id={`${uid}-handle`}
              className="input"
              autoComplete="nickname"
              maxLength={MAX.handle}
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              aria-describedby={why("handle")}
            />
          </div>

          <div className="field">
            <label htmlFor={`${uid}-email`}>{TAKE.email.label}</label>
            <span id={why("email")} className="hint">
              {TAKE.email.why}
            </span>
            <input
              ref={emailRef}
              id={`${uid}-email`}
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              maxLength={MAX.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describe(why("email"), err("email"))}
              required
            />
            {errors.email ? <p id={err("email")} className="error">{errors.email}</p> : null}
          </div>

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
              <span>{TAKE.consent}</span>
            </label>
            {errors.consent ? <p id={err("consent")} className="error">{errors.consent}</p> : null}
          </div>
        </>
      )}

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="take-actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? TAKE.submitting : TAKE.submit}
          {busy ? null : <span className="arrow" aria-hidden="true">→</span>}
        </button>
        {onSkip ? (
          <button type="button" className="linkbtn" onClick={onSkip}>
            {TAKE.skip}
          </button>
        ) : null}
      </div>
      {linked ? null : (
        <p className="privacy">
          Private. <Link prefetch={false} href="/privacy">What we keep and why</Link>.
        </p>
      )}
    </form>
  );
}

function Chip({ label, on, full, onToggle }: { label: string; on: boolean; full: boolean; onToggle: () => void }) {
  return (
    <label className="chip">
      <input type="checkbox" checked={on} disabled={!on && full} onChange={onToggle} />
      <span>{label}</span>
    </label>
  );
}

/** Who reads it, and a prompt for anyone who thinks better when interviewed. */
function ReadNote({ problems }: { problems: string[] }) {
  const [copied, setCopied] = useState(false);
  const prompt = interviewPrompt(problems);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside className="ai-note" aria-label={TAKE.ai.title}>
      <p className="ai-title">{TAKE.ai.title}</p>
      <p>{TAKE.ai.body}</p>
      <details>
        <summary>{TAKE.ai.promptToggle}</summary>
        <pre>{prompt}</pre>
        <button type="button" className="btn btn-ghost btn-small" onClick={copy}>
          {copied ? TAKE.ai.copied : TAKE.ai.copy}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? TAKE.ai.copied : ""}
        </span>
      </details>
    </aside>
  );
}

/** Standalone confirmation — and the invitation to make it public by signing. */
export function TakeDone({ result }: { result: TakeResult }) {
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => head.current?.focus(), []);
  const first = result.handle.split(/\s+/)[0] ?? "";
  return (
    <div className="done" aria-live="polite">
      <p className="label">{TAKE.done.eyebrow}</p>
      <h2 ref={head} tabIndex={-1} className="done-title">
        {fill(TAKE.done.title, { comma: first ? ", " : "", first })}
      </h2>
      <p>
        {TAKE.done.readByPerson}{" "}
        {result.problems.length > 0
          ? fill(TAKE.done.fit, { problems: problemPhrase(result.problems) })
          : TAKE.done.fitNone}
      </p>
      <div className="take-sign">
        <p className="ai-title">{TAKE.done.signTitle}</p>
        <p>{TAKE.done.signBody}</p>
        <Link prefetch={false} href="/#sign" className="btn btn-primary">
          {TAKE.done.signCta} <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="links">
        <Link prefetch={false} href="/first-question#problems" className="textlink">
          {TAKE.done.problemsLink} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
