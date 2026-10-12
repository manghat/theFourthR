import { NextResponse } from "next/server";

import { isDbConfigured } from "@/db";
import { createTake } from "@/db/queries";
import { fail, firstIssue, readBody } from "@/lib/http";
import { requestMeta } from "@/lib/request-meta";
import { verifyTake } from "@/lib/tokens";
import { takeSchema } from "@/lib/validate";

/**
 * Taking a problem. Two ways in:
 *   - straight after signing, with the id + token `/api/sign` issued — the
 *     take is linked to that signature and may be shown on the public list;
 *   - standalone from `/problems/take`, with an email and consent — private,
 *     never linked, never shown.
 */
export async function POST(request: Request) {
  const raw = await readBody(request);
  if (raw instanceof NextResponse) return raw;

  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = takeSchema.safeParse(raw);
  if (!parsed.success) return firstIssue(parsed.error);
  const data = parsed.data;

  let signupId: string | null = null;
  if (data.id && data.token) {
    if (!verifyTake(data.id, data.token)) {
      return fail(403, "That link has expired. Take it from the problems page instead.");
    }
    signupId = data.id;
  }

  if (!isDbConfigured) {
    return fail(503, "We can’t record that right now. Try again shortly.");
  }

  try {
    const saved = await createTake(data, signupId, requestMeta(raw, request.headers));
    if (!saved) return fail(404, "We couldn’t find your signature.");
  } catch (error) {
    console.error("[take] failed to persist", error);
    return fail(500, "We couldn’t save that. Try again shortly.");
  }
  return NextResponse.json({ ok: true });
}
