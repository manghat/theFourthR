"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { DONE, SIGN, STANDING } from "@/content/join";
import { GROUPS, problemsIn } from "@/content/problems";
import { HOURS, interviewPrompt, OTHER, ROLES, TAKE, type HoursId, type RoleId } from "@/content/take";
import { isValidEmail, MAX, MIN_ACCOUNT, MIN_PROPOSAL, normaliseLink } from "@/lib/limits";
import { firstNameOf, problemPhrase } from "@/lib/phrases";

/**
 * Joining, in one form (DECISIONS.md #44): how you'd help, then who you are,
 * sent together to `/api/join`. It lives in the join block on `/` and
 * `/first-question`, and alone at `/problems/take?p=…` with problems chosen.
 */
export type JoinResult = { first: string; roles: RoleId[]; problems: string[] };

type Field = "roles" | "roleOther" | "proposal" | "account" | "link" | "hours" | "name" | "email" | "consent" | "form";
type Errors = Partial<Record<Field, string>>;
const ORDER: Field[] = ["roles", "roleOther", "proposal", "account", "link", "hours", "name", "email", "consent"];

const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

export function JoinForm({
  initial = [],
  onPreview,
  onDone,
}: {
  initial?: string[];
  /** The live signature line beside the form follows the name and city. */
  onPreview?: (p: { name: string; city: string }) => void;
  onDone?: (r: JoinResult) => void;
}) {
  const uid = useId();
  const [roles, setRoles] = useState<RoleId[]>([]);
  const [problems, setProblems] = useState<string[]>(initial);
  const [roleOther, setRoleOther] = useState("");
  const [proposal, setProposal] = useState("");
  const [account, setAccount] = useState("");
  const [link, setLink] = useState("");
  const [hours, setHours] = useState<HoursId | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [publicOptIn, setPublicOptIn] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<JoinResult | null>(null);

  useEffect(() => onPreview?.({ name, city }), [name, city, onPreview]);

  const refs = {
    roles: useRef<HTMLParagraphElement>(null),
    roleOther: useRef<HTMLInputElement>(null),
    proposal: useRef<HTMLTextAreaElement>(null),
    account: useRef<HTMLTextAreaElement>(null),
    link: useRef<HTMLInputElement>(null),
    hours: useRef<HTMLParagraphElement>(null),
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    consent: useRef<HTMLInputElement>(null),
    form: useRef<HTMLParagraphElement>(null),
  };
  // Focus after paint: error paragraphs only exist once the errors render.
  const focusField = (k: Field) => requestAnimationFrame(() => refs[k].current?.focus());
  const clear = (k: Field) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const full = problems.length >= MAX.problems;
  const proposing = problems.includes(OTHER.id);
  const otherRole = roles.includes("other");
  const toggle = (id: string) => setProblems((x) => (x.includes(id) ? x.filter((v) => v !== id) : [...x, id]));
  const toggleRole = (id: RoleId) => {
    setRoles((x) => (x.includes(id) ? x.filter((v) => v !== id) : [...x, id]));
    clear("roles");
  };

  function validate(): Errors {
    const e: Errors = {};
    if (roles.length === 0) e.roles = TAKE.errors.roles;
    if (otherRole && roleOther.trim().length < 2) e.roleOther = TAKE.errors.roleOther;
    if (proposing && proposal.trim().length < MIN_PROPOSAL) e.proposal = TAKE.errors.proposal;
    if (account.trim().length < MIN_ACCOUNT) e.account = TAKE.errors.account;
    if (link.trim() && !normaliseLink(link)) e.link = TAKE.errors.link;
    if (!hours) e.hours = TAKE.errors.hours;
    if (!name.trim()) e.name = SIGN.errors.name;
    if (!isValidEmail(email)) e.email = SIGN.errors.email;
    if (!consent) e.consent = SIGN.errors.consent;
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

    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roles,
          roleOther: otherRole ? roleOther : null,
          problems,
          proposal: proposing ? proposal : null,
          account,
          link,
          hours,
          name,
          email,
          location: city,
          publicOptIn,
          consent,
          // A person reads every answer for now (content/take.ts), so each is saved
          // hand-written: no AI may read it later, even once one is named.
          handWritten: true,
          website,
          referrer: document.referrer || null,
          utm,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok || data.ok !== true) {
        const field = data.field as Field | null;
        const message = typeof data.error === "string" ? data.error : SIGN.errors.network;
        const target: Field = field && ORDER.includes(field) ? field : "form";
        setErrors({ [target]: message });
        focusField(target);
        return;
      }
      const result = { first: firstNameOf(name), roles, problems };
      setDone(result);
      onDone?.(result);
    } catch {
      setErrors({ form: SIGN.errors.network });
      focusField("form");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <JoinDone result={done} />;

  const err = (k: Field) => (errors[k] ? `${uid}-${k}-err` : undefined);
  const why = (k: string) => `${uid}-${k}-why`;
  const describe = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;
  const errorText = (k: Field, focusable = false) =>
    errors[k] ? (
      <p
        ref={focusable ? (refs[k] as React.RefObject<HTMLParagraphElement>) : undefined}
        tabIndex={focusable ? -1 : undefined}
        id={err(k)}
        className="error"
      >
        {errors[k]}
      </p>
    ) : null;

  return (
    <form className="take join" onSubmit={submit} noValidate>
      {errors.form ? (
        <p ref={refs.form} tabIndex={-1} className="form-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="join-part">
        <p className="join-part-head">
          <span className="join-part-i" aria-hidden="true">i.</span> {SIGN.parts.help}
        </p>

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
          {errorText("roles", true)}
          {otherRole ? (
            <div className="field">
              <label htmlFor={`${uid}-roleOther`}>{TAKE.roleOther.label}</label>
              <span id={why("roleOther")} className="hint">
                {TAKE.roleOther.why}
              </span>
              <input
                ref={refs.roleOther}
                id={`${uid}-roleOther`}
                className="input"
                maxLength={MAX.roleOther}
                value={roleOther}
                onChange={(e) => {
                  setRoleOther(e.target.value);
                  if (e.target.value.trim().length >= 2) clear("roleOther");
                }}
                aria-invalid={errors.roleOther ? true : undefined}
                aria-describedby={describe(why("roleOther"), err("roleOther"))}
                required
              />
              {errorText("roleOther")}
            </div>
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
                <Chip label={OTHER.name} on={proposing} full={full} onToggle={() => toggle(OTHER.id)} />
              </div>
            </div>
          </div>
          {proposing ? (
            <div className="field proposal">
              <label htmlFor={`${uid}-proposal`}>{TAKE.proposal.label}</label>
              <span id={why("proposal")} className="hint">
                {TAKE.proposal.why}
              </span>
              <textarea
                ref={refs.proposal}
                id={`${uid}-proposal`}
                className="input"
                maxLength={MAX.proposal}
                placeholder={TAKE.proposal.placeholder}
                value={proposal}
                onChange={(e) => {
                  setProposal(e.target.value);
                  if (e.target.value.trim().length >= MIN_PROPOSAL) clear("proposal");
                }}
                aria-invalid={errors.proposal ? true : undefined}
                aria-describedby={describe(why("proposal"), err("proposal"))}
                required
              />
              {errorText("proposal")}
            </div>
          ) : null}
        </fieldset>

        <ReadNote problems={problems} />

        <div className="field">
          <label htmlFor={`${uid}-account`}>{TAKE.account.label}</label>
          <span id={why("account")} className="hint">
            {TAKE.account.why}
          </span>
          <textarea
            ref={refs.account}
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
          {errorText("account")}
        </div>

        <div className="field">
          <label htmlFor={`${uid}-link`}>{TAKE.link.label}</label>
          <span id={why("link")} className="hint">
            {TAKE.link.why}
          </span>
          <input
            ref={refs.link}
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
          {errorText("link")}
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
                    clear("hours");
                  }}
                />
                <span className="t">{h.label}</span>
              </label>
            ))}
          </div>
          {errorText("hours", true)}
        </fieldset>
      </div>

      <div className="join-part">
        <p className="join-part-head">
          <span className="join-part-i" aria-hidden="true">ii.</span> {SIGN.parts.you}
        </p>

        <div className="field">
          <label htmlFor={`${uid}-name`}>{SIGN.name.label}</label>
          <input
            ref={refs.name}
            id={`${uid}-name`}
            className="input"
            name="name"
            autoComplete="name"
            maxLength={MAX.name}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (e.target.value.trim()) clear("name");
            }}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={err("name")}
            required
          />
          {errorText("name")}
        </div>

        <div className="field">
          <label htmlFor={`${uid}-email`}>{SIGN.email.label}</label>
          <span id={why("email")} className="hint">
            {SIGN.email.hint}
          </span>
          <input
            ref={refs.email}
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
            aria-describedby={describe(why("email"), err("email"))}
            required
          />
          {errorText("email")}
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
              ref={refs.consent}
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (e.target.checked) clear("consent");
              }}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={err("consent")}
              required
            />
            <span>{SIGN.consent}</span>
          </label>
          {errorText("consent")}
        </div>
      </div>

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="form-foot">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? SIGN.submitting : SIGN.submit}
          {busy ? null : <span className="arrow" aria-hidden="true">→</span>}
        </button>
        <p className="privacy">
          {STANDING.privacyOneLiner}{" "}
          <Link prefetch={false} href="/privacy">
            {SIGN.privacy}
          </Link>
          .
        </p>
      </div>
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

function JoinDone({ result }: { result: JoinResult }) {
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => head.current?.focus(), []);
  return (
    <div className="done" aria-live="polite">
      <p className="label">{DONE.eyebrow}</p>
      <h3 ref={head} tabIndex={-1}>
        {fill(DONE.title, { first: result.first })}
      </h3>
      <p>
        {result.problems.length > 0
          ? fill(DONE.reflectProblems, { problems: problemPhrase(result.problems) })
          : DONE.reflectRoles}{" "}
        {TAKE.done.readByPerson}
        {result.problems.includes(OTHER.id) ? ` ${TAKE.done.proposed}` : null}
      </p>
      <p>{result.problems.some((p) => p !== OTHER.id) ? fill(TAKE.done.fit, { problems: problemPhrase(result.problems.filter((p) => p !== OTHER.id)) }) : TAKE.done.fitNone}</p>
      <div className="links">
        <Link prefetch={false} href="/first-question#problems" className="textlink">
          {DONE.problemsLink} <span aria-hidden="true">→</span>
        </Link>
        <Link prefetch={false} href="/signed" className="textlink">
          {DONE.listLink} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
