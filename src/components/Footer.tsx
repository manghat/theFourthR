import { STANDING } from "@/content/join";
import { SITE } from "@/content/site";

const Sep = () => (
  <span className="footer-sep" aria-hidden="true">
    ·
  </span>
);

/** COPY.md §5 — footer. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="column-wide">
        <nav className="footer-inner" aria-label="Site">
          <span className="brand">{STANDING.footerBrand}</span>
          <Sep />
          <span>{STANDING.footerSub}</span>
          <Sep />
          <a href="/problems">the problems</a>
          <Sep />
          <a href="/signed">who&rsquo;s signed</a>
          <Sep />
          <a href={SITE.repoUrl} rel="noreferrer">
            the work
          </a>
          <Sep />
          <a href="/privacy">privacy</a>
          <Sep />
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
        </nav>
      </div>
    </footer>
  );
}
