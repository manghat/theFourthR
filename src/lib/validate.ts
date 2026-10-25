import { z } from "zod";

import { PROBLEM_IDS } from "@/content/problems";
import { HOURS, OTHER, ROLES, TAKE } from "@/content/take";

/**
 * One validation module, imported by the form and by the API routes, so the
 * server mirrors the client exactly — and never trusts it.
 */

export { EMAIL_RE, isValidEmail, MAX, MIN_ACCOUNT, normaliseLink } from "./limits";
import { EMAIL_RE, MAX, MIN_ACCOUNT, normaliseLink } from "./limits";

const TAKEABLE = [OTHER.id, ...PROBLEM_IDS] as [string, ...string[]];
const HOUR_IDS = HOURS.map((h) => h.id) as [string, ...string[]];
const ROLE_IDS = ROLES.map((r) => r.id) as [string, ...string[]];

const clean = (value: string | null | undefined): string | null => {
  const v = (value ?? "").trim();
  return v.length > 0 ? v : null;
};

/* -------------------------------------------------------------------------- */
/* Step 1 — sign                                                               */
/* -------------------------------------------------------------------------- */

export const signSchema = z
  .object({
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
    consent: z.literal(true, {
      message: "Tick this so we can write to you.",
    }),
    /** Honeypot: any value means a bot filled a hidden field. */
    website: z.string().max(0).optional().or(z.literal("")),
  })
  .transform((data) => ({ ...data, location: clean(data.location) }))
  .refine((d) => d.name.length > 0, { message: "Add your name.", path: ["name"] })
  .refine((d) => EMAIL_RE.test(d.email), {
    message: "That email doesn’t look right.",
    path: ["email"],
  });

export type SignInput = z.input<typeof signSchema>;
export type SignPayload = z.output<typeof signSchema>;

/* -------------------------------------------------------------------------- */
/* Taking a problem — after signing (token) or standalone (email + consent)    */
/* -------------------------------------------------------------------------- */

export const takeSchema = z
  .object({
    /** After signing: the signup id and the token `/api/sign` issued for it. */
    id: z.string().uuid().nullish(),
    token: z.string().min(10).max(100).nullish(),
    /** Standalone: who to reach, and the permission to. */
    email: z.string().max(MAX.email).nullish(),
    consent: z.boolean().nullish(),
    handle: z.string().max(MAX.handle).nullish(),

    roles: z
      .array(z.enum(ROLE_IDS))
      .min(1, TAKE.errors.roles)
      .transform((list) => [...new Set(list)]),
    /** Optional since DECISIONS.md #35: a funder or storyteller may pick none. */
    problems: z
      .array(z.enum(TAKEABLE))
      .default([])
      .transform((list) => [...new Set(list)])
      .refine((list) => list.length <= MAX.problems, { message: TAKE.errors.tooMany }),
    account: z
      .string()
      .max(MAX.account)
      .transform((s) => s.trim())
      .refine((s) => s.length >= MIN_ACCOUNT, { message: TAKE.errors.account }),
    link: z.string().max(MAX.link).nullish(),
    hours: z.enum(HOUR_IDS, { message: TAKE.errors.hours }),
    handWritten: z.boolean().default(false),
    showOnList: z.boolean().default(false),
    website: z.string().max(0).optional().or(z.literal("")),
  })
  .transform((d) => ({
    ...d,
    email: d.email ? d.email.trim().toLowerCase() : null,
    handle: clean(d.handle),
    link: d.link?.trim() ? normaliseLink(d.link) : null,
    linkGiven: Boolean(d.link?.trim()),
  }))
  .refine((d) => !d.linkGiven || d.link !== null, { message: TAKE.errors.link, path: ["link"] })
  .refine((d) => (d.id && d.token) || (d.email && EMAIL_RE.test(d.email)), {
    message: TAKE.errors.email,
    path: ["email"],
  })
  .refine((d) => (d.id && d.token) || d.consent === true, {
    message: TAKE.errors.consent,
    path: ["consent"],
  });

export type TakeInput = z.input<typeof takeSchema>;
export type TakePayload = z.output<typeof takeSchema>;
