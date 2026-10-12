import { SITE } from "./site";

/** The one transactional email, sent on signing. No drip, no newsletter. */
export const EMAIL = {
  subject: "You signed The Fourth R",

  body({ firstName }: { firstName: string }): string[] {
    return [
      `Hi ${firstName},`,
      "Thank you for signing. Your name is on the manifesto.",
      "That’s it for now — no newsletter, no fundraising pitch. We’re starting with one small, open prototype: a map of a single subject, with a tutor that asks rather than tells. We’ll write when there’s work in it, and we’ll write to you about that and nothing else.",
      `If one of the fourteen problems is yours, you can take it — privately — here: ${SITE.url}/problems`,
      "If anything on the site is wrong, reply and tell us. A person reads this address.",
      `— ${SITE.signer}, ${SITE.city}`,
    ];
  },

  unsubscribeLabel: "Unsubscribe",
  unsubscribeNote:
    "You got this because you signed The Fourth R and said we could email you.",
} as const;
