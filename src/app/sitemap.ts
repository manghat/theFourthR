import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/manifesto`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/first-question`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/problems/take`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/signed`, lastModified: now, changeFrequency: "daily", priority: 0.5 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
