import { PROBLEMS } from "@/content/problems";
import { OTHER } from "@/content/take";

/** Reflect-it-back phrasing, shared by the confirmation and anything else. */

/** Lower only the first letter, so proper nouns inside survive. */
const PROBLEM_NAME = new Map<string, string>(
  PROBLEMS.map((p) => [p.id, p.name.charAt(0).toLowerCase() + p.name.slice(1)]),
);
PROBLEM_NAME.set(OTHER.id, "something not on the list");

export function joinList(items: string[]): string {
  const list = items.filter(Boolean);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")}, and ${list.at(-1)}`;
}

export function problemPhrase(ids: string[]): string {
  return joinList(
    ids.map((id) => (id === OTHER.id ? PROBLEM_NAME.get(id)! : `“${PROBLEM_NAME.get(id) ?? id}”`)),
  );
}

export function firstNameOf(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name.trim();
}
