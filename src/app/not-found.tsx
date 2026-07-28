import Link from "next/link";

import { STANDING } from "@/content/join";

/** COPY.md §5 — 404. */
export default function NotFound() {
  return (
    <main id="main" className="column page-head" style={{ paddingBottom: "6rem" }}>
      <p className="eyebrow">404</p>
      <p className="page-h1">
        {STANDING.notFound[0]}
        <Link className="link" href="/">
          {STANDING.notFound[1]}
        </Link>
        {STANDING.notFound[2]}
      </p>
    </main>
  );
}
