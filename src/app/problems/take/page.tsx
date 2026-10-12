import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHead } from "@/components/PageHead";
import { TakeForm } from "@/components/TakeForm";
import { TakeFromUrl } from "@/components/TakeFromUrl";
import { TAKE } from "@/content/take";

export const metadata: Metadata = {
  title: "Take a problem",
  description:
    "Pick one of the fourteen open problems and tell us what you’ve done that’s closest to it. Private — only we read it.",
  alternates: { canonical: "/problems/take" },
};

export default function TakePage() {
  return (
    <main id="main">
      <PageHead label={TAKE.page.label} title={TAKE.page.title} lead={TAKE.page.lead} />
      <div className="wrap">
        <div className="take-page">
          <Suspense fallback={<TakeForm mode={{ kind: "standalone", initial: [] }} />}>
            <TakeFromUrl />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
