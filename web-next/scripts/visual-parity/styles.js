// Pulls getComputedStyle() of a handful of marker elements inside a section, on a running
// server. This is the FIRST diagnostic step when a pixel diff fails — it names the exact
// CSS property that drifted (e.g. fontFamily, padding, backgroundColor) instead of making
// you eyeball two screenshots looking for an 8px spacing error.
//
// Usage: node styles.js <baseUrl> <path> <selector> <lang>  — prints JSON to stdout

const { chromium } = require('playwright');

const CHROMIUM_PATH =
  '/Users/petrzak/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';

async function main() {
  const [, , baseUrl, pagePath, selector, lang] = process.argv;
  if (!baseUrl || !pagePath || !selector) {
    console.error('Usage: node styles.js <baseUrl> <path> <selector> [lang=cs]');
    process.exit(2);
  }
  const langParam = lang || 'cs';

  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const sep = pagePath.includes('?') ? '&' : '?';
    const url = langParam === 'en' ? `${baseUrl}${pagePath}${sep}lang=en` : `${baseUrl}${pagePath}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);

    const marks = await page.evaluate((sel) => {
      const KEYS = [
        'color', 'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing',
        'padding', 'margin', 'gap', 'backgroundColor', 'borderColor', 'borderRadius', 'maxWidth',
      ];
      const pick = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const out = {};
        for (const k of KEYS) out[k] = cs[k];
        return out;
      };
      const root = document.querySelector(sel);
      if (!root) return { error: `selector not found: ${sel}` };
      return {
        wrapper: pick(root),
        heading: pick(root.querySelector('h1,h2,h3')),
        body: pick(root.querySelector('p')),
        cta: pick(root.querySelector('a,button')),
      };
    }, selector);

    console.log(JSON.stringify(marks, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
