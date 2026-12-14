import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto("https://portal.cfx.re/login", { waitUntil: "networkidle", timeout: 60000 }).catch(e => console.log("goto", e.message));
await page.waitForTimeout(3000);
console.log((await page.locator("body").innerText()).slice(0,2000));
console.log("links", await page.locator("a").evaluateAll(as => as.map(a => ({text:a.textContent?.trim(), href:a.getAttribute("href")})).filter(x=>x.text)));
await page.screenshot({ path: "C:\\Users\\Djerba\\Documents\\deepseek-harness\\default-workspace\\fivem-runtime\\cfx-login.png" });
await browser.close();
