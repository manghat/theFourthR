import type { Metadata } from "next";

import { PageHead } from "@/components/PageHead";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false },
};

const MESSAGES = {
  ok: {
    title: "Done. We won’t email you again.",
    body: "Your signature stays as you left it, minus the permission to write to you. If you’d rather we delete the whole thing, just ask.",
  },
  gone: {
    title: "You’re not on the list.",
    body: "That address isn’t in our records, so there’s nothing to remove. If mail from us is still arriving, tell us and we’ll find it.",
  },
  invalid: {
    title: "That link didn’t check out.",
    body: "It may have been altered on the way. Email us and we’ll take you off by hand — no ceremony.",
  },
} as const;

type State = keyof typeof MESSAGES;

export default async function UnsubscribePage(props: PageProps<"/unsubscribe">) {
  const params = await props.searchParams;
  const raw = typeof params.state === "string" ? params.state : "invalid";
  const state: State = raw in MESSAGES ? (raw as State) : "invalid";
  const m = MESSAGES[state];
  return (
    <main id="main" style={{ paddingBottom: "var(--s10)" }}>
      <PageHead
        label="Email"
        title={m.title}
        lead={
          <>
            {m.body} <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          </>
        }
      />
    </main>
  );
}
