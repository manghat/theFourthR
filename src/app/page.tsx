import Link from "next/link";

import { SessionReplay } from "@/components/SessionReplay";
import { SignBlock } from "@/components/SignBlock";
import {
  ARCH,
  BUILD,
  CONTRIBUTE,
  EVALS,
  HOME_HERO,
  OPEN_PROBLEMS,
  ROADMAP,
  SPEC,
  TENETS,
  WHY,
  DEMO,
  type Mod,
  type TenetStatus,
} from "@/content/home";
import { PROBLEMS, GROUPS } from "@/content/problems";
import { SITE } from "@/content/site";
import "./home.css";

/** The repo bar's numbers are cached for an hour (lib/github.ts). */
export const revalidate = 3600;

/** `a → b` in backticks renders as code; everything else is plain text. */
function Code({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
    </>
  );
}

const STATUS_CLASS: Record<TenetStatus, string> = { shipped: "ok", partly: "part", "not yet": "open" };

function SectionHead({ id, sec, title, aside }: { id: string; sec: string; title: string; aside: string }) {
  return (
    <header className="pm-shead">
      <span className="pm-sec">{sec}</span>
      <h2 id={id} className="h2">
        {title}
      </h2>
      <p className="pm-aside">{aside}</p>
    </header>
  );
}

function ModBox({ m }: { m: Mod }) {
  return (
    <div className={`pm-mod is-${m.state}`}>
      <b>
        {m.problem ? <span className="pm-pn">{m.problem}</span> : null}
        {m.problem ? " " : null}
        {m.name}
      </b>
      {m.meta ? <span className="pm-m">{m.meta}</span> : null}
    </div>
  );
}

export default function Home() {
  const groupName = Object.fromEntries(GROUPS.map((g) => [g.id, g.name.toLowerCase()]));

  // A work by a named person — not an Organization: there is no entity yet.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: SITE.title,
    description: SITE.description,
    url: SITE.url,
    inLanguage: "en",
    dateCreated: "2026-10",
    author: { "@type": "Person", name: SITE.signer, homeLocation: { "@type": "Place", name: SITE.city } },
    hasPart: { "@type": "SoftwareSourceCode", name: BUILD.name, codeRepository: BUILD.repoUrl, license: BUILD.licence },
  };

  return (
    <main id="main" className="pm">
      <div className="wrap">
        <div className="pm-hero">
          <div>
            <p className="label">{HOME_HERO.label}</p>
            <h1>
              {HOME_HERO.title} <em>{HOME_HERO.titleAccent}</em>
            </h1>
            <p className="lead">{HOME_HERO.lede}</p>
            <div className="pm-actions">
              <a className="btn btn-primary" href="#demo">
                {HOME_HERO.ctaPrimary} <span aria-hidden="true">↓</span>
              </a>
              <a className="btn btn-ghost" href={BUILD.repoUrl}>
                {HOME_HERO.ctaSecondary} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div>
            <dl className="pm-spec" aria-label="The project at a glance">
              {SPEC.map((row) => (
                <div key={row.k}>
                  <dt>{row.k}</dt>
                  <dd>
                    {row.v}
                    {row.note ? <small> · {row.note}</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="pm-name">
              {HOME_HERO.name}{" "}
              <Link prefetch={false} href="/manifesto" className="textlink">
                {HOME_HERO.manifestoLink} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </div>

      <section className="pm-section" aria-labelledby="why-title">
        <div className="wrap">
          <SectionHead id="why-title" {...WHY} />
          <div className="pm-why">
            {WHY.facts.map((f) => (
              <div key={f.big}>
                <span className="pm-mlabel">{f.tag}</span>
                <p className="pm-big">{f.big}</p>
                <p>{f.text}</p>
                <a className="pm-src" href={f.src.href}>
                  {f.src.label}
                </a>
              </div>
            ))}
          </div>
          <p className="pm-thesis">
            {WHY.thesisBefore}
            <em>{WHY.thesisAccent}</em>
            {WHY.thesisAfter}
          </p>
        </div>
      </section>

      <section id="demo" className="pm-section" aria-labelledby="demo-title">
        <div className="wrap">
          <SectionHead id="demo-title" sec={DEMO.sec} title={DEMO.title} aside={DEMO.aside} />
          <div className="pm-demo">
            <SessionReplay />
            <aside className="pm-evals" aria-label="Latest evaluation">
              <p className="label">{EVALS.label}</p>
              <h3>{EVALS.title}</h3>
              <p>{EVALS.body}</p>
              <table className="pm-etable">
                <thead>
                  <tr>
                    <th scope="col">{EVALS.head}</th>
                    <th scope="col" className="pm-right">
                      result
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EVALS.rows.map((r) => (
                    <tr key={r.k}>
                      <td>{r.k}</td>
                      <td className={`pm-v ${r.tone}`}>{r.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="pm-efoot">
                <a href={EVALS.reportUrl}>{EVALS.reportLabel}</a>
                <br />
                {EVALS.foot}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section id="tenets" className="pm-section" aria-labelledby="tenets-title">
        <div className="wrap">
          <SectionHead id="tenets-title" sec={TENETS.sec} title={TENETS.title} aside={TENETS.aside} />
          <ol className="pm-tenets">
            {TENETS.items.map((t) => (
              <li key={t.id} className="pm-tenet">
                <div className="pm-no">
                  <span>{t.id}</span>
                  <span className={`pm-st ${STATUS_CLASS[t.status]}`}>{t.status}</span>
                </div>
                <div>
                  <h3>{t.title}</h3>
                  <p className="pm-why-t">{t.why}</p>
                </div>
                <div className="pm-incode">
                  <span className="pm-mlabel">{t.label}</span>
                  <p>
                    <Code text={t.now} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="architecture" className="pm-section" aria-labelledby="arch-title">
        <div className="wrap">
          <SectionHead id="arch-title" sec={ARCH.sec} title={ARCH.title} aside={ARCH.aside} />
          <div className="pm-arch-wrap" tabIndex={0} role="region" aria-label="Architecture, scrolls sideways on small screens">
            <table className="pm-arch">
              <thead>
                <tr>
                  <td />
                  {ARCH.cols.map((c) => (
                    <th key={c.name} scope="col">
                      {c.name}
                      <small>{c.sub}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ARCH.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      {r.name}
                      <small>{r.sub}</small>
                    </th>
                    {r.cells.map((cell, i) => (
                      <td key={i}>
                        {cell.map((m) => (
                          <ModBox key={m.name} m={m} />
                        ))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pm-legend">
            <span>
              <i className="is-built" />
              {ARCH.legend.built}
            </span>
            <span>
              <i className="is-half" />
              {ARCH.legend.half}
            </span>
            <span>
              <i className="is-todo" />
              {ARCH.legend.todo}
            </span>
            <span className="pm-stack">{ARCH.stack}</span>
          </div>
        </div>
      </section>

      <section id="roadmap" className="pm-section" aria-labelledby="road-title">
        <div className="wrap">
          <SectionHead id="road-title" sec={ROADMAP.sec} title={ROADMAP.title} aside={ROADMAP.aside} />
          <div className="pm-road">
            {ROADMAP.phases.map((p) => (
              <div key={p.tone} className={`pm-phase is-${p.tone}`}>
                <span className={`pm-st ${p.tone === "now" ? "ok" : p.tone === "next" ? "part" : "open"}`}>{p.chip}</span>
                <h3>{p.title}</h3>
                <p className="pm-sub">{p.sub}</p>
                <ul>
                  {p.items.map((it) => (
                    <li key={it.text}>
                      <span>
                        {it.text}
                        {it.ref ? (
                          <>
                            {" "}
                            <a className="pm-ref" href={`${BUILD.repoUrl}/issues/${it.ref}`}>
                              #{it.ref}
                            </a>
                          </>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-problems" className="pm-section" aria-labelledby="problems-title">
        <div className="wrap">
          <SectionHead id="problems-title" sec={OPEN_PROBLEMS.sec} title={OPEN_PROBLEMS.title} aside={OPEN_PROBLEMS.aside} />
          <ul className="pm-issues">
            {PROBLEMS.map((p, i) => {
              const started = OPEN_PROBLEMS.started.includes(p.id);
              return (
                <li key={p.id}>
                  <Link prefetch={false} className="pm-issue" href={`/first-question#${p.id}`}>
                    <span className="pm-id">#{String(i + 1).padStart(2, "0")}</span>
                    <span className="pm-t">{p.name}</span>
                    <span className={`pm-st ${started ? "part" : "open"}`}>{started ? "started" : "open"}</span>
                    <span className="pm-g">
                      {groupName[p.group]}
                      {started ? ` · started in ${BUILD.name}` : ""}
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link prefetch={false} className="pm-issue is-missing" href="/problems/take?p=other">
                <span className="pm-id">#15?</span>
                <span className="pm-t">{OPEN_PROBLEMS.missing.title}</span>
                <span className="pm-st open">propose</span>
                <span className="pm-g">{OPEN_PROBLEMS.missing.group}</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="contribute" className="pm-section" aria-labelledby="contribute-title">
        <div className="wrap">
          <SectionHead id="contribute-title" sec={CONTRIBUTE.sec} title={CONTRIBUTE.title} aside={CONTRIBUTE.aside} />
          <div className="pm-contrib">
            <div>
              <span className="pm-step">{CONTRIBUTE.run.step}</span>
              <h3>{CONTRIBUTE.run.title}</h3>
              <p>
                {CONTRIBUTE.run.body}{" "}
                <a href={`${BUILD.repoUrl}#run-it`} className="textlink">
                  Readme <span aria-hidden="true">↗</span>
                </a>
              </p>
              <pre className="pm-term">
                {CONTRIBUTE.run.term.map((line) => (
                  <span key={line} className={line.startsWith("#") ? "pm-c" : undefined}>
                    {line}
                    {"\n"}
                  </span>
                ))}
              </pre>
            </div>
            <div>
              <span className="pm-step">{CONTRIBUTE.take.step}</span>
              <h3>{CONTRIBUTE.take.title}</h3>
              <p>{CONTRIBUTE.take.body}</p>
              <Link prefetch={false} className="btn btn-primary" href="/first-question#problems">
                {CONTRIBUTE.take.link} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <div>
              <span className="pm-step">{CONTRIBUTE.argue.step}</span>
              <h3>{CONTRIBUTE.argue.title}</h3>
              <p>{CONTRIBUTE.argue.body}</p>
              {SITE.repoUrl ? (
                <a className="btn btn-ghost" href={`${SITE.repoUrl}/issues`}>
                  {CONTRIBUTE.argue.link} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <SignBlock />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
