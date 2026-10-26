import { z } from "zod";

import { PROBLEM_IDS } from "@/content/problems";
import { SIGN } from "@/content/join";
import { HOURS, OTHER, ROLES, TAKE } from "@/content/take";

/**
 * One validation module, imported by the form and by the API routes, so the
 * server mirrors the client exactly — and never trusts it.
 */

export { EMAIL_RE, isValidEmail, MAX, MIN_ACCOUNT, MIN_PROPOSAL, normaliseLink } from "./limits";
import { EMAIL_RE, MAX, MIN_ACCOUNT, MIN_PROPOSAL, normaliseLink } from "./limits";

const TAKEABLE = [OTHER.id, ...PROBLEM_IDS] as [string, ...string[]];
const HOUR_IDS = HOURS.map((h) => h.id) as [string, ...string[]];
const ROLE_IDS = ROLES.map((r) => r.id) as [string, ...string[]];

const clean = (value: string | null | undefined): string | null => {
  const v = (value ?? "").trim();
  return v.length > 0 ? v : null;
};

/* -------------------------------------------------------------------------- */
/* Joining — one form, one request (DECISIONS.md #44)                          */
/* -------------------------------------------------------------------------- */

export const joinSchema = z
  .object({
    /* How you'd help — private. */
    roles: z
      .array(z.enum(ROLE_IDS))
      .min(1, TAKE.errors.roles)
      .transform((list) => [...new Set(list)]),
    /** Required, in their words, when they pick "Something else" (DECISIONS.md #45). */
    roleOther: z.string().max(MAX.roleOther).nullish(),
    /** Optional since DECISIONS.md #35: a funder or storyteller may pick none. */
    problems: z
      .array(z.enum(TAKEABLE))
      .default([])
      .transform((list) => [...new Set(list)])
      .refine((list) => list.length <= MAX.problems, { message: TAKE.errors.tooMany }),
    /** Required, in their words, when they pick "a problem that isn't here" (DECISIONS.md #43). */
    proposal: z.string().max(MAX.proposal).nullish(),
    account: z
      .string()
      .max(MAX.account)
      .transform((s) => s.trim())
      .refine((s) => s.length >= MIN_ACCOUNT, { message: TAKE.errors.account }),
    link: z.string().max(MAX.link).nullish(),
    hours: z.enum(HOUR_IDS, { message: TAKE.errors.hours }),
    handWritten: z.boolean().default(false),

    /* Who you are — public only if they tick. */
    name: z
      .string()
      .max(MAX.name)
      .transform((s) => s.trim().replace(/\s+/g, " ")),
    email: z
      .string()
      .max(MAX.email)
      .transform((s) => s.trim().toLowerCase()),
    location: z.string().max(MAX.location).nullish(),
    publicOptIn: z.boolean().default(false),
    consent: z.literal(true, { message: SIGN.errors.consent }),

    /** Honeypot: any value means a bot filled a hidden field. */
    website: z.string().max(0).optional().or(z.literal("")),
  })
  .transform((d) => ({
    ...d,
    location: clean(d.location),
    roleOther: d.roles.includes("other") ? clean(d.roleOther) : null,
    // Kept only alongside the "other" pick it describes.
    proposal: d.problems.includes(OTHER.id) ? clean(d.proposal) : null,
    link: d.link?.trim() ? normaliseLink(d.link) : null,
    linkGiven: Boolean(d.link?.trim()),
  }))
  .refine((d) => !d.roles.includes("other") || (d.roleOther ?? "").length >= 2, {
    message: TAKE.errors.roleOther,
    path: ["roleOther"],
  })
  .refine((d) => !d.problems.includes(OTHER.id) || (d.proposal ?? "").length >= MIN_PROPOSAL, {
    message: TAKE.errors.proposal,
    path: ["proposal"],
  })
  .refine((d) => !d.linkGiven || d.link !== null, { message: TAKE.errors.link, path: ["link"] })
  .refine((d) => d.name.length > 0, { message: SIGN.errors.name, path: ["name"] })
  .refine((d) => EMAIL_RE.test(d.email), { message: SIGN.errors.email, path: ["email"] });

export type JoinInput = z.input<typeof joinSchema>;
export type JoinPayload = z.output<typeof joinSchema>;
