import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Prerendered once at build (no request-time data), so link previews never wait on it.
export const alt = "Arun Vaithianathan: chemical engineering, software and photography";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/site/og-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0b0c", color: "#e9ebee", position: "relative" }}>
        {/* the portrait print, as at the end of the intro: subject on the right, room on the left */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={1200} height={630} style={{ position: "absolute", left: 180, top: 0, width: 1020, height: 630, objectFit: "cover", objectPosition: "70% 50%" }} alt="" />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            background: "linear-gradient(90deg, rgba(10,11,12,1) 0%, rgba(10,11,12,.92) 38%, rgba(10,11,12,.35) 58%, rgba(10,11,12,0) 70%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 600 }}>
          <div style={{ fontSize: 18, letterSpacing: 3, textTransform: "uppercase", color: "#ff5a1f", fontFamily: "monospace" }}>akvaithi.page</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, lineHeight: 0.95, fontFamily: "serif", letterSpacing: -2 }}>Arun Vaithianathan</div>
            <div style={{ fontSize: 28, lineHeight: 1.35, marginTop: 24, color: "#c9cdd2" }}>
              Chemical engineering at Texas A&amp;M. Research on battery-grade graphite, the XRD tool my lab uses, and photography.
            </div>
          </div>
          <div style={{ fontSize: 16, letterSpacing: 3, textTransform: "uppercase", color: "#8d9299", fontFamily: "monospace" }}>Carbon · code · light</div>
        </div>
      </div>
    ),
    size,
  );
}
