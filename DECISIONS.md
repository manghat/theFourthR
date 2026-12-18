# DECISIONS — the redo

Calls made on the owner's behalf ("you decide"), with the reason. Numbered; append only.

1. **Work happens on branch `redo`; `main` keeps the July site.** *Why:* everything reopens, but
   the working signup/roster backend should stay recoverable and diffable, and a branch gives
   Vercel a preview URL without touching production.
2. **Stack kept: Next.js 16 · Drizzle/Neon · Resend · Vercel** (owner chose). Front end rebuilt
   from scratch; backend reused only where it is sound after review.
3. **Sign flow (leaning, final in Phase 2): sign first, then "what would you bring?" straight
   after.** *Why:* the old flow put a five-way taxonomy and fourteen problems *before* the name and
   email — the most demanding question at the highest-friction moment, after a very long read. Signing
   is the commitment that matters for reach and the public roster; the piece/problem step comes after,
   saved separately, so its drop-off never costs a signature.
4. **Length (leaning, final in Phase 2): layered.** A short core argument that ends at a sign point
   within the first scrolls on a phone; the depth (the learning vision, the properties, the fourteen
   problems) as optional layers and its own page. *Why:* "too long / wall of text" and "doesn't
   convert" were both named as what's wrong.
5. **Imagery is code-drawn only; zero generated images** (owner chose). Type, layout, SVG and
   canvas/CSS carry the visuals.
6. **Minimum age 16, stated in the consent line, no verification theatre** (ticket 10's suggestion).
   *Why:* the manifesto is about children but the form is not for them; consistent with our own
   guardian-gating principle.
7. **The ninety-day date is dropped** (owner chose); the fourteen problems stay.
8. **Owner delegated every remaining call (2026-10-11): "make your best calls and take the goal of
   building this through."** So Phase 2's stop-and-pick was skipped; three directions were still
   written up (DESIGN.md) and one chosen. Research and QA were delegated to Sonnet subagents; design,
   copy and the build stayed with the lead.
9. **Direction: "Public Record"** — a sourced public document on warm paper, one ink-blue accent.
   *Why:* answers the reader's real question ("is this real / a startup / a political front?")
   before a word is read, and is the opposite of the category (research/category.md) and of the old
   cosmic-dark look the owner disliked. Details and rejected alternatives in DESIGN.md.
10. **A manifesto with footnotes.** Every factual sentence carries a numbered note with a dated
    source, verified by a separate citation-check pass. *Why:* the owner asked for claims to be
    "bullet-proof"; showing the working is both the proof and the brand.
11. **The current protests are not named in the body.** The ECI protests involve opposition parties
    and a direct accusation against the governing party (research/moment.md); naming them in the
    argument would make the site read as partisan. The body speaks of a shared doubt across Kenya,
    Nepal and India; the note states the facts neutrally, with sources. The four-R ladder carries the
    "while the rest is ongoing, build the fourth" stance the owner asked for.
12. **Claims cut or rewritten** per research/claims-vetting.md: the factory/Prussian schooling story,
    "machines follow instructions better than any human", "never shames", "every dollar traceable",
    "obsolete", the cockroach line, and the ninety-day date. Problems regrouped into four themes;
    five added (tutor harm, offline access, language, equity, children's safety).
13. **Light theme only.** Paper is the concept; a dark mode would be a second design to keep honest.
14. **Typefaces: Newsreader + Public Sans** (DESIGN.md). One serif across all reading sizes via its
    optical-size axis; a public-service sans for controls.
15. **Motion: CSS only, GSAP removed.** One authored hero sequence, a pen-stroke underline, rules
    drawing in, a date stamp on signing. No scroll-jacking (a phone reader on 4G must reach the ask
    first). Reduced motion shows the final state.
16. **Signing is insert-only, and step 2 needs a signed token.** The old upsert let anyone who knew
    an email address rewrite a stranger's signature or put them on the public list.
17. **Pieces: added "Research and test it"** for learning scientists and evaluators — the people
    most able to make the claims bullet-proof, who had no box before. Problems are no longer tied to
    a piece; anyone may claim up to three.
18. **The repo link is hidden, not faked**, while the repo is private (CONTENT-GAPS #1).
19. **Database: new Neon project `thefourthr`** (free tier, Singapore, near Bengaluru) with a `dev`
    branch for previews. Production never had data, so migrations were reset.
20. **"Signed so far" appears only when someone has opted in.** An empty list on the homepage would
    read as failure; the honest empty state lives on `/signed`.
21. **The word "reimagine" is the name, never a slogan.** Research found "reimagine education" is a
    category cliché. On this site it's the fourth rung of a ladder with a defined meaning, and no
    headline says "reimagine education".
22. **Byline in the hero** (writer, city, date, reading time) — the first trust question is "who's
    behind this?", and the answer was only at the bottom.
23. **Preview deploys stay behind Vercel's deployment protection.** Only the owner can open them;
    turning protection off for production is part of the launch checklist (README).
24. **Two acts, two kinds of accountability: sign in public, take a problem in private** (owner asked
    for both, 2026-10-11). Signing is a stance, and a name in public makes the signer and the author
    accountable. Taking a problem is a commitment to work, and asking for that in public would scare
    off exactly the careful people we want. So `/problems/take` (linked from every problem) needs no
    signature and no real name, only an email. After signing, the same form is step 2, replacing
    "what would you bring?" (the piece checkboxes are gone — the problems already say what's needed;
    "Something not on this list" catches funders and storytellers). The bridge is opt-in: a public
    signer who takes a problem may show "working on …" next to their name. Workers become public
    through published work, not through the form.
25. **The take form is a filter, and says why it asks each thing.** One or two problems (focus), "what
    have you done that's closest, and what would you try first?" (competence; 80 characters minimum
    as the cheapest seriousness check), an optional link to work, and hours a week (seriousness;
    "so we never hand you more than you offered"). Email only where unavoidable.
26. **An AI reads the answers first, and the form says so** (owner's call). It invites people to let
    their own AI interview them and paste the result — a copyable interview prompt is provided, with
    "don't add or inflate anything I didn't say" built in. Anyone who ticks "I wrote this myself" gets
    a person reading it in full, and the row is flagged `hand_written` so no AI ever sees it. Stated on
    the form, on the confirmation and on /privacy. *Why:* honest about how it's read, respectful of
    everyone's time, and in keeping with a project about learning well with AI.
27. **Schema reset for launch: `signups` lost the step-2 columns; `takes` is new.** Production never had
    data, so the baseline migration was regenerated (`drizzle/0000_natural_cyclops.sql`). On the Neon
    `dev` branch only the additive part was applied (new table); the old columns are left in place
    until the owner approves dropping them (BUILD_NOTES).
28. **Production database lives in the owner's personal Neon account** (owner's call, 2026-10-12),
    not the Project Defy organisation where `thefourthr` was first created (#19). Baseline migration
    applied to it by hand (`psql -1 -f drizzle/0000_natural_cyclops.sql`); verified with one private
    test signature + take, then deleted. The Defy project is to be deleted by the owner; previews and
    local dev need a `dev` branch in the personal project to replace it.
29. **Canonical host is `www.thefourthr.now`.** The apex 308-redirects to `www` (Vercel domain
    settings), so `SITE.url` matches it — otherwise every canonical, sitemap entry and `og:url` would
    point at a redirect.
30. **The four Rs, said plainly** (owner's call, 2026-10-14, after a visitor review). Clause III
    now defines all four: resist confronts, reform changes from inside, re-create builds something
    new alongside, reimagine decides what it is for, and comes first. No citation: the manifesto
    states the idea and moves on. "The fourth R is rarer" is gone; the four aren't ranked.
31. **A person reads every take, for now** (owner's call, 2026-10-14). The AI was never named, so the
    "An AI reads this first" note and the "I wrote this myself" box are gone; the note now suggests
    letting an AI *interview* you, then writing the answer yourself (pasting AI prose sat badly next to
    clause II and problem 02). CONTENT-GAPS #11.
32. **The sign form no longer reveals whether an email has signed.** A repeat signature used to get
    "You'd already signed". It now gets the same step 2 as a new one; its take posts as standalone with
    the email and consent just given (`TakeMode` `carried`). Also: "Signing is public" corrected to
    "public only if you say so"; "we" is named as Ashwin in the sign note.
33. **Two pages, two jobs** (owner's call, 2026-10-25, after a reviewer's feedback; revises a
    same-day "education only" call). The Fourth R stays the name of the whole effort, and `/` keeps
    the reimagine narrative. Education gets its own page with its own name and tagline, which dives
    straight into learning and carries none of the institutions framing. Chosen (same day, after trying
    four name/tagline pairs in a prototype): **First Question — Learning that starts where you're
    curious**, at `/first-question`. *Prashna* was the runner-up (hard to say outside India; reads
    as an Upanishad to some). *Why:* the reviewer found "we start with learning" subdued and buried; a subpage lets
    education lead without losing the wider vision. The rest of that feedback (CTA, money, open data,
    equity, participation, governance, voice) is worked through one item at a time; the copy is
    rewritten once those are settled.
34. **The home hero doesn't ask for a signature** (owner's call, 2026-10-25). A first-time visitor
    knows nothing yet, so the hero's primary button is "See where we begin" (to First Question) and the
    secondary is "Read the manifesto". Signing stays at the foot of the page, after the argument, and
    the masthead "Sign" is demoted to an outline button. Revises DESIGN principle 5 ("the ask is never
    more than a thumb away") for the hero only.
35. **The ask is for capable believers: "If you believe this and can help build it, join the work."**
    (owner's call, 2026-10-25). Not a mass-participation door; a reviewer's "lay person" concern is
    met by saying the ask plainly, not by widening it. The line repeats under the First Question hero,
    after the problems, and at the form. Step 2 is renamed "How you'd help" and asks three plain
    things: *what you do* (build software, design learning, teach, research, fund, tell the story, open
    doors to schools or government; partly reverses #24), *which problem* (the fourteen, or "not sure
    yet"), and *what you've done that's closest*. The form says what happens next: "we read every
    answer; when there are enough people on a problem, we put them in a room and start."
36. **Money: spend traced to outcome, funders may stay anonymous** (owner's call, 2026-10-25). The
    principle is now "Every rupee traced to what it did. Funders may stay anonymous. What their money
    achieved may not." Replaces "Money in the open", which read as naming donors; a reviewer pointed
    out many funders don't want to be identified, and that tracing spend to outcome was the real
    point. A per-funder ceiling (to keep "no single funder controls it") is left unstated for now.
37. **"Tested in public" becomes "Open to research"** (owner's call, 2026-10-25). "With the learner's
    consent, and a guardian's while they're young, anonymised learning data is open to approved
    researchers, who can test their own ideas about what works on the platform itself. We publish what
    fails along with what works." *Approved*, not "anyone": learning traces can be re-identified, so
    access goes through approval and a secure environment, not public dumps. Guardian consent matches
    the DPDP Act's verifiable parental consent for under-18s and the "record belongs to the learner"
    principle. A reviewer said the old line didn't convey the open-data-for-research idea.
38. **Equity, by name** (owner's call, 2026-10-25). "Gender, caste, class, disability, language and
    place, and where they meet. We measure who gains by each, and build first for the learners the
    current system leaves furthest behind." A reviewer asked for explicit intersectionality; "where they
    meet" says it without a word some readers hear as partisan. Language and place are added because
    the "Reaching every learner" problems are about them; "measure who gains by each" makes it checkable.
39. **Participation: built with learners, of any age** (owner's call, 2026-10-25). "Every prototype is
    tried with learners, of any age, before we call it working. We publish who took part and what
    changed because of them." Not parents or teachers as partners, and not limited to children. Claims
    only a gate the project controls, per a reviewer's warning that participation claims must be
    carried. Paying participants for their time was offered and not taken up.
40. **Governance undecided, and said so; stakeholders named as roles only** (owner's call,
    2026-10-25). New principle "Held in common: there's no organisation behind this yet. We'll choose
    its form in the open, and it will be one that can't be sold." No public/private/PPP commitment yet
    (a non-profit fits best, but isn't stated). Stakeholders appear as the roles in the join form and one
    line above it ("We're looking for people who build software, design learning, teach, research, fund,
    tell the story, or open doors to schools and government"); no institutions named until there are
    real partners.
41. **Joining, not signing; one membership; six principles** (owner's call, 2026-10-25).
    - *Signing reframed as taking part* — "sign" read as too solemn a commitment. The act is "Count me
      in" (masthead "Join"), step 2 is "What are you good at?", framed as putting your skills where they
      count most. Public opt-in becomes "the list of people taking part". The live site's "sign"
      vocabulary (/signed, signature preview, "Written and signed") needs the same pass when ported.
    - *You join The Fourth R*; the form lives on First Question, where the work is.
    - *Principles on First Question, in order:* the record belongs to the learner; open to research;
      equity, by name; built with the people who use it; every rupee traced to what it did; held in
      common (absorbs "A public good"). Cut: "The learner's question comes first" (it's now the page's
      name) and "Both kinds of skill count" (lives in problem "Evidence of real understanding").
      "Non-partisan" moves to clause I of `/`, where the protests are discussed.
42. **The fourteen problems live on First Question; `/problems` is gone** (owner's call, 2026-10-26:
    "the first question needs to have all of the problems and a more detailed view"). `/problems`
    308-redirects to `/first-question#problems`. Each problem is a native `<details>`: name and
    one-liner closed; what makes it hard, prior art ("start where others stopped") and "I can help
    with this" (to `/problems/take?p=id`) open. Works without JS; a small client helper adds
    open-on-#hash, open/close all, and a sticky rail marking the current group. New signature visual:
    **the atlas**, the fourteen drawn as four constellations around a blue "?", code-drawn SVG,
    interactive with CSS `:has()` alone (hover/focus names a star and lights its links), each star
    linking to its problem. It fills the First Question hero and the hand-off panel on `/`. Links are
    only the dependencies the `hard` texts name; long cross-links were cut for legibility. First
    Question has its own share card.
43. **The fourteen are open: anyone can propose a problem that isn't on the list** (owner's call,
    2026-10-26: "allow people to submit more directions if it is not included in the list"). The
    form's "other" pick becomes "A problem that isn't here"; choosing it opens a required field
    ("What's the problem we're missing?", at least a sentence), saved privately to `takes.proposal`
    (migration `0002_takes_proposal.sql`, additive). The problems section ends with a dashed
    "15?" card, "Missing a problem?", linking to `/problems/take?p=other`. A proposal is read like any
    take; if it belongs on the list, it is added by hand. Nothing proposed is published.
44. **Joining is one form, not two steps** (owner's call, 2026-10-26: "'Count me in' alongside just the
    name, email, and city does not really make as much sense… merge these two into one step").
    Supersedes the two-step split of #3/#24/#41. One "Count me in" form in two parts: *i. How you'd
    help* (what you do, which problem or a proposed one, what you've done that's closest, a link, time)
    and *ii. Who you are* (name, email, city, public tick, consent). One request to `/api/join` writes
    the signup and the take in one transaction; `/api/sign`, `/api/take` and the take token are gone.
    One public tick now covers name, city and the problem chosen (never a proposed one, never what
    was written). A repeat email keeps the first signup untouched, stores the new answer unlinked,
    and gets the same response, so the form can't reveal who has joined. `/problems/take?p=…` shows
    the same form with problems preselected. Trade-off accepted: joining now asks for a few honest
    lines of what you've done, so it's heavier than a bare signature, by design (#35).
45. **"Something else" under What you do** (owner's call, 2026-10-26: "for each, there should be
    another option that allows the user to provide input"). Roles gain an `other` id; picking it opens
    a required short field ("What else do you do?"), saved privately to `takes.role_other`
    (migration `0003_takes_role_other.sql`, additive). Problems already had theirs (#43).
46. **The home page is an open-source product manifesto, led by the first build** (owner's call,
    2026-12-18: "take a step back and look at this completely as a tech product manifesto"; approved
    from `prototypes/product-manifesto`). Revises BRIEF "not a product": `/` now shows the product,
    but nothing is for sale. The first build is **Broadly** (`github.com/manghat/boundless`,
    AGPL-3.0), the tutor the owner has been building since May 2026. `/` runs: thesis → the problem
    (three sourced numbers) → a real Untangle session from Broadly's eval harness, stepped through,
    labelled as a simulated learner → the latest eval run → eight tenets, each with its status in the
    code (shipped / partly / not yet, gaps included: Google sign-in, commercial model, English, adults
    only) → architecture with the fourteen problems placed in it → an undated roadmap ("next" from
    open issues) → the problems as issues → how to contribute → the join form. A repo bar on every page
    reads open/closed issues and last push live from GitHub (hourly cache; on failure the figure is
    left out, never guessed). IBM Plex Mono joins as a third voice, for machinery only. The old home
    (four-R ladder, three clauses, the hand-off to First Question) moved whole to `/manifesto`.
    Naming (one name for Broadly and its repo) is still open.
47. **The build belongs on First Question; `/` stays the manifesto** (owner's call, 2026-12-18, the same
    day: "we actually want to update the first question page with all of this because that is the one
    pertaining to learning"). Revises #46. `/` is restored exactly as before (ladder, three clauses,
    the hand-off to First Question, join, roster); `/manifesto` 308-redirects to `/`. First Question
    keeps its hero and atlas, adds one line on the build, and then runs: at a glance → the problem →
    the session replay and evals → tenets → architecture → roadmap → the fourteen problems (in full,
    as before) → contribute → the ask → join. The six principles are now tenets T5–T10, in the
    owner's words, each with an honest status (four are "not yet"); the four tutor tenets and two
    reach/safety tenets join them. The "Why we start here" clauses are replaced by the three sourced
    numbers. The repo bar stays on every page.
