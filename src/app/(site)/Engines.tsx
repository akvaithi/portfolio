"use client";

import { useEffect } from "react";
import { CV, DS, EXPERIENCE, NAV, PHOTOS, PHOTO_CATS, PHOTO_YEARS, PORTRAIT, PRINT_COUNT, PROJECTS, REELS, SITE, STUDIO, VIDEOS, type Photo } from "@/content/site";

declare global {
  interface Window {
    __AV?: unknown;
    __AV_STARTED?: boolean;
  }
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error(`image failed: ${src}`));
    im.src = src;
  });
const loadOrEmpty = (src: string) => load(src).catch(() => new Image());

/* Mounts the canvas engines once the page is on screen. They read the same content the
   server rendered, plus the decoded portrait and prints they draw from. */
export function Engines() {
  useEffect(() => {
    if (window.__AV_STARTED) return; // React's dev double-mount: the engines bind once
    window.__AV_STARTED = true;
    (async () => {
      const [{ gsap }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/SplitText")]);
      gsap.registerPlugin(SplitText);
      Object.assign(window, { gsap, SplitText });
      // Print 01 (Peyto Lake) also fills the screen behind the iris, so it loads at full size, in the
      // background: the iris uses the thumbnail until it arrives.
      const heroFull = new Image();
      heroFull.decoding = "async";
      heroFull.src = PHOTOS[0].full;
      const [portrait, ...prints] = await Promise.all([
        loadOrEmpty(PORTRAIT.src),
        ...PHOTOS.slice(0, PRINT_COUNT).map((p) => loadOrEmpty(p.thumb)),
      ]);
      await document.fonts?.ready;
      const print = (p: Photo, img: HTMLImageElement | null) => ({ id: p.id, title: p.title, scene: p.cat, year: p.year, alt: p.alt, thumb: p.thumb, full: p.full, hdr: p.hdr, src: img, img });
      window.__AV = {
        plates: PROJECTS.map(({ t, r, m, motif }) => ({ t, r, m, motif })),
        projects: PROJECTS,
        studio: STUDIO,
        reels: REELS,
        portrait,
        prints: prints.map((img, i) => print(PHOTOS[i], img)),
        photos: PHOTOS.map((p, i) => ({ ...p, img: i < PRINT_COUNT ? prints[i] : null })),
        cats: PHOTO_CATS,
        years: PHOTO_YEARS,
        heroFull,
        ds: DS,
        experience: EXPERIENCE,
        cv: CV,
        videos: VIDEOS,
        nav: NAV,
        links: SITE.links,
        full: (p: { full: string }) => load(p.full),
      };
      const { init } = await import("@/engine/main.js");
      init();
    })().catch((err) => {
      // The page is complete without the engines; say why they are missing and leave it readable.
      console.error("engines failed to start", err);
      document.documentElement.classList.remove("js");
    });
  }, []);
  return null;
}
