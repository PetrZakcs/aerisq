# Visual Parity Gate — Methodology

Why this exists: the first attempt at this migration was scrapped because the visual result
drifted from production and nobody caught it until it was all built ("vypadalo to hrozně").
This gate makes "looks right" a measured, mechanical check instead of a vibe.

## Setup

- **Legacy baseline**: a frozen copy of the production site at `/Users/petrzak/Downloads/aerisq-legacy-baseline/`,
  served via `npx serve . -p 3100`. Never diff against the mutable working copy — it changes
  under you mid-migration. If a real legacy copy fix needs to land mid-project, re-sync the
  baseline deliberately (`rsync` from `/Users/petrzak/Downloads/aerisq/` again) and note it —
  that's a conscious re-baseline, not something discovered as a surprise diff.
- **New site**: Next.js dev server on port 3000 (`npm run dev` inside `web-next/`).

## Per-section loop (run for every section as it's built, not just at the end)

1. `node scripts/visual-parity/capture.js http://localhost:3100 / "<selector>" scripts/visual-parity/out/legacy_<section>.png 1440 900 cs`
2. Build the section in Next.js.
3. `node scripts/visual-parity/capture.js http://localhost:3000 / "[data-parity=<section>]" scripts/visual-parity/out/new_<section>.png 1440 900 cs`
4. `node scripts/visual-parity/diff.js scripts/visual-parity/out/legacy_<section>.png scripts/visual-parity/out/new_<section>.png scripts/visual-parity/out/diff_<section>.png 0.1`
5. If `status: fail` or `warn`: run `styles.js` against both sides first (names the exact CSS property that drifted) before opening the PNGs by eye.
6. Do not move to the next section until `status: pass` (or an explicitly-justified `warn`).
7. Repeat for `lang=en`, and for viewports `861x900`, `859x900` (either side of the 860px nav
   breakpoint), and `390x844` (mobile, `deviceScaleFactor:1`).

Selectors: legacy side has no stable `id`/`data-*` hooks on most sections — use
`main > section:nth-of-type(N)` (safe only because the legacy baseline is frozen, so
positional indices can't shift). New Next.js side: add `data-parity="<name>"` to every
section wrapper as it's built — free, stable, readable.

## Thresholds (calibrated, not guessed)

Both sides render with the *same* `chrome-headless-shell` binary in this environment, so
font rasterization/compositing differences are mostly neutralized — remaining noise is
sub-pixel layout rounding and font-load timing, not cross-engine anti-aliasing.

- **Pass**: mismatch ratio ≤ 0.1%
- **Warn**: 0.1%–1% → open `diff_<section>.png`, confirm by eye, fix or explicitly accept with a written reason
- **Fail**: > 1%, or any dimension mismatch regardless of ratio → blocking, do not proceed

## Shared sector/offering template

Verify exhaustively (all crops, both breakpoints, both languages) on ONE representative
sector page and ONE representative offering page. The remaining content variants only need
a full-page diff per page (catches content-driven overflow/wrap breakage, not layout CSS
already proven).

## Scope

- **Dark mode**: not a parity axis (site has no light mode) — only sanity-check there's no
  flash of unstyled white background before CSS loads.
- **CS/EN**: mandatory for every section, not optional — `lang` is a query param rendering
  different-length copy on the same layout, which is exactly where wrap/overflow bugs hide.
- **Viewports**: 1440×900 (desktop), 861×900 + 859×900 (prove the 860px breakpoint fires at
  the right edge), 390×844 (mobile). Deferred: print styles, retina/high-DPI asset audits,
  additional tablet widths — none implicated by the failure mode that killed the first attempt.

## Report

Every check's result gets appended to `scripts/visual-parity/report.json` — `{section,
viewport, lang, status, ratioPct, dims}` per row. This file is the actual checklist; scan
it instead of trying to remember what's already been verified.
