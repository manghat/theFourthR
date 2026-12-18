# BRIEF — The Fourth R, the redo

Intake: 2026-10-11. Branch `redo` (the July site stays on `main`). Sources: this intake, plus the
prior record in `archive/july-manifesto/` (local only) (JOURNAL #1–#45, COPY.md, tickets 10–13). Where this brief and
the old record disagree, **this brief wins** — "everything reopens."

## The business and the goal

- **Name:** The Fourth R. **One line (working):** the movement for what comes after resisting and
  reforming — *reimagining* our public institutions, starting with education.
- **The concept, re-decided:** the four roles of change — **Resist · Reform · Re-create ·
  Reimagine**. The streets are doing the first two. The Fourth R is **Reimagine**: the work of
  building what comes next. It scales to every public sphere (the long vision). **Education is the
  first mandate**, and in education, reimagining starts with **curiosity**. *(Supersedes #15's
  "curiosity is the fourth R" and the "R they left off the list" gloss.)*
- **Kind:** a movement / manifesto site with a signing flow. Not a startup. *(Since 2026-12-18 First Question leads with the open-source first build, Broadly — DECISIONS.md #46, #47. Still nothing for sale.)*
- **Primary action:** sign the manifesto. **Then:** say what you'd bring (piece → specific open
  problem). **Secondary:** read the open problems and argue in the open work repo.
- **Success at 90 days:** people who named a *specific* problem, posted in the work surface, did a
  piece of real work (from the record). *No numeric targets given — gap.*
- **Primary visitor:** builders (engineers, AI/ML people) and educators/learning designers;
  storytellers and would-be public-good funders as secondary. Arrive from a trusted share, phone
  first. **India-relevant spark, global problems** — must not read India-only.
- **What they worry about:** "is this real, or a startup / a political front / a petition that goes
  nowhere?" The objection to answer: *what actually happens if I sign?*

## Context and the moment

- Still-ongoing protests in India, now centred on the **Election Commission of India** (earlier:
  the exam-leak protests). The site's stance: *while resisting and reforming are ongoing, it is
  time to build the fourth — reimagine — and stay **non-partisan***.
- **AI is about to reshape work, institutions and learning worldwide.** That is the why-now, and it
  is global.
- ⚠️ ECI-protest facts are **unverified** — Phase 2 researches them from primary reporting before
  a single clause is written about them.

## Content and structure

- **Launch pages:** `/` (manifesto + sign), `/problems` (the fourteen, indexable), `/signed` (public
  opt-in roster), `/privacy`, `/unsubscribe`, 404. Candidate: a dated `/now` page (decided in Phase 2).
- **Copy:** I write it, all of it, fresh. Allowed facts: everything in COPY.md / the tickets, this
  intake, and Phase-2-verified public facts with sources. **No invented numbers, quotes, logos,
  testimonials, team members or partners.**
- **The fourteen problems:** kept, re-vetted for accuracy. **The ninety-day date is dropped**; any
  first-build language must be undated and true.
- **Proof available:** none yet (no signers, no press, no partners). Honest substitutes only: a
  named signer, the open repo, the open problems.
- **Signer:** Ashwin Manghat, Bengaluru, hello@thefourthr.now. No legal entity — said plainly.
- **Legal:** plain-language `/privacy`; India DPDP + GDPR-aware; cookieless analytics, no banner;
  stated minimum age 16 (ticket 10, my call).

## Brand and look

- **Everything reopens** — Deep Field, the typefaces, the gold rule are research, not constraints.
- **References:** mine to choose, picked for intent. **Never:** crypto/AI-launch cosmic-neon,
  protest-poster agitprop, NGO/charity stock, SaaS landing furniture.
- **Adjectives (derived, correct me):** *convicted, generous, exacting.* **Never:** *partisan,
  preachy, startup-y.*
- **Tone:** plain, muscular, generative — one honest oppositional beat at most; invites, never lectures.
- **Theme:** my call in Phase 2. **Imagery:** code-drawn only, no generated images.
- **Motion / signature moment:** my call — vetted and proposed in Phase 2.

## Functionality and technical

- **Stack kept:** Next.js 16 · Tailwind v4 · Drizzle + Neon Postgres · Resend · Vercel Analytics.
  Front end rebuilt; the signup/roster/unsubscribe backend kept where sound.
- **Sign flow and length:** my call (leaning recorded in DECISIONS.md).
- **No accounts, no CMS** (content stays in typed files), no blog, English only.
- **Hosting:** Vercel. **Permission granted:** preview deploys + a Neon dev branch. **Needs you:**
  production deploy, DNS, real emails, spending money.
- **Targets:** Lighthouse 90+ perf / 95+ a11y, BP, SEO; LCP < 2.5s mid-phone 4G; WCAG 2.2 AA; works
  with JS off; reduced-motion version designed.
- **Budget:** ASAP, zero generated images, no paid services.

## Throw-it-away conditions

Reads like a startup. Reads India-only. (Plus from the record: partisan, fabricated proof.)
Your bar for every idea: **vetted, improved, and the core message, problems and claims bullet-proof.**

## Open gaps (to close in Phase 2 or carry to CONTENT-GAPS.md)

1. ECI-protest facts and how to name them in one non-partisan clause.
2. Whether `github.com/manghat/theFourthR` (or a new work repo) goes public — the copy links to it.
3. Whether the Vercel env vars, hello@ mail and Resend domain are set up (I'll check in Phase 3).
4. Numeric 90-day targets (optional).
5. The new one-line gloss for the name (proposed in Phase 2).
6. What, undated, we can truthfully say about the first build.
