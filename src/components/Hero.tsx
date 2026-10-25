import Link from "next/link";

import { FQ } from "@/content/first-question";
import { HERO } from "@/content/manifesto";
import { SITE } from "@/content/site";
import { Inline } from "./Inline";

/** A hand-drawn underline, so "Reimagine" reads as marked by a pen. */
function Stroke() {
  return (
    <svg className="stroke" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path pathLength={1} d="M1 6.5 C 18 3.5, 34 8.5, 52 5.8 S 84 3.2, 99 5.2" />
    </svg>
  );
}

export function Hero() {
  const last = HERO.ladder.length - 1;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap grid">
        <p className="label hero-label">The Fourth R — a manifesto</p>
        <h1 id="hero-title" className="ladder">
          {HERO.ladder.map((word, i) => (
            <span
              key={word}
              className={`rung ${i === last ? "rung-final" : "rung-receding"}`}
            >
              <span style={{ "--i": i } as React.CSSProperties}>
                {word}.{i === last ? <Stroke /> : null}
              </span>
            </span>
          ))}
        </h1>
        <div className="hero-copy">
          <p className="lead">
            <Inline text={HERO.lede} />
          </p>
          <div className="hero-actions">
            <Link href={FQ.path} className="btn btn-primary">
              {HERO.ctaPrimary} <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href="#manifesto" className="textlink">
              {HERO.ctaSecondary} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="byline">
            Written by {SITE.signer}, {SITE.city} · {SITE.signedOn} · {HERO.readingTime}
          </p>
        </div>
      </div>
    </section>
  );
}
