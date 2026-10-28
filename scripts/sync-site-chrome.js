#!/usr/bin/env node
// Copies the shared top nav + footer (scripts/site-chrome/) into the static case-study pages so they
// match index.html, which is a templated SPA and can't be included from a static page. Also fills the
// short booking form (form.css/form.js) between the aq-site-form markers, with each sector's questions.
// Run after editing anything in scripts/site-chrome/: node scripts/sync-site-chrome.js
// First run replaces each page's own <nav>/<footer>; later runs only rewrite between the markers.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'site-chrome');
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8').trim();

// cta = the page's own call booking form, so the nav button doesn't send people away from the page
// form.sector is what /api/submit-demo-lead stores in demo_leads.sector
const WHEN = ['Hned', 'Do 3 měsíců', 'Zatím se rozhlížím'];
const PAGES = [
  { file: 'case-studies/developer.html', self: '/case-studies/developer', cta: '#hovor', form: { sector: 'developer_case_study',
    needs: ['Hledání nabídek a výpočet marže', 'Náklady a průběh staveb', 'Nájemníci a platby', 'Financování a banka'],
    sizeQ: 'Kolik projektů vedete najednou?', sizes: ['1–2 projekty', '3–5 projektů', '6 a více'] } },
  { file: 'case-studies/ecommerce.html', self: '/case-studies/ecommerce', cta: '#hovor', form: { sector: 'ecommerce_case_study',
    needs: ['Produkty a fotky do e-shopu', 'Expedice, Balíkobot a sledování', 'Automatizace fakturace a plateb', 'Zákaznická podpora a hovory'],
    sizeQ: 'Kolik máte objednávek měsíčně?', sizes: ['Do 500', '500–2 500', 'Víc než 2 500'] } },
  { file: 'case-studies/resort.html', self: '/case-studies/resort', cta: '#audit', form: { sector: 'hospitality_case_study',
    needs: ['Pošta a dotazy hostů', 'Stoly, plac a kuchyň', 'Sklad a zásoby', 'Směny a brigádníci na sezonu'],
    sizeQ: 'Jak velký je váš provoz?', sizes: ['Jen restaurace', 'Do 40 pokojů', '40 a více pokojů'] } },
  { file: 'case-studies/strojirenstvi.html', self: '/case-studies/strojirenstvi', cta: '#audit', form: { sector: 'manufacturing_case_study',
    needs: ['Rychlejší cenové nabídky', 'Čtení výkresů a materiálu', 'Předkalkulace z historie zakázek', 'Přehled poptávek na jednom místě'],
    sizeQ: 'Kolik poptávek měsíčně naceňujete?', sizes: ['Do 20', '20–60', 'Víc než 60'] } },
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

const escA = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const opts = (name, type, list) => `<div class="aqx-opts">${list.map(v => `<label class="aqx-opt"><input type="${type}" name="${name}" value="${escA(v)}"><span>${escA(v)}</span></label>`).join('')}</div>`;
const formHtml = f => `<div class="aqx" data-sector="${f.sector}" data-later="${escA(WHEN[2])}">
<form class="aqx-form" novalidate>
<span class="aqx-time">Zabere asi 30 vteřin</span>
<fieldset class="aqx-q"><legend>Co chcete vyřešit jako první? <small>(můžete víc)</small></legend>${opts('need', 'checkbox', f.needs)}</fieldset>
<fieldset class="aqx-q"><legend>${f.sizeQ}</legend>${opts('size', 'radio', f.sizes)}</fieldset>
<fieldset class="aqx-q"><legend>Kdy byste chtěli začít?</legend>${opts('when', 'radio', WHEN)}</fieldset>
<div class="aqx-grid">
<label class="aqx-f"><span>Jméno</span><input name="name" autocomplete="name"></label>
<label class="aqx-f"><span>Pracovní e-mail</span><input name="email" type="email" autocomplete="email" inputmode="email"></label>
<label class="aqx-f"><span>Telefon <small>(nepovinné)</small></span><input name="phone" type="tel" autocomplete="tel"></label>
</div>
<input class="aqx-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="aqx-foot"><button class="aqx-btn" type="submit">Vybrat termín hovoru →</button><p class="aqx-err" role="alert"></p></div>
<p class="aqx-guarantee">✓ 20 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik.</p>
<p class="aqx-note">Odesláním souhlasíte se zpracováním údajů kvůli domluvě hovoru. <a href="/privacy">Zásady</a></p>
</form>
<div class="aqx-done" hidden aria-live="polite"></div>
</div>`;

for (const page of PAGES) {
  const file = path.join(ROOT, page.file);
  let html = fs.readFileSync(file, 'utf8');
  html = put(html, 'css', `<style>\n${read('chrome.css')}\n</style>`, before('</head>'));
  html = put(html, 'nav', fill(read('nav.html'), page), firstTag('nav'));
  html = put(html, 'footer', fill(read('footer.html'), page), firstTag('footer'));
  html = put(html, 'js', `<script>\n${read('chrome.js')}\n</script>\n<script src="/case-studies/i18n.js"></script>`, before('</body>'));
  // the form markers are placed by hand where each page's form sits, so only fill them if present
  if (html.includes('<!-- aq-site-form:start -->')) {
    html = put(html, 'formcss', `<style>\n${read('form.css')}\n</style>`, before('</head>'));
    html = put(html, 'form', formHtml(page.form), () => null);
    html = put(html, 'formjs', `<script>\n${read('form.js')}\n</script>`, before('</body>'));
  }
  fs.writeFileSync(file, html);
  console.log(`✓ ${page.file}`);
}
