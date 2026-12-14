import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
for (const slug of ["minecraft", "cs2"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:3202/${slug}/`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `C:\\Users\\Djerba\\Documents\\deepseek-harness\\default-workspace\\fivem-ui-kit\\marketing\\service-${slug}.png` });
  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector("h1")?.textContent,
    images: Array.from(document.images).map(i => ({src:i.getAttribute("src"), ok:i.complete && i.naturalWidth > 0})),
    offerCount: document.querySelectorAll(".offer-card").length,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  console.log(slug, JSON.stringify({ errors, ...info }));
  await page.close();
}
await browser.close();
