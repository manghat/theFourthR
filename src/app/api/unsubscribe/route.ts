import { NextResponse } from "next/server";

import { withdrawConsent } from "@/db/queries";
import { verifyEmail } from "@/lib/tokens";

/**
 * A real unsubscribe. The signed token proves the link came from one of our
 * emails, so nobody can unsubscribe a stranger by guessing an address.
 *
 * GET  — a human clicked the link; redirect to the page that says so.
 * POST — a mail client's one-click unsubscribe (RFC 8058).
 */

async function withdraw(request: Request): Promise<"ok" | "invalid" | "gone"> {
  const url = new URL(request.url);
  const email = url.searchParams.get("e");
  const token = url.searchParams.get("t");

  if (!email || !token || !verifyEmail(email, token)) return "invalid";
  const removed = await withdrawConsent(email).catch(() => false);
  return removed ? "ok" : "gone";
}

export async function GET(request: Request) {
  const state = await withdraw(request);
  return NextResponse.redirect(new URL(`/unsubscribe?state=${state}`, request.url));
}

export async function POST(request: Request) {
  const state = await withdraw(request);
  return new NextResponse(state === "invalid" ? "invalid token" : "unsubscribed", {
    status: state === "invalid" ? 400 : 200,
    headers: { "Content-Type": "text/plain" },
  });
}
