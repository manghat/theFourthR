"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/problems", label: "The problems" },
  { href: "/signed", label: "Who’s signed" },
] as const;

export function Masthead() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="masthead" data-scrolled={scrolled}>
      <div className="wrap masthead-inner">
        <Link href="/" className="wordmark" aria-label="The Fourth R — home">
          The Fourth <span className="r">R</span>
        </Link>
        <nav aria-label="Main">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-text"
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#sign" className="btn btn-primary btn-small">
            Sign
          </Link>
        </nav>
      </div>
    </header>
  );
}
