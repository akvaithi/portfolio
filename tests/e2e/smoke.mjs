// Smoke test for the front page, in the installed Chrome (playwright-core, no browser download).
//   npm run dev            (or a production server)
//   npm run test:e2e       BASE=http://localhost:3000 by default
// Checks: no console errors; a project sheet opens and its data sheet has header cells; the
// lightbox opens and closes with Esc; the envelope submits (against a stubbed endpoint); the
// page reads fully without JavaScript; it settles with reduced motion; without WebGL the intro
// falls back to the still portrait; with it, the final print is the sharp photo layer, not dots;
// the light table holds every photo and filters; the card drawings are drawn at CSS size x DPR; and
// the 13 sheets carry their photos without anything under NDA.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const BASE = process.env.BASE || "http://localhost:3000";
// the analytics beacon is served by Caddy in production only
const IGNORE = [/\/a\.js/, /Failed to load resource.*404/];
// software WebGL, so the intro runs in headless Chrome without a GPU
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let failed = 0;

async function step(name, fn) {
  const t = Date.now();
  try {
    await fn();
    console.log(`ok   ${name} (${Date.now() - t} ms)`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n     ${e.message.split("\n")[0]}`);
  }
}

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && !IGNORE.some((r) => r.test(m.text())) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE + "/", { waitUntil: "load" });
  return { ctx, page, errors };
}
const enginesUp = (page) => page.waitForFunction(() => document.querySelectorAll("dialog.roll2").length === 2, null, { timeout: 20000 });

await step("loads with the engines and no console errors", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  await page.waitForTimeout(1500);
  assert.equal(await page.locator("h1").innerText(), "Arun Vaithianathan");
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("a project sheet opens in the one layout, with its links and specs, and closes on Esc", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  await page.locator(".plate2").nth(1).click();
  const sheet = page.locator("dialog.roll2[open]");
  await sheet.waitFor({ timeout: 10000 });
  await page.waitForTimeout(3500);
  assert.match(await sheet.locator("h2").first().innerText(), /XRD/);
  assert.ok((await sheet.locator(".pspec:not([hidden]) .pds th").count()) > 3, "specs shown inline");
  assert.equal(await sheet.locator(".balloons, .vb, .stb, .ptabs, .xvc, .bn").count(), 0, "no balloons, exploded view, title block or tabs");
  const order = await sheet.locator(".sg > *").evaluateAll((es) => es.map((e) => e.className.split(" ")[0]));
  assert.deepEqual(order, ["sh", "sv", "pmedia", "st"], "header, View A, media, then the notes");
  assert.equal(await sheet.evaluate((d) => d.scrollLeft), 0, "the sheet does not scroll sideways");
  const links = await sheet.locator(".plinks a.chip").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  assert.ok(links.length && links.every((h) => h && h !== "#"), "real links");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("dialog.roll2[open]"), null, { timeout: 5000 });
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("the lightbox shows a print and closes on Esc", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  await page.locator("#gallery button").first().scrollIntoViewIfNeeded();
  await page.locator("#gallery button").first().click();
  await page.locator("dialog.lb2[open]").waitFor({ timeout: 5000 });
  assert.match(await page.locator("dialog.lb2 .num").textContent(), /^Print 01$/);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("dialog.lb2[open]"), null, { timeout: 5000 });
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("the envelope submits and seals", async () => {
  const { ctx, page, errors } = await open();
  let sent = null;
  await page.route("**/api/contact", async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await enginesUp(page);
  const env = page.locator("#env");
  await env.scrollIntoViewIfNeeded();
  await env.locator('input[name="n"]').fill("Test Visitor");
  await env.locator('input[name="e"]').fill("test@example.com");
  await env.locator('input[value="A photo shoot"]').check();
  await env.locator('textarea[name="m"]').fill("Smoke test.");
  await env.locator('button[type="submit"]').click();
  await page.waitForFunction(() => document.getElementById("env").classList.contains("sealed"), null, { timeout: 5000 });
  assert.equal(sent?.email, "test@example.com");
  assert.deepEqual(sent?.about, ["A photo shoot"]);
  assert.match(await page.locator("#envr").textContent(), /Sealed and sent, about a photo shoot/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("reads fully without JavaScript", async () => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/");
  assert.ok(await page.locator(".stage .fallback").isVisible(), "portrait fallback shows");
  assert.ok(await page.locator(".records").first().isVisible(), "full records show");
  assert.ok((await page.locator(".records article").count()) >= 10);
  assert.ok(await page.locator("#gallery img").first().isVisible(), "photos show");
  assert.ok(await page.getByText("9,088 faculty across 9 universities").first().isVisible());
  await ctx.close();
});

await step("settles with reduced motion", async () => {
  const { ctx, page, errors } = await open({ reducedMotion: "reduce" });
  await enginesUp(page);
  await page.evaluate(() => scrollTo(0, document.querySelector(".story").offsetHeight));
  await page.waitForTimeout(800);
  assert.ok(await page.evaluate(() => document.body.classList.contains("lit")), "the lights come on");
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("the intro ends on the sharp print, not the dot grid", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  await page.evaluate(() => scrollTo(0, document.querySelector(".story").offsetHeight));
  await page.waitForFunction(() => { const s = document.querySelector(".story canvas.eng").sharpState?.(); return s && s.img > 0.99; }, null, { timeout: 30000 });
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("the light table holds every photo and filters by category and year", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  await page.evaluate(() => document.getElementById("tease").click());
  await page.locator("dialog.ltable[open]").waitFor({ timeout: 5000 });
  const n = async () => Number(await page.locator(".lt-n").textContent());
  assert.equal(await n(), 427);
  await page.locator('.lt-f [data-c="landscape"]').click();
  const land = await n();
  assert.ok(land > 0 && land < 427, `landscapes: ${land}`);
  await page.locator('.lt-f [data-y="2025"]').click();
  const land25 = await n();
  assert.ok(land25 > 0 && land25 < land, `2025 landscapes: ${land25}`);
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("card drawings are drawn at CSS size x DPR", async () => {
  const { ctx, page, errors } = await open({ deviceScaleFactor: 2 });
  await enginesUp(page);
  await page.evaluate(() => document.getElementById("eng").scrollIntoView());
  await page.waitForTimeout(2500);
  const sizes = await page.locator(".plate2 canvas").evaluateAll((cs) => cs.slice(0, 3).map((c) => [c.width, c.height, c.clientWidth, c.clientHeight]));
  for (const [w, h, cw, ch] of sizes) assert.ok(Math.abs(w - cw * 2) <= 1 && Math.abs(h - ch * 2) <= 1, `${w}x${h} for ${cw}x${ch}`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("13 project cards; sheets carry their photos, and nothing under NDA", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  assert.equal(await page.locator(".plate2").count(), 13);
  const openSheet = async (i) => {
    await page.waitForFunction(() => !document.querySelector("dialog.roll2[open]"), null, { timeout: 15000 });
    await page.evaluate((i) => document.querySelectorAll(".plate2")[i].click(), i);
    await page.waitForFunction(() => !!document.querySelector("dialog.roll2[open]"), null, { timeout: 15000 });
    await page.waitForTimeout(3500);
    return page.locator("dialog.roll2[open]");
  };
  const title = (i) => page.evaluate((i) => document.querySelectorAll(".plate2 .h")[i].textContent, i);
  const idx = async (name) => { for (let i = 0; i < 13; i++) if ((await title(i)).startsWith(name)) return i; throw new Error("no card " + name); };
  // ROV: eight photos in the strip; one opens the lightbox over the sheet, Esc returns to it
  let sheet = await openSheet(await idx("Team Oceanus"));
  assert.equal(await sheet.locator(".vstrip2 button").count(), 8);
  await sheet.locator(".vstrip2 button").nth(1).click();
  await page.locator("dialog.lb2[open]").waitFor({ timeout: 5000 });
  assert.match(await page.locator("dialog.lb2 .num").textContent(), /^Photo 02$/);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.querySelector("dialog.lb2[open]") && !!document.querySelector("dialog.roll2[open]"), null, { timeout: 5000 });
  await page.keyboard.press("Escape");
  // XRD: the synthetic screenshot, captioned as such
  sheet = await openSheet(await idx("XRD"));
  assert.match(await sheet.locator(".vstrip2").textContent(), /synthetic demo scan/);
  assert.equal(await sheet.locator(".vstrip2 a.pdf").getAttribute("href"), "/site/docs/aiche-2026-poster.pdf");
  await page.keyboard.press("Escape");
  // the simulation (pending patent) links nowhere
  sheet = await openSheet(await idx("Graphitization simulation"));
  assert.equal(await sheet.locator(".plinks a").count(), 0);
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, []);
  await ctx.close();
});

await step("cards show their public links; a mouse drag never changes the sheet; the poster is served", async () => {
  const { ctx, page, errors } = await open();
  await enginesUp(page);
  const xrd = page.locator(".plate2").nth(1);
  assert.ok((await xrd.locator(".lk a").count()) >= 2, "the XRD card links its live tool and code");
  const res = await page.request.get(BASE + "/site/docs/aiche-2026-poster.pdf");
  assert.equal(res.status(), 200);
  assert.match(res.headers()["content-type"] || "", /pdf/);
  await page.evaluate(() => document.querySelectorAll(".plate2")[2].click());
  const sheet = page.locator("dialog.roll2[open]");
  await sheet.waitFor({ timeout: 10000 });
  await page.waitForTimeout(3500);
  const before = await sheet.locator("h2").first().innerText();
  await page.mouse.move(900, 450);
  await page.mouse.down();
  await page.mouse.move(250, 455, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(2500);
  assert.equal(await sheet.locator("h2").first().innerText(), before);
  assert.deepEqual(errors, []);
  await ctx.close();
});

await browser.close();

await step("falls back to the still portrait without WebGL", async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true, args: ["--disable-webgl", "--disable-3d-apis"] });
  const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(BASE + "/");
  await page.waitForFunction(() => document.body.classList.contains("nogl"), null, { timeout: 20000 });
  assert.ok(await page.locator(".stage .fallback").isVisible(), "the portrait shows");
  assert.deepEqual(errors, []);
  await b.close();
});

if (failed) {
  console.log(`${failed} failed`);
  process.exit(1);
}
console.log("all passed");
