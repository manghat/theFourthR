import { and, desc, eq, sql } from "drizzle-orm";

import { PROBLEMS } from "@/content/problems";
import { firstNameOf } from "@/lib/phrases";
import type { RosterEntry } from "@/lib/types";
import type { SignPayload, TakePayload } from "@/lib/validate";
import { getDb } from "./index";
import { signups, takes } from "./schema";

export type { RosterEntry };

export type RequestMeta = {
  referrer: string | null;
  utm: Record<string, string> | null;
};

/**
 * Step 1. Insert-only: a second signature with the same email does NOT
 * overwrite the first. Otherwise anyone who knows an address could rename a
 * stranger's signature or flip them onto the public list.
 */
export async function createSignup(
  payload: SignPayload,
  meta: RequestMeta,
): Promise<{ id: string; created: boolean }> {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");

  const inserted = await db
    .insert(signups)
    .values({
      name: payload.name,
      email: payload.email,
      location: payload.location,
      publicOptIn: payload.publicOptIn,
      consent: payload.consent,
      referrer: meta.referrer,
      utm: meta.utm,
    })
    .onConflictDoNothing({ target: signups.email })
    .returning({ id: signups.id });

  if (inserted[0]) return { id: inserted[0].id, created: true };

  const [existing] = await db
    .select({ id: signups.id })
    .from(signups)
    .where(eq(signups.email, payload.email))
    .limit(1);
  return { id: existing!.id, created: false };
}

/**
 * Taking a problem. Append-only. When `signupId` is given the caller has
 * already verified the sign token for it; the email is then taken from the
 * signature, never from the request.
 */
export async function createTake(
  payload: TakePayload,
  signupId: string | null,
  meta: RequestMeta,
): Promise<boolean> {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");

  let email = payload.email;
  if (signupId) {
    const [row] = await db
      .select({ email: signups.email })
      .from(signups)
      .where(eq(signups.id, signupId))
      .limit(1);
    if (!row) return false;
    email = row.email;
  }
  if (!email) return false;

  await db.insert(takes).values({
    signupId,
    email,
    handle: payload.handle,
    roles: payload.roles,
    problems: payload.problems,
    account: payload.account,
    link: payload.link,
    hours: payload.hours,
    handWritten: payload.handWritten,
    // Only meaningful for a linked, public signature; stored as asked.
    showOnList: signupId ? payload.showOnList : false,
    // Signing already gave permission to write; standalone asks for it.
    consent: signupId ? true : payload.consent === true,
    referrer: meta.referrer,
    utm: meta.utm,
  });
  return true;
}

/** Withdraw email consent. Reached from the unsubscribe link. */
export async function withdrawConsent(email: string): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  const address = email.trim().toLowerCase();
  const rows = await db
    .update(signups)
    .set({ consent: false })
    .where(eq(signups.email, address))
    .returning({ id: signups.id });
  const taken = await db
    .update(takes)
    .set({ consent: false })
    .where(eq(takes.email, address))
    .returning({ id: takes.id });
  return rows.length + taken.length > 0;
}

/* -------------------------------------------------------------------------- */
/* The public roster                                                          */
/* -------------------------------------------------------------------------- */

const PROBLEM_NAME = new Map<string, string>(PROBLEMS.map((p) => [p.id, p.name]));

function cityOf(location: string | null): string | null {
  const city = location?.split(/[,/]/)[0]?.trim();
  return city ? city : null;
}

/**
 * Only opted-in signers, and only what they agreed to show: first name, city,
 * and — if they also ticked "show what I'm working on" — the name of the
 * problem they most recently took. Nothing else from `takes` ever leaves.
 * Nothing is fabricated: if three people have signed, this returns three.
 */
export async function listRoster(limit = 500): Promise<RosterEntry[]> {
  const db = getDb();
  if (!db) return [];

  const working = sql<string[] | null>`(
    select ${takes.problems} from ${takes}
    where ${and(eq(takes.signupId, signups.id), eq(takes.showOnList, true))}
    order by ${takes.createdAt} desc limit 1
  )`;

  const rows = await db
    .select({
      name: signups.name,
      location: signups.location,
      working,
    })
    .from(signups)
    .where(eq(signups.publicOptIn, true))
    .orderBy(desc(signups.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    firstName: firstNameOf(row.name),
    workingOn: PROBLEM_NAME.get(row.working?.[0] ?? "") ?? null,
    city: cityOf(row.location),
  }));
}
