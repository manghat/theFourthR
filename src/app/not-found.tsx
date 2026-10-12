import Link from "next/link";

import { STANDING } from "@/content/join";

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ paddingBlock: "var(--s8) var(--s10)" }}>
      <p className="label">404</p>
      <h1 className="ladder" style={{ fontSize: "clamp(3rem, 1rem + 7vw, 6.5rem)", margin: "var(--s5) 0 var(--s6)" }}>
        <span className="rung rung-receding">Resist.</span>
        <span className="rung rung-receding">Reform.</span>
        <span className="rung rung-receding">Re-create.</span>
        <span className="rung rung-final">Re-route.</span>
      </h1>
      <p className="lead" style={{ maxWidth: "26em", margin: "0 0 var(--s6)" }}>
        {STANDING.notFound.title} {STANDING.notFound.body}
      </p>
      <Link prefetch={false} href="/" className="btn btn-primary">
        {STANDING.notFound.link} <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
