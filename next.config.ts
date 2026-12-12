import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosted on akvcloud: a self-contained server in .next/standalone
  // (deploy/akvcloud/update.sh packages it with static files and public/).
  output: "standalone",
  images: {
    // WebP only — AVIF compresses better but decode is much slower, and we
    // were getting JS-thread freezes when many tiles entered the viewport at
    // once on home. WebP decode is hardware-accelerated more broadly.
    formats: ["image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
    // local AVIF/JPEG inside /public/images already optimized — minimize processing
    deviceSizes: [480, 768, 1080, 1440, 1920, 2560],
    imageSizes: [128, 256, 384, 512, 768],
    // we ship one self-authored SVG (graphite stand-in); allow it through
    // the image optimizer. CSP keeps it from being script-executable.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // www.akvaithi.page was serving a 200 with content identical to the apex —
  // two crawlable copies of every page. Canonical tags already point at the
  // apex, but a 308 is the unambiguous signal and stops the duplicate from
  // being fetched at all. Keep this even if the redirect is also set at the
  // Vercel/Cloudflare layer; it costs nothing and survives a DNS reshuffle.
  // two root layouts (the front page and Cloud 9), so unmatched URLs need their own page
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      // the old four-page site: each page is now a section of the front page
      { source: "/professional", destination: "/#eng", permanent: true },
      { source: "/creative", destination: "/#photo", permanent: true },
      { source: "/contact", destination: "/#sign", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.akvaithi.page" }],
        destination: "https://akvaithi.page/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
