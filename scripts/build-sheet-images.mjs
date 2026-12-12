// Builds the images shown in the project and experience sheets:
//   public/site/proj/<slug>/NN.webp (1600 px wide) and NN.480.webp (strip thumbnail).
// Sources are the old site's HERO Images, the project repos in ~/Developer and a few of Arun's
// photographs. Run after changing the list:  node scripts/build-sheet-images.mjs
//
// NDA: nothing from the graphitization research. The XRD sheet uses a screenshot of the analyzer
// run on the repo's synthetic demo set (demo/make_demo_data.py), saved as XRD_DEMO below, never the
// repo's docs/screenshots (those show real runs).
import sharp from "sharp";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";

const DEV = join(homedir(), "Developer");
const HERO = "public/images/HERO Images";
const SITL = join(DEV, "TAMU-Oceanus/01_Subteams/GNC/ROV/SITL-Simulation/sample-runs");
const XRD_DEMO = process.env.XRD_DEMO || "design/xrd-analyze-synthetic.png";
// Posters and slides rendered from their PDFs and decks into design/media (git-ignored):
//   pdftoppm -r 110 -png -singlefile <poster.pdf> design/media/<name>
// The AIChE 2026 poster is published as presented (Arun's decision, 3 Dec 2026). The STEM Research
// Finder poster has its line of personal email addresses blanked (srf-poster-redacted.png).
// A poster is built wider than a photo so its text stays legible in the lightbox.
const MEDIA = "design/media";
const POSTER = { f: `${MEDIA}/aiche-poster.png`, w: 2800 };

export const SETS = {
  graphite: [`${MEDIA}/aiche-at-poster.jpg`, POSTER, `${MEDIA}/aiche-sign.jpg`],
  greenlab: [`${MEDIA}/aiche-at-poster.jpg`, POSTER, `${MEDIA}/aiche-sign.jpg`],
  xrd: [XRD_DEMO, POSTER, `${MEDIA}/aiche-at-poster.jpg`],
  rov: [
    `${HERO}/ThinkTank/iPhone 13 - 2 of 7.jpeg`,
    `${SITL}/vision-task13_hold.png`,
    `${SITL}/oceanus-td12_dashboard.png`,
    `${SITL}/current-compensation_dashboard.png`,
    `${HERO}/ThinkTank/iPhone 13 - 4 of 7.jpeg`,
    `${HERO}/ThinkTank/iPhone 13 - 5 of 7.jpeg`,
    `${HERO}/ThinkTank/iPhone 13 - 6 of 7.jpeg`,
    `${HERO}/ThinkTank/iPhone 13 - 7 of 7.jpeg`,
  ],
  oceanus: [`${MEDIA}/oceanus-team.jpg`, `${HERO}/ThinkTank/iPhone 13 - 4 of 7.jpeg`, `${SITL}/vision-task13_hold.png`, `${HERO}/ThinkTank/iPhone 13 - 5 of 7.jpeg`],
  photogrammetry: [
    `${HERO}/ThinkTank/iPhone 13 - 7 of 7.jpeg`,
    `${MEDIA}/pg-26.jpg`,
    `${MEDIA}/pg-32.jpg`,
    `${MEDIA}/pg-38.jpg`,
    `${MEDIA}/pg-44.jpg`,
  ],
  researchfinder: [
    `${HERO}/STEM Research Finder/03 Texas A&M.png`,
    `${HERO}/STEM Research Finder/01 Landing.png`,
    `${HERO}/STEM Research Finder/02 All schools.png`,
    `${HERO}/STEM Research Finder/04 MIT.png`,
    `${MEDIA}/srf-booth.jpg`,
    { f: `${MEDIA}/srf-poster-redacted.png`, w: 2400 },
  ],
  refraction: [join(DEV, "ATS/site/assets/refraction-banner.jpg")],
  halo: [`${HERO}/Aggies Invent/1763160692555.jpeg`, `${MEDIA}/halo-final-01.png`, `${MEDIA}/halo-final-03.png`, `${MEDIA}/halo-final-04.png`, `${MEDIA}/halo-final-05.png`, `${MEDIA}/halo-final-06.png`, `${MEDIA}/halo-final-07.png`, `${MEDIA}/halo-final-08.png`, `${MEDIA}/halo-det-far.jpg`, `${MEDIA}/halo-det-near.jpg`, `${MEDIA}/halo-stop.jpg`],
  modustep: [
    `${HERO}/SEC Ignite/1764202057842.jpeg`,
    `${HERO}/SEC Ignite/ModuStep Presentation/Slide1.png`,
    `${MEDIA}/modustep-slide2.png`,
    `${MEDIA}/modustep-slide4.png`,
    `${HERO}/SEC Ignite/ModuStep Presentation/Slide5.png`,
    `${MEDIA}/modustep-slide6.png`,
    `${MEDIA}/modustep-slide7.png`,
  ],
  texe: [`${HERO}/TEXE/Library - 1 of 1.jpeg`, `${HERO}/TEXE/1755630043188.jpeg`, `${HERO}/TEXE/1759755839431.jpeg`],
  jpghdr: ["public/images/2025/Landscapes/Landscapes - 7 of 48.webp"],
  studio: ["public/images/2025/Portraits/Portraits - 24 of 25.webp"],
};

const OUT = "public/site/proj";
for (const [slug, files] of Object.entries(SETS)) {
  const dir = join(OUT, slug);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  for (const [i, e] of files.entries()) {
    const n = String(i + 1).padStart(2, "0");
    const f = typeof e === "string" ? e : e.f, W = typeof e === "string" ? 1600 : e.w;
    // a very wide image (the Refraction banner) is padded to the sheet's 15:7 frame on its own
    // background, so the sheet's cover crop never cuts its wordmark
    const meta = await sharp(f).metadata();
    let src = f;
    if (meta.width / meta.height > 2.6) {
      const H = Math.round(meta.width / (1200 / 560));
      src = await sharp(f).extend({ top: Math.round((H - meta.height) / 2), bottom: H - meta.height - Math.round((H - meta.height) / 2), background: "#000000" }).toBuffer();
    }
    const big = await sharp(src).rotate().flatten({ background: "#ffffff" }).resize({ width: W, withoutEnlargement: true }).webp({ quality: W > 1600 ? 86 : 80 }).toFile(join(dir, `${n}.webp`));
    await sharp(src).rotate().flatten({ background: "#ffffff" }).resize({ width: 480 }).webp({ quality: 72 }).toFile(join(dir, `${n}.480.webp`));
    console.log(`${slug}/${n}.webp ${big.width}x${big.height}`);
  }
}
