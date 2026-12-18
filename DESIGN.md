# DESIGN — The Fourth R (redo)

## Three directions considered

**1. Public Record** *(chosen)* — the manifesto set as a public document: warm paper, black ink,
numbered clauses, sidenotes with sources in the margin, a signature block at the foot. One accent,
**signing-ink blue**, spent on the word *Reimagine*, on the signer's line, and on the act of signing.
*Rationale:* the reader's real question is "is this real, or a startup / a political front?" A
document with sources and a named signer answers it before a word is read. It is the opposite of
every category cliché in `research/category.md` (stock children, primary colours, impact counters,
donate buttons) and of the old cosmic-dark Web3 look. It reads civic without reading governmental,
and serious without reading partisan. Signature moment: **you sign it, live** — your name sets itself
on the signature line beneath the author's as you type.

**2. Drafting Table** — reimagining as architecture: grid paper, construction lines, the ladder drawn
as an elevation that "builds" as you scroll. *Rejected:* "building" metaphors are the startup
vocabulary we're avoiding, and blueprint styling is a well-worn trope for "innovation".

**3. Re—** *(the braver one)* — a kinetic poster: one enormous "Re" fixed on screen while the rest of
the word rewrites itself as you scroll — sist, form, -create, imagine — then the manifesto in stark
black and one colour. *Partly adopted:* the shared "Re" becomes the hero's typographic structure
(the four words are set on one left edge so the "Re" stacks as a column), but as a still,
load-sequenced composition rather than a scroll-jacked showpiece. A scroll-locked hero is the first
thing a phone reader on 4G has to fight through before the argument, and the brief's primary action
must be visible within five seconds.

## Principles

1. **It must look finished with every effect off.** Type, grid and rules carry it; motion is a
   courtesy.
2. **Spend the accent once.** Ink blue means *reimagine / sign*. Nothing else is blue except links on
   interaction and focus rings (which must be visible).
3. **Show the working.** Every factual sentence has a numbered sidenote with a dated source.
   Uncertainty is stated, not hidden. This is the brand.
4. **A document, not a landing page.** No cards-with-icons, no centred hero, no feature grid, no
   counters. Lists are typeset as lists, numbered like clauses.
5. **The ask is never more than a thumb away.** "Sign" sits in the masthead at every scroll position.

## Tokens

### Colour (light, single theme — `color-scheme: light`)

| Token | Hex | Use | Share | Contrast on paper |
|---|---|---|---|---|
| `--paper` | `#F3EFE6` | ground | ~78% | — |
| `--paper-deep` | `#E9E3D6` | sign block, inset panels | ~10% | — |
| `--ink` | `#16130E` | text, rules at weight | ~8% | 16.9:1 |
| `--ink-2` | `#4B463D` | secondary text | ~2% | 8.6:1 |
| `--ink-3` | `#6B655A` | notes, captions, receding rungs | ~1% | 5.3:1 |
| `--rule` | `#CCC4B4` | hairlines (non-text) | — | — |
| `--accent` | `#2438A6` | *Reimagine*, signature, primary button, focus | <1% | 8.4:1 |
| `--accent-ink` | `#1A2A80` | accent hover/pressed | — | 11:1 |
| `--danger` | `#A1291C` | form errors | — | 6.5:1 |

(Ratios are computed and re-checked in QA; the build logs the measured values in BUILD_NOTES.md.)

### Type

- **Newsreader** (Production Type, OFL; variable `opsz 6–72`, `wght 200–800`, italic) — display *and*
  text. One family across sizes is what gives a printed document its coherence; the optical-size axis
  does the work two families usually do (hairline-crisp at 11rem, sturdy at 19px).
- **Public Sans** (USWDS, OFL; variable `wght`) — labels, form controls, the masthead, numerals in
  UI. A typeface designed for public services, used for the parts of the page that are a service.
- **Pairing rule:** Newsreader for anything you *read*; Public Sans for anything you *operate* or
  scan (labels, buttons, metadata). Never Public Sans above 1.25rem; never Newsreader in a button.

Scale (fluid between 375 and 1440px; ratio ≈ 1.25 on mobile → 1.333 on desktop):

| Step | Size | Family / setting |
|---|---|---|
| `--t-micro` | 0.8125rem | Public Sans 600, caps, +0.08em |
| `--t-small` | 0.9375rem | Public Sans 400 / Newsreader notes |
| `--t-body` | clamp(1.125rem → 1.25rem) | Newsreader 400, lh 1.55, opsz auto |
| `--t-lead` | clamp(1.375rem → 1.75rem) | Newsreader 400, lh 1.35 |
| `--t-h3` | clamp(1.25rem → 1.5rem) | Newsreader 600 |
| `--t-h2` | clamp(2.125rem → 3.5rem) | Newsreader 400, lh 1.05, −0.01em |
| `--t-display` | clamp(3.75rem → 10.5rem) | Newsreader 300, lh 0.9, −0.025em |

Measure: 34em for body (~66 characters).

### Space, grid

- 4px base: `4 8 12 16 24 32 48 64 96 128 192`.
- 12-column grid, max 1360px, side margin `clamp(20px, 5vw, 64px)`, gutter `clamp(16px, 2vw, 32px)`.
- Manifesto layout at ≥1024px: numeral in cols 1–2, text in cols 3–8, sidenotes in cols 10–12,
  aligned to their reference line. Below 1024px notes collapse under their paragraph as a quiet
  disclosure.
- Hairline rules (1px `--rule`) separate sections; a 2px `--ink` rule opens each major section.

### Motion

- Easing: `--ease-out: cubic-bezier(.2,.7,.1,1)`, `--ease-in-out: cubic-bezier(.65,0,.35,1)`.
- Durations: 160ms UI state, 450ms reveals, 1100ms the hero sequence.
- **What moves and why:** (1) the hero ladder sets itself line by line (staggered 90ms clip-reveal),
  then the first three rungs recede to `--ink-3` and a hand-drawn ink stroke underlines *Reimagine*
  — the argument in one second; (2) the signature line takes your name as you type and, on signing,
  the date stamps in; (3) section rules draw in once as they enter view. Nothing loops, nothing
  parallaxes, no scroll-jacking. CSS only — zero animation libraries.
- `prefers-reduced-motion`: everything renders in its final state; the underline is drawn, the rungs
  already recede. The static page is the designed page.

## Signature moment

The sign block is the foot of the document: the author's signature on the left, set in Newsreader
italic with the date, and *your* line beneath it. As you type your name it appears on the line in the
same italic, so the screen shows two signatures on one document before you've pressed anything. On
signing, today's date stamps in beside it and the form gives way to "What would you bring?".

## Revision, December 2026 (DECISIONS.md #46)

`/first-question` now leads with the open-source first build (#47); `/` stays the "Public Record"
manifesto. Same paper, ink and blue. A third typeface, **IBM Plex Mono**, carries only
machinery: status chips, ids, numbers, commands, the repo bar. Status is always shape + label, never
colour alone (filled = shipped, half = partly/next, dashed = open). Home styles live in
`src/app/first-question/build.css`, prefixed `pm-`.
