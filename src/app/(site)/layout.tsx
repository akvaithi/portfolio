import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { PORTRAIT, SITE } from "@/content/site";
import "./home.css";

// The front page has its own root layout (Cloud 9 keeps the old one, under (legacy)),
// so moving between them is a full page load and neither page's CSS leaks into the other.
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title: SITE.title, description: SITE.description, type: "website", url: SITE.url, siteName: "akvaithi.page", locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, creator: "@akvaithi" },
};

export const viewport: Viewport = { themeColor: "#0a0b0c", colorScheme: "dark light" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: ["Arun Keshav Vaithianathan", "akvaithi"],
  url: SITE.url,
  // a real photo, which is what Google wants for a person; the generated OG card has a hashed URL
  image: `${SITE.url}${PORTRAIT.src}`,
  description: SITE.description,
  email: `mailto:${SITE.email}`,
  jobTitle: "Chemical Engineering Student · Undergraduate Researcher · Photographer",
  affiliation: [{ "@type": "CollegeOrUniversity", name: "Texas A&M University", url: "https://www.tamu.edu" }],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Texas A&M University", url: "https://www.tamu.edu" },
  knowsAbout: ["Chemical Engineering", "Battery Materials", "Catalytic Graphitization", "X-ray Diffraction", "Control Systems", "Software", "Photography"],
  sameAs: [SITE.links.linkedin, SITE.links.github, SITE.links.youtube, SITE.links.instagram],
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks JavaScript as present before first paint, so the no-JS layout never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
        {/* Cookieless page views for akvcloud's own analytics, served same-origin by the site's Caddy. */}
        <Script src="/a.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
