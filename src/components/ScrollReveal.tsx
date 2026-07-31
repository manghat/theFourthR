"use client";

import { useEffect } from "react";

/**
 * Scroll-driven read-along: the prose brightens from muted to full ink as it
 * passes through the reading zone, so the manifesto is read at the pace and in
 * the order it was written for.
 *
 * Four rules this obeys, in priority order over the effect itself:
 *
 * 1. **Progressive enhancement.** The server HTML is plain, fully-visible
 *    paragraphs. Every initial state is set *by GSAP*, never in CSS — so with
 *    JS off (acceptance criterion 5) the manifesto reads normally.
 * 2. **It never dims below the contrast floor.** The tween runs `--color-read`
 *    (**4.85:1** on the ground) → `--color-ink` (17.6:1). A conventional fade
 *    from `opacity: 0` would put body text far under 4.5:1 for most of its life,
 *    which on a page whose whole job is to be read is not a trade worth making.
 *    This is a *highlight*, not a fade-in — but it sits deliberately *just*
 *    above the 4.5:1 AA floor rather than comfortably above it, because a floor
 *    set safely high (an earlier attempt used 10.8:1) leaves the unrevealed text
 *    only ~1.6× darker than full ink and the effect stops reading at all. The
 *    range is now ~4.3×. 4.5:1 is the line; everything up to it is available.
 * 3. **It costs nothing before it is needed.** GSAP is dynamically imported
 *    inside the effect, so ~70KB stays out of the initial bundle and off the
 *    LCP path — mobile LCP is already at target.
 * 4. **`prefers-reduced-motion` bails before GSAP is even fetched.**
 *
 * Word splitting happens on the client only, walking text nodes so inline
 * `<strong>`/`<em>` survive and whitespace stays as real text nodes — copy and
 * paste, and screen readers, behave exactly as they did before.
 *
 * Two properties the effect is easy to lose and worth measuring when it is
 * touched, because both failed silently once:
 *
 * - **Every run of prose is in it** (`PROSE`), not just the argument column.
 *   A block left out doesn't look untouched — it looks *already read*, because
 *   it holds full ink beside prose still at the floor.
 * - **The triggers are re-measured whenever the document changes height.**
 *   They cache pixels. A stale trigger doesn't error; the sweep just finishes
 *   off-screen and the feature quietly stops existing.
 */

const WORD_CLASS = "rw";

/**
 * Runs that already own their colour and must not be repainted to ink: the
 * gold `Curiosity.` payoff, the gold accent word, the muted parenthetical, and
 * links. Repainting these would quietly destroy the one-accent rule.
 */
const KEEPS_ITS_COLOUR = ".reveal, .spark, .aside, a";

/**
 * Every run of prose in a beat, wherever it sits in the markup.
 *
 * This used to be `:scope > p` alone, which reached only the argument column —
 * about half the body text. The other half (the beat-2 diptych, the four
 * property cards, both expander bodies) never entered the sweep, so it sat at
 * its full CSS colour while the prose around it was still at the read floor:
 * measured, 13.4–17.6:1 against 4.85:1. The densest passage on the page was
 * also the brightest thing on screen, and it read as *already read* while the
 * paragraph above it was mid-sentence.
 *
 * `.callout` and `.finale` stay out on purpose — they are display objects, not
 * reading, and the finale is gold.
 */
const PROSE = [
  ":scope > p:not(.callout):not(.finale)", // the argument column
  ":scope .facet p", // beat 2 — captured | obsolete
  ":scope .properties li", // beat 6 — the four named properties
  ":scope .expander-body p", // both expanders
].join(", ");

/**
 * The width of the leading edge, in words.
 *
 * `stagger` advances the front one word at a time and `duration` is how long a
 * single word takes to cross, so `duration / stagger` *is* the number of words
 * mid-transition at any moment. The old pairing (0.5 / 0.4) put that at ~1:
 * measured on all nineteen paragraphs, exactly one word was ever in flight.
 * That is a karaoke cursor, not the reading band the effect is named for. Five
 * words is roughly a phrase — the unit the eye actually takes in at once.
 */
const FRONT_WORDS = 5;
const WORD_STEP = 0.4;

/**
 * Normalises a computed colour into something GSAP can actually tween.
 *
 * `color-mix()` — which is how this stylesheet holds a card back to 88% ink —
 * computes to CSS Color 4 `color(srgb r g b / a)`, whose channels run **0–1**.
 * GSAP's colour parser reads those numbers as 0–255 components, so a tween
 * from `rgb(117, 126, 148)` to a mixed colour interpolates across two
 * different scales: measured mid-sweep, the band ran
 * `color(srgb 2.17 …)` → `color(srgb 95.03 …)`, every channel far above white
 * and clamped there. The held-back blocks flared solid white instead of
 * sweeping — brighter than either end of their own tween.
 *
 * Anything already in legacy `rgb()`/`rgba()` form passes through. Anything
 * unrecognised falls back rather than being handed over to be mangled, so a
 * future colour syntax degrades to a plain reveal instead of a white flash.
 */
const LEGACY_RGB = /^rgba?\(/;
const MODERN_SRGB =
  /^color\(srgb\s+([^\s/]+)\s+([^\s/]+)\s+([^\s/]+)(?:\s*\/\s*([^\s)]+))?\s*\)$/;

function toTweenableColour(value: string, fallback: string): string {
  const raw = value.trim();
  if (LEGACY_RGB.test(raw)) return raw;

  const parts = MODERN_SRGB.exec(raw);
  if (!parts) return fallback;

  const unit = (c: string) => {
    const n = c.endsWith("%") ? parseFloat(c) / 100 : parseFloat(c);
    return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : null;
  };
  const channels = [parts[1], parts[2], parts[3]].map(unit);
  if (channels.some((c) => c === null)) return fallback;

  const alpha = parts[4] === undefined ? 1 : unit(parts[4]);
  if (alpha === null) return fallback;

  const [r, g, b] = channels.map((c) => Math.round((c as number) * 255));
  return alpha >= 1
    ? `rgb(${r}, ${g}, ${b})`
    : `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Splits `root` into word spans and records, for each one, the colour CSS had
 * already given it.
 *
 * The tween lands on *that* colour rather than a single global ink, so blocks
 * the design deliberately holds back — cards at 88% ink, expander bodies at
 * 92%, the muted `.position` and `.problem-list` — arrive exactly where the
 * stylesheet put them. Bringing them into the sweep must not flatten the
 * hierarchy that separates a card from the column.
 */
function splitWords(
  root: HTMLElement,
  inkOf: Map<HTMLElement, string>,
  fallbackInk: string,
): HTMLElement[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest(KEEPS_ITS_COLOUR)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });

  // read every colour up front, before a single node is replaced — reading
  // computed style back and forth across DOM writes would thrash style recalc
  const runs: { node: Text; ink: string }[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.textContent?.trim()) continue;
    const parent = node.parentElement;
    if (!parent) continue;
    runs.push({
      node,
      ink: toTweenableColour(getComputedStyle(parent).color, fallbackInk),
    });
  }

  const words: HTMLElement[] = [];
  for (const { node, ink } of runs) {
    const fragment = document.createDocumentFragment();
    // keep the separators — splitting on a capturing group preserves them, so
    // the re-assembled text is byte-identical and nothing reflows
    for (const part of (node.textContent ?? "").split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        continue;
      }
      const span = document.createElement("span");
      span.className = WORD_CLASS;
      span.textContent = part;
      fragment.appendChild(span);
      inkOf.set(span, ink);
      words.push(span);
    }
    node.replaceWith(fragment);
  }
  return words;
}

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any = null;
    let stopWatchingHeight: (() => void) | null = null;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const styles = getComputedStyle(document.documentElement);
      const read = styles.getPropertyValue("--color-read").trim() || "#b6c0d3";
      const ink = styles.getPropertyValue("--color-ink").trim() || "#eef2fb";
      const rungHeld =
        styles.getPropertyValue("--rung-held").trim() || "rgba(238,242,251,0.64)";

      const inkOf = new Map<HTMLElement, string>();

      ctx = gsap.context(() => {
        /* --- the prose read-along ---------------------------------------- */
        const blocks = document.querySelectorAll<HTMLElement>(
          '[data-reveal="text"]',
        );

        blocks.forEach((block) => {
          block.querySelectorAll<HTMLElement>(PROSE).forEach((run) => {
            const words = splitWords(run, inkOf, ink);
            if (words.length === 0) return;

            gsap.fromTo(
              words,
              { color: read },
              {
                // each word returns to the colour CSS gave it, not to one
                // global ink — see `splitWords`
                color: (_i: number, target: HTMLElement) =>
                  inkOf.get(target) ?? ink,
                ease: "none",
                duration: FRONT_WORDS * WORD_STEP,
                stagger: WORD_STEP,
                scrollTrigger: {
                  trigger: run,
                  // The sweep has to finish *at* the reading line, not below
                  // it: ending at "bottom 60%" meant every word was already
                  // lit by the time it was comfortable to read, so the effect
                  // was invisible. Running to "bottom 38%" keeps a live
                  // gradient across the band the eye is actually in.
                  start: "top 95%",
                  end: "bottom 38%",
                  scrub: 0.3,
                },
              },
            );
          });
        });

        /* --- the ladder primes what is coming ----------------------------- */
        const ladder = document.querySelector<HTMLElement>(
          '[data-reveal="ladder"]',
        );
        if (ladder) {
          const ours = ladder.querySelectorAll<HTMLElement>(".rung-ours");
          if (ours.length > 0) {
            // Resist and Reform are where the street already is; the two this
            // movement stands on come up as the reader scrolls toward them.
            // The start tone must match `.rung`'s held-back colour, or the two
            // rungs that carry the argument open *dimmer* than the two that are
            // meant to recede and the ladder reads backwards. Weight already
            // separates them before the scroll begins.
            gsap.fromTo(
              ours,
              { color: rungHeld },
              {
                color: ink,
                ease: "none",
                stagger: 0.5,
                scrollTrigger: {
                  trigger: ladder,
                  start: "top top",
                  end: "+=60%",
                  scrub: 0.4,
                },
              },
            );
          }
        }
      });

      // fonts land after first paint and change every line box
      document.fonts?.ready
        .then(() => ScrollTrigger.refresh())
        .catch(() => {});

      /* --- the page changes height under its own triggers ----------------- */
      // `<details>` is the one thing here that resizes the document after
      // load, and the page invites it twice ("see it in one learner", "the
      // problems we can't solve alone"). Opening both adds ~830px. Every
      // trigger below them caches its start/end in pixels, so without this
      // they stay measured against a page that no longer exists and the whole
      // back third of the manifesto arrives already lit — beat 7 measured
      // 100% revealed where it should have been 68%. ScrollTrigger cannot see
      // this on its own; it has to be told.
      const expanders = Array.from(document.querySelectorAll("details"));
      // one frame later, so the new layout is the thing being measured
      const remeasure = () =>
        requestAnimationFrame(() => ScrollTrigger.refresh());
      expanders.forEach((el) => el.addEventListener("toggle", remeasure));
      stopWatchingHeight = () =>
        expanders.forEach((el) => el.removeEventListener("toggle", remeasure));
    })();

    return () => {
      cancelled = true;
      stopWatchingHeight?.();
      ctx?.revert();
    };
  }, []);

  return null;
}
