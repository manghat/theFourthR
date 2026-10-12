# Category study: education reform / movement sites

Evidence is from computed styles in `raw/*.json` and the 1440/390 shots in `shots/`. Landing views only; overlays (cookie banners) were left in as users see them.

## Measured snapshot
| Site | Display / body | Palette (top bg / text / accent) | Button radius | Hero | Notes |
|---|---|---|---|---|---|
| self-directed.org | Lato 300 UPPERCASE h1 40, h2 32; body 24/28.8 light | #fff, #eee, #3f3939; text rgba(0,0,0,.87); link #263db0 | 0 | plain | "Stay Informed About The Movement", `Donate` caps button, 30px spacing, body bg #ccc |
| khanacademy.org/khan-labs | Lato 400 h1 48/52, h2 44/46; body 20/32; Plus Jakarta Sans buttons | #fff, pastels #e0d6f4 #f4eee2 #d4f2ff, dark #191410; blue #1865f2 | 6-8, circles 100% | AI product page | "Experience the best AI for teachers", cookie wall; horizontal overflow on mobile (doc 405 at 390) |
| teachforall.org | Montserrat 700 h2 36/44, Lato 18/27 | #fff, #e6f0f1, #97c2c2, #333; red #ce4652 | 48px pills (76 instances) | full-bleed photo of smiling children, white overlay text | `Donate` red tab top right; 402px mobile overflow |
| hundred.org | Encode Sans 900 h1 50/60 (ls +0.5px) | #000, #f1f1f1; text #fff | 4-6 | autoplay video, dark overlay | counter "890" innovations, "Apply for the 2028 Global Collection", Login |
| xqsuperschool.org | Teodor XQ Light 150/150 hero; Roobert 600 58/70 | #fff, mint #e4ffef, teal #155757, green #479f55 | 3, 30 (pills) | full-bleed canoe photo, 150px serif | "Rethink and Transform High School Education", "...Future of Everything(TM)", promo banner stacked above nav, cookie modal |
| bigpicture.org | Futura light 18/28.8, 20/32; h3 21 | #fff, #2b3032, mint #a1e1a2; green #17a61b | 0-6, some 24-50 | full-bleed video of teens at a mic | "One Student at a Time", event banner; not responsive (doc 980 at 390) |
| agilemanifesto.org | Times default | none | n/a | none | the unstyled counter-example |
| mozilla manifesto | Mozilla Headline 600 80/80 | #fff, #161616, mint | 0-4 | none | the editorial counter-example |

## What the category does visually
1. Photo-first hero: 4 of 6 education sites open on a full-bleed photograph or video of young people (TFA smiling kids with raised hands, XQ canoe crew, BPL teens at a mic, HundrED meeting video). Evidence: shots `teachforall-1440`, `xq-1440`, `bigpicture-1440`, `hundred-1440`.
2. Text on image: white headline on darkened photo overlay (TFA h2 36px 700 white; XQ 150px serif white).
3. Rounded friendly UI: button radii 6-8 (Khan), 30-48 pills (XQ, TFA 76 pills), Khan circles; contrast with 0 in serious references.
4. Friendly geometric or humanist sans as the only voice: Lato (2 of 6), Montserrat, Futura, Encode Sans 900, Roobert. No serifs for text except XQ display.
5. Colour: saturated or pastel brand colours rather than neutrals: TFA red #ce4652 + teal #97c2c2; Khan lavender/cream/sky; BPL green #17a61b; XQ teal #155757 + mint; Self-Directed blue #263db0.
6. Utility chrome stacked above the content: language selector + Donate + utility menu (TFA, 52px bar), promo banner above nav (XQ, 248px), event banner (BPL), cookie banner/modal on 5 of 8 sites (Khan, TFA, Hundred, XQ, plus GOV.UK).
7. Mega nav of institutional nouns: "Our Purpose / Our Network / Our Impact / Our Initiatives / For Teachers & Alumni" (TFA); "Schools + Partners / Resources + Tools / Policy in Action / Perspectives" (XQ); "Innovations / Services / Community / Publications" (HundrED).
8. Quantified impact: HundrED "890", TFA impact menus; counters and stat bands are standard.
9. Typography is a UI default: body 16-20px at weight 300-400, uppercase light h1/h2 with no tracking (Self-Directed), headings 36-58px; no considered measure (TFA hero text column 258px, Khan paragraph 252px in the extract, Self-Directed 840 at 24px light).
10. Responsive hygiene is weak: Khan and TFA overflow horizontally at 390; BPL and Agile keep a 980px layout.
11. Motion: generic `all 0.3s ease` (XQ, 34 elements), `0.15s ease-in-out` (TFA, 76 buttons), Big Picture `0.4s` plus a `cubic-bezier(.87,0,.13,1)` slide. Default hover-fades; no composition-level motion.

## What the category does verbally
- Vision-statement grammar: "We envision a world where all children have the education, support, and opportunity to shape a better future" (TFA).
- Transformation verbs: "Rethink and Transform High School Education", "reimagine" (XQ). "Transform" is the category's signature word.
- Superlative promise: "High School is The Future of Everything(TM)" (XQ); "Experience the best AI for teachers" (Khan).
- Individual-scale sentiment: "One Student at a Time" (BPL).
- Movement-as-membership: "Stay Informed About The Movement" + `Donate` (Self-Directed); "Get Involved" (TFA); "Apply for the 2028 Global Collection" (HundrED).
- Product framing: "AI-powered", "Get Khanmigo".
- Counter-example in tone: Agile and Mozilla use short declarative statements and numbered principles; no CTA above the fold.

## Avoid rules (for The Fourth R)
1. No full-bleed hero photographs of children, classrooms or smiling groups; no stock-style people imagery at all in the first screen.
2. No text over a darkened photo overlay.
3. No Donate button, no top utility bar, no language/promo/cookie chrome above the content; if consent UI is required, keep it a small bottom strip.
4. No "transform / reimagine / future of everything / world where all children" headline grammar; no superlatives or trademark marks; state a position in plain sentences.
5. No impact-stat counters or numeric bands ("890") as proof; use argument and named examples.
6. No pill buttons, no 6-8px friendly radii, no circles; go 0 to 3px.
7. No bright primary or pastel brand palettes (red #ce4652, green #17a61b, lavender/sky); one accent on warm paper.
8. No uppercase light-weight display headlines (Self-Directed) and no 900-weight geometric sans (HundrED); no humanist-sans-only typography.
9. No institutional mega-nav of abstract nouns ("Our Impact / Our Initiatives"); at most 3-5 plain links.
10. No generic `all 0.3s ease` motion; use 100-250ms, subtle, nothing on long text.
11. Do not ship a 150px display type over imagery (XQ) as a substitute for composition; set display against a small, calm text size with a defined measure (40-70 ch).
12. Do not mimic the dark neon launch look (Linear dark, Hundred black); borrow contrast of scale only.
13. Do not copy Agile's lesson inverse: strong words still need hierarchy, measure (about 640px) and 17-19px text.
14. Ensure no horizontal scroll at 390px (Khan 405, TFA 402 fail).

## Gap the category leaves open
No site in the set uses a text serif for body copy, a tinted paper background, a controlled 40-70 ch measure, mono-set apparatus, or zero-radius surfaces; all are used by the strongest references (WiP, Ink&Switch, GOV.UK, Stripe Press, Browser Company). That is where The Fourth R can sit.
