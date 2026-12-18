import Link from "next/link";

import {
  ARCH,
  BUILD,
  CONTRIBUTE,
  DEMO,
  EVALS,
  ROADMAP,
  SPEC,
  TENETS,
  WHY,
  type Mod,
  type TenetStatus,
} from "@/content/build";
import { SITE } from "@/content/site";
import { SessionReplay } from "./SessionReplay";

/**
 * First Question's build sections (DECISIONS.md #46, #47): the problem, the
 * tutor working, tenets with their status in the code, architecture, roadmap
 * and how to contribute. Styles: app/first-question/build.css, prefixed `pm-`.
 */

/** Text in backticks renders as code. */
function Code({ text }: { text: string }) {
  return <>{text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}</>;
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
        {m.problem ? <span className="pm-pn">{m.problem} </span> : null}
        {m.name}
      </b>
      {m.meta ? <span className="pm-m">{m.meta}</span> : null}
    </div>
  );
}

export function BuildSpec() {
  return (
    <div className="wrap">
      <dl className="pm-spec pm-spec-band" aria-label="The first build at a glance">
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
    </div>
  );
}

export function BuildWhy() {
  return (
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
  );
}

export function BuildDemo() {
  return (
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
  );
}

export function BuildTenets() {
  return (
    <section id="tenets" className="pm-section" aria-labelledby="tenets-title">
      <div className="wrap">
        <SectionHead id="tenets-title" sec={TENETS.sec} title={TENETS.title} aside={TENETS.aside} />
        {TENETS.groups.map((g) => (
          <div key={g.name} className="pm-tenet-group">
            <h3 className="label pm-group-name">{g.name}</h3>
            <ol className="pm-tenets">
              {g.items.map((t) => (
                <li key={t.id} className="pm-tenet">
                  <div className="pm-no">
                    <span>{t.id}</span>
                    <span className={`pm-st ${STATUS_CLASS[t.status]}`}>{t.status}</span>
                  </div>
                  <div>
                    <h4>{t.title}</h4>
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
        ))}
      </div>
    </section>
  );
}

export function BuildArchitecture() {
  return (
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
  );
}

export function BuildRoadmap() {
  return (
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
  );
}

export function BuildContribute() {
  return (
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
            <Link prefetch={false} className="btn btn-primary" href="#problems">
              {CONTRIBUTE.take.link} <span className="arrow" aria-hidden="true">↑</span>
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
  );
}
