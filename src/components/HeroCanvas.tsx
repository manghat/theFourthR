"use client";

import { useEffect, useRef } from "react";

/**
 * The one canvas moment (ticket 05): a drifting star-field, a warm radial glow,
 * and embers rising off the word "curiosity" — curiosity catching fire in the
 * cold.
 *
 * It is decoration and nothing else. Every word in the hero is real, selectable
 * HTML text sitting above this layer; the canvas is `aria-hidden` and the page
 * reads identically with JavaScript off. Hero band only — the reading column
 * below stays a quiet document (decision #28).
 */

type Star = { x: number; y: number; r: number; tw: number; sp: number };
type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  hot: boolean;
};

const STAR_DENSITY = 1 / 9000; // stars per px² of band
const MAX_STARS = 150;
const MAX_EMBERS = 90;

export function HeroCanvas({
  anchorId,
  showEmbers = true,
}: {
  /** element the glow and embers centre on */
  anchorId?: string;
  /** screen 1 gets a bare star-field; the accent belongs to `curiosity` alone */
  showEmbers?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    const band = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !ctx || !band) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let onScreen = true;
    let start = 0;
    let stars: Star[] = [];
    let embers: Ember[] = [];
    const word = { x: 0, y: 0, w: 0, h: 0 };

    function measure() {
      const rect = band!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const anchor = anchorId ? document.getElementById(anchorId) : null;
      if (anchor) {
        const wr = anchor.getBoundingClientRect();
        word.x = wr.left - rect.left;
        word.y = wr.top - rect.top;
        word.w = wr.width;
        word.h = wr.height;
      } else {
        word.x = width * 0.1;
        word.y = height * 0.55;
        word.w = width * 0.4;
        word.h = 60;
      }
    }

    function seed() {
      const count = Math.min(
        MAX_STARS,
        Math.round(width * height * STAR_DENSITY),
      );
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        tw: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random(),
      }));
      embers = [];
    }

    function spawnEmber(aged = false): Ember {
      const max = 60 + Math.random() * 70;
      // Size the ember to the type, not to the screen: at phone sizes a fixed
      // 2px ember sits on the glyph faces instead of rising off them.
      const scale = Math.min(1, word.h / 76);
      return {
        x: word.x + Math.random() * word.w,
        // start at the baseline, so they climb past the word rather than
        // through it
        y: word.y + word.h * 0.82,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.3 + Math.random() * 0.8),
        life: aged ? Math.random() * max : 0,
        max,
        r: (Math.random() * 1.5 + 0.45) * scale,
        hot: Math.random() > 0.5,
      };
    }

    function draw(now: number) {
      // A frame is "static" when nothing will follow it: reduced motion, a
      // hero scrolled out of view, or a backgrounded tab. Static frames get a
      // full, aged ember field so the picture is complete in one pass.
      const animating = !reduce && onScreen && !document.hidden;
      const t = (now - start) / 1000;
      ctx!.clearRect(0, 0, width, height);

      // star-field
      for (const s of stars) {
        const alpha = !animating
          ? 0.36
          : 0.22 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.3 * s.sp + s.tw));
        ctx!.globalAlpha = alpha;
        ctx!.fillStyle = "#9fb4dd";
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      // warm glow behind "curiosity" — additive, so it reads as light thrown
      // onto the dark rather than a milky wash laid over it
      if (showEmbers) {
        const gx = word.x + word.w * 0.5;
        const gy = word.y + word.h * 0.55;
        const gr = Math.max(word.w, 180) * 1.15;
        const glow = ctx!.createRadialGradient(gx, gy, 0, gx, gy, gr);
        glow.addColorStop(0, "rgba(247,197,107,.17)");
        glow.addColorStop(0.28, "rgba(247,180,90,.075)");
        glow.addColorStop(0.6, "rgba(247,170,80,.02)");
        glow.addColorStop(1, "rgba(247,170,80,0)");
        ctx!.globalCompositeOperation = "lighter";
        ctx!.fillStyle = glow;
        ctx!.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
        ctx!.globalCompositeOperation = "source-over";

        // embers rising off the word
        if (!animating) {
          while (embers.length < 22) embers.push(spawnEmber(true));
        } else if (embers.length < MAX_EMBERS && Math.random() < 0.8) {
          embers.push(spawnEmber());
        }

        for (let i = embers.length - 1; i >= 0; i -= 1) {
          const e = embers[i];
          if (animating) {
            e.life += 1;
            e.x += e.vx;
            e.y += e.vy;
            e.vy -= 0.002;
            if (e.life >= e.max) {
              embers.splice(i, 1);
              continue;
            }
          }
          const fade = 1 - e.life / e.max;
          ctx!.globalAlpha = Math.min(1, fade * 1.4);
          ctx!.fillStyle = e.hot ? "#ffe6ab" : "#f7c56b";
          ctx!.beginPath();
          ctx!.arc(e.x, e.y, e.r * fade + 0.3, 0, Math.PI * 2);
          ctx!.fill();
        }
        ctx!.globalAlpha = 1;
      }

      // reduced motion, an off-screen hero, or a hidden tab all stop here
      raf = animating ? requestAnimationFrame(draw) : 0;
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function play() {
      stop();
      start = performance.now() - 400; // begin mid-twinkle, not from black
      // Always paint one frame — a page opened in a background tab should
      // already be drawn when the reader finally looks at it. `draw` only
      // schedules the next frame when it is worth running.
      draw(performance.now());
    }

    function restart() {
      measure();
      seed();
      play();
    }

    restart();

    // --- lifecycle ---------------------------------------------------------

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(restart, 160);
    };

    const onVisibility = () => (document.hidden ? stop() : play());

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduce = event.matches;
      restart();
    };

    // pause the loop the moment the hero leaves the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) play();
        else stop();
      },
      { threshold: 0 },
    );
    observer.observe(band);

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotionChange);

    // fonts land after first paint and move the word — re-measure once
    document.fonts?.ready.then(restart).catch(() => {});

    return () => {
      stop();
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [anchorId, showEmbers]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
