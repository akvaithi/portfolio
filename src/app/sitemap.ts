import type { MetadataRoute } from "next";

const BASE_URL = "https://akvaithi.page";

// Bump by hand when the copy actually changes: crawlers discount a lastmod that moves on
// every deploy. The old /professional, /creative and /contact pages now redirect to the
// sections of the one front page. The Cloud 9 galleries are noindex (client photos, as on the
// old site), so they stay out of the sitemap: listing a noindex URL is a Search Console error.
const LAST_CONTENT_CHANGE = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: BASE_URL, lastModified: LAST_CONTENT_CHANGE, changeFrequency: "monthly", priority: 1.0 }];
}
