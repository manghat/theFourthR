import Link from "next/link";

export function PageHead({
  label,
  title,
  lead,
}: {
  label: string;
  title: string;
  lead?: React.ReactNode;
}) {
  return (
    <header className="wrap page-head">
      <p className="label">{label}</p>
      <h1 className="page-title">{title}</h1>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}

export function SignBand({
  text,
  secondary,
}: {
  text: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <div className="wrap">
      <div className="cta-band">
        <p>{text}</p>
        <div className="cta-band-actions">
          <Link prefetch={false} href="/first-question#sign" className="btn btn-primary">
            Count me in <span className="arrow" aria-hidden="true">→</span>
          </Link>
          {secondary ? (
            <Link prefetch={false} href={secondary.href} className="btn btn-ghost">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
