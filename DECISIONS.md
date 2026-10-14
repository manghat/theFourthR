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
30. **The four Rs follow the organisers' framework they come from** (owner's call, 2026-10-14, after a
    visitor review). Resist, reform, (re)create, (re)imagine is a theory of change credited to Spirit
    in Action and Jodi Lasseter / YES!: re-create *builds* new systems, reimagine *conceives* them, and
    none outranks the others. So clause III now defines all four, cites the framework (note 5), and
    drops "the fourth R is rarer". We are named for the fourth because it shapes the third.
31. **A person reads every take, for now** (owner's call, 2026-10-14). The AI was never named, so the
    "An AI reads this first" note and the "I wrote this myself" box are gone; the note now suggests
    letting an AI *interview* you, then writing the answer yourself (pasting AI prose sat badly next to
    clause II and problem 02). CONTENT-GAPS #11.
32. **The sign form no longer reveals whether an email has signed.** A repeat signature used to get
    "You'd already signed". It now gets the same step 2 as a new one; its take posts as standalone with
    the email and consent just given (`TakeMode` `carried`). Also: "Signing is public" corrected to
    "public only if you say so"; "we" is named as Ashwin in the sign note.
