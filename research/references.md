# Reference study: computed styles (1440 / 390)

Source: headless Chromium (Playwright), `getComputedStyle` + CSSOM walk, 2026-10-11. Raw per site: `raw/<site>.json`; above-the-fold shots: `shots/<site>-{1440,390}.png` (visual reference only).
Script: scratchpad `refs/extract.js`. Caveats: type samples come from visible elements on the landing view only; "top colours" are weighted by area (bg) / text length (text); cross-origin sheets are unreadable (Stripe Press 34, Linear 33 sheets inaccessible, so their motion/breakpoints are partial). `arc.net/letter` returned a 404 page (captured 404, not the letter) so the Browser Company is represented by thebrowser.company. nytimes skipped per brief. Ratios = size / next size down.

## 1. Stripe Press (press.stripe.com), bookshelf as editorial
| Item | Value |
|---|---|
| Families | Ivar Headline (600/400), Ivar Text (500), both Stripe-custom serifs |
| Scale (landing) | 25/37.5 (lede) , 21/21, 18/27 (body, lh 1.5), 17, 16/16, 14/19.6 (meta). Ratio about 1.17 to 1.19. Headings are SMALL: 16-21px |
| Letter-spacing | +0.32px on headings and buttons (about 0.02em) |
| Palette | bg #201819 (aubergine-black), #292432, text #fff, #222; accents #f9c350 (amber), #c1b676 (olive-gold), #452121 |
| Measure/container | 1280 max; cards 380 / 470-480; section padding 200-225px (huge air) |
| Motion | bg 0.1s ease; opacity 0.2s ease; transform 0.3s ease. Mobile h1 17.6 (type does not scale up) |
| Radii | 0 on buttons, 3px on cards/jackets |
- Principle: let objects (books) be loud and the type quiet; headings at body size with tracking, authority from space not size.
- Principle: a dark warm neutral (not black, not blue-black) plus one metallic accent reads "library", not "tech".
- Principle: 200px+ vertical rests between units make a list feel curated.

## 2. Works in Progress (worksinprogress.co), essay magazine
| Item | Value |
|---|---|
| Families | Editor (Regular/Bold, serif text+headings), GT America Mono (Light/Bold, UI, nav, kickers) |
| Scale | h1 48/62.4 (mono light, lh 1.3), h3 28/32 and 20/26 (Editor Bold), body 14/21 to 12/18 listings, nav 12/15 mono, 14/18 mono meta, 24/30 mono |
| Palette | bg #fff7f4 (warm paper), text #000/#121212/#141414; blocks #363b8f (indigo), #f4d06f (mustard), #cee0dc (sage), #e20a39 (red), #d8d9f1 |
| Measure/container | 1472 outer; 732 text column; 500 sidebar bits; spacing rhythm 10/15/30/40/50/60 |
| Motion | `all 0.15s ease-in-out` (893 elements), image transform 0.5s ease, opacity 0.2s |
| Radii | 0 everywhere |
| Breakpoints | em based: 28.75, 33.75, 41.25, 45, 61.25, 64, 78.5, 92em; px 600/850/1200/1280 |
- Principle: serif for reading, mono for the "apparatus" (dates, kickers, nav): two voices, never mixed within a role.
- Principle: tinted paper (#fff7f4) plus flat saturated colour blocks per article; colour is category, not decoration.
- Principle: square corners and 0.15s transitions keep it print-like.

## 3. Ink & Switch (inkandswitch.com; /local-first/ essay)
| Item | Index | Essay |
|---|---|---|
| Families | Merriweather (serif body), Merriweather Sans (300-600 UI) | same |
| Scale | h1 24/36 sans 300 or 32/48 serif 300 (+0.32px); h2 14/24 caps 600; body 14/22 and 16/24 | h1 32/40 (Sans 300), h2 24/32, h3 20/28, body 16/24 (Merriweather 400, lh 1.5), caption 13/20 |
| Ratio | | 1.33, 1.2, 1.25 (near perfect fourth/third mix) |
| Palette | bg #fcfcfc, text #000, grey #999, #f2f2f2 wells | text #000; annotation hues #22aa22, #ff8800, #aa2222 |
| Measure | 688 container (38 elements), 528/539/608 inner | wide para box 864 incl. margins; mobile 16/24 |
| Motion | none declared (no transitions, no keyframes) | none |
| Radii | 0 (cards), 4px on images | 4px |
| Breakpoints | 46rem, 1000, 1200 | 40rem, 480, 768, 812, 834, 1194 |
- Principle: light weight (300) at large size for titles, so confidence comes from restraint not boldness.
- Principle: zero motion on a long-form document; the argument is the interaction.
- Principle: coloured marginal annotations (green/orange/red) as the only chroma on a near-white page.

## 4. Linear Method (linear.app/method)
| Item | Value |
|---|---|
| Families | Tiempos Headline 400 (display), Inter Variable 400/510 (body, UI) |
| Scale | h1 128/128 (lh 1.0; mobile 48), body 17/27.2 (1.6), UI 13/19.5 weight 510, ls -0.13px on small labels |
| Palette | bg #08090a; text #f7f8f8, #8a8f98 (secondary), #62666d (tertiary); rule #23252a; light panel #e5e5e6; accent #5e6ad2 (used sparingly) |
| Measure | text 410-620; wide 736; grid 1436 |
| Motion | color 0.1s ease; 0.12-0.16s `cubic-bezier(.25,.46,.45,.94)`; 0.2/0.4s ease-out; 37 keyframes (scroll reveals) |
| Radii | 9999 pill (few), else 0 |
| Breakpoints | 600, 640, 768, 928, 1024, 1140, 1280, 1440 |
- Principle: an enormous serif (128px) set against tiny 13px sans labels: scale contrast is the composition.
- Principle: three greys (#f7f8f8/#8a8f98/#62666d) are the whole hierarchy; no colour needed.
- Principle: short measure (410px) for manifesto paragraphs gives conviction, almost verse.
- Warning: this is dark SaaS; borrow the type contrast, not the black.

## 5. Are.na /about
| Item | Value |
|---|---|
| Families | Arial (named "areal"), 400/700 only |
| Scale | 12.5/16.9 (meta), 14.4/20.9, 16/23.2 (base, lh 1.45), 19.2/27.8 (bold lede). Ratio 1.2 exactly; h1-h3 all render 16 bold |
| Palette | bg #fff, #f7f7f7, #ededed; text #333, #696969, #999, #000; one deep blue block #00075f |
| Measure/container | text 648px (about 81 ch at 16px); gutters 65px; 230 side column |
| Motion | 50/150/200/250ms; `cubic-bezier(0.22,1,0.36,1)` (ease-out-quint); `ease-out` |
| Radii | 0 (3px on 4 small buttons) |
| Breakpoints | 520, 900, 1200, 1800 |
- Principle: headings that are the same size as body but bold; hierarchy through weight, not scale. Document, not brand.
- Principle: a 1.2 scale from 12.5 with grey steps #333/#696969/#999.
- Principle: the quiet ease-out-quint (0.22,1,0.36,1) at 150-250ms.

## 6. The Browser Company (thebrowser.company; /arc.net/letter was 404)
| Item | Value |
|---|---|
| Families | EB Garamond 400 (body AND display, 28/33.6), ABC Diatype Mono 14px uppercase ls 2.1px (0.15em) for nav/buttons, Ivar Text small |
| Scale | one big size (28/33.6, lh 1.2) on desktop AND mobile (390 also 28), mono 14 caps |
| Palette | bg #eeeee7 (stone), text rgba(0,0,0,.85), accent #0c50ff (electric blue) |
| Measure | 376 text column, 700/720 containers, section gaps 50-75 |
| Motion | `border 0.25s cubic-bezier(0.4,0,0.2,1)`; 0.2s; 1.25s `cubic-bezier(0.5,1,0.9,1)` reveal |
| Radii | 3px |
| Arc letter page (404 only) | bg #2b38ff, #ff3333, cream #fffced, buttons radius 10, 0.15s ease-out |
- Principle: letter tone = one serif size throughout, set large (28px) like a personal note; no heading ladder.
- Principle: mono caps with wide tracking as the only "interface".
- Principle: single saturated accent on warm grey stone.

## 7. The Pudding (pudding.cool)
| Item | Value |
|---|---|
| Families | Gooper SemiCondensed (display 500/700), Atlas Grotesk (body 16/22.4), Atlas Typewriter (12.8 caps, kickers/buttons) |
| Scale | h3 32/32 ls -0.8px, 24/24 bold, body 16, mono 12.8-14 caps |
| Palette | bg #fff and #262626; accents #9a4cad (purple), #fbcd51 (yellow), #f693ff (pink), #e68f33 (orange); grey #6d6d6d |
| Container | 1280; cards 256-300 |
| Motion | `transform 0.25s ease` (43 elements), 0.1s opacity; 1s keyframe (38) |
| Radii | 2px buttons, 3-6px cards |
- Principle: a condensed display face plus typewriter kickers gives "journalism" without a serif.
- Principle: each story owns one saturated colour; the system stays white.
- Principle: tight negative tracking (-0.025em) on display.

## 8. GOV.UK (gov.uk, design system)
| Item | Value |
|---|---|
| Families | GDS Transport (700/400) |
| Scale (desktop / mobile) | h1 64/76.8 (mobile 40); h2 36/40 (32); h2s 24/30; h3 19/25; body 19/25 (lh 1.32); nav 30; buttons 19. Ratios 1.78, 1.5, 1.26 |
| Palette | text #0b0c0c; link #1d70b8, #1a65a6; bg #fff, #f4f8fb, #d2e2f1; green #0f7a52 (button) |
| Measure | 640 text (44 uses; about 66 ch), 960 page, 630 para; 60px section rhythm (30/40/60) |
| Motion | basically none (0.3s ease x2, no keyframes) |
| Radii | 0 everywhere (146 elements) |
| Breakpoints | 20em (320), 40.0625em (641), 48.0625em (769), 1020, 1281 |
- Principle: 19px body (not 16) and 640px measure; legibility as civic duty.
- Principle: zero radius, zero shadow, near-zero motion = seriousness.
- Principle: ONE type family, bold weight for hierarchy; one blue for every action.

## 9. Mozilla Manifesto (mozilla.org/about/manifesto), closest content analogue
| Item | Value |
|---|---|
| Families | Mozilla Headline 600, Mozilla Text 400/500/600 |
| Scale | h1 80/80 ls -0.8px (mobile 32); h2 64/70.4 ls -0.64px (mobile 24); lede 24/30 (500); body 18/27; small 14/21; nav 18/22.5. Ratio about 1.25 down to body |
| Palette | bg #fff, #fafafa, #161616, mint #d6ffcd; text #000, #fff, #b3b3b3 |
| Container | 960, 1071.7 (14 uses), 1152, 1440; 64px section spacing |
| Motion | `0.3s cubic-bezier(0.5,0,0,1)` on underline colour and borders; 0.1s ease; 0.45/0.5s reveals |
| Radii | 0 (some 3-4px) |
| Breakpoints | 320, 480, 600, 768, 1024, 1312 |
- Principle: numbered principles with huge headline and a smaller 24px lede then 18px text; the manifesto is a ladder of three sizes.
- Principle: animated underline (text-decoration-color 0.3s) as the only link affordance.
- Principle: one pale tint (mint) to mark the "stance" panel.

## 10. Agile Manifesto (agilemanifesto.org)
Computed: Times 16/normal, h1 32 bold, link #0000ee, no custom CSS applied (default UA styles), full-width text (about 178 ch per line at 1440), not responsive (document width 980 at 390).
- Principle: the words carry it; four statements and a short list. Brevity of the artefact is the design.
- Principle: but unmeasured text and zero hierarchy show why we still need composition; the content is canonical, the presentation is accidental.
- Principle: a document that can be signed (names list) turns a manifesto into a civic object.

## Cross-reference synthesis (computed)
- Body sizes: 16 (Are.na, Ink&Switch), 17 (Linear), 18 (Mozilla, Stripe), 19 (GOV.UK), 28 (Browser Co.). Line height 1.45-1.6; display lh 1.0-1.2.
- Measure: 410-648px text columns (41-81 ch); 640 (GOV.UK) is the benchmark; most outer containers 1280-1472.
- Radii: serious references use 0 (GOV.UK, WiP, Ink&Switch, Are.na, Stripe); 3px max for any tool surface.
- Motion: 100-250ms, ease or ease-out family; the only emphatic curves are `cubic-bezier(0.22,1,0.36,1)` and `(0.5,0,0,1)`. Essay pages (Ink&Switch, GOV.UK, Agile) have none.
- Palette pattern: warm off-white (#fff7f4, #eeeee7, #fcfcfc) + near-black (#121212/#222) + ONE accent. Grey ramps of three steps.
- Type pattern: serif-for-reading + mono-for-apparatus (WiP, Browser Co., Pudding), or giant serif + tiny sans (Linear).
