import type { Metadata } from "next";

// Unmatched URLs. The app has two root layouts (the front page and Cloud 9), so this page
// stands alone, with its own small styles.
export const metadata: Metadata = { metadataBase: new URL("https://akvaithi.page"), title: "Not found · Arun Vaithianathan", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0a0b0c", color: "#e9ebee", font: "17px/1.5 Georgia, serif" }}>
        <main style={{ maxWidth: "36rem", margin: "22vh auto", padding: "0 24px" }}>
          <p style={{ font: "12px ui-monospace, Menlo, monospace", letterSpacing: ".12em", textTransform: "uppercase", color: "#ff5a1f" }}>404 · Not on this sheet</p>
          <h1 style={{ fontWeight: 400, fontSize: 48, lineHeight: 1, margin: "12px 0 18px" }}>This page is not here.</h1>
          <p>
            <a href="/" style={{ color: "#e9ebee" }}>Back to akvaithi.page</a>
          </p>
        </main>
      </body>
    </html>
  );
}
