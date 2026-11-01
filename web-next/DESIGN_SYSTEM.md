# AerisQ Design System Reference

Extracted verbatim from the legacy `index.html` (frozen baseline copy at `/Users/petrzak/Downloads/aerisq-legacy-baseline/index.html`, served on `localhost:3100` during this migration). This is the **source of truth** for the Next.js rebuild — every value here must be reproduced exactly, not approximated. Where the legacy file has an inconsistency (e.g. Manrope loaded in styles but never imported), that inconsistency is noted and should be **reproduced, not silently fixed** during porting — fixing it is a separate, conscious follow-up, never a side effect of porting.

## 1. Color Palette

### Accent color (the brand color — NOT a CSS variable, JS-bound in legacy)
**`#34d399`** (emerald/mint green, `rgb(52,211,153)`). Text-on-accent is `#04140d` (near-black-green) on the hero CTA specifically; other accent-background buttons use plain `#000`. Treat `#34d399` as the real, hardcoded accent token for the rebuild.

### Backgrounds (near-black tiers)
| Value | Role |
|---|---|
| `#0a0a0b` | primary page background, most section/card backgrounds |
| `#0a0a0a` | close alt to primary |
| `#050505` | deepest background (tag chips) |
| `#111113` / `#111114` | dropdown menus, card panels |
| `#000` | CTA button text-on-accent, form input backgrounds |

### Text (gray tiers, light-on-dark)
| Value | Role |
|---|---|
| `#fafafa` | headings / primary text |
| `#a1a1aa` | body copy |
| `#71717a` | muted / secondary labels |
| `#52525b` | faintest labels, footer microcopy |
| `#d4d4d8` | light gray list text |
| `#e4e4e7` | lighter gray (scroll-story sections) |

### Accent tints (glows/hovers)
`rgba(52,211,153, X)` at opacities: `.03, .05, .06, .08, .09, .1, .12, .15, .18, .2, .25, .28, .3, .35, .4, .45, .5` — card hover backgrounds, glow shadows, badge backgrounds, border tints.

### Borders (white-on-dark opacity tiers)
| Value | Role |
|---|---|
| `rgba(255,255,255,.08)` | most common card/section border |
| `rgba(255,255,255,.1)` | secondary |
| `rgba(255,255,255,.14)` | stronger emphasis (nav dropdowns, terminal mockup) |
| `.12, .16, .07, .06, .05, .03, .02` | lighter/fainter variants |

### Semantic
`#ef4444` error red · `#eab308` warning yellow · `#22c55e` success green (fake macOS window dots only, NOT the brand accent) · `#c084fc` purple accent (sparse) · `#38bdf8` sky blue (e-commerce story section only).

### CSS custom properties already defined in legacy `<style>` (partial coverage only — most of the file still uses raw literals)
```css
:root {
  --bg-primary: #0a0a0b; --bg-secondary: #0a0a0a; --bg-deep: #050505; --panel-bg: #111113;
  --text-primary: #fafafa; --text-secondary: #a1a1aa; --text-muted: #71717a; --text-faint: #52525b;
  --border-subtle: rgba(255,255,255,.08); --border-default: rgba(255,255,255,.1); --border-strong: rgba(255,255,255,.14);
  --error: #f87171; --error-light: #fca5a5; --purple-accent: #c084fc;
}
```

## 2. Typography

### Google Fonts import (reproduce exactly via `next/font/google`, subsets `['latin','latin-ext']` for Czech diacritics)
Weights loaded: **Geist** 400/500/600/700/800 · **Geist Mono** 400/500/600/700 · **Unbounded** 400/500/600/700/800 · **JetBrains Mono** 400/500/600/700.

**Known inconsistency to reproduce, not fix:** `'Manrope', sans-serif` is used ~29× (form inputs/textareas, blog body) but Manrope is **never loaded** via the Google Fonts link — it silently falls back to the browser default sans-serif in production today. Do not load Manrope in the rebuild either; matching current (imperfect) rendering is the goal.

### Font roles
| Font | Role |
|---|---|
| `'Unbounded', sans-serif` | Headings — h2/h3 section/card titles, bold, tight letter-spacing |
| `'Geist', sans-serif` | Body copy, buttons; homepage `<h1>` specifically (fallback stack: `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif`) |
| `'Geist Mono', monospace` | Labels/eyebrows/UI chrome, interchangeable with JetBrains Mono |
| `'JetBrains Mono', monospace` | Labels/eyebrows/mono UI, most-used font overall |
| `'Manrope', sans-serif` | Form inputs, blog body — NOT actually loaded (see above) |

### Heading scale
- Homepage h1: `font-size:clamp(30px,3.4vw,46px); font-weight:700; line-height:1.15; letter-spacing:-.035em; color:#fafafa` (font: Geist, not Unbounded)
- Standard section h2 (repeated ~10×): `font-family:'Unbounded',sans-serif; font-size:clamp(24px,3vw,34px); font-weight:800; letter-spacing:-.02em; margin:0 0 16px; max-width:700px; line-height:1.25`
- Secondary h2 variants: `clamp(20px,2.6vw,26px)` / `clamp(20px,2.4vw,26px)` / `clamp(26px,3.2vw,36px)`
- Card/pillar h3: fixed px (16-20px depending on card type), `font-weight:700`, Unbounded

### Eyebrow label pattern (4 interchangeable variants, all share: mono font, 11-12px, letter-spacing .05-.1em, uppercase, accent color or #71717a)
A. Plain mono eyebrow: `font-family:'Geist Mono',monospace;font-size:12px;color:{accent};letter-spacing:.08em;margin-bottom:14px;text-transform:uppercase`
B. `.premium-tag` class: `font-family:'Geist Mono','JetBrains Mono',monospace;font-size:11px;letter-spacing:.08em;font-weight:500;text-transform:uppercase`
C. Numbered index: `01 · LABEL` — `font-family:'Geist Mono',monospace;font-size:11px;color:{accent};letter-spacing:.06em;text-transform:uppercase;font-weight:600`
D. `.pg-eyebrow` (subpages): `font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.06em;margin-bottom:16px`

## 3. Spacing & Layout Scale

### Container `max-width`
| Value | Usage |
|---|---|
| `1280px` | Primary homepage section container (most sections, footer) |
| `1320px` | Hero section only |
| `1100px` | `.pg-wrap` — shared sector/offering subpage template |
| `900/880/860/820/800px` | narrower text columns, 2-col story grids |
| `700px` | h2 max-width (prevents full-width headings) |
| `640px` | intro-paragraph max-width under section headers |

### Section vertical padding (paired with horizontal `clamp(20px,4vw,48px)`)
Most common: `clamp(40px,6vw,72px)` (standard homepage section). Also seen: `clamp(56px,8vw,96px)` (hero-adjacent), `clamp(48px,7vw,80px)`, `clamp(40px,6vw,64px)`, `clamp(24px,4vw,40px)` (compact).

Pattern: `padding: <vertical-clamp> clamp(20px,4vw,48px)`.

### Grid gaps
Most common: `8px` (tight icon/text), `6px`, `10px`, `12px`, `16px`, `14px`, `24px` (card grids), `32px` (large card grids). Structural gaps use `clamp()`: hero grid `clamp(36px,4.5vw,64px)`, ROI card grid `clamp(24px,4vw,40px)`.

## 4. Component Patterns (verbatim)

**Bordered card** (`.interactive-card` class supplies ONLY the hover transition — border/bg/radius always inline per-instance):
```css
.interactive-card { transition: border-color .25s cubic-bezier(.16,1,.3,1), transform .25s cubic-bezier(.16,1,.3,1), background-color .25s ease; }
.interactive-card:hover { border-color: var(--accent-hover, #34d399) !important; background-color: rgba(255,255,255,.01) !important; }
```
Typical instance: `border:1px solid rgba(255,255,255,.08); border-radius:6px; padding:28px; background:#0a0a0b`

**Primary CTA button** (solid accent fill):
```
padding:14px 26px; background:{accent}; color:#04140d; border:none; border-radius:6px; font-weight:700; font-size:14px;
font-family:'Geist',sans-serif; box-shadow:0 4px 20px rgba(52,211,153,.3)
hover: transform:translateY(-2px); box-shadow:0 8px 28px rgba(52,211,153,.45)
```
(Nav/footer CTA variant uses `color:#000` instead of `#04140d` — a legacy inconsistency, reproduce as-is.)

**Secondary/outline button**:
```
padding:14px 24px; background:rgba(255,255,255,.03); color:#fafafa; border:1px solid rgba(255,255,255,.14); border-radius:6px; font-weight:600;
hover: border-color:#fafafa; background:rgba(255,255,255,.07)
```

**`.tech-chip` marquee badge**:
```css
.tech-chip { display:inline-flex; align-items:center; gap:9px; padding:10px 16px; border:1px solid rgba(255,255,255,.08); border-radius:6px; background:#0a0a0b; white-space:nowrap; flex:0 0 auto; }
.tech-chip img { width:18px; height:18px; filter:grayscale(1); opacity:.5; transition:opacity .2s ease, filter .2s ease, transform .2s ease; }
.tech-chip:hover img { filter:grayscale(0); opacity:1; transform:scale(1.08); }
.tech-chip span { font-family:'Geist Mono',monospace; font-size:12.5px; color:#a1a1aa; }
```
Rows auto-scroll via `@keyframes techMarqueeLeft/Right` (46s/52s linear infinite, alternating direction per row), paused on hover. **No `prefers-reduced-motion` guard on this specific animation** — must freeze explicitly during visual-parity capture.

**FAQ accordion** (`.pg-faq-item`, native `<details>/<summary>`, zero JS):
```css
.pg-faq-item { border-bottom:1px solid var(--border-subtle); }
.pg-faq-item summary { list-style:none; cursor:pointer; padding:18px 2px; display:flex; justify-content:space-between; align-items:center; gap:20px; font-size:14.5px; font-weight:600; color:var(--text-primary); transition:color .15s; }
.pg-faq-item summary::-webkit-details-marker { display:none; }
.pg-faq-item summary:hover { color:#34d399; }
.pg-faq-item .plus { flex:none; width:20px; height:20px; border:1px solid var(--border-strong); border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'JetBrains Mono',monospace; font-size:13px; transition:transform .25s cubic-bezier(.16,1,.3,1); }
.pg-faq-item[open] .plus { transform:rotate(45deg); }
.pg-faq-item p { padding:0 2px 18px; color:var(--text-secondary); font-size:13.5px; line-height:1.6; max-width:640px; font-family:'Geist',sans-serif; margin:0; }
```

**Responsive card grid**: `display:grid; grid-template-columns:repeat(auto-fit,minmax(min(Npx,100%),1fr)); gap:Npx` — N chosen per content density: 360px (hero 2-col), 280px (service pillars), down to 140px (small form fields).

## 5. Global CSS Rules Summary

- Resets: `html{scroll-behavior:smooth}`, `body{margin:0;background:#0a0a0b}`, `prefers-reduced-motion` disables most (not all — see tech-marquee) animations/transitions.
- Keyframes: `pulseDot`, `blinkCursor`, `flowDot`, `fadeUp`, `pageFadeIn` (.35s whole-page fade-in on load).
- `.tf-grid-line`/`-x`/`-y`: hairline border utility via `::before` pseudo-element (bottom or right edge, `rgba(255,255,255,.07)`), fakes shared borders between grid cells.
- `.reveal-on-scroll`/`.is-visible`: scroll-triggered fade+rise (`opacity:0;translateY(24px)` → `opacity:1;translateY(0)`, `.8s` cubic-bezier), via IntersectionObserver.
- `.nav-menu-*`: desktop mega-menu dropdowns (Nabídka/Odvětví), slide-in via `menuSlideIn`, rows highlight on hover with arrow nudge.
- Mobile nav (`@media max-width:860px`): desktop nav row hidden, hamburger trigger shown, off-canvas drawer.
- `.pg-*` system: shared hero + stats-strip + pillar-grid + process-steps + deliverables + FAQ + related-links + closing-CTA scaffold for every sector/offering subpage, on a `1100px`-wide `.pg-wrap` container. Own `@media max-width:760-860px` responsive collapse per block.
- `.compare-*`: div-based fake table (`display:contents` rows) for the comparison section, collapses to stacked cards with `data-label` below 760px; "us" row gets `rgba(52,211,153,.06)` tint.
- `.case-study-card`/`.case-nav-btn`: horizontally-scrolling carousel, cards lift on hover (`translateY(-3px)`) with accent border + glow.
- `.story`/`.rail`/`.stage` + `.tw-*`/`.htl-*`: bespoke scroll-linked sticky-visual illustration systems (Developers tower, Hospitality day-cycle) — not reusable primitives, confirm CSS-animation approach (no canvas/SVG lib) if these sections are ever ported.
- `.ec-*`: e-commerce pipeline story — glassmorphic `backdrop-filter:blur`, radial-gradient background distinct from rest of page.
- Breakpoints found: `860px` (nav), `900px` (story-grid), `760px`/`700px` (pg-* grids), `1060px`, `1180px`, assorted ec-story breakpoints, plus global `prefers-reduced-motion`.

## 6. Header / Footer

### Sticky header
`position:sticky; top:0; z-index:40; background:rgba(10,10,11,.8); backdrop-filter:blur(12px); border-bottom:1px solid rgba(255,255,255,.07)`. Logo: 5-dot connection glyph + "Aeris**Q**" wordmark (Unbounded 700 18px, only final "Q" accent-colored). Desktop nav (hidden <860px): two mega-menu triggers (Nabídka/Odvětví) + plain Blog/Careers links. Lang switch: bordered pill, active = solid accent bg + black text, inactive = transparent + `#a1a1aa` text. CTA: primary-button pattern. Mobile: hamburger → off-canvas drawer (`width:min(88vw,360px)`). Optional hiring banner strip below nav when `openWorkHiring` is true (accent-tinted `rgba(10,25,18,.92)` background).

### Footer
`max-width:1280px; padding:32px clamp(20px,4vw,48px); border-top:1px solid rgba(255,255,255,.08); display:flex; justify-content:space-between; flex-wrap:wrap`. Three zones: left (copyright + EU badge + mailto, mono 11-12px faint grays), center (Audit pill, Home, Instagram/LinkedIn icons, Privacy/Terms, Client Portal link), right (tagline, `color:#52525b`). All links: `#71717a` rest → `#fafafa` (plain) or accent (icon links / Client Portal) on hover via `style-hover` attribute (legacy DSL hover mechanism — use real `:hover` / CSS-in-JS in the rebuild).
