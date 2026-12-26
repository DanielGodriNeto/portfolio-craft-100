import { chromium } from 'file:///C:/Users/Mancato/.agents/skills/replica/scripts/node_modules/playwright/index.mjs';
import path from 'node:path';

const url = 'http://127.0.0.1:8890/';
const qaDir = 'C:/Users/Mancato/Documents/Github/portfolio-craft-100/masterpiece/qa';

const browser = await chromium.launch({ headless: true, channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const consoleErrors = [];
const pageErrors = [];
const failed404 = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => pageErrors.push(String(e)));
page.on('response', (r) => { if (r.status() >= 400) failed404.push(`${r.status()} ${r.url()}`); });

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

const preloaderCleared = await page.evaluate(() => document.getElementById('preloader').classList.contains('is-done'));
await page.screenshot({ path: path.join(qaDir, '01-hero-dark.png') });

// 360 orbit
const rotBefore = await page.evaluate(() => window.__HERO_ROT__);
const box = await page.locator('#webglStage').boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2 + 220, box.y + box.height / 2 + 60, { steps: 10 });
await page.mouse.up();
await page.waitForTimeout(200);
const rotAfter = await page.evaluate(() => window.__HERO_ROT__);
const orbit360Pass = Math.abs(rotAfter.y - rotBefore.y) > 0.4;

// HUD buttons
await page.click('#btnExplode');
await page.waitForTimeout(80);
const explodeBtnWorks = await page.evaluate(() => window.__HERO_ROT__.exploded === true);
await page.click('#btnMorph');
await page.waitForTimeout(80);
const morphBtnWorks = await page.evaluate(() => window.__HERO_ROT__.morphed === 1);
await page.click('#btnWire');
await page.waitForTimeout(80);
const wireBtnWorks = await page.evaluate(() => window.__HERO_ROT__.wireframe === true);
await page.click('#btnReset360');
await page.waitForTimeout(80);
const resetBtnWorks = await page.evaluate(() => window.__HERO_ROT__.exploded === false && window.__HERO_ROT__.morphed === 0 && window.__HERO_ROT__.wireframe === false);

// 4 Themes
const themesOk = {};
for (const [t, shot] of [['light', '02-hero-light.png'], ['ascii', '03-hero-ascii.png'], ['deathnote', '04-hero-deathnote.png']]) {
  await page.click(`[data-theme-btn="${t}"]`);
  await page.waitForTimeout(250);
  themesOk[t] = await page.evaluate((exp) => document.documentElement.getAttribute('data-theme') === exp, t);
  await page.screenshot({ path: path.join(qaDir, shot) });
}
await page.click('[data-theme-btn="dark"]');
await page.waitForTimeout(200);

// Koi section
await page.locator('#koiSection').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(qaDir, '05-koi-section.png') });

// Work section & layouts
await page.locator('#workSection').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(qaDir, '06-work-grid.png') });

await page.click('.ls-btn[data-layout="list"]');
await page.waitForTimeout(200);
const layoutList = await page.evaluate(() => document.getElementById('workGrid').getAttribute('data-layout'));
await page.screenshot({ path: path.join(qaDir, '07-work-list.png') });

await page.click('.ls-btn[data-layout="carousel"]');
const layoutCarousel = await page.evaluate(() => document.getElementById('workGrid').getAttribute('data-layout'));
await page.click('.ls-btn[data-layout="grid"]');

// All 6 case modals + back button
const slugs = ['godri', 'pulsehook', 'minecraft', 'culling', 'overreact', 'jokenpo'];
const modalsOk = {};
for (const slug of slugs) {
  await page.click(`.project-card[data-case="${slug}"]`);
  await page.waitForTimeout(180);
  const open = await page.evaluate(() => !document.getElementById('caseModal').hidden && document.getElementById('cmDemo').children.length > 0);
  if (slug === 'pulsehook') {
    await page.click('[data-idx="seq"]');
    await page.waitForTimeout(120);
    await page.screenshot({ path: path.join(qaDir, '08-case-modal-demo.png') });
  }
  await page.goBack();
  await page.waitForTimeout(180);
  const closed = await page.evaluate(() => document.getElementById('caseModal').hidden);
  modalsOk[slug] = open && closed;
}

// Lab: Death Note + Terminal
await page.locator('#labSection').scrollIntoViewIfNeeded();
await page.fill('#devNoteInput', 'N+1 Query');
await page.click('#devNoteForm button[type="submit"]');
const devNoteAdded = await page.evaluate(() => document.getElementById('devNoteList').textContent.includes('N+1 Query'));

await page.fill('#termInput', 'help');
await page.press('#termInput', 'Enter');
const termResponded = await page.evaluate(() => document.getElementById('termOutput').textContent.includes('Commands:'));
await page.screenshot({ path: path.join(qaDir, '09-terminal-footer.png') });

const brokenImgs = await page.evaluate(() =>
  Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)
);

await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(250);
const mobileOverflowPx = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
await page.screenshot({ path: path.join(qaDir, '10-mobile-390.png') });

await browser.close();
console.log(JSON.stringify({
  consoleErrors, pageErrors, failed404, brokenImgs,
  preloaderCleared, orbit360Pass, explodeBtnWorks, morphBtnWorks, wireBtnWorks, resetBtnWorks,
  themesOk, layoutList, layoutCarousel, modalsOk, devNoteAdded, termResponded, mobileOverflowPx
}, null, 2));
