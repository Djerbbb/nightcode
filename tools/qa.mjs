import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const errors = [];

async function open(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.on("pageerror", (error) => errors.push(`${url}: ${error.message}`));
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  return page;
}

// FiveM demo: HUD + F1 phone + phone close button
{
  const page = await open("http://127.0.0.1:3202/demo/?clean=1");
  const server = await page.locator(".server-name").textContent();
  const statCount = await page.locator(".hud-stat").count();
  await page.keyboard.press("F1");
  await page.waitForTimeout(400);
  const phoneVisible = await page.locator(".phone").isVisible();
  await page.keyboard.press("F1");
  await page.waitForTimeout(300);
  const phoneClosed = (await page.locator(".phone-layer").count()) === 0;
  console.log("demo HUD:", { server: server?.trim(), statCount, phoneVisible, phoneClosed });
  await page.close();
}

// Demo: admin panel
{
  const page = await open("http://127.0.0.1:3202/demo/?view=admin&clean=1");
  const rows = await page.locator(".admin-row").count();
  await page.locator(".admin-row").nth(1).click();
  await page.getByRole("button", { name: /Забанить/ }).click();
  await page.waitForTimeout(300);
  const toast = await page.locator(".toast").textContent();
  console.log("admin:", { rows, toast });
  await page.close();
}

// Demo: phone bank
{
  const page = await open("http://127.0.0.1:3202/demo/?view=phone&app=bank&clean=1");
  const bankVisible = await page.locator(".bank-card").isVisible();
  const txCount = await page.locator(".transaction").count();
  console.log("phone bank:", { bankVisible, txCount });
  await page.close();
}

console.log("page errors:", errors.length, errors.slice(0, 3));
await browser.close();
