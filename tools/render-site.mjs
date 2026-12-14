import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
import path from "node:path";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const out = "C:\\Users\\Djerba\\Documents\\deepseek-harness\\default-workspace\\fivem-ui-kit\\marketing";
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--disable-gpu"] });

// Normal-motion hero
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto("http://127.0.0.1:3202/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: path.join(out, "site-hero.png") });
  await page.close();
}

// Reduced motion: all reveals visible for full-page review
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("http://127.0.0.1:3202/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(out, "site-hero-reduced.png") });
  await page.screenshot({ path: path.join(out, "site-full.png"), fullPage: true });
  for (const id of ["work", "services", "worlds", "process", "faq", "contact"]) {
    const loc = page.locator(`#${id}`);
    if (await loc.count()) {
      await loc.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await loc.screenshot({ path: path.join(out, `site-${id}.png`) });
    }
  }
  const details = await page.evaluate(() => ({
    images: Array.from(document.images).map((img) => ({ src: img.getAttribute("src"), ok: img.complete && img.naturalWidth > 0 })),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }));
  console.log(JSON.stringify({ errors, ...details }, null, 2));
  await context.close();
}

// Mobile full page
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3202/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(out, "site-mobile-hero.png") });
  await page.screenshot({ path: path.join(out, "site-mobile-full.png"), fullPage: true });
  const dims = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
  console.log("mobile", dims);
  await context.close();
}

await browser.close();
