import Link from "next/link";

import { STANDING } from "@/content/join";
import { BUILD } from "@/content/home";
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
            <Link prefetch={false} href="/">The project</Link>
            <Link prefetch={false} href="/manifesto">The manifesto</Link>
            <Link prefetch={false} href="/first-question">First Question</Link>
            <Link prefetch={false} href="/first-question#problems">The fourteen problems</Link>
            <Link prefetch={false} href="/signed">Who’s in</Link>
            <Link prefetch={false} href="/first-question#sign">Join the work</Link>
            <Link prefetch={false} href="/privacy">Privacy</Link>
            {SITE.repoUrl ? <a href={SITE.repoUrl}>The site’s code</a> : null}
            <a href={BUILD.repoUrl}>{BUILD.name}’s code</a>
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{STANDING.footerLine}</p>
          <p>
            Written by {SITE.signer}, {SITE.city}.
          </p>
        </div>
      </div>
    </footer>
  );
}
