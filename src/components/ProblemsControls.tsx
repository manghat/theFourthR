"use client";

import { useEffect, useState } from "react";

/**
 * Conveniences for the problems section; it works without them.
 *   - a `#problem-id` in the URL (from the atlas, a share, or the old
 *     /problems#id links) opens that problem and brings it into view;
 *   - one button opens or closes all fourteen;
 *   - the rail marks the group you're reading.
 */
export function ProblemsControls() {
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement && el.classList.contains("pb")) {
        el.open = true;
        requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    const groups = [...document.querySelectorAll<HTMLElement>(".pb-group")];
    const links = new Map(
      [...document.querySelectorAll<HTMLAnchorElement>(".pb-nav a[data-group]")].map((a) => [a.dataset.group!, a]),
    );
    if (!groups.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id.replace(/^g-/, "");
          links.forEach((a, key) => {
            if (key === id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      },
      // A thin band a third of the way down the screen: whichever group crosses it is "here".
      { rootMargin: "-33% 0px -66% 0px" },
    );
    groups.forEach((g) => io.observe(g));
    return () => io.disconnect();
  }, []);

  function toggleAll() {
    const next = !allOpen;
    document.querySelectorAll<HTMLDetailsElement>("details.pb").forEach((d) => {
      d.open = next;
    });
    setAllOpen(next);
  }

  return (
    <button type="button" className="linkbtn pb-all" onClick={toggleAll} aria-controls="problems">
      {allOpen ? "Close all fourteen" : "Open all fourteen"}
    </button>
  );
}
