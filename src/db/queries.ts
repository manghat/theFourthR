import { desc, eq, sql } from "drizzle-orm";

import { PIECES } from "@/content/join";
import type { PieceId } from "@/content/problems";
import { getDb } from "./index";
import { signups } from "./schema";
import { firstNameOf } from "@/lib/phrases";
import type { RosterEntry } from "@/lib/types";
import type { JoinPayload } from "@/lib/validate";

export type { RosterEntry };

export type RequestMeta = {
  referrer: string | null;
  utm: Record<string, string> | null;
};

/**
 * Upsert on email. Signing twice updates your answer rather than erroring —
 * the record should reflect what a person currently says they'd bring.
 */
export async function saveSignup(payload: JoinPayload, meta: RequestMeta) {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");

  const row = {
    name: payload.name,
    email: payload.email,
    pieces: payload.pieces,
    subPieces: payload.subPieces,
    elseText: payload.elseText,
    bringText: payload.bringText,
    workLinks: payload.workLinks,
    location: payload.location,
    fundInterest: payload.fundInterest,
    publicOptIn: payload.publicOptIn,
    consent: payload.consent,
    referrer: meta.referrer,
    utm: meta.utm,
  };

  const [saved] = await db
    .insert(signups)
    .values(row)
    .onConflictDoUpdate({
      target: signups.email,
      set: { ...row, createdAt: sql`now()` },
    })
    .returning({ id: signups.id });

  return saved;
}

/** Withdraw email consent. Reached from the unsubscribe link. */
export async function withdrawConsent(email: string): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  const rows = await db
    .update(signups)
    .set({ consent: false })
    .where(eq(signups.email, email.trim().toLowerCase()))
    .returning({ id: signups.id });
  return rows.length > 0;
}

/* -------------------------------------------------------------------------- */
/* The public roster                                                          */
/* -------------------------------------------------------------------------- */

const PIECE_LABEL = new Map(PIECES.map((p) => [p.id, p.label]));

/** COPY.md §4: "first name, piece, and city only. Never your email." */
function cityOf(location: string | null): string | null {
  if (!location) return null;
  const city = location.split("/")[0]?.trim();
  return city && city.length > 0 ? city : null;
}

function primaryPiece(pieces: string[]): string {
  for (const piece of PIECES) {
    if (pieces.includes(piece.id)) return PIECE_LABEL.get(piece.id as PieceId)!;
  }
  return "";
}

/**
 * Only opted-in signers, and only the three fields they agreed to show.
 * Nothing is fabricated: if three people have signed, this returns three.
 */
export async function listRoster(limit = 200): Promise<RosterEntry[]> {
  const db = getDb();
  if (!db) return [];

  const rows = await db
    .select({
      name: signups.name,
      pieces: signups.pieces,
      location: signups.location,
    })
    .from(signups)
    .where(eq(signups.publicOptIn, true))
    .orderBy(desc(signups.createdAt))
    .limit(limit);

  return rows.map((row) => ({
    firstName: firstNameOf(row.name),
    piece: primaryPiece(row.pieces),
    city: cityOf(row.location),
  }));
}
