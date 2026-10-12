import { NextResponse } from "next/server";

import { isDbConfigured } from "@/db";
import { createSignup } from "@/db/queries";
import { sendConfirmation } from "@/lib/email";
import { fail, firstIssue, readBody } from "@/lib/http";
import { requestMeta } from "@/lib/request-meta";
import { signTake } from "@/lib/tokens";
import { signSchema } from "@/lib/validate";

/**
 * Step 1 — sign. Creates the row and returns a `take` token so the same
 * browser can link a taken problem. A repeat signature never overwrites the first,
 * and gets no token: a repeat signer can still take a problem standalone.
 */
export async function POST(request: Request) {
  const raw = await readBody(request);
  if (raw instanceof NextResponse) return raw;

  // Honeypot: answer like a success so the script learns nothing.
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true, already: false, id: null, token: null });
  }

  const parsed = signSchema.safeParse(raw);
  if (!parsed.success) return firstIssue(parsed.error);

  if (!isDbConfigured) {
    console.error("[sign] DATABASE_URL is not configured — signature dropped");
    return fail(503, "We can’t record that right now. Try again shortly.");
  }

  let result: { id: string; created: boolean };
  try {
    result = await createSignup(parsed.data, requestMeta(raw, request.headers));
  } catch (error) {
    console.error("[sign] failed to persist", error);
    return fail(500, "We couldn’t save that. Try again shortly.");
  }

  if (!result.created) {
    return NextResponse.json({ ok: true, already: true, id: null, token: null });
  }

  // The record is the product; a failed email must not fail the signature.
  const email = await sendConfirmation({
    name: parsed.data.name,
    email: parsed.data.email,
  });
  if (!email.sent) console.warn("[sign] confirmation not sent:", email.reason);

  let token: string | null = null;
  try {
    token = signTake(result.id);
  } catch (error) {
    console.error("[sign] cannot issue take token", error);
  }

  return NextResponse.json({ ok: true, already: false, id: result.id, token });
}
