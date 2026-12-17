// Visual review: screenshots of the door and the entrance room at several
// walk positions, on a phone and a desktop. Usage: node scripts/shoot.mjs
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const URL = process.env.URL ?? "http://localhost:3000";
const out = "shots";
mkdirSync(out, { recursive: true });

const devices = [
  { name: "phone", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { name: "desk", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
];

const browser = await chromium.launch();
for (const d of devices) {
  const ctx = await browser.newContext(d);
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && console.log(`[${d.name}] console:`, m.text()));
  page.on("pageerror", (e) => console.log(`[${d.name}] pageerror:`, e.message));

  await page.goto(URL, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(650);
  await page.screenshot({ path: `${out}/${d.name}-door-a.png` });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${d.name}-door-b.png` });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${out}/${d.name}-door-c.png` });
  await page.waitForTimeout(2200);

  const run = await page.evaluate(() => {
    const t = document.querySelector(".hero-track");
    return t.offsetHeight - innerHeight;
  });
  for (const p of (process.env.P ?? "0,0.35,0.55,0.7,0.85,1").split(",").map(Number)) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(run * p));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/${d.name}-room-${Math.round(p * 100)}.png` });
  }
  await ctx.close();
}
await browser.close();
console.log("SHOTS_DONE");
