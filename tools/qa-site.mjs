import { chromium } from "../../pervyi-offer/tools/node_modules/playwright-core/index.mjs";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
await page.goto("http://127.0.0.1:3202/", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);

// Service switching
await page.locator(".service-row", { hasText: "Minecraft" }).click();
await page.waitForTimeout(600);
const previewTitle = await page.locator(".service-preview__badge").textContent();

// Choose from preview -> should set niche and scroll to contact
await page.locator(".service-preview .mini-cta").click();
await page.waitForTimeout(1200);
const selectedNiche = await page.locator(".brief-form select").inputValue();

// Submit the brief
await page.fill('textarea', "Нужен кастомный плагин и оптимизация TPS.");
await page.fill('input[placeholder="@telegram или email"]', "@test_user");
await page.locator('.brief-form button[type="submit"]').click();
await page.waitForTimeout(600);
const successVisible = await page.locator(".brief-success").isVisible();
const tgHref = await page.locator(".brief-success a.btn--lime").getAttribute("href");

// Mobile menu
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:3202/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(700);
await page.locator(".nav__menu").click();
await page.waitForTimeout(400);
const mobileMenuVisible = await page.locator(".mobile-menu").isVisible();

console.log(JSON.stringify({ previewTitle, selectedNiche, successVisible, tgHrefHasDjerbbb: Boolean(tgHref && tgHref.includes("t.me/djerbbb")), mobileMenuVisible, errors }, null, 2));
await browser.close();
