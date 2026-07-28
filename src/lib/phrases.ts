import { PIECES } from "@/content/join";
import { PROBLEMS } from "@/content/problems";

/**
 * Reflect-it-back phrasing, shared by the confirmation panel and the
 * confirmation email so they never drift apart.
 */

const PIECE_LABEL = new Map<string, string>(
  PIECES.map((p) => [p.id, p.reflectAs]),
);
/**
 * Only the first letter is lowered — blanket `.toLowerCase()` would flatten
 * "The Socratic layer" into "the socratic layer".
 */
const PROBLEM_NAME = new Map<string, string>(
  PROBLEMS.map((p) => [p.id, p.name.charAt(0).toLowerCase() + p.name.slice(1)]),
);

export function joinList(items: string[]): string {
  const list = items.filter(Boolean);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")}, and ${list.at(-1)}`;
}

/** "building it and telling the story" — `else` speaks in the signer's own words. */
export function piecePhrase(
  pieces: string[],
  elseText?: string | null,
): string {
  return joinList(
    pieces.map((id) =>
      id === "else" && elseText?.trim()
        ? elseText.trim()
        : (PIECE_LABEL.get(id) ?? id),
    ),
  );
}

/** "knowledge tracing without tests and the socratic layer" */
export function problemPhrase(ids: string[]): string {
  return joinList(ids.map((id) => PROBLEM_NAME.get(id) ?? id));
}

export function firstNameOf(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name.trim();
}
