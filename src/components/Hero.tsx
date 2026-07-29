import { SITE } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";

const ANCHOR_ID = "curiosity";

/**
 * Two landing screens. COPY.md §1.
 *
 * Screen 1 — the ladder. Resist · Reform · Re-create · Reimagine, with the
 * first two receding: the movement stands on the last two. It meets the anger
 * in the street and then points past it, and it maps onto beat 7's existing
 * line about making the old system irrelevant rather than fighting it.
 *
 * Screen 2 — the broken pattern, unchanged.
 *
 * **The ladder must stay un-gold.** Its fourth R reads as "Reimagine" on
 * purpose, so that beat 4 can overturn it — the real fourth thing "was never an
 * R." That only lands while `curiosity` on screen 2 is the single accented word
 * on the site.
 */

const LADDER = [
  { word: "Resist.", ours: false },
  { word: "Reform.", ours: false },
  { word: "Re-create.", ours: true },
  { word: "Reimagine.", ours: true },
];

export function Hero() {
  return (
    <>
      <header className="hero hero-ladder">
        <HeroCanvas showEmbers={false} />
        <div className="hero-inner">
          <ol className="ladder" data-reveal="ladder">
            {LADDER.map((rung) => (
              <li
                key={rung.word}
                className={rung.ours ? "rung rung-ours" : "rung"}
              >
                {rung.word}
              </li>
            ))}
          </ol>

          <p className="nod">
            The streets are doing the first two.
            <br />
            This is the work that comes after.
          </p>

          {/* the page's real title, so it carries the h1 — the ladder above is
              a display moment, and an <ol> cannot be a heading */}
          <h1 className="wordmark">
            {SITE.name} <span className="wordmark-tag">— {SITE.tagline}</span>
          </h1>
        </div>
      </header>

      <section className="hero hero-break" aria-label="The fourth R">
        <HeroCanvas anchorId={ANCHOR_ID} />
        <div className="hero-inner">
          <p
            className="pattern"
            aria-label="Reading, writing, arithmetic — curiosity"
          >
            {/* the {" "} are load-bearing: without real spaces the three words
                have no break opportunity and the line overflows below ~360px */}
            <span className="three">
              <span className="word">
                <span className="cap">R</span>eading
              </span>{" "}
              <span className="sep" aria-hidden="true">
                ·
              </span>{" "}
              <span className="word">
                w<span className="cap">R</span>iting
              </span>{" "}
              <span className="sep" aria-hidden="true">
                ·
              </span>{" "}
              <span className="word">
                a<span className="cap">R</span>ithmetic
              </span>
            </span>
            <span className="fourth">
              {/* inline, so the canvas anchors to the word's own box rather
                  than to the full width of the line */}
              <span id={ANCHOR_ID}>curiosity</span>
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
