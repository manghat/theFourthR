"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  CONFIRMATION,
  CONSENT,
  ELSE_PROMPT,
  ESCAPE_HATCH,
  FIELDS,
  FUND_ADDON,
  JOIN,
  PIECES,
  PUBLIC_OPT_IN,
  SECOND_TIER,
  STANDING,
  SUBMIT,
} from "@/content/join";
import { problemsFor, type PieceId, type Problem } from "@/content/problems";
import { SITE } from "@/content/site";
import { firstNameOf, piecePhrase, problemPhrase } from "@/lib/phrases";
import { hintFor } from "@/lib/validate";
import { Roster, type RosterEntry } from "./Roster";

type Tiered = "build" | "teach";

const PIECE_ORDER = PIECES.map((p) => p.id);
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

function groupProblems(piece: Tiered): [string, Problem[]][] {
  const groups = new Map<string, Problem[]>();
  for (const problem of problemsFor(piece)) {
    const list = groups.get(problem.group) ?? [];
    list.push(problem);
    groups.set(problem.group, list);
  }
  return [...groups.entries()];
}

function collectMeta() {
  if (typeof window === "undefined") return { referrer: null, utm: null };
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }
  return {
    referrer: document.referrer || null,
    utm: Object.keys(utm).length > 0 ? utm : null,
  };
}

/**
 * COPY.md §2 + §4 — "What would you bring?"
 *
 * Every control here is a real `<input type="checkbox">` behind a styled
 * `<span>`; nothing is a click-handling `div`. That is the whole reason this
 * component exists rather than the prototype's markup — in the prototype the
 * consent tick had no form control, so a keyboard-only reader could never
 * submit.
 */
export function JoinPanel() {
  const uid = useId();
  const id = (suffix: string) => `${uid}-${suffix}`;

  const [pieces, setPieces] = useState<PieceId[]>([]);
  const [subPieces, setSubPieces] = useState<string[]>([]);
  const [skipped, setSkipped] = useState<Record<string, boolean>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [elseText, setElseText] = useState("");
  const [bringText, setBringText] = useState("");
  const [workLinks, setWorkLinks] = useState("");
  const [location, setLocation] = useState("");
  const [publicOptIn, setPublicOptIn] = useState(false);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [roster, setRoster] = useState<RosterEntry[]>([]);

  const piecesRef = useRef<HTMLFieldSetElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const elseRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  /** The fund add-on and the `fund` piece are one state, not two. */
  const fundInterest = pieces.includes("fund");
  const ordered = [...pieces].sort(
    (a, b) => PIECE_ORDER.indexOf(a) - PIECE_ORDER.indexOf(b),
  );

  const draft = { name, email, pieces, elseText, consent };
  const hint = hintFor(draft);

  useEffect(() => {
    if (status === "done") confirmRef.current?.focus();
  }, [status]);

  function togglePiece(pieceId: PieceId) {
    const wasSelected = pieces.includes(pieceId);
    setPieces(
      wasSelected ? pieces.filter((p) => p !== pieceId) : [...pieces, pieceId],
    );

    // Deselecting a piece clears everything that hung off it — otherwise the
    // record claims a problem the signer walked away from.
    if (wasSelected) {
      if (pieceId === "build" || pieceId === "teach") {
        const owned = new Set(problemsFor(pieceId).map((p) => p.id));
        setSubPieces((prev) => prev.filter((s) => !owned.has(s)));
        setSkipped((prev) => ({ ...prev, [pieceId]: false }));
      }
      if (pieceId === "else") setElseText("");
    }
  }

  function toggleSubPiece(problemId: string) {
    setSubPieces((prev) =>
      prev.includes(problemId)
        ? prev.filter((s) => s !== problemId)
        : [...prev, problemId],
    );
  }

  function skipTier(piece: Tiered) {
    const owned = new Set(problemsFor(piece).map((p) => p.id));
    setSubPieces((prev) => prev.filter((s) => !owned.has(s)));
    setSkipped((prev) => ({ ...prev, [piece]: true }));
  }

  function focusInvalid(target: typeof hint.focus) {
    const map = {
      pieces: piecesRef,
      name: nameRef,
      email: emailRef,
      elseText: elseRef,
      consent: consentRef,
    } as const;
    const node = target ? map[target].current : null;
    if (node instanceof HTMLInputElement) node.focus();
    else node?.querySelector("input")?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setServerError(null);

    if (hint.state !== "ready") {
      focusInvalid(hint.focus);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          pieces: ordered,
          subPieces,
          elseText,
          bringText,
          workLinks,
          location,
          fundInterest,
          publicOptIn,
          consent,
          website: honeypot,
          ...collectMeta(),
        }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setStatus("idle");
        setServerError(
          data?.error ?? "Something broke on our side. Try again shortly.",
        );
        return;
      }

      setRoster(data.roster ?? []);
      setStatus("done");
    } catch {
      setStatus("idle");
      setServerError("That didn’t reach us. Check your connection and retry.");
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Confirmation — COPY.md §4                                              */
  /* ---------------------------------------------------------------------- */

  if (status === "done") {
    const reflect =
      `${firstNameOf(name)} — you said you’d help by ${piecePhrase(ordered, elseText)}.` +
      (subPieces.length > 0
        ? CONFIRMATION.reflectSubPieces.replace(
            "{subPieces}",
            problemPhrase(subPieces),
          )
        : CONFIRMATION.reflectNoSubPieces) +
      (fundInterest ? CONFIRMATION.reflectFund : "");

    return (
      <div className="join" id="join" ref={confirmRef} tabIndex={-1}>
        <p className="eyebrow">{CONFIRMATION.eyebrow}</p>
        <h2 className="confirm-heading">
          {CONFIRMATION.heading[0]}
          <span className="accent">{CONFIRMATION.heading[1]}</span>
          {CONFIRMATION.heading[2]}
        </h2>
        <p className="reflect">{reflect}</p>

        <div style={{ marginTop: "2rem" }}>
          <Roster entries={roster} labelledBy={id("roster-caption")} />
          <p className="caption" id={id("roster-caption")}>
            {CONFIRMATION.rosterCaption}
          </p>
        </div>

        <p style={{ marginTop: "2rem" }}>
          <a className="btn" href={SITE.repoUrl} rel="noreferrer">
            {CONFIRMATION.primaryCta}
          </a>
        </p>
        <p className="join-sub">{CONFIRMATION.primaryNote}</p>
        <p className="join-sub" style={{ marginTop: "1.25rem" }}>
          {CONFIRMATION.secondary}
        </p>
      </div>
    );
  }

  /* ---------------------------------------------------------------------- */
  /* The panel                                                              */
  /* ---------------------------------------------------------------------- */

  const nameInvalid = attempted && name.trim().length === 0;
  const emailInvalid = attempted && hint.focus === "email";
  const elseInvalid = attempted && hint.focus === "elseText";

  return (
    <form className="join" id="join" onSubmit={onSubmit} noValidate>
      <h2 className="join-headline">
        {JOIN.headline[0]}
        <span className="accent">{JOIN.headline[1]}</span>
        {JOIN.headline[2]}
      </h2>
      <p className="join-sub">{JOIN.sub}</p>

      {/* --- the five pieces ---------------------------------------------- */}
      <fieldset
        ref={piecesRef}
        style={{ marginTop: "1.75rem" }}
        aria-describedby={attempted && pieces.length === 0 ? id("hint") : undefined}
      >
        <legend className="legend-label">{JOIN.sectionLabel}</legend>
        <div className="pieces">
          {PIECES.map((piece) => {
            const selected = pieces.includes(piece.id);
            const tiered = piece.id === "build" || piece.id === "teach";
            return (
              <div key={piece.id}>
                <label className="piece">
                  <input
                    type="checkbox"
                    className="control"
                    name="pieces"
                    value={piece.id}
                    checked={selected}
                    onChange={() => togglePiece(piece.id)}
                  />
                  <span className="tick" aria-hidden="true" />
                  <span>
                    <span className="piece-label">{piece.label}</span>
                    <span className="piece-sub">{piece.subLine}</span>
                  </span>
                </label>

                {tiered && selected ? (
                  <SecondTier
                    piece={piece.id as Tiered}
                    selected={subPieces}
                    skipped={Boolean(skipped[piece.id])}
                    onToggle={toggleSubPiece}
                    onSkip={() => skipTier(piece.id as Tiered)}
                    onUnskip={() =>
                      setSkipped((prev) => ({ ...prev, [piece.id]: false }))
                    }
                  />
                ) : null}

                {piece.id === "else" && selected ? (
                  <div className="tier">
                    <label className="field-label" htmlFor={id("else")}>
                      {ELSE_PROMPT}
                    </label>
                    <input
                      id={id("else")}
                      ref={elseRef}
                      className="input"
                      type="text"
                      value={elseText}
                      maxLength={200}
                      required
                      aria-invalid={elseInvalid || undefined}
                      aria-describedby={elseInvalid ? id("else-error") : undefined}
                      onChange={(e) => setElseText(e.target.value)}
                    />
                    {elseInvalid ? (
                      <p className="field-error" id={id("else-error")}>
                        Tell us what yours is.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* --- fields -------------------------------------------------------- */}
      <div className="fields">
        <div className="fields-row">
          <div>
            <label className="field-label" htmlFor={id("name")}>
              {FIELDS.name.label}
            </label>
            <input
              id={id("name")}
              ref={nameRef}
              className="input"
              type="text"
              name="name"
              autoComplete="name"
              placeholder={FIELDS.name.placeholder}
              value={name}
              maxLength={120}
              required
              aria-invalid={nameInvalid || undefined}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label" htmlFor={id("email")}>
              {FIELDS.email.label}
            </label>
            <input
              id={id("email")}
              ref={emailRef}
              className="input"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder={FIELDS.email.placeholder}
              value={email}
              maxLength={200}
              required
              aria-invalid={emailInvalid || undefined}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={id("bring")}>
            {FIELDS.bring.label} <span className="optional">optional</span>
          </label>
          <textarea
            id={id("bring")}
            className="textarea"
            name="bringText"
            placeholder={FIELDS.bring.placeholder}
            value={bringText}
            maxLength={2000}
            onChange={(e) => setBringText(e.target.value)}
          />
        </div>

        <div className="fields-row">
          <div>
            <label className="field-label" htmlFor={id("work")}>
              {FIELDS.work.label} <span className="optional">optional</span>
            </label>
            <input
              id={id("work")}
              className="input"
              type="text"
              name="workLinks"
              placeholder={FIELDS.work.placeholder}
              value={workLinks}
              maxLength={500}
              onChange={(e) => setWorkLinks(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label" htmlFor={id("location")}>
              {FIELDS.location.label} <span className="optional">optional</span>
            </label>
            <input
              id={id("location")}
              className="input"
              type="text"
              name="location"
              autoComplete="address-level2"
              placeholder={FIELDS.location.placeholder}
              value={location}
              maxLength={120}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* --- honeypot: never seen, never focusable, never announced -------- */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* --- the three ticks ---------------------------------------------- */}
      <div className="checks">
        <label className="check">
          <input
            type="checkbox"
            className="control"
            name="fundInterest"
            checked={fundInterest}
            onChange={() => togglePiece("fund")}
          />
          <span className="tick" aria-hidden="true" />
          <span className="check-label">
            {FUND_ADDON.label}
            <span className="check-note">{FUND_ADDON.note}</span>
          </span>
        </label>

        <label className="check">
          <input
            type="checkbox"
            className="control"
            name="publicOptIn"
            checked={publicOptIn}
            onChange={(e) => setPublicOptIn(e.target.checked)}
          />
          <span className="tick" aria-hidden="true" />
          <span className="check-label">
            {PUBLIC_OPT_IN.label}
            <span className="check-note">{PUBLIC_OPT_IN.note}</span>
          </span>
        </label>

        <div>
          <label className="check">
            <input
              type="checkbox"
              className="control"
              ref={consentRef}
              name="consent"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span className="tick" aria-hidden="true" />
            <span className="check-label">{CONSENT.label}</span>
          </label>
          <p className="check-note" style={{ marginLeft: "1.95rem" }}>
            <a className="link" href="/privacy">
              {CONSENT.linkText}
            </a>
          </p>
        </div>
      </div>

      {/* --- submit -------------------------------------------------------- */}
      <div className="submit-row">
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : SUBMIT.button}
        </button>
        <p
          className="hint"
          id={id("hint")}
          data-state={serverError ? "error" : hint.state}
          aria-live="polite"
        >
          {serverError ?? hint.message}
        </p>
      </div>

      <p className="check-note" style={{ marginTop: "1.5rem" }}>
        {STANDING.privacyOneLiner}{" "}
        <a className="link" href="/privacy">
          {STANDING.privacyLinkText}
        </a>
      </p>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* The second tier — COPY.md §2/§3                                            */
/* -------------------------------------------------------------------------- */

function SecondTier({
  piece,
  selected,
  skipped,
  onToggle,
  onSkip,
  onUnskip,
}: {
  piece: Tiered;
  selected: string[];
  skipped: boolean;
  onToggle: (id: string) => void;
  onSkip: () => void;
  onUnskip: () => void;
}) {
  const copy = SECOND_TIER[piece];
  const [lead, question] = copy.prompt;
  const [before, role, after] = copy.escapeResult;

  if (skipped) {
    return (
      <div className="tier">
        <p className="escaped">
          {before}
          <strong>{role}</strong>
          {after}
        </p>
        <button type="button" className="btn-quiet" onClick={onUnskip}>
          {ESCAPE_HATCH.back}
        </button>
      </div>
    );
  }

  return (
    <fieldset className="tier">
      <legend className="tier-prompt">
        {lead}
        <strong>{question}</strong>
      </legend>

      {groupProblems(piece).map(([group, problems]) => (
        <div className="tier-group" key={group}>
          <p className="tier-group-name">{group}</p>
          {problems.map((problem) => (
            <div className="problem" key={problem.id}>
              <label className="problem-row">
                <input
                  type="checkbox"
                  className="control"
                  name="subPieces"
                  value={problem.id}
                  checked={selected.includes(problem.id)}
                  onChange={() => onToggle(problem.id)}
                />
                <span className="tick" aria-hidden="true" />
                <span>
                  <span className="problem-name">{problem.name}</span>
                  <span className="problem-one-liner">{problem.oneLiner}</span>
                </span>
              </label>
              <details className="hard">
                <summary>what makes it hard</summary>
                <div className="hard-body">
                  {problem.hard}
                  <span className="tag">{problem.tag}</span>
                </div>
              </details>
            </div>
          ))}
        </div>
      ))}

      <button
        type="button"
        className="btn-quiet"
        style={{ marginTop: "0.9rem" }}
        onClick={onSkip}
      >
        {ESCAPE_HATCH.offer}
      </button>
    </fieldset>
  );
}
