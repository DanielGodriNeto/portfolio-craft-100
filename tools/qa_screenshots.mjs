import { chromium } from 'file:///C:/Users/Mancato/.agents/skills/replica/scripts/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const url = 'http://127.0.0.1:8890/';
const outDir = 'C:/Users/Mancato/Documents/Github/portfolio-craft-100/lusion-edition/qa';
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

const consoleErrors = [];
const pageErrors = [];
const failed404 = [];

page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
page.on('pageerror', (err) => pageErrors.push(String(err)));
page.on('response', (res) => { if (res.status() >= 400) failed404.push(`${res.status()} ${res.url()}`); });

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(outDir, '01-hero-light.png') });

await page.click('#themeCycleBtn');
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(outDir, '02-hero-dark.png') });

await page.click('#themeCycleBtn');
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(outDir, '03-hero-ascii.png') });

await page.click('#themeCycleBtn');
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(outDir, '04-hero-deathnote.png') });

await page.click('#themeCycleBtn'); // back to LIGHT
await page.click('.project-card[data-case="jokenpo"]');
await page.waitForTimeout(300);
await page.click('[data-jk="Rock"]');
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(outDir, '05-modal-interactive.png') });
await page.click('#cmClose');

await page.evaluate(() => document.querySelector('#koi-stage')?.scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(outDir, '06-koi-clean.png') });

const brokenImgs = await page.evaluate(() =>
  Array.from(document.querySelectorAll('img')).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
);

await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(350);
const mobileOverflowPx = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
await page.screenshot({ path: path.join(outDir, '07-mobile.png') });

await browser.close();
console.log(JSON.stringify({ consoleErrors, pageErrors, failed404, brokenImgs, mobileOverflowPx }, null, 2));
