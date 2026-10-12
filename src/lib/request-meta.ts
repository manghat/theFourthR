import type { RequestMeta } from "@/db/queries";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

/**
 * Referrer and `utm_*` — disclosed by name on /privacy. Collected so we know
 * which rooms the manifesto reached people in; never joined to anything else.
 */
export function requestMeta(
  raw: Record<string, unknown>,
  headers: Headers,
): RequestMeta {
  const source =
    raw.utm && typeof raw.utm === "object"
      ? (raw.utm as Record<string, unknown>)
      : {};
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = source[key];
    if (typeof value === "string" && value.length > 0) {
      utm[key] = value.slice(0, 200);
    }
  }
  const referrer =
    (typeof raw.referrer === "string" && raw.referrer.slice(0, 500)) ||
    headers.get("referer") ||
    null;
  return { referrer, utm: Object.keys(utm).length > 0 ? utm : null };
}
