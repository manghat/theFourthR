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
11. **Who reads the "take a problem" answers, and with what AI.** The site now promises: an AI reads
    them first, a person decides who to contact, hand-written answers are read in full by a person,
    and the AI service will be named on /privacy before reading starts and won't train on what it's
    sent. Those are commitments the owner has to keep. Needs: pick the service (e.g. a zero-retention
    setting), name it on /privacy, and a routine for reading (no triage tool is built yet; until one
    is, reading them with your own Claude counts — but never paste `hand_written` rows into it).
12. **Reply expectations.** The confirmation says "if it's a fit, we'll write to you". It deliberately
    promises no timeframe. Decide one and add it if you can keep it.
