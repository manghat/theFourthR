import { and, desc, eq, sql } from "drizzle-orm";

import { PROBLEMS } from "@/content/problems";
import { firstNameOf } from "@/lib/phrases";
import type { RosterEntry } from "@/lib/types";
import type { JoinPayload } from "@/lib/validate";
import { getDb } from "./index";
import { signups, takes } from "./schema";

export type { RosterEntry };

export type RequestMeta = {
  referrer: string | null;
  utm: Record<string, string> | null;
};

/**
 * Joining: the signature and what they'd do, in one transaction
 * (DECISIONS.md #44). The signature is insert-only: a second join with the
 * same email does NOT touch the first, or anyone who knows an address could
 * rename a stranger or flip them onto the public list. Their answer is still
 * kept, unlinked and never shown, and the caller answers exactly as for a new
 * join, so the form can't be used to check who has joined.
 */
export async function createJoin(payload: JoinPayload, meta: RequestMeta): Promise<{ created: boolean }> {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");

  return db.transaction(async (tx) => {
    const [inserted] = await tx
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
    const signupId = inserted?.id ?? null;

    await tx.insert(takes).values({
      signupId,
      email: payload.email,
      handle: payload.name,
      roles: payload.roles,
      roleOther: payload.roleOther,
      problems: payload.problems,
      proposal: payload.proposal,
      account: payload.account,
      link: payload.link,
      hours: payload.hours,
      handWritten: payload.handWritten,
      // One tick covers both: on the list, with the problem chosen.
      showOnList: signupId ? payload.publicOptIn : false,
      consent: true,
      referrer: meta.referrer,
      utm: meta.utm,
    });
    return { created: signupId !== null };
  });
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
 * Only opted-in members, and only what they agreed to show: first name, city,
 * and the name of the problem they chose. Nothing else from `takes` ever leaves.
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
    // A proposed problem ("other") is never named publicly; show the first real one.
    workingOn: row.working?.map((id) => PROBLEM_NAME.get(id)).find(Boolean) ?? null,
    city: cityOf(row.location),
  }));
}
