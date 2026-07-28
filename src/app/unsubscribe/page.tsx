import type { Metadata } from "next";

import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Unsubscribed",
  robots: { index: false },
};

const MESSAGES = {
  ok: {
    heading: "Done — we won’t email you again.",
    body: "Your record stays as you left it, minus the permission to write to you. If you’d rather we delete the whole thing, just ask.",
  },
  gone: {
    heading: "You’re not on the list.",
    body: "Nothing to remove — that address isn’t in our records. If you’re still getting mail from us, tell us and we’ll hunt it down.",
  },
  invalid: {
    heading: "That link didn’t check out.",
    body: "It may have been altered in transit. Email us and we’ll take you off by hand — no ceremony.",
  },
} as const;

type State = keyof typeof MESSAGES;

export default async function UnsubscribePage(props: PageProps<"/unsubscribe">) {
  const params = await props.searchParams;
  const raw = typeof params.state === "string" ? params.state : "invalid";
  const state: State = raw in MESSAGES ? (raw as State) : "invalid";
  const message = MESSAGES[state];

  return (
    <main id="main" className="column page-head" style={{ paddingBottom: "6rem" }}>
      <p className="eyebrow">Email</p>
      <h1 className="page-h1">{message.heading}</h1>
      <p className="standfirst">{message.body}</p>
      <p className="check-note" style={{ marginTop: "2rem" }}>
        <a className="link" href={`mailto:${SITE.contactEmail}`}>
          {SITE.contactEmail}
        </a>
      </p>
    </main>
  );
}
