/** Shared shapes that both server queries and client components need. */

/** First name · problem (if they chose to show it) · city — nothing else, ever. */
export type RosterEntry = {
  firstName: string;
  workingOn: string | null;
  city: string | null;
};
