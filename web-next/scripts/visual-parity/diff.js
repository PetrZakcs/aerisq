// Pixel-diff two screenshots and report a mismatch ratio. Dimension mismatch is a hard
// fail before pixelmatch even runs, since mismatched canvases can't be meaningfully
// compared and a size delta is a more actionable signal than any pixel percentage.
//
// Usage: node diff.js <legacyPng> <newPng> <diffOutPng> [thresholdRatioPct=0.1]

const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch').default || require('pixelmatch');
const fs = require('fs');
const path = require('path');

function main() {
  const [, , legacyPath, newPath, diffOutPath, thresholdArg] = process.argv;
  if (!legacyPath || !newPath || !diffOutPath) {
    console.error('Usage: node diff.js <legacyPng> <newPng> <diffOutPng> [thresholdRatioPct=0.1]');
    process.exit(2);
  }
  const thresholdRatio = (Number(thresholdArg) || 0.1) / 100;

  const a = PNG.sync.read(fs.readFileSync(legacyPath));
  const b = PNG.sync.read(fs.readFileSync(newPath));

  const result = { legacyPath, newPath, dims: { a: [a.width, a.height], b: [b.width, b.height] } };

  if (a.width !== b.width || a.height !== b.height) {
    result.status = 'fail';
    result.reason = 'dimension-mismatch';
    console.log(JSON.stringify(result, null, 2));
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(diffOutPath), { recursive: true });
  const diff = new PNG({ width: a.width, height: a.height });
  const mismatched = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
  const ratio = mismatched / (a.width * a.height);
  fs.writeFileSync(diffOutPath, PNG.sync.write(diff));

  result.mismatchedPixels = mismatched;
  result.ratioPct = Number((ratio * 100).toFixed(4));
  result.thresholdPct = thresholdArg ? Number(thresholdArg) : 0.1;
  result.diffOutPath = diffOutPath;

  if (ratio <= thresholdRatio) {
    result.status = 'pass';
  } else if (ratio <= thresholdRatio * 10) {
    result.status = 'warn';
  } else {
    result.status = 'fail';
  }

  console.log(JSON.stringify(result, null, 2));
  process.exit(result.status === 'fail' ? 1 : 0);
}

main();
