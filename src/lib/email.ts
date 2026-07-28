import { Resend } from "resend";

import { EMAIL } from "@/content/email";
import { SITE } from "@/content/site";
import { firstNameOf, piecePhrase, problemPhrase } from "./phrases";
import { unsubscribeUrl } from "./tokens";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function linkify(paragraph: string): string {
  return escapeHtml(paragraph).replace(
    /(https?:\/\/[^\s]+)/g,
    (url) => `<a href="${url}" style="color:#b07d1a">${url}</a>`,
  );
}

export type ConfirmationInput = {
  name: string;
  email: string;
  pieces: string[];
  subPieces: string[];
  elseText?: string | null;
};

/**
 * Fire-and-report: a failed send must never fail the signup. The record is
 * the product; the email is a courtesy on top of it.
 */
export async function sendConfirmation(
  input: ConfirmationInput,
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    return { sent: false, reason: "email not configured" };
  }

  const paragraphs = EMAIL.body({
    firstName: firstNameOf(input.name),
    piecesPhrase: piecePhrase(input.pieces, input.elseText),
    subPiecesPhrase:
      input.subPieces.length > 0 ? problemPhrase(input.subPieces) : null,
  });

  let unsubscribe: string;
  try {
    unsubscribe = unsubscribeUrl(SITE.url, input.email);
  } catch {
    return { sent: false, reason: "UNSUBSCRIBE_SECRET is not configured" };
  }

  const text = [
    ...paragraphs,
    SITE.contactEmail,
    "",
    `${EMAIL.unsubscribeNote} ${EMAIL.unsubscribeLabel}: ${unsubscribe}`,
  ].join("\n\n");

  const html = `<div style="background:#070b12;color:#eef2fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:32px">
  <div style="max-width:34rem;margin:0 auto;line-height:1.65;font-size:16px">
    <p style="font-size:22px;margin:0 0 24px"><span style="color:#9aa6bd">The Fourth R</span> — <span style="color:#f7c56b">curiosity</span></p>
    ${paragraphs.map((p) => `<p style="margin:0 0 18px">${linkify(p)}</p>`).join("\n    ")}
    <p style="margin:0 0 24px"><a href="mailto:${escapeHtml(SITE.contactEmail)}" style="color:#b07d1a">${escapeHtml(SITE.contactEmail)}</a></p>
    <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #23293a;font-size:13px;color:#9aa6bd">
      ${escapeHtml(EMAIL.unsubscribeNote)}
      <a href="${unsubscribe}" style="color:#9aa6bd">${EMAIL.unsubscribeLabel}</a>.
    </p>
  </div>
</div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: input.email,
      replyTo: SITE.contactEmail,
      subject: EMAIL.subject,
      text,
      html,
      headers: {
        // one-click unsubscribe, per RFC 8058
        "List-Unsubscribe": `<${unsubscribe}>, <mailto:${SITE.contactEmail}?subject=unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    });
    if (error) return { sent: false, reason: error.message };
    return { sent: true };
  } catch (error) {
    return { sent: false, reason: (error as Error).message };
  }
}
