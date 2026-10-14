# BUILD NOTES — the redo (2026-10-11)

## Where it is

- Branch `redo` (uncommitted at time of writing; `main` still holds the July site).
- Preview: `https://the-fourth-jgrw8dmmq-manghats-projects.vercel.app` — behind Vercel Deployment
  Protection (open it while signed in to Vercel). Uses the Neon `dev` branch; no Resend key, so no
  email is sent.
- Production untouched. `thefourthr.now` untouched.

## Lighthouse — measured on the deployed preview (Vercel CDN), Lighthouse 12

| Page | Preset | Perf | A11y | BP | SEO* | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 97 | 100 | 100 | 58* | 1.38 s | 0.002 | 103 ms |
| / | desktop | 100 | 100 | 100 | 58* | 0.58 s | 0.001 | 7 ms |
| /problems | mobile | 100 | 100 | 100 | 58* | 1.35 s | 0 | 2 ms |
| /problems | desktop | 100 | 100 | 100 | 58* | 0.38 s | 0 | 0 |
| /signed | mobile | 100 | 100 | 100 | 58* | 1.27 s | 0 | 32 ms |
| /signed | desktop | 100 | 100 | 100 | 58* | 0.37 s | 0 | 0 |
| /privacy | mobile | 100 | 100 | 100 | 58* | 1.40 s | 0 | 10 ms |
| /privacy | desktop | 100 | 100 | 100 | 58* | 0.38 s | 0 | 0 |

\* SEO 58 on previews only: Vercel serves every preview with `X-Robots-Tag: noindex`, which fails
"is crawlable". The same build served locally scores **SEO 100** on every page.

Against `next start` on localhost, mobile LCP reads 2.4–2.9 s: Lantern's pessimistic graph charges
every byte loaded before first paint to LCP, and locally everything loads before first paint
(observed LCP = FCP = 130 ms). The CDN numbers above are the honest ones.

## Performance work that moved the numbers (measured, not assumed)

1. Hero copy no longer fades in from opacity 0 — it was the LCP element.
2. Newsreader's `opsz` axis dropped: preloaded font payload 279 KB → 121 KB. Optical sizing was a
   design nicety; the axis-less default instance holds up at display size.
3. Public Sans not preloaded; Newsreader italic split into its own non-preloaded family
   (`--serif-italic`). Only the roman text face is preloaded (57 KB).
4. `zod` removed from the client bundle (limits/email check moved to `src/lib/limits.ts`).
5. In-content `<Link>`s don't prefetch (14 problem links were firing RSC prefetches on load).
   No measurable LCP change locally; kept because it's less wasted mobile data.
- **Trap worth remembering:** `pkill -f "next start"` did not stop the server; it kept serving a
  stale manifest after rebuilds, so CSS 500'd and several Lighthouse runs measured an *unstyled*
  page. Kill by port (`lsof -tiTCP:3200`) and assert the CSS returns 200 before measuring.

## QA

- Screenshots: `qa/final/` — 6 pages × 375/768/1024/1280/1440/1920, viewport and full page (72).
  Zero horizontal overflow on every one. `qa/` root holds the subagent's first pass + flow states;
  `qa/QA-REPORT.md` is its full report.
- Links: 118 link instances, all internal 200, all anchors exist; external 403s are bot-blocks on
  doi.org/OECD/W3C (pages verified to exist by the citation pass).
- Console: zero errors on the deployed preview. Locally, the only error is `/_vercel/insights`
  404 (that script exists only on Vercel).
- Sign flow verified end to end three ways: Playwright at 390px (local dev and the deployed
  preview), and keyboard-only at 390 and 1440 (QA agent). Error states, focus moves, "already
  signed", rate-limit and honeypot paths exercised. Rows verified in Neon (`pieces`, `sub_pieces`,
  `utm`, `referrer`, opt-in, consent).
- Reduced motion: hero renders in its final state, zero running animations. JS off: all content
  visible; the form shows a `<noscript>` email fallback.
- Contrast (computed): tightest pair `--ink-3` on `--paper-deep` 4.52:1; ink 16.9:1; accent 8.4:1;
  white on accent 9.58:1; danger 6.42:1.

## Review passes

**Pass 1 — art director + conversion (local, after first render)**
- Underline drew as dashes (`non-scaling-stroke` breaks `pathLength` dashes) → clip-path reveal.
- Desktop hero CTA below the fold at 1440×900 → display size capped at 9rem, tighter top.
- Two numbering systems (I–IV italic numerals vs tiny "V/VI" labels) → one system throughout.
- "Sign it" stated twice → form heading made screen-reader-only.
- 7 principles in 2 columns orphaned → ruled rows: lead-in left, explanation right.
- Mobile: the live signature sat off-screen while typing → second signature line inside the form
  on phones; the document line returns after signing.
- Stale step-2 error after choosing a piece → cleared on change.
- Conversion: "who's behind this?" only answered at the foot → byline under the hero CTA.

**Pass 2 — QA agent findings + art director on interior pages**
- `/signed` removal sentence was broken by a string `.replace` → split into two strings.
- Footnote/prior-art links under 24px targets → 24px min.
- Mobile nav links reappeared on phones (specificity regression from the tap-target fix) and
  pushed the Sign button 7px off-screen → fixed and re-shot all widths.
- Wordmark lost its space ("The FourthR") under `inline-flex` → `inline-block` + 44px line-height.
- Group label wrapping / "trust it" orphan → "Trust and money" / "A record the world trusts".
- 404 cramped at 1440 → resized. Translucent masthead let text bleed through → opaque.
- Roster rows with no piece showed "—" → blank.

**Pass 3 — every fact on the site re-read against BRIEF.md and the research**
- JSON-LD declared an `Organization` with `nonprofitStatus` — there is no entity, and the page says
  so → now a `CreativeWork` authored by a `Person`.
- Footer said "non-profit, open" while no entity exists and the repo is private → "Non-partisan.
  Not for sale."
- "A four-minute read": 854 words incl. notes at 230 wpm = 3.7 min. True.
- All four notes and all 14 problems' prior art verified by a separate citation pass
  (research/claims-vetting.md, plus the citation report applied: ILO wording softened to "likeliest
  effect", Bastani "compared with students who never had it", ASER figure and exact PDF, Kestin DOI,
  dead Gitcoin link replaced with Buterin/Hitzig/Weyl 2019, India sources added to note 1).
- No number, quote, testimonial, logo or name on the site that the owner or a cited source didn't
  supply. The only names are the signer and opted-in signers.

## Addendum — "Take a problem" (2026-10-11, DECISIONS #24–27)

- New: `/problems/take` (standalone, private), "Take this one →" on every problem, step 2 after
  signing is now the same form, `/api/take`, private `takes` table, opt-in "working on …" on the
  public list. `/api/bring` and the piece checkboxes are gone.
- Verified on localhost: the API rejects too-short accounts, >2 problems, missing consent, a
  `javascript:` link and a forged token. A linked take stores the signer's email even when the
  request carries another one. The roster shows "working on" only for a public, linked, opted-in
  signer. Both flows were run in a browser at 390 and 1280 px (focus lands on the first error, the
  done heading clears the masthead). No horizontal overflow at 375 or 1440. Shots in `qa/take/`.
- `/problems/take` was dynamic at first (it read `?p=` on the server) and scored 89 (LCP 3.3–3.5 s).
  It now prerenders and reads `?p=` on the client behind Suspense. Deployed preview, Lighthouse 12
  mobile: `/problems/take` 99–100 (LCP 1.4–1.7 s), `/problems` 100, `/` 100 (LCP 1.3 s); a11y and
  best practices 100.
- Preview: https://the-fourth-azwhbjif6-manghats-projects.vercel.app (protected).

## Launch (2026-10-12)

Live at https://www.thefourthr.now (apex redirects to `www`). `main` = the redo, pushed to GitHub.
- Production DB: the owner's personal Neon account (DECISIONS #28), schema from the baseline
  migration; production `DATABASE_URL` + `UNSUBSCRIBE_SECRET` set (Production only).
- Verified before the domain switch, on a `--skip-domain` production build: roster query clean, one
  private sign + linked take written and read back, then deleted (tables back to 0 rows).
- Live Lighthouse 12 (mobile, warm cache): `/` 100 (LCP 1.3–1.8 s), `/problems/take` 100,
  `/problems` 100, `/privacy` 100, `/signed` 97; accessibility, best practices and SEO 100 on all.
- Rollback: the July deployment is still in Vercel — `vercel rollback` restores it.

Done after launch (2026-10-14), verified:
- Project Defy `thefourthr` deleted. Previews and `.env.local` use a `dev` branch in the personal
  Neon project (branched from production, so the schema matches). Test sign verified on both.
- `neondb_owner` password reset (the old one is refused); production redeployed with the new one.
- Resend live: domain records on `thefourthr.now`, `RESEND_API_KEY` + `EMAIL_FROM` in Production
  and `.env.local`. A live signature to `delivered+prod@resend.dev` was delivered; its unsubscribe
  link (GET and RFC 8058 one-click POST) works on the live site.
- MX records added for `thefourthr.now` (inbound via Resend).

Still open: the production test row
`delivered+prod@resend.dev` (private, unsubscribed) can be removed with
`delete from signups where email = 'delivered+prod@resend.dev';`.

## Substituted / stubbed

- Repo link hidden (repo private). Email not sent (no Resend key). "Signed so far" hidden until the
  first opt-in. All in CONTENT-GAPS.md.
- Neon `dev` branch contains QA rows ("Quentin", "Test", "Preview QA"; `qa+…@example.com`). They
  show on the *preview's* public list. Delete before reusing that branch:
  `delete from signups where email like 'qa+%@example.com';` (not run — destructive; owner's call).
  Takes cascade with their signature; standalone QA takes need
  `delete from takes where email like 'qa+%@example.com';` too.
- Neon `dev` branch still has the retired step-2 columns on `signups` (unused by the code). To match
  the schema: `alter table signups drop column pieces, drop column sub_pieces, drop column else_text,
  drop column bring_text, drop column work_links, drop column fund_interest, drop column brought_at;`
  (not run — destructive; owner's call). Production gets the clean baseline from `pnpm db:push`.

## Launch checklist (needs the owner)

1. Decide the work repo (CONTENT-GAPS #1) and set `SITE.repoUrl`.
2. Neon: `pnpm db:push` against the `main` branch of project `thefourthr`; put its pooled URL in
   Vercel **Production** `DATABASE_URL`; set Production `UNSUBSCRIBE_SECRET`.
3. Resend: verify `thefourthr.now`, set `RESEND_API_KEY` + `EMAIL_FROM` (Production).
4. Make sure `hello@thefourthr.now` receives mail.
4a. Choose the AI that reads "take a problem" answers and name it on /privacy (CONTENT-GAPS #11).
5. Merge `redo` → `main`, `vercel deploy --prod`, attach `thefourthr.now`, turn off Deployment
   Protection for Production. Re-run Lighthouse on the live URL (SEO should read 100).

## What I'd do next

- Collect ten warm signatures (ideally one named educator as co-signer) before any public share.
- A dated `/now` companion page for the present moment, kept separate from the durable manifesto.
- Per-clause share links ("link to the line that moved you") and a print stylesheet pass.
- Translate the manifesto (Hindi first) — it argues for "every language, not just English".

## Visitor review fixes (2026-10-14)

From a read-through as a first-time visitor (phone + desktop). DECISIONS #30–32.
- Clause III defines all four Rs as the framework does (note 5 credits it); hero lede no longer
  ranks the fourth R above the others.
- Takes: a person reads every one, no AI (CONTENT-GAPS #11 now says how to bring one in later).
  "Signing is public" contradiction fixed on /problems/take and its confirmation.
- Sign form: "already signed" no longer revealed; empty signature preview hidden on phones; "Sign"
  links land on the form fields, not the section top.
- Clause headings now larger than their opening paragraph; note source links underlined; hero
  bottom padding tightened; ASER line says "more than half … cannot", footnote gives 51.2%.
- Verified on a local production build at 390px and 1440px: sign → take flows (new and repeat
  email) with `/api/sign` and `/api/take` stubbed, so nothing was written to a database; no errors
  besides the local-only `/_vercel/insights` 404.
- Not fixed: the 404 tab shows the home title. `not-found.tsx` ignores `metadata`, React's metadata
  `<title>` overwrites a client-set one, and `global-not-found` is experimental and would duplicate
  the layout.
