import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const errors = [];
page.on("pageerror", e => errors.push(e.message));
page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
await page.goto("http://127.0.0.1:3202/guide/fivem-ui-kit/", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(700);
await page.screenshot({ path: "C:\\Users\\Djerba\\Documents\\deepseek-harness\\default-workspace\\fivem-ui-kit\\marketing\\guide-hero.png" });
const info = await page.evaluate(() => ({
  title: document.title,
  h1: document.querySelector("h1")?.textContent,
  images: Array.from(document.images).map(i => ({src:i.getAttribute("src"), ok:i.complete && i.naturalWidth > 0})),
  buttons: Array.from(document.querySelectorAll(".btn")).map(a => a.getAttribute("href")),
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
console.log(JSON.stringify({errors, ...info}, null, 2));
await browser.close();
