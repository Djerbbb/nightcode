import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => { window.invokeNative = () => {}; });
await page.goto("http://127.0.0.1:3202/demo/?clean=1", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(900);
const result = await page.evaluate(() => ({
  htmlNui: document.documentElement.classList.contains("is-nui"),
  appNui: document.querySelector(".app")?.classList.contains("app--nui"),
  bgDisplay: getComputedStyle(document.querySelector(".game-bg")).display,
  bodyBg: getComputedStyle(document.body).backgroundColor,
  controlBar: document.querySelectorAll(".control-bar").length,
  demoNote: document.querySelectorAll(".demo-note").length,
  hudVisible: !!document.querySelector(".server-name"),
}));
console.log(JSON.stringify(result));
await browser.close();
