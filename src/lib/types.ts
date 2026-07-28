/** Shared shapes that both server queries and client components need. */

/** COPY.md §4 — "first name · piece · city", and nothing else, ever. */
export type RosterEntry = {
  firstName: string;
  piece: string;
  city: string | null;
};
