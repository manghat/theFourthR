"use client";

import { useSearchParams } from "next/navigation";

import { PROBLEM_IDS } from "@/content/problems";
import { OTHER } from "@/content/take";
import { MAX } from "@/lib/limits";

import { TakeForm } from "./TakeForm";

const TAKEABLE = new Set<string>([...PROBLEM_IDS, OTHER.id]);

/**
 * `?p=tutor` (or `?p=tutor&p=language`) preselects from the problems page.
 * Read on the client so `/problems/take` stays static and CDN-cached; the page
 * prerenders the same form with nothing selected as the Suspense fallback.
 */
export function TakeFromUrl() {
  const params = useSearchParams();
  const initial = [...new Set(params.getAll("p"))].filter((id) => TAKEABLE.has(id)).slice(0, MAX.problems);
  return <TakeForm mode={{ kind: "standalone", initial }} />;
}
