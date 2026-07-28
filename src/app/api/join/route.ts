import { NextResponse } from "next/server";

import { isDbConfigured } from "@/db";
import { listRoster, saveSignup } from "@/db/queries";
import { sendConfirmation } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { joinSchema } from "@/lib/validate";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

function pickUtm(raw: unknown): Record<string, string> | null {
  if (!raw || typeof raw !== "object") return null;
  const source = raw as Record<string, unknown>;
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = source[key];
    if (typeof value === "string" && value.length > 0) {
      utm[key] = value.slice(0, 200);
    }
  }
  return Object.keys(utm).length > 0 ? utm : null;
}

export async function POST(request: Request) {
  const limit = rateLimit(clientIp(request.headers));
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request." },
      { status: 400 },
    );
  }

  const raw = (body ?? {}) as Record<string, unknown>;

  // Honeypot: a filled hidden field means a bot. Answer 200 so the script
  // learns nothing, and store nothing.
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true, roster: [] });
  }

  const parsed = joinSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: first?.message ?? "That didn't validate.",
        field: first?.path?.[0] ?? null,
      },
      { status: 422 },
    );
  }

  if (!isDbConfigured) {
    console.error("[join] DATABASE_URL is not configured — signup dropped");
    return NextResponse.json(
      {
        ok: false,
        error: "We can't record that right now. Try again shortly.",
      },
      { status: 503 },
    );
  }

  const payload = parsed.data;
  const referrerHeader = request.headers.get("referer");
  const referrer =
    (typeof raw.referrer === "string" && raw.referrer.slice(0, 500)) ||
    referrerHeader ||
    null;

  try {
    await saveSignup(payload, { referrer, utm: pickUtm(raw.utm) });
  } catch (error) {
    console.error("[join] failed to persist signup", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't save that. Try again shortly." },
      { status: 500 },
    );
  }

  // The record is the product; a failed email must not fail the signup.
  const email = await sendConfirmation({
    name: payload.name,
    email: payload.email,
    pieces: payload.pieces,
    subPieces: payload.subPieces,
    elseText: payload.elseText,
  });
  if (!email.sent) {
    console.warn("[join] confirmation email not sent:", email.reason);
  }

  const roster = await listRoster().catch(() => []);
  return NextResponse.json({ ok: true, roster });
}
