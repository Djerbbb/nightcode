import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const errors = [];

async function open(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.on("pageerror", (error) => errors.push(`${url}: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`${url}: console: ${message.text()}`);
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  return page;
}

// Landing: images, brief form
{
  const page = await open("http://127.0.0.1:3202/");
  const images = await page.evaluate(() =>
    Array.from(document.images).map((img) => ({ src: img.getAttribute("src"), ok: img.complete && img.naturalWidth > 0 }))
  );
  const broken = images.filter((image) => !image.ok);
  console.log("images:", images.length, "broken:", broken.length, broken.map((image) => image.src).join(", "));

  await page.selectOption("#niche-select", { label: "Minecraft: плагин / сборка" });
  await page.fill('input[name="budget"]', "15 000 ₽");
  await page.fill('textarea[name="task"]', "Нужен кастомный плагин и оптимизация TPS.");
  await page.fill('input[name="contact"]', "@test_user");
  await page.click('#brief-form button[type="submit"]');
  await page.waitForTimeout(500);
  const successVisible = await page.locator("#contact-success").isVisible();
  const brief = await page.locator("#brief-preview").inputValue();
  const tgHref = await page.locator("#brief-telegram").getAttribute("href");
  console.log("brief success:", successVisible, "hasMinecraft:", brief.includes("Minecraft"), "telegramLink:", Boolean(tgHref && tgHref.includes("t.me/djerbbb")));
  await page.close();
}

// Demo: HUD + F1 phone
{
  const page = await open("http://127.0.0.1:3202/demo/?clean=1");
  const server = await page.locator(".server-name").textContent();
  const statCount = await page.locator(".hud-stat").count();
  await page.keyboard.press("F1");
  await page.waitForTimeout(400);
  const phoneVisible = await page.locator(".phone").isVisible();
  console.log("demo HUD:", { server: server?.trim(), statCount, phoneVisible });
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

console.log("errors:", errors.length, errors.slice(0, 5));
await browser.close();
