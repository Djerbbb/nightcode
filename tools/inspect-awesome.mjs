import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
let resp;
try { resp = await page.goto("https://awesomefivem.com/", { waitUntil: "domcontentloaded", timeout: 45000 }); } catch(e) { console.log("goto error", e.message); }
console.log("status", resp?.status());
await page.waitForTimeout(3000);
console.log((await page.locator("body").innerText().catch(()=>"")).slice(0,1200));
console.log("links", await page.locator("a").evaluateAll(as => as.slice(0,30).map(a => ({text:a.textContent?.trim().slice(0,60), href:a.getAttribute("href")}))));
await page.screenshot({ path: "C:\\Users\\Djerba\\Documents\\deepseek-harness\\default-workspace\\fivem-ui-kit\\marketing\\awesomefivem.png" }).catch(()=>{});
await browser.close();
