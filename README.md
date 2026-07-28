# The Fourth R

The manifesto site — *the R they left off the list: curiosity*.

Built to ticket 08 of the wayfinder map that lives in the separate `cocoroach` planning workspace
(`.scratch/manifesto/`). **The words are not authored in this repo.** `COPY.md` over there is the
authoritative source of every string this site ships — `src/content/*` is a transcription of it, not
the original. If a word needs to change, change it in `COPY.md` first and note it in `JOURNAL.md`.

## Run it

```bash
pnpm install
cp .env.example .env.local     # fill in DATABASE_URL at minimum
pnpm db:push                   # create the signups table
pnpm dev
```

Without `DATABASE_URL` the site still renders — `/signed` shows an empty roster and `/api/join`
returns a clean 503 — so the manifesto is never blocked on infrastructure.

| Script | |
|---|---|
| `pnpm dev` | dev server |
| `pnpm build` | placeholder check, then production build |
| `pnpm typecheck` / `pnpm lint` | |
| `pnpm db:generate` / `db:push` / `db:studio` | Drizzle |

## Routes

| Route | |
|---|---|
| `/` | manifesto (beats 1–8) + signature + inline join panel (`#join`) |
| `/problems` | all fourteen problems, each with a stable anchor (`#tracing`, `#map-design`, …) |
| `/signed` | the public roster — opted-in signers only |
| `/privacy` | plain-language data page |
| `/unsubscribe` | result page for the email unsubscribe link |
| `/api/join` | POST — server-validated signup |
| `/api/roster` | GET — public entries only, CDN-cached |
| `/api/unsubscribe` | GET (link) and POST (RFC 8058 one-click) |

## Things that are load-bearing, not incidental

- **The hero is real, selectable HTML text.** The `<canvas>` behind it is decorative and
  `aria-hidden`. A manifesto's job is to be read, quoted, screen-read and indexed — never put a word
  of it in the canvas.
- **Every control is a real `<input type="checkbox">`** behind a styled `<span>`. No click-handling
  `div`s. The design prototype's consent tick had no form control, so a keyboard-only reader could
  never submit; that is the bug this build exists to not repeat.
- **The fund add-on and the `fund` piece are one piece of state**, not two kept in sync — the
  checkbox reads and writes `pieces`, so they cannot drift apart. The server re-derives it too.
- **Deselecting a piece clears its sub-selections**, on the client *and* in the schema transform, so
  a hand-rolled POST cannot record a problem the signer never claimed.
- **Nothing is fabricated.** No placeholder counts, no seeded names. If three people have signed,
  the roster shows three.
- **`referrer` and `utm_*` are disclosed on `/privacy`.** They are collected, so they are named.
- **Only IBM Plex Mono skips preloading.** Measured: preloading it pushed LCP past 2.5s; dropping
  Inter's preload made FCP worse (0.9s → 1.4s). Re-measure before changing either.
- **The hero's `{" "}` separators are load-bearing** — without real spaces the three R-words have no
  break opportunity and the line overflows below ~360px.

## Before production

1. Fill `city` and `contactEmail` in `src/content/site.ts` — `pnpm build` refuses to build for
   production (`VERCEL_ENV=production`) while any `[[PLACEHOLDER]]` remains.
2. Provision Neon via the Vercel Marketplace → sets `DATABASE_URL`. Use the **pooled** URL.
3. Resend: verify `thefourthr.now`, set `RESEND_API_KEY` and `EMAIL_FROM`. `SITE.contactEmail` is
   the reply-to and must be monitored by a human — the page promises we'll email.
4. `UNSUBSCRIBE_SECRET` — `openssl rand -base64 32`. Without it the confirmation email is skipped
   rather than sent without a working unsubscribe.
5. Point `thefourthr.now` at Vercel, `www` → apex, HTTPS enforced.
6. Re-run Lighthouse against the deployed origin. Locally LCP measures **2.8s** on Lighthouse's
   simulated 4G, above the 2.5s target; ~456ms of that is simulated TTFB against `next start`,
   which edge-cached static HTML should cut.
