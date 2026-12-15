// Functional QA for the BaoTian site. Requires the dev/prod server on BASE_URL (default http://localhost:3100).
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const SHOTS = path.resolve("_analysis/shots");
fs.mkdirSync(SHOTS, { recursive: true });

const results = [];
const record = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
};

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const errors = [];
async function newPage(viewport) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`[console] ${page.url()} :: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`[pageerror] ${page.url()} :: ${e.message}`));
  return { ctx, page };
}

try {
  // ---------------- Desktop flows ----------------
  const { ctx: dctx, page } = await newPage({ width: 1440, height: 900 });

  // Home: dropdown + sticky header
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.click('button[aria-label="Toggle product categories menu"]');
  await page.waitForTimeout(450);
  const menuPanelOpacity = await page.evaluate(() => {
    const btn = document.querySelector('button[aria-label="Toggle product categories menu"]');
    const panel = btn?.closest(".relative")?.querySelector("div.absolute");
    return panel ? getComputedStyle(panel).opacity : "0";
  });
  const menuVisible = menuPanelOpacity === "1";
  const menuCount = await page.locator('nav[aria-label="Main navigation"] a[href^="/products?category="]').count();
  record("Home: products dropdown opens with 4 categories", menuVisible && menuCount === 4, `opacity=${menuPanelOpacity} count=${menuCount}`);
  await page.screenshot({ path: path.join(SHOTS, "qa-dropdown.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const closed = await page.locator('button[aria-label="Toggle product categories menu"]').getAttribute("aria-expanded");
  record("Home: Escape closes dropdown", closed === "false", `aria-expanded=${closed}`);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 700);
  });
  await page.waitForTimeout(700);
  const headerSolid = await page.evaluate(() => {
    const bar = document.querySelector("header > div:nth-of-type(2)");
    return bar ? bar.className.includes("bg-paper/95") : false;
  });
  record("Home: header switches to solid on scroll", headerSolid);
  await page.screenshot({ path: path.join(SHOTS, "qa-scrolled-header.png") });

  // Home: category card -> filtered products
  await page.click('main a[href="/products?category=granite"] >> nth=0');
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  const urlAfterCat = page.url();
  record("Home: category card navigates to filtered products", urlAfterCat.includes("/products?category=granite"), urlAfterCat);

  // Products filtering
  const countText = async () => (await page.locator('p[aria-live="polite"]').first().textContent())?.replace(/\s+/g, " ").trim() || "";
  let ct = await countText();
  record("Products: granite filter shows 25", ct.includes("Showing 25 of 100"), ct);
  await page.click('button[role="tab"]:has-text("Marble")');
  await page.waitForTimeout(300);
  ct = await countText();
  const subChips = await page.locator('button:has-text("Beige & Grey Stone")').count();
  record("Products: marble filter shows 39 with subcategory chips", ct.includes("Showing 39 of 100") && subChips === 1, `${ct}; chips=${subChips}`);
  await page.click('button:has-text("Beige & Grey Stone")');
  await page.waitForTimeout(300);
  ct = await countText();
  const urlMarble = page.url();
  record("Products: subcategory filter shows 24 and syncs URL", ct.includes("Showing 24 of 100") && urlMarble.includes("category=marble") && urlMarble.includes("sub=beige-grey"), `${ct} | ${urlMarble}`);
  await page.click('button[role="tab"]:has-text("All Materials")');
  await page.waitForTimeout(200);
  await page.fill("#product-search", "pandora");
  await page.waitForTimeout(350);
  ct = await countText();
  record("Products: search for 'pandora' returns 2", ct.includes("Showing 2 of 100"), ct);
  await page.click('button:has-text("Clear filters")');
  await page.waitForTimeout(250);
  ct = await countText();
  record("Products: clear filters restores 100", ct.includes("Showing 100 of 100"), ct);
  await page.screenshot({ path: path.join(SHOTS, "qa-products.png") });

  // Product detail: lightbox + quote prefill
  await page.goto(BASE + "/products/angola-black-granite", { waitUntil: "networkidle" });
  await page.click('button[aria-label^="Open larger image"]');
  await page.waitForTimeout(350);
  const dialog = await page.locator('[role="dialog"]').isVisible();
  record("Product detail: lightbox opens", dialog);
  await page.screenshot({ path: path.join(SHOTS, "qa-lightbox.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  record("Product detail: Escape closes lightbox", !(await page.locator('[role="dialog"]').isVisible().catch(() => false)));
  await page.click('a:has-text("Request A Quote") >> nth=0');
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(900);
  const selValue = await page.inputValue("#productInterest").catch(() => "");
  record("Product → contact: form prefilled with product", page.url().includes("product=angola-black-granite") && selValue === "product:angola-black-granite", `${page.url()} value=${selValue}`);

  // Contact form: validation + success
  await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  await page.click('button:has-text("Send Inquiry")');
  await page.waitForTimeout(300);
  const errCount = await page.locator(".field-error").count();
  record("Contact: empty submit shows validation errors", errCount >= 5, `errors=${errCount}`);
  await page.fill("#email", "not-an-email");
  await page.fill("#fullName", "QA Test Buyer");
  await page.fill("#country", "United States");
  await page.selectOption("#productInterest", "product:angola-black-granite");
  await page.fill("#message", "We need 300 m2 of Angola Black granite slabs for a lobby project. Please confirm availability.");
  await page.click('button:has-text("Send Inquiry")');
  await page.waitForTimeout(300);
  const emailErr = await page.locator("#email-error").textContent().catch(() => "");
  record("Contact: invalid email shows inline error", /valid email/i.test(emailErr || ""), emailErr || "none");
  await page.fill("#companyName", "QA Stone Imports Ltd");
  await page.fill("#phone", "+1 555 0100");
  await page.fill("#quantity", "300 m2");
  await page.fill("#email", "qa.buyer@example.com");
  await page.click('button:has-text("Send Inquiry")');
  await page.waitForSelector('text=Thank you — your inquiry has been received.', { timeout: 15000 });
  const successText = await page.locator('[role="status"]').textContent();
  const refMatch = successText?.match(/BT-\d{8}-[A-Z0-9]{4}/);
  record("Contact: valid submit shows success + reference", Boolean(refMatch), refMatch?.[0] || "no reference");
  await page.screenshot({ path: path.join(SHOTS, "qa-contact-success.png") });
  await page.waitForTimeout(300);
  const file = path.resolve("data/inquiries/inquiries.jsonl");
  const stored = fs.existsSync(file) && refMatch ? fs.readFileSync(file, "utf8").includes(refMatch[0]) : false;
  record("Contact: inquiry persisted to data/inquiries/inquiries.jsonl", stored, file);
  await page.click('button:has-text("Send another inquiry")');
  await page.waitForTimeout(300);
  record("Contact: 'Send another inquiry' resets form", (await page.inputValue("#fullName")) === "");

  // Projects: filters, modal, keyboard, deep link
  await page.goto(BASE + "/projects", { waitUntil: "networkidle" });
  await page.click('button:has-text("Facades & Entrances")');
  await page.waitForTimeout(350);
  const projCount = (await page.locator('p[aria-live="polite"]').first().textContent())?.replace(/\s+/g, " ");
  const cards = await page.locator("article[id]").count();
  record("Projects: category filter shows 5 facades", projCount?.includes("Showing 5") && cards === 5, `${projCount} cards=${cards}`);
  await page.locator('article[id] button:has-text("Project details")').first().click();
  await page.waitForTimeout(450);
  const modalTitle = await page.locator('[role="dialog"] h3').textContent();
  record("Projects: details modal opens", Boolean(modalTitle && modalTitle.length > 5), modalTitle || "");
  await page.screenshot({ path: path.join(SHOTS, "qa-project-modal.png") });
  await page.click('[role="dialog"] button:has-text("Next")');
  await page.waitForTimeout(300);
  const modalTitle2 = await page.locator('[role="dialog"] h3').textContent();
  record("Projects: modal Next navigates", modalTitle2 !== modalTitle, `${modalTitle} -> ${modalTitle2}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  record("Projects: Escape closes modal", !(await page.locator('[role="dialog"]').isVisible().catch(() => false)));
  await page.goto(BASE + "/projects#hotel-facade-warm-tone-stone", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const deepTitle = await page.locator('[role="dialog"] h3').textContent().catch(() => "");
  record("Projects: hash deep link opens matching case", /Hotel Facade/.test(deepTitle || ""), deepTitle || "not open");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Manufacturing lightbox
  await page.goto(BASE + "/manufacturing", { waitUntil: "networkidle" });
  await page.locator('button[aria-label^="Open larger view"]').first().click();
  await page.waitForTimeout(350);
  record("Manufacturing: factory gallery lightbox opens", await page.locator('[role="dialog"]').isVisible());
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);

  // News
  await page.goto(BASE + "/news", { waitUntil: "networkidle" });
  await page.click('a[href="/news?category=Applications"]');
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
  const leadTitle = await page.locator("article h2").first().textContent();
  record("News: category filter works", page.url().includes("category=Applications") && /Stone Applications/.test(leadTitle || ""), leadTitle || "");
  await page.click('main a:has-text("Read article") >> nth=0');
  await page.waitForURL("**/news/stone-applications-hotel-villa-interiors", { timeout: 15000 });
  await page.waitForTimeout(600);
  const h1 = await page.locator("article h1").textContent();
  record("News: article detail loads", /Stone Applications/.test(h1 || ""), h1 || "");
  await page.screenshot({ path: path.join(SHOTS, "qa-news-detail.png") });

  // 404
  const resp404 = await page.goto(BASE + "/definitely-not-a-real-page-xyz", { waitUntil: "domcontentloaded" });
  const notFoundHeading = await page.locator("h1").textContent();
  record("404: custom page with 404 status", resp404?.status() === 404 && /library/.test(notFoundHeading || ""), `status=${resp404?.status()}`);

  await dctx.close();

  // ---------------- Responsive overflow checks ----------------
  const pagesToCheck = ["/", "/about", "/products", "/products/pandora-luxury-stone", "/manufacturing", "/projects", "/news", "/news/granite-or-marble-practical-guide", "/contact", "/credits"];
  for (const width of [390, 768, 1440]) {
    const { ctx, page: p } = await newPage({ width, height: 900 });
    let worst = 0;
    let worstPage = "";
    for (const route of pagesToCheck) {
      await p.goto(BASE + route, { waitUntil: "networkidle" });
      await p.waitForTimeout(250);
      const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      const diff = o.sw - o.iw;
      if (diff > worst) {
        worst = diff;
        worstPage = route;
      }
    }
    record(`Responsive ${width}px: no horizontal overflow`, worst <= 1, worst > 1 ? `overflow ${worst}px on ${worstPage}` : "ok");
    await ctx.close();
  }

  // ---------------- Mobile flow ----------------
  {
    const { ctx, page: m } = await newPage({ width: 390, height: 844 });
    await m.goto(BASE + "/", { waitUntil: "networkidle" });
    await m.click('button[aria-label="Open navigation menu"]');
    await m.waitForTimeout(500);
    if ((await m.getAttribute('button[aria-label="Toggle product categories"]', "aria-expanded")) !== "true") {
      await m.click('button[aria-label="Toggle product categories"]');
      await m.waitForTimeout(500);
    }
    await m.locator('nav[aria-label="Mobile navigation"] a[href="/products?category=granite"]').click();
    await m.waitForURL("**/products?category=granite", { timeout: 15000 });
    await m.waitForTimeout(900);
    const mCount = (await m.locator('p[aria-live="polite"]').first().textContent())?.replace(/\s+/g, " ");
    record("Mobile: menu → Granite shows 25 materials", m.url().includes("category=granite") && mCount?.includes("Showing 25"), `${m.url()} | ${mCount}`);
    await m.screenshot({ path: path.join(SHOTS, "qa-mobile-products.png") });
    await m.locator('a[href^="/products/"]').first().click();
    await m.waitForLoadState("networkidle");
    await m.waitForTimeout(400);
    await m.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 520);
    });
    await m.waitForTimeout(500);
    await m.screenshot({ path: path.join(SHOTS, "qa-mobile-product.png") });
    await ctx.close();
  }

  // ---------------- Every sitemap URL returns 200 ----------------
  {
    const { ctx, page: s } = await newPage({ width: 1280, height: 800 });
    const xmlRes = await s.request.get(BASE + "/sitemap.xml");
    const xml = await xmlRes.text();
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const paths = [...new Set(locs.map((u) => u.replace(/^https?:\/\/[^/]+/, "") || "/"))];
    let bad = [];
    for (const pth of paths) {
      const r = await s.request.get(BASE + pth);
      if (r.status() !== 200) bad.push(`${pth} -> ${r.status()}`);
    }
    record(`Sitemap: all ${paths.length} URLs return 200`, xmlRes.status() === 200 && paths.length > 100 && bad.length === 0, `${paths.length} urls; ${bad.slice(0, 5).join(", ") || "ok"}`);
    const robotsRes = await s.request.get(BASE + "/robots.txt");
    const robots = await robotsRes.text();
    record("robots.txt references sitemap", robotsRes.status() === 200 && robots.includes("Sitemap:") && robots.includes("/sitemap.xml"));
    await ctx.close();
  }
} catch (err) {
  console.error("QA script threw:", err);
  results.push({ name: "QA script", pass: false, detail: String(err) });
} finally {
  await browser.close();
}

const realErrors = errors.filter((e) => !e.includes("status of 404"));
console.log("\nConsole/page errors:", realErrors.length);
realErrors.slice(0, 12).forEach((e) => console.log("  " + e));
const failed = results.filter((r) => !r.pass);
console.log(`\nSUMMARY: ${results.length - failed.length}/${results.length} passed, ${failed.length} failed`);
if (failed.length) failed.forEach((f) => console.log("  FAILED:", f.name, "—", f.detail));
process.exit(failed.length ? 1 : 0);
