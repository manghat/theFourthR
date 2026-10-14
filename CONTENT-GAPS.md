# CONTENT GAPS

What the site needs from a human before (or soon after) launch. Nothing here is papered over with
invented content; each gap is handled honestly in the build as described.

1. **The work repo is private.** `github.com/manghat/theFourthR` 404s for strangers. The site promises
   to build "in public", so: make a public repo (or org) for the work, then set `SITE.repoUrl` in
   `src/content/site.ts`. Until then no page links to it. *(Owner decision; was ticket 11.)*
2. **`hello@thefourthr.now` must receive mail.** It's published in the signature block, footer,
   privacy page and email. Not verified from here.
3. **Resend is not configured** (no API key, sending domain unverified). Signing works without it;
   the confirmation email is skipped and logged. Needs: Resend account, domain DNS records,
   `RESEND_API_KEY` + `EMAIL_FROM` in Vercel Production.
4. **Privacy page legal review.** Written to describe exactly what the code does, in the spirit of
   DPDP and GDPR, with no entity behind it. A lawyer's read is advisable before any money is accepted.
5. **The first prototype is described, not dated.** "A map of a single subject, with a tutor that
   asks rather than tells." Which subject, and when, is open — say so publicly once decided.
6. **No proof yet.** No signatures, partners, press or quotes exist, so the site shows none. The
   "Signed so far" section on the homepage appears automatically once one person opts in to the
   public list. Ten warm signatures before the public share would change the first impression most.
7. **Co-signers.** One named signer. A second named person (an educator especially) would answer
   "who's behind this?" better than any copy.
8. **Numeric 90-day targets** were not set. Suggested (from the old record): people who named a
   specific problem; people who posted in the work repo; people who did a piece of real work.
9. **Social handles** (`@thefourthr`) — unclaimed as far as we know.
10. **Fact refresh.** Clause I's note describes live events (to Oct 2026). Re-read it before launch
    and every few months; the manifesto's argument doesn't depend on it.
11. **Who reads the "take a problem" answers, and with what AI.** Since 2026-10-14 the site promises
    a person (Ashwin) reads every answer and **no AI sees it**; every new take is saved
    `hand_written = true`, so that promise sticks to it. Do not paste any take into an AI, your own
    included. To bring an AI in later: pick the service (zero retention, no training), name it and the
    start date on /privacy, restore the AI note and "I wrote this myself" box (git history, commit
    after 7e5edda), and only feed it takes created after that date with `hand_written = false`.
12. **Reply expectations.** The confirmation says "if it's a fit, we'll write to you". It deliberately
    promises no timeframe. Decide one and add it if you can keep it.
