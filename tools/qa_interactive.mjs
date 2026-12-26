import { chromium } from 'file:///C:/Users/Mancato/.agents/skills/replica/scripts/node_modules/playwright/index.mjs';

const url = 'http://127.0.0.1:8890/';
const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const consoleErrors = [];
const pageErrors = [];
const failed404 = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => pageErrors.push(String(e)));
page.on('response', (r) => { if (r.status() >= 400) failed404.push(`${r.status()} ${r.url()}`); });

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

// 1. Test 360 drag orbit
const rotBefore = await page.evaluate(() => window.__HERO_ROT__);
const box = await page.locator('#webglStage').boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2 + 220, box.y + box.height / 2 + 80, { steps: 10 });
await page.mouse.up();
await page.waitForTimeout(150);
const rotAfter = await page.evaluate(() => window.__HERO_ROT__);
const deltaRotY = Math.abs(rotAfter.y - rotBefore.y);

// 2. Test Browser Back button on Case Modal
await page.click('.project-card[data-case="godri"]');
await page.waitForTimeout(200);
const modalOpened = await page.evaluate(() => !document.getElementById('caseModal').hidden);
await page.goBack();
await page.waitForTimeout(200);
const modalClosedOnBack = await page.evaluate(() => document.getElementById('caseModal').hidden);
const urlAfterBack = page.url();

// 3. Test Layout Switcher
await page.click('.ls-btn[data-layout="list"]');
const layoutList = await page.evaluate(() => document.getElementById('workGrid').getAttribute('data-layout'));
await page.click('.ls-btn[data-layout="grid"]');

// 4. Broken images & Mobile overflow
const brokenImgs = await page.evaluate(() =>
  Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)
);
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(250);
const mobileOverflowPx = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

await browser.close();
console.log(JSON.stringify({
  consoleErrors, pageErrors, failed404, brokenImgs,
  orbit360Pass: deltaRotY > 0.5, deltaRotY: Number(deltaRotY.toFixed(2)),
  modalOpened, modalClosedOnBack, urlAfterBack, layoutList, mobileOverflowPx
}, null, 2));
