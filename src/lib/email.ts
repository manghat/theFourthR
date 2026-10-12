import { Resend } from "resend";

import { EMAIL } from "@/content/email";
import { SITE } from "@/content/site";
import { firstNameOf } from "./phrases";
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
    (url) => `<a href="${url}" style="color:#2438a6">${url}</a>`,
  );
}

export type ConfirmationInput = { name: string; email: string };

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

  const paragraphs = EMAIL.body({ firstName: firstNameOf(input.name) });

  let unsubscribe: string;
  try {
    unsubscribe = unsubscribeUrl(SITE.url, input.email);
  } catch {
    return { sent: false, reason: "UNSUBSCRIBE_SECRET is not configured" };
  }

  const text = [
    ...paragraphs,
    SITE.contactEmail,
    `${EMAIL.unsubscribeNote} ${EMAIL.unsubscribeLabel}: ${unsubscribe}`,
  ].join("\n\n");

  const html = `<div style="background:#f3efe6;color:#16130e;font-family:Georgia,'Times New Roman',serif;padding:32px 20px">
  <div style="max-width:34rem;margin:0 auto;line-height:1.6;font-size:17px">
    <p style="font-size:22px;margin:0 0 28px;letter-spacing:-0.01em">The Fourth <em style="color:#2438a6">R</em></p>
    ${paragraphs.map((p) => `<p style="margin:0 0 18px">${linkify(p)}</p>`).join("\n    ")}
    <p style="margin:0 0 24px"><a href="mailto:${escapeHtml(SITE.contactEmail)}" style="color:#2438a6">${escapeHtml(SITE.contactEmail)}</a></p>
    <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #ccc4b4;font-family:-apple-system,'Segoe UI',sans-serif;font-size:13px;color:#4b463d">
      ${escapeHtml(EMAIL.unsubscribeNote)}
      <a href="${unsubscribe}" style="color:#4b463d">${EMAIL.unsubscribeLabel}</a>.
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
