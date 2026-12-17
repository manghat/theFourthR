# Product

> Synthesized from the resolved wayfinder tickets in `archive/july-manifesto/` (local only)
> (decisions #1–#37). Where this file and those tickets disagree, the tickets win.
> The site's words live in `src/content/*.ts` (the July `COPY.md` is superseded; see BRIEF.md and
> DECISIONS.md for the October redo). This file governs strategy and design, never wording.

## Register

brand

## Users

Strangers who arrive from a shared link and, if the page does its job, leave as
named contributors. They are addressed as the **contributor**, never as the
learner: the learner is the third-person stakes, children *and* adults, from the
first beat.

Four self-selecting pieces (ticket 07, decision #18): people who would **teach &
design learning**, people who would **build it**, people who would **tell the
story**, and people who would **fund it as a public good**, plus an escape hatch
for anyone the four names miss. Builders and educators go one tier deeper and
claim a *specific unsolved problem*.

Context of use: reading a long argument on a phone or a laptop, usually in one
sitting, usually because someone they trust sent it. The job to be done is
deciding whether this is real and whether they are in it.

## Product Purpose

A manifesto that converts belief into a named commitment. The chain being built
for (decision #19): **reach → read → believe → self-identify → commit → show up →
build.** The site is the instrument, not the destination.

The argument has two beams: education is **captured** (by policy and
interest-group curriculum design) and **obsolete** (built for a pre-AI world).
Curiosity is the answer to both: the fourth R, the one they left off the list.

Success is not signups. It is people who named a *specific* problem, people who
posted in the open work surface, and people who did a piece of real work,
measured at +14 and +30 days.

## Brand Personality

**Generative, awe-first, convicted.**

The voice is generative throughout with exactly one oppositional beat. Not a
protest poster. Conviction rather than grievance: the tone of people who intend
to build the replacement, not merely to indict what exists.

The load-bearing identity move is the **deliberate break**: `Reading · wRiting ·
aRithmetic · curiosity`, where the fourth item breaks form (lowercase, alive, not
an R) and *the break is the argument*, made typographically. The name is a
miniature of the manifesto.

Emotional target on arrival: awe, then recognition. The chosen visual world is
**"Deep Field"** (ticket 05) — a committed cosmic dark, boldness spent in exactly
one place: candle-gold on the word *curiosity*, warm and un-killable in the cold.
Futuristic without being cold, because the accent is warm.

## Anti-references

- **Protest poster / oppositional agitprop.** The single most important
  anti-reference. Ruled out explicitly in ticket 05.
- **The cockroach motif in the mark.** Kinship is acknowledged in copy only, with
  its antecedent on the page. It never becomes the logo or the imagery.
- **Iyer's Ecosystem Map as live framing.** Lineage only, superseded by #18. Do
  not reintroduce.
- **Crypto / blockchain vocabulary.** Illustrative only in the technology vision,
  and per #27 never in the site's vocabulary at all.
- **SaaS landing-page furniture.** Hero-metric templates, identical feature-card
  grids, icon-above-heading rows. The conversion surface especially must not read
  as a generic signup form.
- **Fabricated social proof.** The invented joiner count was cut (#22) as a
  credibility liability. Nothing on the page may claim a number that isn't real.
- **Canvas as substrate.** Awe is an accent. Anything load-bearing stays real,
  selectable, screen-readable, indexable HTML.

## Design Principles

1. **The break is the argument.** The strongest typographic moment on the page is
   the fourth item refusing the pattern the first three obey. Design decisions
   are judged by whether they sharpen that break or blunt it.
2. **Spend boldness once.** Candle-gold belongs to *curiosity* alone. The four-R
   ladder on screen 1 stays un-gold on purpose (#36); breaking that breaks #15.
   Everything not the accent is quiet.
3. **Awe as accent, substance as HTML.** The canvas earns one or two moments. The
   manifesto body and the CTA stay real accessible text, because the page's whole
   job is to be read, quoted, shared and found.
4. **Practice what you preach.** A manifesto about a captured, obsolete system
   cannot itself look templated. Credibility is a design output, not just a copy
   output.
5. **The funnel outranks the artifact.** The page exists to produce named
   contributors. When a beautiful choice and a converting choice conflict, the
   audit (#19–#30) already settled it: conversion wins.

## Accessibility & Inclusion

- **WCAG 2.2 AA, verified rather than assumed.** The build holds Lighthouse
  accessibility 100 on `/` and `/problems`; regressions are treated as defects.
- **Contrast is documented per token** in `globals.css` (ink 8.0:1, muted 6.0:1).
  New colors carry their measured ratio in a comment.
- **`prefers-reduced-motion` is honoured with a control**: static canvas, no
  drift, no scroll read-along word spans, `scroll-behavior: auto`.
- **Keyboard-only signup must complete end to end**, landing on the confirmation
  with focus moved to it. Skip link stays the first focusable control.
- **The page must work with JavaScript off** — all eight beats, the ladder and
  the nod present in the server HTML.
- **No horizontal overflow at 320, 360, 390, 768, 1280.**
- Single-theme dark by design (the void is the point), so `color-scheme: dark`
  is declared rather than left to chance.
