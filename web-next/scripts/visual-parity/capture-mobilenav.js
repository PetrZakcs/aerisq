// Captures the mobile nav overlay panel in its OPEN state (clicking the hamburger is not
// expressible as a plain capture.js selector — the panel only exists after a click).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const CHROMIUM_PATH = '/Users/petrzak/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';

async function main() {
  const [, , baseUrl, outPng, expandOfferings, expandSectors] = process.argv;
  fs.mkdirSync(path.dirname(outPng), { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addStyleTag({ content: `*, *::before, *::after { animation: none !important; transition: none !important; }` });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.mobile-nav-trigger').click();
    await page.waitForTimeout(200);
    if (expandOfferings === '1') {
      await page.getByRole('button', { name: /Nabídka/ }).click();
      await page.waitForTimeout(150);
    }
    if (expandSectors === '1') {
      await page.getByRole('button', { name: /Odvětví/ }).click();
      await page.waitForTimeout(150);
    }
    await page.locator('.mobile-nav-overlay').screenshot({ path: outPng });
    console.log(`captured ${outPng}`);
  } finally {
    await browser.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
