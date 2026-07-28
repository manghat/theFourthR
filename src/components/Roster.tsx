import Link from "next/link";

import { ROSTER } from "@/content/roster";
import type { RosterEntry } from "@/lib/types";

export type { RosterEntry };

/**
 * The public list. Nothing is fabricated (#23): no placeholder counts, no fake
 * names, no "join 1,000+". If three people have signed, this shows three.
 */
export function Roster({
  entries,
  labelledBy,
}: {
  entries: RosterEntry[];
  labelledBy?: string;
}) {
  if (entries.length === 0) {
    return (
      <p className="roster-empty">
        {ROSTER.empty}{" "}
        <Link className="link" href="/#join">
          {ROSTER.emptyCta}
        </Link>
      </p>
    );
  }

  return (
    <ul className="roster" aria-labelledby={labelledBy}>
      {entries.map((entry, index) => (
        <li key={`${entry.firstName}-${index}`}>
          <span className="who">{entry.firstName}</span>
          <span className="what">{entry.piece}</span>
          <span className="where">{entry.city ?? ""}</span>
        </li>
      ))}
    </ul>
  );
}
