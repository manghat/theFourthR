# The Fourth R

**Resist. Reform. Re-create. Reimagine.** A non-partisan manifesto for reimagining public
institutions with the people who use them — starting with how we learn. Read it, sign it, pick a
problem. Lives at `thefourthr.now`.

The site is a document, not a landing page: a short manifesto with every factual claim sourced in
the margin, fourteen open problems with prior art, and two ways to join: **sign** (public, if you
choose — the stance) and **take a problem** (private — the work).

## Run it

```bash
pnpm install && pnpm dev        # http://localhost:3000
```

Without a database the site still renders; signing returns a clear 503. To sign for real locally,
copy `.env.example` to `.env.local` and fill it in, then `pnpm db:push` once to create the table.

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build && pnpm start` | Production build + server |
| `pnpm typecheck` / `pnpm lint` | Type and lint checks |
| `pnpm db:push` | Create/update the `signups` table in `DATABASE_URL` |
| `pnpm db:studio` | Browse signups |

## Stack

Next.js 16 (App Router) · plain CSS with design tokens (`src/app/globals.css`, Tailwind only for
its reset) · Drizzle + Neon Postgres · Resend (one transactional email) · Vercel Web Analytics
(cookieless). Fonts are Newsreader and Public Sans, self-hosted by `next/font` (OFL). No animation
libraries — all motion is CSS.

## Edit the words

Every string lives in `src/content/` — those files *are* the copy:

- `manifesto.ts` — hero, the four clauses, principles, "what happens when you sign", and the
  **numbered notes**. Inline markup: `*em*`, `**strong**`, and `[n]` for a note reference. If you add
  a factual sentence, add a note with a source. That is the site's whole credibility.
- `problems.ts` — the fourteen problems, their groups and prior-art links. Ids are stored in the
  database; don't rename an existing id.
- `join.ts` — the signing flow, errors, confirmation. `take.ts` — the "take a problem" form, its
  "why we ask" lines, the AI note and the interview prompt. `email.ts` — the confirmation email.
- `site.ts` — name, URL, signer, contact address, and `repoUrl` (set it when the work repo is
  public; every "the work" link appears automatically).

Design decisions and tokens: `DESIGN.md`. Every judgement call: `DECISIONS.md`. Open content
questions: `CONTENT-GAPS.md`.

## Deploy

Vercel project `the-fourth-r` (`vercel.json` pins the Next.js preset).

1. Environment variables (Production, and Preview if you want previews to sign):
   `DATABASE_URL` (Neon pooled URL) · `UNSUBSCRIBE_SECRET` (`openssl rand -base64 32`) ·
   `RESEND_API_KEY` + `EMAIL_FROM` (both, or the email is skipped — signing still works).
2. `vercel deploy` for a preview; `vercel deploy --prod` for production.
3. Domain: attach `thefourthr.now` in Vercel → Domains, then point DNS as Vercel instructs.
4. Resend: verify the `thefourthr.now` sending domain (SPF/DKIM records), and make sure
   `hello@thefourthr.now` actually receives mail — it's published on the page.
5. Turn off Vercel Deployment Protection for Production, or strangers get a Vercel login wall.

## How joining works

1. `POST /api/sign` — name, email, city, public opt-in, consent. Insert-only: a second signature
   with the same email never overwrites the first. Returns a signed token for step 2 and sends one
   confirmation email.
2. `POST /api/take` — one or two problems (or "other"), an account of relevant work, optional link,
   hours a week, and whether it was hand-written. Two ways in: with the token from step 1 (linked to
   the signature; email taken from it), or standalone from `/problems/take` with email + consent.
   Rows go to the private `takes` table. Rows with `hand_written = true` must never be sent to an AI.
3. `/api/unsubscribe` — signed one-click unsubscribe (RFC 8058); withdraws consent on both tables.

Zod schemas in `src/lib/validate.ts` are shared by the routes; the forms use the zod-free
`src/lib/limits.ts`. The public list (`/signed`) only ever shows first name, city and — if they
ticked it — the name of the problem a public signer took. Never what anyone wrote.
