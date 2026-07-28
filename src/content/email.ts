import { SITE } from "./site";

/**
 * The one transactional email. Mirrored into COPY.md §6 — change the words
 * there too.
 */

export const EMAIL = {
  subject: "You’re in — The Fourth R",

  body({
    firstName,
    piecesPhrase,
    subPiecesPhrase,
  }: {
    firstName: string;
    piecesPhrase: string;
    subPiecesPhrase: string | null;
  }): string[] {
    return [
      `Hi ${firstName},`,
      `You said you’d help by ${piecesPhrase}.${
        subPiecesPhrase
          ? ` You’re taking on ${subPiecesPhrase} — some of the hardest, most important pieces we have to figure out.`
          : ""
      }`,
      "That’s it for now. No drip sequence, no newsletter. We’ll email you when the first build is far enough along to join — over the next ninety days we’re building one thing: a living map of a single domain, with a Socratic tutor on it, that one real learner can follow from their own question. Open source from the first commit.",
      `Until then the work is in the open. Pick the problem you chose and tell us what we’ve got wrong: ${SITE.repoUrl}`,
      `— ${SITE.signer}`,
    ];
  },

  unsubscribeLabel: "Unsubscribe",
  unsubscribeNote:
    "You got this because you signed The Fourth R and ticked the consent box.",
} as const;
