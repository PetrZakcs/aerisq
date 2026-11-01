// Visual-parity capture helper. Screenshots one "target" (a page+selector+viewport+lang
// combination) from a running server, after freezing every known source of
// non-determinism (animations, carousels, web-font loading, scroll-reveal timing) so two
// captures of the SAME unchanged markup always produce byte-identical pixels.
//
// Usage: node capture.js <baseUrl> <path> <selector|FULL> <outPng> <width> <height> <lang>
// Example: node capture.js http://localhost:3100 / "main > section:nth-of-type(1)" out/legacy_hero.png 1440 900 cs

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const CHROMIUM_PATH =
  '/Users/petrzak/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';

async function freezeDeterminism(page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Fully kill animations/transitions (not just near-zero duration) — a near-zero duration
  // still *cycles*, so infinite keyframe animations (pulseDot, tech-marquee) can freeze on a
  // non-deterministic mid-cycle frame (e.g. a pulsing dot's box-shadow caught mid-expand),
  // producing real, confusing pixel diffs between two otherwise-identical captures.
  // `animation: none` forces every element to its static base style instead, which is the
  // same on every capture.
  await page.addStyleTag({
    content: `*, *::before, *::after { animation: none !important; transition: none !important; }`,
  });
  await page.evaluate(() => document.fonts.ready);
}

async function main() {
  const [, , baseUrl, pagePath, selectorArg, outPng, widthArg, heightArg, lang] = process.argv;
  if (!baseUrl || !pagePath || !selectorArg || !outPng) {
    console.error(
      'Usage: node capture.js <baseUrl> <path> <selector|FULL> <outPng> [width=1440] [height=900] [lang=cs]'
    );
    process.exit(2);
  }
  const width = Number(widthArg) || 1440;
  // Default viewport height is deliberately tall (not 900, the "desktop" viewport used for
  // full-page/responsive checks). When a captured element is taller than the viewport,
  // Playwright's locator.screenshot() auto-scrolls internally to stitch the full element —
  // and a `position:sticky` nav above the element gets captured at each intermediate scroll
  // offset, "ghosting"/duplicating in the stitched image. Confirmed by capturing the same
  // 1024px-tall roadmap section at height:900 (1.17% diff, sticky-nav duplicate artifact) vs
  // height:1500 (0.0000% — byte-identical). Always capture taller than the tallest section
  // being diffed, not the real device viewport.
  const height = Number(heightArg) || 1500;
  const langParam = lang || 'cs';

  fs.mkdirSync(path.dirname(outPng), { recursive: true });

  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH });
  try {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    const sep = pagePath.includes('?') ? '&' : '?';
    const url =
      langParam === 'en' ? `${baseUrl}${pagePath}${sep}lang=en` : `${baseUrl}${pagePath}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await freezeDeterminism(page);

    let target = page;
    if (selectorArg !== 'FULL') {
      const locator = page.locator(selectorArg).first();
      await locator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      target = locator;
    } else {
      await page.waitForTimeout(500);
    }

    await target.screenshot({ path: outPng });

    if (errors.length) {
      console.error('PAGE ERRORS:', JSON.stringify(errors));
    }
    console.log(`captured ${outPng} (${width}x${height}, lang=${langParam})`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
