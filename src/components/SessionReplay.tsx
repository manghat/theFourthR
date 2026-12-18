"use client";

import { useEffect, useRef, useState } from "react";

import { DEMO, type Frame } from "@/content/build";

const START = 3;

function FrameBody({ f }: { f: Frame }) {
  if (f.type === "choice") {
    return (
      <>
        <p className="pm-q">{f.q}</p>
        <ul className="pm-opts">
          {f.opts.map((o, i) => (
            <li key={i} className={o.state ? `is-picked is-${o.state}` : undefined}>
              <span className="pm-n">{i + 1}</span>
              <span>
                {o.text}
                {o.tag ? <span className="pm-tag">{o.tag}</span> : null}
              </span>
            </li>
          ))}
        </ul>
        {f.think ? <p className="pm-think">{f.think}</p> : null}
        {f.verdict ? (
          <p className="pm-verdict">
            <span className="pm-landed">That’s it</span> <span>{f.verdict}</span>
          </p>
        ) : null}
      </>
    );
  }
  if (f.type === "route") {
    return (
      <>
        <p>{f.text}</p>
        <ol className="pm-route">
          {f.stops.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </>
    );
  }
  return (
    <>
      {f.pre ? <p className="pm-mlabel pm-pre">{f.pre}</p> : null}
      {f.landed ? (
        <p className="pm-verdict">
          <span className="pm-landed">{f.landed}</span> <span>{f.text}</span>
        </p>
      ) : (
        <p className={f.note && !f.fact ? "pm-q" : undefined}>
          {f.text}
          {f.fact ? <mark className="pm-fact">{f.fact}</mark> : null}
        </p>
      )}
      {f.note ? <p className="pm-mlabel">{f.note}</p> : null}
    </>
  );
}

/**
 * A real Untangle transcript, stepped through. Without JS every frame shows;
 * with it, the reader steps (the page must work with every effect off).
 */
export function SessionReplay() {
  const total = DEMO.frames.length;
  const [shown, setShown] = useState<number | null>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const stepped = useRef(false);

  // Enhance after hydration; the server render shows the whole session.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setShown(START), []);

  useEffect(() => {
    if (!stepped.current || shown === null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    refs.current[shown - 1]?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [shown]);

  const n = shown ?? total;
  const go = (next: number) => {
    stepped.current = true;
    setShown(Math.max(1, Math.min(total, next)));
  };

  return (
    <div className="pm-session" aria-label="Tutoring session replay">
      <div className="pm-session-top">
        <span>
          <b>{DEMO.meta[0]}</b>
        </span>
        <span>{DEMO.meta[1]}</span>
        <span className="pm-gap" />
        <span>{DEMO.meta[2]}</span>
      </div>
      <div className="pm-goal">
        <span className="pm-mlabel">{DEMO.goalLabel}</span>
        <p>{DEMO.goal}</p>
      </div>
      <ol className="pm-frames">
        {DEMO.frames.map((f, i) => (
          <li
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`pm-frame${f.who === "tutor" ? " is-tutor" : ""}`}
            hidden={i >= n}
          >
            <span className="pm-kind">{f.kind}</span>
            <div className="pm-body">
              <FrameBody f={f} />
            </div>
          </li>
        ))}
      </ol>
      <div className="pm-controls">
        {shown !== null ? (
          <>
            <button type="button" className="pm-btn" onClick={() => go(n - 1)} disabled={n <= 1}>
              ← Back
            </button>
            <button type="button" className="pm-btn is-primary" onClick={() => go(n + 1)} disabled={n >= total}>
              Next step →
            </button>
            <button type="button" className="pm-btn" onClick={() => go(total)} disabled={n >= total}>
              Show all
            </button>
            <span className="pm-count" aria-live="polite">
              step {n} of {total}
            </span>
          </>
        ) : null}
        <a className="pm-transcript" href={DEMO.transcriptUrl}>
          {DEMO.transcriptLink} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
