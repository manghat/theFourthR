import Link from "next/link";

import { PROBLEMS } from "@/content/problems";
import { SITE } from "@/content/site";
import { MapFigure } from "./MapFigure";

/**
 * COPY.md §1, beats 1–8 — verbatim.
 *
 * The bracketed beat names in COPY.md are structural annotations, not shipped
 * copy, so they appear here as comments and as `aria-label`s on the sections
 * (landmark navigation) — never as visible headings. Straight quotes are set
 * as typographic ones; that is rendering, not a copy change.
 *
 * If a word needs to change, change COPY.md first and note it in the journal.
 */
export function Manifesto() {
  return (
    <div className="manifesto">
      {/* BEAT 1 — HOOK */}
      <section className="beat column" data-reveal="text" aria-label="The hook">
        <p className="lead">
          Every child is born asking why. Relentless, fearless, a hundred times
          a day.
        </p>
        <p className="lead">
          Then we teach them to stop. And most of us never start again.
        </p>
      </section>

      {/* BEAT 2 — THE BREAK (the one oppositional beat) */}
      <section className="beat column" data-reveal="text" aria-label="The break">
        <p>
          We built schools for a world that needed factory workers and clerks:
          sit still, memorize, repeat it back on the test. Two centuries later
          the test is still the point — and it still decides who gets a life.
        </p>
        <p>
          That machine is now both <strong>captured</strong> and{" "}
          <strong>obsolete</strong>.
        </p>
        {/* the two words the beat turns on, set as a diptych rather than two
            more paragraphs in the same column */}
        <div className="diptych breakout">
          <div className="facet">
            <em className="facet-name">Captured</em>
            <p>
              the curriculum is written by whoever holds the pen, and the exams
              that gate a child’s entire future can be leaked, bought, and
              rigged. In India right now, a generation that watched its exams
              get sold is in the streets, having named itself after the one
              creature nobody has ever managed to exterminate.
            </p>
          </div>
          <div className="facet">
            <em className="facet-name">Obsolete</em>
            <p>
              the whole machine was built to mass-produce the single thing a
              machine now does better than any human alive: follow instructions.
              Which is why the qualification you were promised would carry you
              isn’t carrying you either.
            </p>
          </div>
        </div>
      </section>

      {/* BEAT 3 — WHY NOW */}
      <section className="beat column" data-reveal="text" aria-label="Why now">
        <p>
          AI is the hinge. The same force that makes the old model pointless —
          why grind children into instruction-followers when software follows
          instructions for free? — is also, for the first time in history, what
          can give <em>every</em> learner a patient, personal tutor: one that
          never rushes, never shames, never runs out of time.
        </p>
        <p className="pull">
          The exam factory is finally obsolete, and its replacement is finally
          buildable. Same force, both ways.
        </p>
      </section>

      <hr className="rule column" />

      {/* BEAT 4 — THE BELIEF (lyrical peak — the fourth-R payoff) */}
      <section className="beat column" data-reveal="text" aria-label="The belief">
        <p className="peak">
          There was always a fourth thing school was meant to protect, and
          quietly left off the list.
        </p>
        <p className="peak">
          Not reading, writing, or arithmetic.
          {/* the payoff the whole page has been walking toward — it earns the
              largest type on the page after the hero */}
          <span className="reveal">Curiosity.</span>
          It was never an <em>R</em>, because it never fit their list. It won’t
          sit still. It can’t be standardized. It asks the questions the test
          didn’t plan for. So it got dropped.
        </p>
        <p>
          But it doesn’t die. Drill it out of a classroom and it grows back
          under the door. It is the most stubborn, un-killable thing about a
          human being — the one part of us no policy and no machine can
          exterminate.{" "}
          <span className="aside">
            (The kids in the street picked the right animal.)
          </span>
        </p>
        <p className="kicker">This is the fourth R. And it’s the whole thing.</p>
      </section>

      <hr className="rule column" />

      {/* BEAT 5 — WHAT LEARNING BECOMES (educator-facing; expandable) */}
      <section className="beat column" data-reveal="text" aria-label="What learning becomes">
        <p className="peak">So build learning around it.</p>
        <p>
          Not a syllabus handed down, but a <strong>living map</strong> of what
          humans know — where a learner starts from their <em>own</em> question
          and watches the next regions light up as they follow it. Depth isn’t a
          rank against other people; it’s territory you’ve actually crossed,
          proven by what you can make and defend. And the teacher isn’t replaced
          — they’re freed: less grading and crowd control, more mentoring,
          provoking, designing the map. The most human parts of the job become
          the whole job.
        </p>

        <MapFigure />

        <details className="expander">
          <summary>see it in one learner</summary>
          <div className="expander-body">
            <p>
              Someone asks <em>why does music give you chills?</em> Following
              it, the map lights up: dopamine and anticipation, sound as waves,
              the math of why an octave sounds <em>right</em>, the craft of
              composing. They write a short passage built to land the shiver.
              Their tutor asks: <em>that key change did it — what actually
              changed, and could you do it on purpose?</em> They rework it. A
              friend hears it and feels the chill too.
            </p>
            <p>
              No test was taken. Something real was made — and they are now the
              kind of person who can make it happen again. That’s a ten-year-old.
              It’s also a forty-year-old whose whole field just moved under them.
              Curiosity has no expiry date.
            </p>
            <p className="position">
              <strong>
                One position we’ll defend, and expect to argue about:
              </strong>{" "}
              the question is no longer <em>can you do it unaided</em>. Machines
              are part of how work gets done now, so what’s worth assessing is
              what you made and how well you directed them to get there — with
              the learner still the one doing the becoming.
            </p>
          </div>
        </details>
      </section>

      {/* BEAT 6 — WHAT WE’LL BUILD (technologist-facing; expandable) */}
      <section className="beat column" data-reveal="text" aria-label="What we’ll build">
        <p>
          Making that real — for every curious mind on Earth — is an engineering
          problem worth a life’s work. We won’t pretend to have the architecture.
          We’re here to find the people who’ll choose it with us. But we know the
          properties we won’t trade away:
        </p>

        {/* four named principles — discrete things, so they get discrete cards
            rather than four more bullets in the column */}
        <ul className="properties breakout">
          <li>
            <strong className="prop-name">
              The learner owns their trajectory.
            </strong>
            Not a school, not a company. Theirs — under their own consent,
            guardian-held while they’re young.
          </li>
          <li>
            <strong className="prop-name">Public money in the light.</strong>
            Every pooled dollar traceable toward the learning it bought. Today
            the honest version of that promise reaches the grant wallet, not the
            child — closing that gap is one of the open problems below, and we’d
            rather say so than sell it to you.
          </li>
          <li>
            <strong className="prop-name">An open commons.</strong>
            What we learn about <em>how humans learn</em> — aggregated, stripped
            of the person, given to everyone. Never a child’s record. Never for
            sale.
          </li>
          <li>
            <strong className="prop-name">Built to last.</strong>
            A public good funded like Wikipedia, not a startup built to be sold.
          </li>
        </ul>

        <p style={{ marginTop: "1.4em" }}>
          Insist on the property. Come help us choose the <em>how</em>.
        </p>

        <details className="expander">
          <summary>the problems we can’t solve alone</summary>
          <div className="expander-body">
            {/* the same eight names, but each one now goes somewhere — the
                middle-dot run was the densest text on the page */}
            <ul className="chips">
              {PROBLEMS.filter((p) => p.piece === "build").map((problem) => (
                <li key={problem.id}>
                  <Link className="chip" href={`/problems#${problem.id}`}>
                    {problem.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="problem-list">
              — and six more on the learning side.
            </p>
            <p>
              <Link className="link" href="/problems">
                → Read all fourteen
              </Link>
            </p>
          </div>
        </details>
      </section>

      <hr className="rule column" />

      {/* BEAT 7 — WHAT HAPPENS IF YOU JOIN */}
      <section className="beat column" data-reveal="text" aria-label="What happens if you join">
        <p>
          We’re not here to fight the old system. We’re here to make it
          irrelevant by building the better thing next to it.
        </p>
        <p>That work has started, and it’s small on purpose.</p>
        {/* the one concrete commitment on the page — it should not read like
            the sentence before it */}
        <p className="callout">
          <strong>
            Over the next ninety days we’re building one thing: a living map of a
            single domain, with a Socratic tutor on it, that one real learner can
            follow from their own question.
          </strong>{" "}
          Open source from the first commit — the problems, the arguments, the
          code, and everything that breaks, in public.
        </p>
        <p>
          There’s room in that “we” for you, whatever you bring. Educators and
          learning designers. Engineers. Storytellers. People who would fund a
          genuine public good. The question was never whether you belong here.
        </p>
      </section>

      {/* BEAT 8 — THE ASK */}
      <section className="beat column" data-reveal="text" aria-label="The ask">
        <p className="kicker">It’s what you’d bring.</p>
        <p>Curiosity is the one thing they could never quite kill.</p>
        <p className="finale">Let’s build what it deserves.</p>
      </section>

      {/* Signature block — immediately above the join panel */}
      <div className="column" style={{ marginTop: "clamp(2rem,6vh,3rem)" }}>
        <p className="signature">
          Written and signed by <strong>{SITE.signer}</strong>, {SITE.city}.
          <br />
          No institution behind this yet — that’s what the list below is for.
          <br />
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
        </p>
      </div>
    </div>
  );
}
