import Link from "next/link";

import { STANDING } from "@/content/join";
import { SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-ladder">
            <span>Resist. Reform. Re-create.</span> <em>Reimagine.</em>
          </p>
          <nav className="footer-nav" aria-label="Footer">
            <Link prefetch={false} href="/">The manifesto</Link>
            <Link prefetch={false} href="/problems">The fourteen problems</Link>
            <Link prefetch={false} href="/signed">Who’s signed</Link>
            <Link prefetch={false} href="/#sign">Sign it</Link>
            <Link prefetch={false} href="/privacy">Privacy</Link>
            {SITE.repoUrl ? <a href={SITE.repoUrl}>The work</a> : null}
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{STANDING.footerLine}</p>
          <p>
            Signed by {SITE.signer}, {SITE.city}.
          </p>
        </div>
      </div>
    </footer>
  );
}
