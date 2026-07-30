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
 */

const WORD_CLASS = "rw";

/**
 * Runs that already own their colour and must not be repainted to ink: the
 * gold `Curiosity.` payoff, the gold accent word, the muted parenthetical, and
 * links. Repainting these would quietly destroy the one-accent rule.
 */
const KEEPS_ITS_COLOUR = ".reveal, .spark, .aside, a";

function splitWords(root: HTMLElement): HTMLElement[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest(KEEPS_ITS_COLOUR)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  const words: HTMLElement[] = [];
  for (const node of textNodes) {
    const value = node.textContent ?? "";
    if (!value.trim()) continue;

    const fragment = document.createDocumentFragment();
    // keep the separators — splitting on a capturing group preserves them, so
    // the re-assembled text is byte-identical and nothing reflows
    for (const part of value.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        continue;
      }
      const span = document.createElement("span");
      span.className = WORD_CLASS;
      span.textContent = part;
      fragment.appendChild(span);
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

      ctx = gsap.context(() => {
        /* --- the prose read-along ---------------------------------------- */
        const blocks = document.querySelectorAll<HTMLElement>(
          '[data-reveal="text"]',
        );

        blocks.forEach((block) => {
          // display lines and card text keep their own colour; only run this
          // on the paragraphs that carry the argument
          const paragraphs = block.querySelectorAll<HTMLElement>(
            ":scope > p:not(.callout):not(.finale)",
          );

          paragraphs.forEach((paragraph) => {
            const words = splitWords(paragraph);
            if (words.length === 0) return;

            gsap.fromTo(
              words,
              { color: read },
              {
                color: ink,
                ease: "none",
                stagger: 0.4,
                scrollTrigger: {
                  trigger: paragraph,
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
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return null;
}
