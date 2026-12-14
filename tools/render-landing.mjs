import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const out = path.join(root, "marketing");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

async function open(url, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  return page;
}

const page = await open("http://127.0.0.1:3202/", 1440, 1200);

// Trigger IntersectionObserver reveals before full-page screenshots.
const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < pageHeight; y += 650) {
  await page.evaluate((value) => window.scrollTo(0, value), y);
  await page.waitForTimeout(220);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);

await page.screenshot({ path: path.join(out, "landing-hero.png") });
await page.screenshot({ path: path.join(out, "landing-full.png"), fullPage: true });
for (const id of ["fivem", "minecraft", "cs2", "more", "process", "contact"]) {
  const element = page.locator(`#${id}`);
  if (await element.count()) {
    await element.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await element.screenshot({ path: path.join(out, `section-${id}.png`) });
  }
}
await page.close();

const mobile = await open("http://127.0.0.1:3202/", 390, 844);
await mobile.screenshot({ path: path.join(out, "landing-mobile.png") });
await mobile.close();

const demo = await open("http://127.0.0.1:3202/demo/?clean=1", 1440, 900);
await demo.screenshot({ path: path.join(out, "demo-check.png") });
await demo.close();

await browser.close();
console.log("Rendered landing screens");
