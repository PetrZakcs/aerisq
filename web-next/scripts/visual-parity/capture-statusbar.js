// One-off capture for the status-bar strip (no stable id/class in legacy markup, and its
// inline-style text gets re-serialized differently by the browser depending on how it was
// written — attribute substring selectors proved too fragile). Finds the div by its distinctive
// *rendered* background/backdrop-filter computed style instead.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const CHROMIUM_PATH =
  '/Users/petrzak/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';

async function main() {
  const [, , baseUrl, outPng] = process.argv;
  fs.mkdirSync(path.dirname(outPng), { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH });
  try {
    // Tall viewport, not a tight crop to the strip's own height: the strip sits directly under a
    // position:sticky header, so a short viewport forces scrollIntoViewIfNeeded() to scroll past
    // where the header can ever uncover it — the sticky header then permanently occupies the
    // whole viewport and Playwright's element screenshot rasterizes whatever's visually on top
    // (the header) at those coordinates, not the target div underneath it.
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addStyleTag({ content: `*, *::before, *::after { animation: none !important; transition: none !important; }` });
    await page.evaluate(() => document.fonts.ready);

    const handle = await page.evaluateHandle(() => {
      const divs = Array.from(document.querySelectorAll('div')).filter((d) => {
        if (!d.textContent || !(d.textContent.includes('SYSTEM LIVE') || d.textContent.includes('SYSTÉM V PROVOZU'))) return false;
        const r = d.getBoundingClientRect();
        // The full-bleed strip itself (padded row), not the inner flex group or an outer
        // page-level wrapper that happens to also "contain" the text.
        return r.width > 1400 && r.height < 100;
      });
      divs.sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height);
      return divs[0];
    });
    const el = handle.asElement();
    if (!el) throw new Error('status bar div not found');
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await el.screenshot({ path: outPng });
    console.log(`captured ${outPng}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
