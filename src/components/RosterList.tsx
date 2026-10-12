import type { RosterEntry } from "@/lib/types";

export function RosterList({ entries }: { entries: RosterEntry[] }) {
  return (
    <ol className="roster-list">
      {entries.map((e, i) => (
        <li key={`${e.firstName}-${i}`}>
          <span className="who">{e.firstName}</span>
          <span className="what">{e.workingOn ? `Working on ${e.workingOn.charAt(0).toLowerCase()}${e.workingOn.slice(1)}` : ""}</span>
          <span className="where">{e.city ?? ""}</span>
        </li>
      ))}
    </ol>
  );
}
