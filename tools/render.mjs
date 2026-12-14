import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const out = path.join(root, "screens");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const shots = [
  ["01-hud.png", "/?clean=1"],
  ["02-phone-home.png", "/?view=phone&clean=1"],
  ["03-phone-bank.png", "/?view=phone&app=bank&clean=1"],
  ["04-phone-jobs.png", "/?view=phone&app=jobs&clean=1"],
  ["05-phone-taxi.png", "/?view=phone&app=taxi&clean=1"],
  ["06-admin.png", "/?view=admin&clean=1"],
  ["07-demo-controls.png", "/"],
];

for (const [name, query] of shots) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:3201${query}`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(out, name) });
  await page.close();
}

await browser.close();
console.log("Rendered FiveM UI screens");
