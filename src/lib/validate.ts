import { z } from "zod";

import { PIECES, SUBMIT } from "@/content/join";
import { PROBLEMS, PROBLEM_IDS, type PieceId } from "@/content/problems";

/**
 * One validation module, imported by both the panel and `/api/join`, so the
 * server mirrors the client exactly — and never trusts it.
 */

const PIECE_IDS = PIECES.map((p) => p.id) as [PieceId, ...PieceId[]];

/** Which piece each problem belongs to, for pruning orphaned sub-pieces. */
const PARENT_OF = new Map(PROBLEMS.map((p) => [p.id, p.piece]));

export const MAX = {
  name: 120,
  email: 200,
  elseText: 200,
  bringText: 2000,
  workLinks: 500,
  location: 120,
} as const;

/** Deliberately permissive — the RFC-correct regex rejects real addresses. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length > 0 && v.length <= MAX.email && EMAIL_RE.test(v);
}

/**
 * Optional free text. `.nullish()` on a plain string keeps the key genuinely
 * optional — wrapping a transform in a pipe does not, which is how an absent
 * `elseText` came back as "expected nonoptional". Trimming happens in the
 * object-level transform, once, for all of them.
 */
const optionalText = (max: number) => z.string().max(max).nullish();

const clean = (value: string | null | undefined): string | null => {
  const trimmedValue = (value ?? "").trim();
  return trimmedValue.length > 0 ? trimmedValue : null;
};

export const joinSchema = z
  .object({
    name: z.string().max(MAX.name).transform((s) => s.trim()),
    email: z
      .string()
      .max(MAX.email)
      .transform((s) => s.trim().toLowerCase()),
    pieces: z
      .array(z.enum(PIECE_IDS))
      .min(1, "Pick at least one piece.")
      .transform((list) => [...new Set(list)]),
    subPieces: z
      .array(z.enum(PROBLEM_IDS as [string, ...string[]]))
      .default([])
      .transform((list) => [...new Set(list)]),
    elseText: optionalText(MAX.elseText),
    bringText: optionalText(MAX.bringText),
    workLinks: optionalText(MAX.workLinks),
    location: optionalText(MAX.location),
    fundInterest: z.boolean().default(false),
    publicOptIn: z.boolean().default(false),
    consent: z.literal(true, {
      message: "We need the consent tick before we can email you.",
    }),
    /** Anti-abuse: any value here means a bot filled a hidden field. */
    website: z.string().max(0).optional().or(z.literal("")),
  })
  .transform((data) => {
    // The fund add-on and the `fund` piece are one state, synced both ways.
    // Whatever arrives, the stored record is self-consistent.
    const fundInterest = data.fundInterest || data.pieces.includes("fund");
    const pieces: PieceId[] =
      fundInterest && !data.pieces.includes("fund")
        ? [...data.pieces, "fund"]
        : data.pieces;

    // Deselecting a piece clears its sub-selections — enforced here too, so a
    // hand-rolled POST cannot record a problem the signer never claimed.
    const subPieces = data.subPieces.filter((id) => {
      const parent = PARENT_OF.get(id);
      return parent !== undefined && pieces.includes(parent);
    });

    return {
      ...data,
      pieces,
      subPieces,
      fundInterest,
      elseText: clean(data.elseText),
      bringText: clean(data.bringText),
      workLinks: clean(data.workLinks),
      location: clean(data.location),
    };
  })
  .refine((data) => data.name.length > 0, {
    message: "Add your name.",
    path: ["name"],
  })
  .refine((data) => EMAIL_RE.test(data.email), {
    message: "Add a valid email.",
    path: ["email"],
  })
  .refine((data) => !data.pieces.includes("else") || Boolean(data.elseText), {
    message: "Tell us what yours is.",
    path: ["elseText"],
  });

export type JoinInput = z.input<typeof joinSchema>;
export type JoinPayload = z.output<typeof joinSchema>;

/* -------------------------------------------------------------------------- */
/* Live hint — COPY.md §2 "Hints (live)"                                       */
/* -------------------------------------------------------------------------- */

export type Draft = {
  name: string;
  email: string;
  pieces: PieceId[];
  elseText: string;
  consent: boolean;
};

export type Hint = {
  message: string;
  state: "idle" | "error" | "ready";
  /** The control to focus if the reader submits anyway. */
  focus?: "pieces" | "name" | "email" | "elseText" | "consent";
};

export function hintFor(draft: Draft): Hint {
  if (draft.pieces.length === 0) {
    return { message: SUBMIT.hints.noPiece, state: "idle", focus: "pieces" };
  }
  if (draft.name.trim().length === 0) {
    return { message: SUBMIT.hints.invalid, state: "idle", focus: "name" };
  }
  if (!isValidEmail(draft.email)) {
    return { message: SUBMIT.hints.invalid, state: "idle", focus: "email" };
  }
  if (draft.pieces.includes("else") && draft.elseText.trim().length === 0) {
    return { message: SUBMIT.hints.noPiece, state: "idle", focus: "elseText" };
  }
  if (!draft.consent) {
    return { message: SUBMIT.hints.noConsent, state: "idle", focus: "consent" };
  }
  return { message: SUBMIT.hints.ready, state: "ready" };
}

export function isComplete(draft: Draft): boolean {
  return hintFor(draft).state === "ready";
}
