import { SITE } from "./site";

/** The one transactional email, sent on signing. No drip, no newsletter. */
export const EMAIL = {
  subject: "You’re in: The Fourth R",

  body({ firstName }: { firstName: string }): string[] {
    return [
      `Hi ${firstName},`,
      "Thank you for joining. You’re on the list of people taking part.",
      "No newsletter, no fundraising pitch. We’re starting with First Question: one small, open prototype, a map of a single subject with a tutor that answers a question with a better one. We read every answer about what people are good at, and when there are enough people on a problem, we put them in a room and start. We’ll write to you about that and nothing else.",
      `If you haven’t told us what you’re good at yet, you can, privately, here: ${SITE.url}/problems/take`,
      "If anything on the site is wrong, reply and tell us. A person reads this address.",
      `— ${SITE.signer}, ${SITE.city}`,
    ];
  },

  unsubscribeLabel: "Unsubscribe",
  unsubscribeNote:
    "You got this because you joined The Fourth R and said we could email you.",
} as const;
