import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHead } from "@/components/PageHead";
import { JoinForm } from "@/components/JoinForm";
import { TakeFromUrl } from "@/components/TakeFromUrl";
import { TAKE } from "@/content/take";

export const metadata: Metadata = {
  title: "Count me in",
  description:
    "Join the work on First Question: tell us what you’re good at, which open problem you could help with, and what you’ve done that’s closest to it. A person reads every word.",
  alternates: { canonical: "/problems/take" },
};

export default function TakePage() {
  return (
    <main id="main">
      <PageHead label={TAKE.page.label} title={TAKE.page.title} lead={TAKE.page.lead} />
      <div className="wrap">
        <div className="take-page">
          <Suspense fallback={<JoinForm />}>
            <TakeFromUrl />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
