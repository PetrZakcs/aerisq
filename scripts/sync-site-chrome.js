#!/usr/bin/env node
// Copies the shared top nav + footer (scripts/site-chrome/) into the static case-study pages so they
// match index.html, which is a templated SPA and can't be included from a static page.
// Run after editing anything in scripts/site-chrome/: node scripts/sync-site-chrome.js
// First run replaces each page's own <nav>/<footer>; later runs only rewrite between the markers.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'site-chrome');
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8').trim();

// cta = the page's own call booking form, so the nav button doesn't send people away from the page
const PAGES = [
  { file: 'case-studies/developer.html', self: '/case-studies/developer', cta: '#hovor' },
  { file: 'case-studies/ecommerce.html', self: '/case-studies/ecommerce', cta: '#hovor' },
  { file: 'case-studies/resort.html', self: '/case-studies/resort', cta: '#audit' },
  { file: 'case-studies/strojirenstvi.html', self: '/case-studies/strojirenstvi', cta: '#audit' },
];

const chev = n => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
const arrow = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
// Same items and order as offeringMenuItems / sectorMenuItems in index.html
const OFFERINGS = [['Integrace AI', '/nabidka/ai-integrace'], ['Rychlé prototypování', '/nabidka/mvp-engineering'], ['Enterprise škálovatelnost', '/nabidka/enterprise-software'], ['Trénink týmů & přednášky', '/nabidka/trenink-a-prednasky']];
const SECTORS = [['Hotelnictví & restaurace', '/obory/hotelnictvi-restaurace'], ['Reality & development', '/obory/reality-development'], ['E-commerce & Logistika', '/obory/ecommerce-logistika'], ['Strojírenství & Výroba', '/obory/strojirenstvi-vyroba']];
const rows = list => list.map(([label, href], i) => `<a class="aqn-row" role="menuitem" href="${href}"><em>0${i + 1}</em><span>${label}</span>${arrow}</a>`).join('');

const fill = (tpl, page) => tpl
  .split('{{OFFERING_ROWS}}').join(rows(OFFERINGS))
  .split('{{SECTOR_ROWS}}').join(rows(SECTORS))
  .split('{{CHEV12}}').join(chev(12))
  .split('{{CHEV16}}').join(chev(16))
  .split('{{SELF}}').join(page.self)
  .split('{{CTA}}').join(page.cta);

function put(html, name, block, findOld) {
  const start = `<!-- aq-site-${name}:start -->`, end = `<!-- aq-site-${name}:end -->`;
  const wrapped = `${start}\n${block}\n${end}`;
  const a = html.indexOf(start);
  if (a !== -1) return html.slice(0, a) + wrapped + html.slice(html.indexOf(end) + end.length);
  const old = findOld(html);
  if (!old) throw new Error(`no place for ${name}`);
  return html.slice(0, old[0]) + wrapped + html.slice(old[1]);
}
// Only look inside <body>, so CSS or comments in <head> can't match.
const firstTag = tag => html => { const body = html.search(/<body[\s>]/); const rel = html.slice(body).search(new RegExp(`<${tag}[\\s>]`)); if (body === -1 || rel === -1) return null; const a = body + rel; const close = `</${tag}>`; return [a, html.indexOf(close, a) + close.length]; };
const before = marker => html => { const a = html.lastIndexOf(marker); return a === -1 ? null : [a, a]; };

for (const page of PAGES) {
  const file = path.join(ROOT, page.file);
  let html = fs.readFileSync(file, 'utf8');
  html = put(html, 'css', `<style>\n${read('chrome.css')}\n</style>`, before('</head>'));
  html = put(html, 'nav', fill(read('nav.html'), page), firstTag('nav'));
  html = put(html, 'footer', fill(read('footer.html'), page), firstTag('footer'));
  html = put(html, 'js', `<script>\n${read('chrome.js')}\n</script>`, before('</body>'));
  fs.writeFileSync(file, html);
  console.log(`✓ ${page.file}`);
}
