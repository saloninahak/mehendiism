// Walks every room and screenshots it on a phone and a desktop.
// Usage: node scripts/tour.mjs [filter]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const URL = process.env.URL ?? "http://localhost:3000";
const only = process.argv[2];
const out = "shots/tour";
mkdirSync(out, { recursive: true });

const devices = [
  { name: "phone", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { name: "desk", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
];

// [label, selector, kind, positions]
const stops = [
  ["stain", ".stain-track", "sticky", [0.1, 0.42, 0.7, 0.95]],
  ["walk", ".walk-track", "sticky", [0, 0.3, 0.75, 1]],
  ["draw", ".draw-room", "flow", [0, 0.5]],
  ["studio", ".studio-room", "flow", [0, 0.35, 0.7]],
  ["bridal", ".bridal-room", "flow", [0.1, 0.5]],
  ["doorways", ".doorways", "flow", [0.1, 0.6]],
  ["founder", ".founder-room", "flow", [0.15, 0.6]],
  ["book", ".book-room", "flow", [0.1, 0.55]],
  ["salon", ".salon-room", "flow", [0.1, 0.5]],
  ["desk", ".desk-room", "flow", [0.05, 0.35, 0.7]],
  ["closing", ".closing", "flow", [0]],
];

const browser = await chromium.launch();
for (const d of devices) {
  const ctx = await browser.newContext(d);
  await ctx.addInitScript(() => sessionStorage.setItem("mehendiism:door-seen", "1"));
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log(`[${d.name}] pageerror:`, e.message));
  page.on("console", (m) => m.type() === "error" && console.log(`[${d.name}] console:`, m.text()));
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);

  for (const [label, sel, kind, ps] of stops) {
    if (only && !label.includes(only)) continue;
    for (const p of ps) {
      const y = await page.evaluate(
        ([s, k, p]) => {
          const el = document.querySelector(s);
          if (!el) return -1;
          const top = el.getBoundingClientRect().top + scrollY;
          const run = k === "sticky" ? el.offsetHeight - innerHeight : el.offsetHeight - innerHeight * 0.5;
          return Math.max(0, Math.round(top + Math.max(0, run) * p));
        },
        [sel, kind, p],
      );
      if (y < 0) {
        console.log("missing", sel);
        break;
      }
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: `${out}/${d.name}-${label}-${Math.round(p * 100)}.png` });
    }
  }

  if (!only || only === "pages") {
    for (const [label, path] of [
      ["work", "/works/the-night-before"],
      ["404", "/no-such-wall"],
      ["colophon", "/colophon"],
    ]) {
      await page.goto(URL + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${out}/${d.name}-page-${label}.png` });
    }
  }
  await ctx.close();
}
await browser.close();
console.log("TOUR_DONE");
