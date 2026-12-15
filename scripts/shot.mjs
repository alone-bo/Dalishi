// Usage: node scripts/shot.mjs <url-path> <out.png> [width] [height] [fullPage 0|1] [waitMs]
import { chromium } from "playwright-core";

const [, , urlPath = "/", out = "shot.png", width = "1440", height = "900", full = "1", waitMs = "1200"] = process.argv;
const base = process.env.BASE_URL || "http://localhost:3100";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
page.on("requestfailed", (req) => {
  if (!req.url().includes("favicon")) errors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText}`);
});
const resp = await page.goto(base + urlPath, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(Number(waitMs));
// trigger scroll reveals by stepping through the page, then return to top
if (full === "1") {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 350));
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "";
  });
  await page.waitForTimeout(1300);
}
await page.screenshot({ path: out, fullPage: full === "1" });
console.log(`status=${resp?.status()} url=${page.url()} title=${await page.title()} errors=${errors.length}`);
errors.slice(0, 12).forEach((e) => console.log("  " + e));
await browser.close();
