import type { MetadataRoute } from "next";
import { RUNS } from "@/data/cloud9";

const BASE_URL = "https://akvaithi.page";

// Bump by hand when the copy actually changes: crawlers discount a lastmod that moves on
// every deploy. The old /professional, /creative and /contact pages now redirect to the
// sections of the one front page.
const LAST_CONTENT_CHANGE = "2026-11-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = LAST_CONTENT_CHANGE;
  return [
    { url: BASE_URL, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/creative/cloud9`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    ...RUNS.map((r) => ({ url: `${BASE_URL}/creative/cloud9/${r.slug}`, lastModified: r.date, changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
