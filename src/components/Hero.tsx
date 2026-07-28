import { SITE } from "@/content/site";
import { HeroCanvas } from "./HeroCanvas";

const ANCHOR_ID = "curiosity";

/**
 * COPY.md §1 — the hero. The broken pattern, as real selectable text:
 * three uniform R-words with the cap-R picked out cool, then the fourth on its
 * own line, gold, on fire. No caption. It poses the question.
 *
 * The `aria-label` gives screen readers the four words in ordinary casing —
 * "wRiting" is a typographic argument, not a pronunciation.
 */
export function Hero() {
  return (
    <header className="hero">
      <HeroCanvas anchorId={ANCHOR_ID} />
      <div className="hero-inner">
        <h1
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
            {/* the inner span is inline, so the canvas anchors to the word's
                own box rather than to the full width of the line */}
            <span id={ANCHOR_ID}>curiosity</span>
          </span>
        </h1>

        <p className="wordmark">
          {SITE.name} <span className="wordmark-tag">— {SITE.tagline}</span>
        </p>
      </div>
    </header>
  );
}
