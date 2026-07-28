import { NextResponse } from "next/server";

import { listRoster } from "@/db/queries";

/**
 * The public roster: opted-in entries only, never an email address.
 * Cached at the edge — it changes rarely and is read on every confirmation.
 */
export async function GET() {
  const roster = await listRoster().catch((error) => {
    console.error("[roster] query failed", error);
    return [];
  });

  return NextResponse.json(
    { roster },
    {
      headers: {
        "Cache-Control":
          "public, s-maxage=30, stale-while-revalidate=300, max-age=0",
      },
    },
  );
}
