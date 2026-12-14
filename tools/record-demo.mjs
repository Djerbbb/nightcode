import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const videoDir = path.join(root, "marketing", "video");
fs.mkdirSync(videoDir, { recursive: true });
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: videoDir, size: { width: 1440, height: 900 } },
});
const page = await context.newPage();

const wait = (ms) => page.waitForTimeout(ms);

await page.goto("http://127.0.0.1:3202/demo/?clean=1", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await wait(2200);

// Phone: home -> bank -> transfer
await page.keyboard.press("F1");
await wait(1800);
await page.locator(".phone-app", { hasText: "СЕВЕР Банк" }).click();
await wait(1800);
await page.getByRole("button", { name: /Перевести/ }).click();
await wait(1000);
await page.locator(".bank-transfer input").fill("2500");
await wait(600);
await page.locator(".bank-transfer button").click();
await wait(1600);
await page.locator(".phone-head-action").click();
await wait(900);

// Admin: reports -> players -> teleport
await page.keyboard.press("F2");
await wait(1800);
await page.getByRole("button", { name: /Репорты/ }).click();
await wait(1600);
await page.getByRole("button", { name: /Игроки/ }).click();
await wait(1200);
await page.locator(".admin-row").nth(1).click();
await wait(800);
await page.getByRole("button", { name: /Телепорт/ }).click();
await wait(1600);
await page.keyboard.press("Escape");
await wait(1200);

const video = page.video();
await context.close();
const videoPath = await video.path();
const target = path.join(videoDir, "nightcode-demo.webm");
fs.copyFileSync(videoPath, target);
console.log("recorded:", target, fs.statSync(target).size);
await browser.close();
