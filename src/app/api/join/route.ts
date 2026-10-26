import { NextResponse } from "next/server";

import { isDbConfigured } from "@/db";
import { createJoin } from "@/db/queries";
import { sendConfirmation } from "@/lib/email";
import { fail, firstIssue, readBody } from "@/lib/http";
import { requestMeta } from "@/lib/request-meta";
import { joinSchema } from "@/lib/validate";

/**
 * Joining, in one request (DECISIONS.md #44): the signature and what they'd do,
 * saved together. A repeat email gets the same answer as a new one, so this
 * can't be used to check who has joined (db/queries.ts `createJoin`).
 */
export async function POST(request: Request) {
  const raw = await readBody(request);
  if (raw instanceof NextResponse) return raw;

  // Honeypot: answer like a success so the script learns nothing.
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = joinSchema.safeParse(raw);
  if (!parsed.success) return firstIssue(parsed.error);

  if (!isDbConfigured) {
    console.error("[join] DATABASE_URL is not configured — join dropped");
    return fail(503, "We can’t record that right now. Try again shortly.");
  }

  let created: boolean;
  try {
    ({ created } = await createJoin(parsed.data, requestMeta(raw, request.headers)));
  } catch (error) {
    console.error("[join] failed to persist", error);
    return fail(500, "We couldn’t save that. Try again shortly.");
  }

  // The record is the product; a failed email must not fail the join.
  if (created) {
    const email = await sendConfirmation({ name: parsed.data.name, email: parsed.data.email });
    if (!email.sent) console.warn("[join] confirmation not sent:", email.reason);
  }

  return NextResponse.json({ ok: true });
}
