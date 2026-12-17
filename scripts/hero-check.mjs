// Checks the entrance room on a phone: the door opens, and the walk follows scroll.
// Usage: node scripts/hero-check.mjs
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const URL = process.env.URL ?? "http://localhost:3000";
const out = "shots/hero";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await ctx.newPage();
page.on("pageerror", (e) => console.log("pageerror:", e.message));
await page.goto(URL, { waitUntil: "networkidle" });

// The door, mid-swing and gone.
await page.waitForSelector(".door.is-open", { timeout: 8000 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${out}/door-swing.png` });
await page.waitForTimeout(1600);
console.log("door gone:", (await page.$(".door")) === null);

const info = await page.evaluate(() => ({
  native: CSS.supports("animation-timeline: view()"),
  run: document.querySelector(".hero-track").offsetHeight - innerHeight,
}));
console.log("native scroll timeline:", info.native);

for (const p of [0, 0.15, 0.45, 0.75, 1]) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(p * info.run));
  await page.waitForTimeout(400);
  const t = await page.evaluate(() => getComputedStyle(document.querySelector(".room")).transform);
  const z = t.startsWith("matrix3d") ? Number(t.slice(9, -1).split(",")[14]).toFixed(0) : t;
  console.log(`p=${p} roomZ=${z}`);
  await page.screenshot({ path: `${out}/walk-${Math.round(p * 100)}.png` });
}
await browser.close();
console.log("HERO_DONE");
