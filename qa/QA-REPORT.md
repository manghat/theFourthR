# QA report — The Fourth R (Next 16 prod build, localhost:3200)

Screens in this folder: `<page>-<w>.png`, `<page>-<w>-full.png` (pages: home, problems, signed, privacy, unsub-ok, unsub-invalid, notfound; widths 375/768/1024/1280/1440/1920), `flow-390-*`, `flow-1440-*`, `reduced-motion-1440.png`, `nojs-390(.png|-full)`, `nojs-1440(...)`.
Harness note: html has `scroll-behavior:smooth`, so reveal-scrolling must use `behavior:'instant'` (done; all 14 `[data-reveal]` reach `.is-in`).

## Defects (prioritized)
| # | Sev | Where | Defect |
|---|-----|-------|--------|
| 1 | High (copy bug) | `/signed`, all widths; `src/app/signed/page.tsx` line ~39 | `ROSTER.removal.replace("Email us","")` leaves "Want off the list?  and it's gone — ..." (double space, broken sentence; the mailto is appended after). Should read "Want off the list? Email hello@... and it's gone". |
| 2 | Medium (perf) | `/` mobile LCP 4.4 s, `/problems` `/signed` `/privacy` 3.8 s (Lighthouse mobile, simulated slow 4G, 4x CPU) | LCP is text; breakdown is ~0 load delay, 3.3–3.9 s **render delay**. Three preloaded woff2 (Newsreader roman 147 KB + italic 132 KB + Public Sans) plus ~80 KiB unused JS; font swap/hydration gates the LCP. Home LCP element is `p.hero-label` (hero animations start 80 ms+ and run to ~2 s). Consider smaller opsz subset / dropping italic preload on non-home pages. Desktop is fine (0.7–0.8 s). |
| 3 | Medium (a11y) | `/` (Lighthouse target-size, mobile + desktop) | Footnote source links `li#note-1/#note-3 > span.note-src > a` are ~19 px tall inline links with no spacing (need 24 px): Al Jazeera x2, CFR, PNAS, Sci Reports. Same pattern on `/problems` source links (not flagged by LH there but visually identical). |
| 4 | Low | Console, every page | `404 /_vercel/insights/script.js` (Vercel Analytics script; expected off-Vercel, will not happen on Vercel). Only reason Best Practices = 96, not 100. |
| 5 | Low (no-JS) | `/` with JS off | Page content fully visible (no opacity-0 stuck), but the sign form renders and does nothing (`<form noValidate>` without action, no `<noscript>` notice). Submit would reload the page with a GET query. |
| 6 | Low (copy) | `/privacy` footer | "Written to the spirit of ..." reads like a typo ("in the spirit of"). The `hello@thefourthr.now` addresses in /privacy body text are plain text, not mailto links. |
| 7 | Low (visual) | `/` 1440 and 1920, hero | Right column (lede/CTA) is bottom-aligned, leaving a ~400 px empty block above it beside the h1; at 1920 the content is centered with a 280 px gutter while the header is aligned to the same edge (OK) but the hero feels left-heavy. Design choice, not a break. |
| 8 | Low (visual) | `/` 1024/1440/1920 section VI link lists | "A RECORD PEOPLE HOLD AND TRUST" label wraps to two lines (1440); "Getting the world to trust / it" orphan; "The teacher's changed day →" arrow ~25 px from text at 1440 (tight). 375: arrows nearly touch long titles ("Funding that stays public and accountable →"). |
| 9 | Low (visual) | `/does-not-exist` 1440 | "404" eyebrow sits 15 px above the h1 cap-height (tighter than the home eyebrow); CTA "Read the manifesto" ends exactly at viewport bottom (899/900 px). |
| 10 | Info | translucent sticky header (all widths) | Underlying text bleeds visibly behind the logo while scrolling (e.g. flow-390-4-step2.png). Cosmetic. |
| 11 | Info | `/privacy` | `utm_` code span renders bold monospace noticeably larger than surrounding serif. |

No horizontal overflow at any width on any page (`scrollWidth - innerWidth = 0` for all 42 combos). The only elements outside the viewport box are the intentional honeypot (`.hp`, `left:-10000px`, home only, 3 elements). No other element exceeds the viewport width.

## 1. Overflow / viewport check (scrollWidth - innerWidth)
| Page | 375 | 768 | 1024 | 1280 | 1440 | 1920 | Status | Page height @375 / @1440 |
|---|---|---|---|---|---|---|---|---|
| / | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 10260 / 8131 |
| /problems | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 8082 / 5970 |
| /signed | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 1626 / 1420 |
| /privacy | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 3734 / 3298 |
| /unsubscribe?state=ok | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 1015 / 1033 |
| /unsubscribe?state=invalid | 0 | 0 | 0 | 0 | 0 | 0 | 200 | 1015 / 1033 |
| /does-not-exist | 0 | 0 | 0 | 0 | 0 | 0 | 404 | 1175 / 1342 |

## 2. Console / network (375 and 1280)
| Page | Console errors/warnings | Failed requests |
|---|---|---|
| all 6 live pages | 1 error: "Failed to load resource 404" | `/_vercel/insights/script.js` 404 (ERR_ABORTED) |
| /does-not-exist | same + the page's own 404 document (expected) | `/does-not-exist` 404, insights 404 |
No JS exceptions (`pageerror`), no hydration warnings, no warnings of any type, no other failed requests.

## 3. Link check (118 link instances, 32 unique external)
- Internal links: all 200; all `#anchors` and `/path#anchor` targets exist (home: #main #sign #manifesto #the-question #the-ground #the-fourth #learning-first #note-n #ref-n; problems: all 14 `/problems#...` ids). **0 broken.**
- `mailto:` links skipped (hello@thefourthr.now).
- External: 27/32 return 200 with a browser UA. 403 bot-blocks (note, not fail):
  - https://doi.org/10.1073/pnas.2422633122 (home, problems)
  - https://www.oecd.org/en/publications/2026/01/oecd-digital-education-outlook-2026_940e0dd8.html
  - https://doi.org/10.1207/s15326985ep4102_1
  - https://www.w3.org/TR/vc-data-model-2.0/
- No 404/5xx/DNS failures among external links. (Dates in Al Jazeera URLs are 2026; they resolved 200.)

## 4. Lighthouse 12 (headless Chrome for Testing, localhost:3200, prod build)
| Page | Preset | Perf | A11y | BP | SEO | LCP | CLS | TBT | FCP | SI |
|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 84 | 96 | 96 | 100 | 4.4 s | 0 | 120 ms | 1.1 s | 1.7 s |
| / | desktop | 99 | 96 | 96 | 100 | 0.8 s | 0 | 0 ms | 0.2 s | 0.3 s |
| /problems | mobile | 89 | 100 | 96 | 100 | 3.8 s | 0 | 30 ms | 0.8 s | 0.8 s |
| /problems | desktop | 100 | 100 | 96 | 100 | 0.7 s | 0 | 0 ms | 0.2 s | 0.2 s |
| /signed | mobile | 89 | 100 | 96 | 100 | 3.8 s | 0 | 20 ms | 0.8 s | 0.8 s |
| /signed | desktop | 100 | 100 | 96 | 100 | 0.7 s | 0 | 0 ms | 0.2 s | 0.2 s |
| /privacy | mobile | 89 | 100 | 96 | 100 | 3.8 s | 0 | 20 ms | 0.8 s | 0.8 s |
| /privacy | desktop | 100 | 100 | 96 | 100 | 0.7 s | 0 | 0 ms | 0.2 s | 0.2 s |

Failing audits (a11y / BP / SEO):
| Page(s) | Category | Audit | Element / detail |
|---|---|---|---|
| / (mobile, desktop) | a11y | target-size | `li#note-1 > span > span.note-src > a` x3 (aljazeera x2, cfr.org; 146–189 x 18.8 px), `li#note-3 > span > span.note-src > a` x2 (doi.org PNAS, Sci Reports; 155–220 x 18.8 px); also insufficient spacing to neighbours |
| all 4 pages, both presets | best-practices | errors-in-console | network 404 `/_vercel/insights/script.js` |
| — | SEO | none failing (100 everywhere) | |
Other: Home mobile "unused-javascript" est. 80 KiB; render-blocking CSS score 0.5 (0 ms saving). Total weight 555 KiB. CLS 0 everywhere.

## 5. Keyboard flow (390 and 1440 identical outcomes)
| Check | Result |
|---|---|
| First Tab stop | "Skip to content" (`a.skip-link`), 3 px blue solid outline, visible, in view |
| Focus indicator on every stop up to the name field (38 stops @390, 40 @1440) | All pass: every stop has an outline/box-shadow and matches `:focus-visible`; none missing |
| Tab distance to the form from page load | 38–40 stops (footnote links dominate); skip link only goes to #main. Acceptable but no "skip to sign form" |
| Empty submit (Enter in name) | Errors: "Add your name.", "That email doesn't look right.", consent error; focus goes to name input (`aria-invalid`, red border + blue focus ring); screenshot flow-*-1-empty-errors.png |
| Name+email+city typed, public box via Space, Enter on checkbox | Form submits on Enter; consent-only error; focus jumps to consent checkbox (`aria-invalid=true`) |
| Space on consent, Enter | Submits (Enter on a checkbox works) -> step 2 |
| Step 2 focus | Moves to `h3 "What would you bring?"` with 3 px ring (in view) |
| Step 2 empty Save (Tab to Save, Enter) | `role=alert` "Pick at least one — or skip for now." and focus moves to the alert (`p` tabindex -1) |
| Select pieces via Space, problems via Space, Save | Done state; focus on `h3 "That's it, Quentin."`; `aria-live` region present; summary text correct |
| Same email signed twice | Second submit -> "You're on the list / You'd already signed, Quentin. That email is on the list, so we've left your signature exactly as it was..." focus on h3 (programmatic, so no ring after mouse submit - expected) |
| Rate limit | Rapid re-sign from same IP returned "Too many attempts. Try again in a minute." (focus moved to that error). Works as designed; the message has no countdown. |
| JS errors during flow | none |
Screens: flow-390-{0..9}-*.png, flow-1440-{0..8}-*.png, flow-1440-9-already-signed.png. (flow-390-1/1440-1 re-shot after smooth scroll settled; an early capture mid-scroll looked broken but was only mid-flight smooth scrolling.)
Minor UX: after a keyboard empty-submit the page smooth-scrolls ~7000 px from the top; fine on the form's own position.

## 6. prefers-reduced-motion: reduce (1440)
`document.getAnimations()` = 0 running before and after 2.5 s. Rungs "Resist. Reform. Re-create." color `rgb(107,101,90)` = #6b655a (grey), "Reimagine." `rgb(36,56,166)` = #2438a6, all opacity 1, transform none; `.stroke` clip-path none, opacity 1, display block; `.hero-copy` opacity 1. Hero is in its final state. Screenshot: reduced-motion-1440.png. **Pass.**

## 7. JavaScript disabled (390, 1440)
0 elements with opacity 0 on `/`, `/problems`, `/privacy`; all 14 `[data-reveal]` visible; no horizontal overflow; hero final state, stroke visible; page height 10174 @390 / 8243 @1440. Screens: nojs-390*.png, nojs-1440*.png. **Pass** (see defect 5 for the inert form).

## 8. Contrast (WCAG 2.x)
| Foreground | on #f3efe6 | on #e9e3d6 |
|---|---|---|
| #16130e | 16.14 | 14.49 |
| #4b463d | 8.16 | 7.32 |
| #6b655a | 5.04 | 4.52 |
| #2438a6 | 8.35 | 7.49 |
| #a1291c | 6.42 | 5.76 |
| Pair | Ratio |
|---|---|
| #ffffff on #2438a6 | 9.58 |
| #a39d91 on #16130e | 6.87 |
| #f3efe6 on #16130e | 16.14 |
| #c9cff0 on #16130e | 12.06 |
All pass AA for normal text (>= 4.5). Tightest: #6b655a on #e9e3d6 = 4.52 (passes by 0.02; used for the greyed hero words on #f3efe6 at 5.04, and any #6b655a text inside the sign band #e9e3d6 such as the "Your name" ghost placeholder / small labels - no headroom for opacity or lighter tweaks).

## 9. Visual review (screenshots viewed: home 375/768/1024/1440/1920 viewport + 1440/375 full slices, problems 375/1440, privacy 768/1440, signed 375/1440, unsubscribe-invalid 375, 404 1440, flow-390 states)
| Page | Width | Observation |
|---|---|---|
| all | all | No overflow, no unstyled/broken content, fonts load, hero fits first viewport at 375–1920 (CTA at y=705/675/800/875/843). |
| / | 375 | Hero clean; "Reimagine." underline/italic overhang ~5 px left of the margin (all widths; stylistic). Sources line "Council on Foreign Relations  Atlantic Council" are two links separated only by space — reads as one string. Section VI link rows: long titles abut arrows. Sign-form signature preview ("Your name / Your signature") sits between the consent boxes and the button, under another signature block above ("Ashwin Manghat") — two signature lines is slightly confusing. |
| / | 768 | Hero lede/CTA stack under h1, fine; large empty space (~110 px) under CTA before section edge. |
| / | 1024 | Hero 2-col: lede 5-6 lines wide-ish, bottom-aligned; fine. |
| / | 1440, 1920 | ~400 px empty area above the lede (right column bottom-aligned). Sections I–IV right-hand footnotes column is flush/readable; III has no note so right column empty (fine). |
| / | 1440 | Section VI 4-column list: header "A RECORD PEOPLE HOLD AND TRUST" wraps, orphan "it" in "Getting the world to trust it". |
| /problems | 375 | Fine; "WHAT MAKES IT HARD" run-in label with hyphen wrap "knowledge-/tracing". Group header tagline sits ~3 px higher than group title at 1440 (baseline mismatch, `Understanding the learner` vs italic line). |
| /problems | 1440 | Body column only ~560 px wide leaving right half empty by design; source lines wrap onto one long row at 05/04. |
| /signed | 375/1440 | Roster table 750 px wide vs 840 px lede at 1440 (edges don't align); removal sentence broken (defect 1). Test rows show "Test" with "—" for no piece (fine). |
| /privacy | 768/1440 | Clean. Narrow 460 px measure; rules stop at 630 px while the lede is wider (intentional?). |
| /unsubscribe | 375 | ~200 px empty beige before the dark footer; acceptable. |
| /does-not-exist | 1440 | See defect 9. |

## Cleanup
Port-3200 server stopped. Test rows created in the Neon dev DB: emails `qa+<timestamp>@example.com`, `qa+<timestamp>c@example.com` (3–4 rows, names "Quentin QA"/"Test Signer QA"). No `src/` files edited.
