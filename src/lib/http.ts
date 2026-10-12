import { NextResponse } from "next/server";
import type { z } from "zod";

import { clientIp, rateLimit } from "./rate-limit";

export const fail = (status: number, error: string, field?: string | null) =>
  NextResponse.json({ ok: false, error, field: field ?? null }, { status });

/** Shared preamble: rate limit, then parse JSON. Returns a response on failure. */
export async function readBody(
  request: Request,
): Promise<Record<string, unknown> | NextResponse> {
  const limit = rateLimit(clientIp(request.headers));
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  try {
    const body = await request.json();
    return body && typeof body === "object" ? body : {};
  } catch {
    return fail(400, "Malformed request.");
  }
}

export function firstIssue(error: z.ZodError) {
  const issue = error.issues[0];
  return fail(
    422,
    issue?.message ?? "That didn’t validate.",
    (issue?.path?.[0] as string | undefined) ?? null,
  );
}
