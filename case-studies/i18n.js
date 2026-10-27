/**
 * AerisQ Case Studies Bilingual (CS / EN) Engine
 * Comprehensive, production-grade bilingual engine for:
 * - developer.html (Reality & Development)
 * - ecommerce.html (E-Commerce & Logistics)
 * - strojirenstvi.html (Machining & Manufacturing)
 * - resort.html (Hotels & Hospitality)
 */

(function() {
  const STORAGE_KEY = 'aerisq_lang';

  function getPageSlug() {
    const p = window.location.pathname;
    if (p.includes('developer')) return 'developer';
    if (p.includes('ecommerce')) return 'ecommerce';
    if (p.includes('strojirenstvi')) return 'strojirenstvi';
    if (p.includes('resort')) return 'resort';
    return 'developer';
  }

  function detectLang() {
    try {
      const q = new URLSearchParams(window.location.search);
      const l = q.get('lang');
      if (l === 'en' || l === 'cs') return l;
      if (window.location.pathname.startsWith('/en/')) return 'en';
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'cs') return saved;
    } catch (e) {}
    return 'cs';
  }

  let currentLang = detectLang();
  const slug = getPageSlug();

  // Shared Chrome translations (Header, Drawer, Footer, Booking Form)
  const CHROME = {
    cs: {
      navOffer: 'Nabídka',
      navSectors: 'Odvětví',
      navCases: 'Případové studie',
      navCareers: 'Kariéra',
      navCta: 'Zahájit audit →',
      navAllOffers: 'Celá nabídka →',
      navAllSectors: 'Všechny obory →',
      crumbRoot: 'Případové studie',
      footMadeIn: 'Vyvíjeno v Praze, Evropská unie 🇪🇺',
      footTag: 'Kód je váš. Od prvního dne.',
      footPortal: 'Klientský portál',
      footPrivacy: 'Zásady soukromí',
      footTerms: 'Obchodní podmínky',
      footHome: 'Domů',
      footCases: 'Případové studie',
      formTime: 'Zabere asi 30 vteřin',
      formWhenQ: 'Kdy byste chtěli začít?',
      formWhenOpts: ['Hned', 'Do 3 měsíců', 'Zatím se rozhlížím'],
      formName: 'Jméno',
      formEmail: 'Pracovní e-mail',
      formPhone: 'Telefon (nepovinné)',
      formBtn: 'Vybrat termín hovoru →',
      formSending: 'Odesílám…',
      formConsent: 'Odesláním souhlasíte se zpracováním údajů kvůli domluvě hovoru.',
      formPrivacy: 'Zásady',
      formMissing: 'Doplňte prosím: ',
      sideEyebrow: 'Na hovoru',
      sideNote: 'Mluvíte přímo s tím, kdo systém staví.',
      faqEye: 'Nejčastější otázky',
      faqTitle: 'Než si rezervujete hovor',
      nextEye: 'Další krok',
      stickyDemo: 'Ukázka',
      stickyCall: 'Rezervovat hovor'
    },
    en: {
      navOffer: 'Services',
      navSectors: 'Industries',
      navCases: 'Case Studies',
      navCareers: 'Careers',
      navCta: 'Start Audit →',
      navAllOffers: 'All Services →',
      navAllSectors: 'All Industries →',
      crumbRoot: 'Case Studies',
      footMadeIn: 'Engineered in Prague, European Union 🇪🇺',
      footTag: 'The code is yours. From day one.',
      footPortal: 'Client Portal',
      footPrivacy: 'Privacy Policy',
      footTerms: 'Terms of Service',
      footHome: 'Home',
      footCases: 'Case Studies',
      formTime: 'Takes about 30 seconds',
      formWhenQ: 'When would you like to start?',
      formWhenOpts: ['Immediately', 'Within 3 months', 'Just exploring options'],
      formName: 'Full Name',
      formEmail: 'Work Email',
      formPhone: 'Phone (optional)',
      formBtn: 'Select Call Time →',
      formSending: 'Sending…',
      formConsent: 'By submitting, you consent to processing data to arrange a call.',
      formPrivacy: 'Privacy',
      formMissing: 'Please fill in: ',
      sideEyebrow: 'On the Call',
      sideNote: 'You speak directly with the engineers building the system.',
      faqEye: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      nextEye: 'Next Step',
      stickyDemo: 'Interactive Demo',
      stickyCall: 'Book a Call'
    }
  };

  // Case Study Dictionaries
  const DICTS = {
    developer: {
      cs: {
        metaTitle: 'Případová studie: systém pro developera — AerisQ',
        metaDesc: 'Víc projektů se stejným týmem. Systém, který hledá nemovitosti a počítá marži, hlídá náklady všech staveb a obsluhuje nájemníky. Postaveno pro developera, v provozu od října 2026.',
        crumbCurrent: 'Systém pro developera',
        heroBadge: 'Případová studie · Development · v provozu od 10/2026',
        heroTitle: 'Jak developer vede víc projektů se stejným týmem.',
        heroLead: 'Místo analytika, pěti aplikací a Excelu jeden systém: hledá nemovitosti a počítá marži, hlídá náklady všech staveb a obsluhuje nájemníky. Klient je pod NDA, data v ukázce jsou smyšlená.',
        heroCtaCall: 'Rezervovat hovor →',
        heroCtaDemo: 'Prohlédnout živou ukázku rozhraní →',
        check1: '✓ Klient pod NDA',
        check2: '✓ Web i mobilní aplikace',
        check3: '✓ Data v EU',
        termTitle: 'aerisq@developer · ostrý provoz',
        termFoot: 'Ukázková data · skutečný klient je pod NDA',
        termTabs: ['Akvizice', 'Stavby', 'Nájemníci'],
        termLogs: {
          'Akvizice': [
            ['06:00','SKEN','1 284 inzerátů · 3 nové v zadání','ok'],
            ['06:01','MARŽE','Puchmajerova 7 · 17,6 % po všech nákladech','w'],
            ['07:00','REPORT','denní přehled odeslán e-mailem','ok']
          ],
          'Stavby': [
            ['10:42','DOKLAD','účtenka 18 640 Kč → Koupelna & WC','w'],
            ['10:42','ROZPOČET','Českobratrská 18 · fakturováno 47 %','ok'],
            ['11:05','DENÍK','zápis stavbyvedoucího · 4 fotky','ok']
          ],
          'Nájemníci': [
            ['08:12','ZPRÁVA','kape baterie · Pekařská 14 / 4','w'],
            ['08:13','ODPOVĚĎ','předáno instalatérovi · termín navržen','ok'],
            ['11:20','PLATBY','16 ze 17 nájmů spárováno','ok']
          ]
        },
        fact1Val: '17,6 %', fact1Desc: 'marže po všech nákladech na vzorovém bytě',
        fact2Val: '40 s', fact2Desc: 'z fotky účtenky k zařazení do rozpočtu stavby',
        fact3Val: '1 inbox', fact3Desc: 'pro e-mail, SMS i WhatsApp od všech nájemníků',
        fact4Val: '0 licencí', fact4Desc: 'navíc za externí software a analytické nástroje',
        sec1Eye: 'Klient a výchozí situace',
        sec1Title: 'Několik staveb, osmnáct nájemních jednotek a čísla v pěti různých nástrojích.',
        sec1Sub: 'Regionální developer a investor. Skupuje byty k rekonstrukci, vede několik staveb najednou a pronajímá 18 jednotek ve 3 domech.',
        sec1BeforeT: 'Jak to fungovalo',
        sec1BeforeList: ['nabídky ručně, portál po portálu', 'propočty nabídek v Excelu', 'náklady staveb v e-mailech a fotkách v chatu', 'nájemníci přes osobní telefon a samostatný software'],
        sec1GoalT: 'Co klient chtěl',
        sec1GoalList: ['vidět všechna čísla na jednom místě', 'nepotřebovat tým analytiků', 'řídit stavby z telefonu', 'nájemníky v jednom kanálu bez licencí navíc'],
        sec1ResultT: 'Co jsme postavili',
        sec1ResultDesc: 'Jeden systém s webem a mobilní aplikací. Koupený byt se v něm stane stavbou a pak jednotkou v nájmu, bez přepisování. V provozu od 1. 10. 2026, výsledky měříme do 30. 11.',
        sec2Eye: 'Jak to řešíme',
        sec2Title: 'Tři moduly, jedna databáze. Nic se nepřepisuje.',
        sec2Sub: 'Koupený byt se v systému stane stavbou a pak jednotkou v nájmu. Stejná data od prvního inzerátu po poslední platbu.',
        mod1Eye: '01 · Akvizice',
        mod1Title: 'Nabídky s marží, každé ráno v e-mailu',
        mod1Desc: 'Systém hledá podle vašeho zadání a u každé nabídky spočítá, kolik na ní vyděláte.',
        mod1List: ['tržní cena a nájem v lokalitě', 'náklady rekonstrukce podle stavu', 'stav bytu z popisu, mapy a fotek', 'denní a týdenní report'],
        mod2Eye: '02 · Stavby',
        mod2Title: 'Všechny projekty v jednom telefonu',
        mod2Desc: 'Náklady a časová osa každé stavby na jednom místě. Doklad stačí vyfotit.',
        mod2List: ['účtenka z fotky, výdaj se zařadí sám', 'ceny rekonstrukcí z vašich faktur', 'účetní má přístup jen pro čtení'],
        mod3Eye: '03 · Nájemníci',
        mod3Title: 'Jeden kanál místo několika licencí',
        mod3Desc: 'E-mail, SMS i WhatsApp v jedné schránce. Běžné požadavky vyřídí systém sám.',
        mod3List: ['reklamace roztříděné a předané dodavateli', 'párování plateb a upomínky', 'citlivé případy jen jako návrh ke schválení'],
        formSecEye: 'Online hovor · 30 minut',
        formSecTitle: 'Ukážeme vám to nad vaším provozem.',
        formSecSub: 'Tři klepnutí a kontakt, hned potom si vyberete termín. Hovor připravíme jen na to, co řešíte vy.',
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Hledání nabídek a výpočet marže', 'Náklady a průběh staveb', 'Nájemníci a platby', 'Financování a banka'],
        formSizeQ: 'Kolik projektů vedete najednou?',
        formSizes: ['1–2 projekty', '3–5 projektů', '6 a více'],
        faqItems: [
          { q: 'Je to hotový produkt, nebo vývoj na míru?', a: 'Systém běží u developera v ostrém provozu. U vás vyjdeme z toho, co už máte, a postavíme jen to, co vám chybí. Nic nekupujete naslepo.' },
          { q: 'Musíme mít vlastní IT?', a: 'Ne. Napojení, správu i úpravy děláme my. Od vás potřebujeme přístup k datům a jednoho člověka, který zná provoz.' },
          { q: 'Co když už používáme Excel nebo jiný software?', a: 'Data převezmeme a napojíme se na to, co dává smysl nechat. Cílem je méně nástrojů, ne další.' },
          { q: 'Kde jsou naše data?', a: 'V EU. Kód i data zůstávají vaše, i kdybyste s námi skončili.' },
          { q: 'Kolik to stojí?', a: 'Záleží na rozsahu. Orientační cenu řekneme na konci prvního hovoru, dřív než se k čemukoli zavážete.' }
        ],
        finalTitle: 'Chcete vidět, kolik vám dnes uniká?',
        finalSub: 'Třicet minut, váš provoz, jedno konkrétní číslo. Na konci víte, jestli a kde začít.'
      },
      en: {
        metaTitle: 'Case Study: Operating System for Real Estate Developers — AerisQ',
        metaDesc: 'Scale deal volume with the same core team. A unified system that sources land and properties, calculates acquisition margins, controls construction costs, and manages tenants. Live since October 2026.',
        crumbCurrent: 'Developer Operating System',
        heroBadge: 'Case Study · Real Estate & Development · In Production Since 10/2026',
        heroTitle: 'How a developer manages more projects with the same team.',
        heroLead: 'Instead of an analyst, five disconnected tools, and endless spreadsheets: one unified system that sources properties, underwrites net margins, monitors active construction budgets, and handles tenants. Client is under NDA, mock demonstration data.',
        heroCtaCall: 'Book Strategy Call →',
        heroCtaDemo: 'Explore Live Solution Preview →',
        check1: '✓ Client under strict NDA',
        check2: '✓ Web & mobile site app',
        check3: '✓ Hosted securely in the EU',
        termTitle: 'aerisq@developer · production engine',
        termFoot: 'Mock preview data · verified client under strict NDA',
        termTabs: ['Acquisitions', 'Construction', 'Tenants'],
        termLogs: {
          'Acquisitions': [
            ['06:00','SCAN','1,284 listings scanned · 3 matched underwriting brief','ok'],
            ['06:01','MARGIN','Puchmajerova 7 · 17.6% net yield after all CAPEX','w'],
            ['07:00','REPORT','daily acquisition briefing dispatched via email','ok']
          ],
          'Construction': [
            ['10:42','RECEIPT','invoice €740 posted → Bathroom & Plumbing','w'],
            ['10:42','BUDGET','Českobratrská 18 · 47% committed vs budget','ok'],
            ['11:05','LOG','site manager entry · 4 inspection photos attached','ok']
          ],
          'Tenants': [
            ['08:12','TICKET','leaking tap reported · Unit 14 / 4','w'],
            ['08:13','RESPONSE','dispatched to plumber · slot proposed to tenant','ok'],
            ['11:20','RENT','16 of 17 rent payments matched with bank API','ok']
          ]
        },
        fact1Val: '17.6%', fact1Desc: 'net profit margin on benchmark residential renovation',
        fact2Val: '40s', fact2Desc: 'from receipt photo to automated construction budget entry',
        fact3Val: '1 inbox', fact3Desc: 'unifying email, SMS & WhatsApp messages from all tenants',
        fact4Val: '0 extra licenses', fact4Desc: 'spent on bloated third-party software and external analysts',
        sec1Eye: 'Client & Baseline Challenge',
        sec1Title: 'Multiple active job sites, eighteen rental units, and numbers scattered across five tools.',
        sec1Sub: 'A regional developer and property investor. Acquires residential assets for value-add renovation, oversees several sites simultaneously, and leases 18 units across 3 multi-family properties.',
        sec1BeforeT: 'Previous Workflow',
        sec1BeforeList: ['manual property sourcing portal by portal', 'underwriting models in disconnected Excel files', 'job-site costs buried in emails and WhatsApp photos', 'tenants calling personal phones and separate legacy software'],
        sec1GoalT: 'Client Objectives',
        sec1GoalList: ['unified real-time dashboard for all portfolio financials', 'eliminate the need for extra junior analysts', 'control job-site expenses directly from mobile', 'single tenant communications channel without extra SaaS fees'],
        sec1ResultT: 'What We Deployed',
        sec1ResultDesc: 'A unified operating system with desktop web and mobile field apps. Once acquired, an asset transitions seamlessly into a job site, then into a leasing unit without retyping data. Live in production since October 1, 2026.',
        sec2Eye: 'Our Approach',
        sec2Title: 'Three modules, one central database. Zero duplicate entry.',
        sec2Sub: 'An acquired asset flows from sourcing to construction and tenancy within the same unified ledger. Real-time data integrity from first listing to final monthly rent.',
        mod1Eye: '01 · Acquisitions',
        mod1Title: 'Pre-underwritten deals in your inbox every morning',
        mod1Desc: 'Scans market listings according to your parameters and models exact profitability before competitors make an offer.',
        mod1List: ['micro-market comps and neighborhood rental yields', 'renovation CAPEX modeled by condition category', 'property defect extraction from descriptions and photos', 'daily summary briefing for decision makers'],
        mod2Eye: '02 · Construction',
        mod2Title: 'All active job sites right on your phone',
        mod2Desc: 'Budget commitments, milestone progress, and subcontractor invoices tracked in real time. Simply snap a photo of a receipt.',
        mod2List: ['instant receipt OCR with automated budget line assignment', 'unit price tracking benchmarked against historical invoices', 'read-only audit portal for accounting and financing partners'],
        mod3Eye: '03 · Tenancy',
        mod3Title: 'One unified channel instead of fragmented SaaS licenses',
        mod3Desc: 'Consolidates Email, SMS, and WhatsApp into one inbox. Handles routine maintenance queries autonomously.',
        mod3List: ['issue classification and direct contractor work-order dispatch', 'automated bank API rent reconciliation & reminder flows', 'human approval barrier for sensitive or non-standard requests'],
        formSecEye: '30-Minute Online Call',
        formSecTitle: 'See it modeled around your own operations.',
        formSecSub: 'Answer three quick questions, leave your contact, and pick a calendar slot. We tailor the call strictly to your active challenges.',
        formNeedQ: 'What is your most pressing operational bottleneck?',
        formNeeds: ['Property sourcing & margin underwriting', 'Construction job-site costs & milestones', 'Tenant management & rent matching', 'Financing & bank reporting'],
        formSizeQ: 'How many projects do you run concurrently?',
        formSizes: ['1–2 projects', '3–5 projects', '6 or more'],
        faqItems: [
          { q: 'Is this an off-the-shelf product or custom engineering?', a: 'The core system is already in full production at an active development firm. We adapt it to your specific workflows and integrate only what you need. You never buy blind.' },
          { q: 'Do we need an internal IT team?', a: 'No. We handle architecture, API integrations, maintenance, and enhancements. All we need from your side is data access and one operations lead who knows your processes.' },
          { q: 'What if we already rely on Excel or existing accounting tools?', a: 'We migrate your clean data and integrate directly with software that makes sense to keep. The goal is fewer fragmented tools, not another system to log into.' },
          { q: 'Where is our data stored?', a: 'Within the European Union in encrypted private infrastructure. Both source code and business data belong to you from day one.' },
          { q: 'How much does it cost?', a: 'Investment depends on scope and integration depth. We provide an exact transparent estimate by the end of our initial 30-minute discovery call.' }
        ],
        finalTitle: 'Want to see where your margins are leaking today?',
        finalSub: 'Thirty minutes, your operational numbers, one clear ROI calculation. Walk away knowing exactly where to start.'
      }
    },

    ecommerce: {
      cs: {
        metaTitle: 'Případová studie: systém pro e-shop — AerisQ',
        metaDesc: 'Příprava na sezónu — automatická tvorba produktů i obrázků, linka sklad ↔ dodavatel ↔ rozvážka a konec SaaS poplatků za fakturaci.',
        crumbCurrent: 'Systém pro e-shop & logistiku',
        heroBadge: 'PŘÍPADOVÁ STUDIE · E-COMMERCE & LOGISTIKA · V PROVOZU OD 10/2026',
        heroTitle: 'Jak e-shop připravit na vánoční nápor bez brigádníků a drahých licencí.',
        heroLead: 'V říjnu 2026 jsme u e-shopu nasadili 4 klíčové procesy před hlavní sezónou: automatizovanou pipeline pro produkty i AI tvorbu obrázků, přímou obousměrnou linku na dodavatele, sklad a rozvážku (rychlé naskladnění závozů na rampě, zero-touch tisk štítků DPD/Zásilkovna i foto-audit vratek), vlastní fakturaci (zrušena externí předplatná) a AI call centrum s okamžitým vyhodnocením hovorů.',
        heroCtaCall: 'Rezervovat audit →',
        heroCtaDemo: 'Prohlédnout živou ukázku rozhraní →',
        check1: '✓ Klient pod NDA',
        check2: '✓ Nasazeno v říjnu 2026',
        check3: '✓ Sklad ↔ Dodavatel ↔ Rozvážka',
        check4: '✓ 0 Kč měsíčně za SaaS',
        termTitle: 'aerisq@eshop-engine · ostrý provoz',
        termFoot: 'Běžící produkční kód · ostrý test přichází s Black Friday',
        termTabs: ['Katalog & AI obrázky', 'Sklad, Dodavatel & Rozvážka', 'Call centrum & AI'],
        termLogs: {
          'Katalog & AI obrázky': [
            ['09:15', 'FEED', 'import 48 položek od dodavatele NordSport', 'ok'],
            ['09:16', 'AI COPY', 'vygenerovány prodejní texty a parametry dle zadání', 'w'],
            ['09:17', 'AI VIZUÁL', 'vyčištěná pozadí fotek + 3 lifestylové scény', 'ok'],
            ['09:18', 'PUBLIKOVÁNO', '48 produktů odesláno na e-shop (1-click schváleno)', 'ok']
          ],
          'Sklad, Dodavatel & Rozvážka': [
            ['08:15', 'ZÁVOZ', 'dodavatel NordSport na rampě skladu · 120 ks naskladněno', 'ok'],
            ['08:16', 'SYNC', 'skladová zásoba okamžitě aktivní k prodeji na e-shopu', 'ok'],
            ['11:30', 'EXPEDICE', 'vygenerován ZPL štítek rozvážky (DPD kurýr / Zásilkovna)', 'w'],
            ['11:35', 'SVOZ & TRACKING', 'balíky předány kurýrovi · odeslán tracking odkaz a webhooky dopravce', 'ok'],
            ['14:20', 'VRATKA', 'skladový foto-audit balíku · automatický zápočet u dodavatele', 'ok']
          ],
          'Call centrum & AI': [
            ['11:05', 'HOVOR', 'délka 01:42 · nahrávka uložena do EU cloudu', 'w'],
            ['11:06', 'PŘEPIS', 'přepis řeči · téma: „Změna doručovací adresy v objednávce“', 'ok'],
            ['11:06', 'VYHODNOCENÍ', 'AI debrief pro volače za 3,8 s · zápis do CRM hotov', 'ok'],
            ['11:07', 'DASHBOARD', 'agregováno do manažerského reportu pro vedení', 'ok']
          ]
        },
        sec1Eye: 'Klient a výchozí situace',
        sec1Title: 'Rostoucí katalog, blížící se Black Friday a desítky hodin ztracených v manuální rutině.',
        sec1Sub: 'Český e-shop s tisíci položkami. Před příchodem hlavní sezóny řešil hrozbu kolapsu zákaznické podpory, zdlouhavé přejímky zboží na skladě, chaos v rozvážce a narůstající měsíční poplatky za externí nástroje.',
        sec1BeforeT: 'Jak to fungovalo',
        sec1BeforeList: [
          'zdlouhavé přejímky: závoz od dodavatele ležel na rampě dny, než se ručně napároval papírový dodák',
          'chaos v rozvážce: ruční vypisování expedičních štítků a zpoždění při předávání kurýrům DPD a Zásilkovně',
          'spory o poškozené balíky: sklad tvrdil, že dodavatel poslal vadný kus, dodavatel vinil sklad či dopravce',
          'manuální psaní popisků a zdlouhavé ořezávání fotek ke každému produktu',
          'rostoucí měsíční poplatky za externí fakturační SaaS',
          'operátoři na lince zahlcení stejnými dotazy na stav rozvážky a dostupnost'
        ],
        sec1GoalT: 'Co klient chtěl',
        sec1GoalList: [
          'být 100% připraven na Black Friday a Vánoce se stávajícím týmem',
          'propojit dodavatele (závozy na rampu), sklad (okamžité naskladnění) a rozvážku (DPD/Zásilkovna) bez ručních mezikroků',
          'jeden auditovatelný kanál pro sklad a dodavatele s foto-evidencí vratek a automatickými zápočty',
          'pipeline, která z dodavatelských dat vygeneruje texty i produktové vizuály',
          'zrušit měsíční předplatná a mít fakturaci i administrativu přímo u sebe',
          'AI podporu na webu a bleskové vyhodnocení hovorů z call centra pro volače i vedení'
        ],
        sec1ResultT: 'Co jsme nasadili',
        sec1ResultDesc: 'Jeden integrovaný systém napojený přímo na e-shop, skladovou rampu, rozvážkové kurýry (DPD/Zásilkovna/GLS) a bankovní API. V ostrém provozu od října 2026. Připraveno pro špičkový nápor v listopadu a prosinci bez nutnosti narychlo nabírat dočasné brigádníky.',
        sec2Eye: 'Jak to řešíme',
        sec2Title: 'Čtyři moduly, jedna databáze. Od dodavatele po rozvážku k zákazníkovi.',
        sec2Sub: 'Místo pěti různých platforem a neustálého přeposílání tabulek běží celý e-shopový tok v jedné propojené infrastruktuře.',
        mod1Eye: '01 · Katalog & AI Vizuály',
        mod1Title: 'Produkty i grafika z dodavatelských podkladů',
        mod1Desc: 'Automatizovaná pipeline vezme feed nebo data od dodavatele, podle zadání vygeneruje prodejní texty, SEO parametry a pomocí AI vytvoří nebo vyčistí produktové obrázky i lifestylové scény.',
        mod1List: ['generování popisků v tone-of-voice klienta', 'AI tvorba obrázků, úprava pozadí a lifestyle scény', 'jednotná 1-click schvalovací fronta', 'přímý export do e-shopu bez ručního vkládání'],
        mod2Eye: '02 · Propojení skladu, dodavatelů & rozvážky',
        mod2Title: 'Přímá linka: od závozu na rampu přes rozvážku až po reklamace',
        mod2Desc: 'Kompletní obousměrné propojení toku zboží — pro vlastní sklad, 3PL fulfillment (externí sklady) i dodavatelský dropshipping. Elektronická avíza závozů (ASN), bleskové naskladnění skenem čárového kódu na rampě nebo přes API fulfillmentu, automatická kontrola dodacích listů, integrace rozvážkových služeb (DPD, Zásilkovna, GLS) se zero-touch tiskem štítků a oboustranný vratkový kanál s fotodokumentací stavu bez dohadů.',
        mod2List: [
          'rychlé naskladnění závozů přes skener na rampě nebo přes REST API 3PL fulfillment partnera',
          'synchronizace stavu skladu na e-shop po vykládce (konec prodeje vyprodaného zboží)',
          'přímé napojení na rozvážkové služby (DPD, Zásilkovna, GLS) a tisk ZPL štítků na balicí stůl',
          'stavové tracking API dopravců a automatické notifikace zákazníkům o fázích doručení',
          'fotodokumentace vratek na skladě s okamžitým zápočtem a reklamací u dodavatele'
        ],
        mod3Eye: '03 · Vlastní fakturace & finance',
        mod3Title: 'Konec placení za externí fakturační SaaS',
        mod3Desc: 'Zrušili jsme drahá měsíční předplatná za externí fakturační nástroje. Postavili jsme zakázkový fakturační a administrativní modul přímo nad databází e-shopu s přímým napojením na banku.',
        mod3List: ['automatické vystavování daňových dokladů a dobropisů', 'přímé párování plateb přes bankovní API', 'exporty pro účetní systém jedním klikem', 'žádné měsíční licenční poplatky ani limity na počet faktur'],
        mod4Eye: '04 · Podpora & Call centrum',
        mod4Title: 'AI asistent a okamžité vyhodnocení hovoru',
        mod4Desc: 'AI agent na e-shopu odbavuje 24/7 rutinní dotazy na stav rozvážky a zboží. Na call centru se hovory nahrávají a operátor má do 3 vteřin po položení (typicky 2,4 s v benchmarku) na obrazovce kompletní vyhodnocení: shrnutí, detekované téma, sentiment a automatický zápis do CRM.',
        mod4List: [
          'okamžité vyhodnocení hovoru pro volače do 3 vteřin (benchmark ~2,4 s)',
          'automatický zápis do CRM bez ručního datlování po hovoru',
          'detekce sentimentu, témat a koučovací doporučení pro tým',
          '24/7 webová zákaznická podpora s napojením na dopravce a sklad'
        ],
        sec3Eye: 'Cesta zboží a dokladů',
        sec3Title: 'Od závozu z výroby přes sklad po expedici a rozvážku k zákazníkovi.',
        sec3Sub: 'Žádné prodlevy mezi rampou a webem, žádné ruční vypisování štítků a žádné ztracené balíky.',
        flowSteps: [
          { t: '01 · Dodavatel & Rampa', b: 'Příjem závozu & ASN', p: 'Skener na rampě spáruje dodací list, zásoby jsou vteřinu po vykládce live na webu.' },
          { t: '02 · AI Katalog & Studio', b: 'Texty i vizuály', p: 'AI napíše copy, vyčistí studiové pozadí i fotorealistické lifestyle scény.' },
          { t: '03 · Sklad & Balírna', b: 'Zero-touch expedice', p: 'Automatický pick-list na balicí stůl a tisk štítku rozvážky DPD / Zásilkovna.' },
          { t: '04 · Rozvážka & Vratky', b: 'Expedice & Trasování přes API dopravce', p: 'Předání svozu kurýrovi, automatický přenos tracking čísla zákazníkovi; případná vratka má foto-audit a zápočet.' }
        ],
        sec4Eye: 'Co už běží · stav k 26. 10. 2026',
        sec4Title: 'Žádné vzdušné zámky. Běžící provoz e-shopu před sezónou.',
        sec4Sub: 'Klienta chráníme NDA smlouvou a data nezkreslujeme. Takhle vypadá reálný stav systému nasazeného v říjnu 2026 před příchodem Black Friday.',
        facts: [
          { b: '0 Kč', s: 'měsíčně za externí fakturační SaaS licence' },
          { b: '2 min', s: 'čas zalistování produktu včetně textů a AI fotek' },
          { b: '1 kanál', s: 'propojující sklad, dodavatele, rozvážku i foto-audit vratek' },
          { b: '100 %', s: 'hovorů na lince automaticky přepsáno a vyhodnoceno AI' }
        ],
        procs: [
          { b: 'AI katalog & generování obrázků', s: 'z feedu dodavatele tvoří popisky, parametry i lifestyle vizuály', tag: 'BĚŽÍ' },
          { b: 'Propojení skladu, dodavatele a rozvážky', s: 'závozy na rampu, tisk štítků DPD/Zásilkovna a foto-vratky', tag: 'BĚŽÍ' },
          { b: 'Vlastní fakturace na míru', s: 'vystavování faktur a automatické párování plateb s bankou', tag: 'BĚŽÍ' },
          { b: 'AI podpora & okamžité vyhodnocení hovorů', s: 'webový asistent 24/7 a bleskový AI rozbor pro volače do 3 s', tag: 'BĚŽÍ' }
        ],
        formSecEye: 'Příprava na Black Friday & Vánoce',
        formSecTitle: 'Chcete před sezónou odbourat manuální rutinu a licence?',
        formSecSub: 'Tři klepnutí a kontakt, hned potom si vyberete termín hovoru. Na něm projdeme, kde v provozu ztrácíte nejvíc času.',
        sideCardTitle: 'Jak audit probíhá:',
        sideCardSteps: [
          '1. Projdeme vaše současné toky (produkty, sklad, faktury, podpora).',
          '2. Ukážeme architekturu a přesná místa, kde se automatizace vyplatí.',
          '3. Řekneme na rovinu, co dává smysl nasadit ještě před sezónou a co počká.',
          'Cena auditu se při zahájení realizace 100% odečítá z ceny projektu.'
        ],
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Produkty a fotky do e-shopu', 'Sklad, dodavatelé a rozvážka', 'Fakturace bez měsíčních licencí', 'Zákaznická podpora a hovory'],
        formSizeQ: 'Kolik máte objednávek měsíčně?',
        formSizes: ['Do 500', '500–2 500', 'Víc než 2 500'],
        faqItems: [
          { q: 'Stihne se systém nasadit ještě před Black Friday a vánoční špičkou?', a: 'Ano, proto stavíme modulárně. Nemusíte nasazovat vše najednou — nejčastěji před sezónou prioritně spouštíme katalogovou pipeline s AI obrázky a AI podporu pro odlehčení zákaznického servisu, což jsou úzká hrdla, která pálí nejvíce.' },
          { q: 'Musíme mít vlastní fyzický sklad, nebo systém funguje i bez něj?', a: 'Vlastní sklad mít nemusíte. AerisQ je od základu připraven na všechny 3 modely e-commerce logistiky: 3PL Fulfillment (externí partner), dropshipping ze skladů dodavatelů i vlastní sklad s PDA čtečkami na rampě.' },
          { q: 'Na jaké e-shopové platformy a ERP dokážete systém napojit?', a: 'Napojujeme se na běžné e-shopové platformy (Shoptet, Shopify, WooCommerce), české účetní a ERP systémy (Pohoda, Helios, ABRA) i bankovní API.' },
          { q: 'Jak funguje AI tvorba a úprava produktových obrázků?', a: 'Pipeline vezme základní fotku od dodavatele na bílém pozadí, odstraní nedokonalosti, zasadí produkt do fotorealistické lifestyle scény dle vaší značky a vygeneruje formáty pro web i sociální sítě.' },
          { q: 'Opravdu nepotřebujeme platit žádné měsíční licence za fakturaci?', a: 'Přesně tak. Vlastní fakturační modul běží na vaší infrastruktuře. Neplatíte žádné poplatky za počet vystavených faktur ani měsíční SaaS tarify. Kód i databáze jsou od začátku ve vašem vlastnictví.' },
          { q: 'Jak je zajištěno soukromí a bezpečnost u přepisu hovorů na call centru?', a: 'Všechny hovory jsou zpracovávány v zabezpečeném evropském cloudu v souladu s GDPR. Přepis řeší privátní modely bez sdílení dat třetím stranám a nahrávky jsou archivovány dle vámi nastavených retenčních pravidel.' }
        ],
        finalEye: 'Začněte včas',
        finalTitle: 'Neztrácejte v hlavní sezóně čas ručním přepisem a dohady se skladem.',
        finalSub: 'Domluvte si 20minutový úvodní hovor. Projdeme váš provoz a ukážeme konkrétní čísla pro váš e-shop.',
        finalCta: 'Rezervovat úvodní hovor →'
      },
      en: {
        metaTitle: 'Case Study: Operating System for E-Commerce & Logistics — AerisQ',
        metaDesc: 'Peak season preparation — automated product onboarding, AI lifestyle imagery, warehouse ramp sync, courier dispatch, and zero SaaS billing fees.',
        crumbCurrent: 'E-Commerce & Logistics System',
        heroBadge: 'CASE STUDY · E-COMMERCE & LOGISTICS · IN PRODUCTION SINCE 10/2026',
        heroTitle: 'How to prepare an e-commerce brand for peak season without temp hires or software fees.',
        heroLead: 'In October 2026, we deployed four mission-critical operational pipelines for an e-commerce merchant ahead of peak volume: automated product onboarding with AI lifestyle photography, a direct two-way link to suppliers, the warehouse ramp, and courier dispatch (rapid dock intake, zero-touch DPD/Packeta label printing, and photo-audit of returns), zero-fee custom invoicing (eliminating recurring SaaS subscriptions), and an AI call center with instant post-call debriefs.',
        heroCtaCall: 'Book Discovery Audit →',
        heroCtaDemo: 'Explore Live Solution Preview →',
        check1: '✓ Client under strict NDA',
        check2: '✓ Deployed in October 2026',
        check3: '✓ Warehouse ↔ Supplier ↔ Dispatch',
        check4: '✓ €0/month in billing SaaS fees',
        termTitle: 'aerisq@eshop-engine · production engine',
        termFoot: 'Running production code · peak load verified during Black Friday',
        termTabs: ['Catalog & AI Visuals', 'Warehouse, Supplier & Dispatch', 'Call Center & AI'],
        termLogs: {
          'Catalog & AI Visuals': [
            ['09:15', 'FEED', 'supplier feed ingested · 48 new items from NordSport', 'ok'],
            ['09:16', 'AI COPY', 'sales copy, SEO attributes & technical specifications generated', 'w'],
            ['09:17', 'AI VISUAL', 'studio backdrops cleaned · 3 lifestyle contextual scenes rendered', 'ok'],
            ['09:18', 'PUBLISHED', '48 SKUs pushed live to store (1-click batch approval)', 'ok']
          ],
          'Warehouse, Supplier & Dispatch': [
            ['08:15', 'RAMP', 'supplier delivery at loading dock · 120 units received & verified', 'ok'],
            ['08:16', 'SYNC', 'stock levels synchronized live across storefront', 'ok'],
            ['11:30', 'DISPATCH', 'ZPL shipping labels generated (DPD courier / Packeta locker)', 'w'],
            ['11:35', 'CARRIER', 'packages transferred to driver · tracking webhooks dispatched', 'ok'],
            ['14:20', 'RETURN', 'package photo-audit at returns desk · supplier debit memo issued', 'ok']
          ],
          'Call Center & AI': [
            ['11:05', 'CALL', 'inbound call 01:42 duration · recorded & encrypted in EU cloud', 'w'],
            ['11:06', 'TRANSCRIBE', 'speech-to-text · inquiry topic: "Change of delivery address"', 'ok'],
            ['11:06', 'DEBRIEF', 'AI customer debrief in 2.4s · CRM record updated automatically', 'ok'],
            ['11:07', 'DASHBOARD', 'aggregated to executive trend report for operations team', 'ok']
          ]
        },
        sec1Eye: 'Client & Baseline Challenge',
        sec1Title: 'Expanding catalog, approaching Black Friday, and dozens of hours lost to manual routine.',
        sec1Sub: 'A fast-growing multi-category e-commerce merchant with thousands of SKUs. Heading into peak Q4 season, they faced operational overload in customer support, receiving bottlenecks at the loading dock, courier dispatch delays, and compounding monthly SaaS fees.',
        sec1BeforeT: 'Previous Workflow',
        sec1BeforeList: [
          'prolonged receiving: supplier pallets sat on the dock for days before paper delivery notes were reconciled',
          'shipping friction: manual parcel label printing and handoff delays to DPD and parcel lockers',
          'supplier disputes: warehouse claimed received goods were damaged, suppliers blamed carriers',
          'manual copy creation and tedious image retouching for every incoming product SKU',
          'mounting monthly recurring subscription fees for third-party billing and invoicing software',
          'support phone lines flooded with repetitive order tracking and stock availability questions'
        ],
        sec1GoalT: 'Client Objectives',
        sec1GoalList: [
          'scale through Black Friday and Christmas peak volume with the existing core team',
          'connect suppliers (dock deliveries), warehouse (instant intake), and dispatch (DPD/couriers) with zero manual handoffs',
          'establish a single auditable channel for suppliers with photo-documented returns and automated chargebacks',
          'automated pipeline that generates high-converting copy and studio lifestyle visuals from supplier feeds',
          'eliminate monthly recurring SaaS billing fees with an owned in-house invoicing engine',
          'deploy 24/7 web AI support and instant 3-second call center audio debriefs for agents and leadership'
        ],
        sec1ResultT: 'What We Deployed',
        sec1ResultDesc: 'A single unified operating architecture connected directly to the e-commerce storefront, warehouse loading dock, courier networks (DPD/Packeta/GLS), and bank APIs. Live in full production since October 2026. Fully prepared for peak Q4 volume without emergency seasonal temp hiring.',
        sec2Eye: 'Our Approach',
        sec2Title: 'Four modules, one database. From supplier dock to customer doorstep.',
        sec2Sub: 'Instead of five disconnected platforms and endless spreadsheet handoffs, the entire retail operational flow runs on unified infrastructure.',
        mod1Eye: '01 · Catalog & AI Visuals',
        mod1Title: 'Publish-ready products and photography from supplier feeds',
        mod1Desc: 'Automated pipeline ingests supplier feeds, drafts brand-aligned copywriting and technical specifications, and generates or retouches studio-grade product photos and lifestyle scenes.',
        mod1List: ['copywriting generated in your brand tone-of-voice', 'AI product photography, background cleanup & lifestyle scenes', 'unified 1-click batch approval interface', 'direct publishing to storefront without manual data entry'],
        mod2Eye: '02 · Warehouse, Supplier & Dispatch Bridge',
        mod2Title: 'Direct pipeline: from dock receiving to courier dispatch and returns',
        mod2Desc: 'Complete two-way fulfillment flow — supporting in-house warehouses, 3PL fulfillment partners, and supplier dropshipping. Advanced shipping notices (ASN), mobile barcode receiving at the ramp, automated invoice reconciliation, courier label printing (DPD, Packeta, GLS), and photo-audited returns.',
        mod2List: [
          'rapid receiving via barcode terminal at the dock or via 3PL fulfillment REST API',
          'instant storefront stock synchronization upon unloading (no selling out-of-stock items)',
          'direct courier integration with automated ZPL shipping label printing on the pack bench',
          'real-time carrier tracking webhooks and proactive delivery updates to customers',
          'mobile photo documentation for damaged returns with instant supplier debit memo generation'
        ],
        mod3Eye: '03 · Custom Invoicing & Finance',
        mod3Title: 'Eliminate monthly recurring SaaS billing fees',
        mod3Desc: 'We replaced expensive third-party invoicing subscriptions with a custom billing and administrative module running directly on the merchant database with native bank API reconciliation.',
        mod3List: ['automated generation of tax invoices and credit memos', 'real-time payment reconciliation via direct bank APIs', 'one-click accounting export packages for financial audits', 'zero monthly license fees or per-invoice volume penalties'],
        mod4Eye: '04 · Support & Call Center AI',
        mod4Title: 'AI customer assistant and instant call debriefing',
        mod4Desc: 'An on-site AI concierge resolves routine parcel tracking and sizing inquiries 24/7. In the call center, audio calls are transcribed and summarized within 3 seconds of hanging up (2.4s benchmark), automatically posting sentiment and tickets to CRM.',
        mod4List: [
          'instant caller debrief delivered within 3 seconds (benchmark ~2.4s)',
          'automated CRM ticket filing without post-call manual notes',
          'sentiment analysis, trend clustering, and automated team coaching alerts',
          '24/7 web customer support connected live to courier tracking and inventory'
        ],
        sec3Eye: 'Merchandise & Document Lifecycle',
        sec3Title: 'From factory dispatch to warehouse fulfillment and customer delivery.',
        sec3Sub: 'Zero lag between receiving dock and storefront, zero handwritten shipping labels, zero lost packages.',
        flowSteps: [
          { t: '01 · Supplier & Ramp', b: 'Receiving & ASN Matching', p: 'Dock barcode scanner reconciles delivery notes; items go live on the storefront seconds after unloading.' },
          { t: '02 · AI Catalog & Studio', b: 'Copy & Visual Rendering', p: 'AI drafts sales copy and renders studio-grade white-background and lifestyle contextual images.' },
          { t: '03 · Warehouse & Pack', b: 'Zero-Touch Dispatch', p: 'Automated pick-and-pack routing with instant ZPL shipping label generation for DPD & Packeta.' },
          { t: '04 · Delivery & Returns', b: 'Carrier Tracking & Audit', p: 'Parcels transferred to drivers with live tracking links; damaged returns backed by photo audit and supplier credit.' }
        ],
        sec4Eye: 'Operational Status · As of October 2026',
        sec4Title: 'No theoretical prototypes. Running e-commerce operations ahead of peak volume.',
        sec4Sub: 'We protect our clients under strict NDA and present only verified production metrics. This is the live status of the system deployed in October 2026 ahead of Black Friday.',
        facts: [
          { b: '€0', s: 'in recurring monthly fees for third-party billing SaaS licenses' },
          { b: '2 min', s: 'average time to publish a new SKU including copy & AI photography' },
          { b: '1 hub', s: 'unifying warehouse ramp, suppliers, couriers, and return audits' },
          { b: '100%', s: 'of customer phone calls transcribed and analyzed by AI' }
        ],
        procs: [
          { b: 'AI Catalog & Image Generation', s: 'generates sales copy, specs, and lifestyle scenes from supplier feeds', tag: 'ACTIVE' },
          { b: 'Warehouse, Supplier & Dispatch Bridge', s: 'ramp receiving, DPD/Packeta label printing, and returns audit', tag: 'ACTIVE' },
          { b: 'Custom In-House Invoicing', s: 'instant invoice generation & automated real-time bank reconciliation', tag: 'ACTIVE' },
          { b: 'AI Support & Instant Call Debrief', s: '24/7 web concierge & instant 3-second audio debriefs for agents', tag: 'ACTIVE' }
        ],
        formSecEye: 'Black Friday & Peak Q4 Strategy',
        formSecTitle: 'Ready to eliminate manual bottlenecks and SaaS fees before the holiday rush?',
        formSecSub: 'Answer three quick questions, leave your contact, and select a time slot. We review exactly where your fulfillment flow leaks margin today.',
        sideCardTitle: 'How the discovery audit works:',
        sideCardSteps: [
          '1. We analyze your existing workflows (product onboarding, warehouse, billing, support).',
          '2. We map the exact high-impact automation points with guaranteed ROI.',
          '3. We deliver an honest timeline of what can be deployed before peak season vs next quarter.',
          'The full audit investment is 100% credited toward implementation upon kickoff.'
        ],
        formNeedQ: 'What is your primary operational bottleneck? (select all that apply)',
        formNeeds: ['Product onboarding & studio photography', 'Warehouse, supplier receiving & dispatch', 'Invoicing without recurring SaaS fees', 'Customer support overload & call triage'],
        formSizeQ: 'What is your monthly order volume?',
        formSizes: ['Up to 500 orders', '500–2,500 orders', 'Over 2,500 orders'],
        faqItems: [
          { q: 'Can this architecture be deployed in time for Black Friday and Christmas peak?', a: 'Yes, because our architecture is strictly modular. You do not need to deploy everything at once — before peak season, clients typically prioritize the catalog pipeline with AI imaging and AI customer service to alleviate their two biggest operational bottlenecks.' },
          { q: 'Do we need our own physical warehouse, or does this work with 3PL fulfillment?', a: 'You do not need a physical warehouse. AerisQ supports all three logistics models: 3PL Fulfillment (integrates with partner WMS via REST API / Webhooks), dropshipping from supplier warehouses, and in-house warehouses with mobile barcode terminals.' },
          { q: 'Which e-commerce platforms and ERP systems can you connect to?', a: 'We connect directly with major platforms (Shopify, Shoptet, WooCommerce), regional ERP systems (Helios, ABRA, Pohoda, K2), and commercial bank APIs.' },
          { q: 'How does AI product photography work in practice?', a: 'The pipeline takes a basic supplier photo on an unedited background, removes artifacts, places the product into a photorealistic lifestyle scene matching your brand identity, and formats outputs for web and social channels.' },
          { q: 'Do we truly eliminate monthly recurring SaaS fees for billing?', a: 'Yes. The custom invoicing module runs on your owned infrastructure. You pay zero transaction fees, zero per-invoice costs, and zero monthly SaaS tiers. Source code and database are yours from day one.' },
          { q: 'How is customer privacy and GDPR compliance handled for call recordings?', a: 'All audio processing occurs within encrypted European private cloud infrastructure in strict compliance with GDPR. Audio is transcribed using private models with zero third-party training, and recordings follow your data retention policies.' }
        ],
        finalEye: 'Act Ahead of Peak',
        finalTitle: 'Do not lose peak season revenue to manual data entry and warehouse friction.',
        finalSub: 'Book a 20-minute strategic consultation. We review your workflow and calculate concrete savings for your store.',
        finalCta: 'Book Introductory Call →'
      }
    },

    strojirenstvi: {
      cs: {
        metaTitle: 'Případová studie: systém pro strojírenství & zakázkovou výrobu — AerisQ',
        metaDesc: 'Akviziční poptávkový kanál pro zakázkovou strojírenskou firmu: automatické vytěžování PDF výkresů, AI předkalkulace z historie zakázek a schvalovací panel pro technologa.',
        crumbCurrent: 'Systém pro strojírenství & výrobu',
        heroBadge: 'PŘÍPADOVÁ STUDIE · STROJÍRENSTVÍ & VÝROBA · VÝVOJ & PILOT OD 10/2026',
        heroTitle: 'Akviziční poptávkový kanál: Nabídky do 15 minut.',
        heroLead: 'Zákazník nahraje technický výkres v PDF nebo CAD. AI z něj vytěží rozměry, materiál i tolerance, najde podobné realizované zakázky v ERP a navrhne předkalkulaci normohodin. Technolog zkontroluje návrh v 1-klik panelu a expeduje nabídku dřív než konkurence otevře e-mail.',
        heroCtaCall: 'Domluvit procesní audit',
        heroCtaDemo: 'Prohlédnout živou ukázku rozhraní ➔',
        check1: '✓ Bez ručního přepisování výkresů',
        check2: '✓ 100% lidská kontrola (HITL)',
        check3: '✓ Zápis do ERP (Helios, ABRA)',
        check4: '✓ Kód i data v infrastruktuře firmy',
        termTitle: 'aerisq-mfg-engine · rfq intake live pipeline',
        termFoot: 'CAD & ERP PARSER ONLINE · PILOTNÍ FÁZE',
        termTabs: ['VÝKRES (PDF)', 'PŘEDKALKULACE', 'SCHVÁLENÍ (HITL)', 'ERP ZÁPIS'],
        termLogs: {
          'VÝKRES (PDF)': [
            ['08:30:10', 'PŘÍJEM', 'poptávka #POPT-2026-441 nahrána · výkres hridel_priruba_v2.pdf', 'ok'],
            ['08:30:12', 'OCR', 'razítko vytěženo: Číslo výkresu #V-9041 · Mat: 42CrMo4+QT', 'ok'],
            ['08:30:14', 'ROZMĚRY', 'polotovar tyč ⌀ 65 × 320 mm · tolerance ⌀ 45 h6 detekována', 'ok'],
            ['08:30:15', 'AI PARSER', 'kontrola geometrie dokončena · předáno k předkalkulaci', 'ok']
          ],
          'PŘEDKALKULACE': [
            ['08:30:16', 'VEKTOR MATCH', 'nalezena shoda 94 % s historickou zakázkou #Z-2025-1102', 'ok'],
            ['08:30:18', 'OPERACE', 'CNC soustruh hrubování + dokončení (14.2 min) · 4osé frézování (8.5 min)', 'ok'],
            ['08:30:20', 'MATERIÁL', 'polotovar ocel 42CrMo4: 420 Kč / ks · kooperace kalení: 95 Kč / ks', 'ok'],
            ['08:30:22', 'NÁVRH CENY', 'kalkulováno 1 420 Kč / ks při sérii 50 ks · marže nastavena na 32 %', 'ok']
          ],
          'SCHVÁLENÍ (HITL)': [
            ['08:31:05', 'HITL KARTA', 'karta poptávky načtena na obrazovce technologa · náhled výkresu', 'ok'],
            ['08:31:35', 'KONTROLA', 'tolerance ⌀ 45 h6 ověřena · požadavek na broušení potvrzen', 'ok'],
            ['08:31:48', 'MARŽE', 'technolog upravil marži na 35 % · 1-klik autorizace nabídky', 'w']
          ],
          'ERP ZÁPIS': [
            ['08:32:00', 'PDF NABÍDKA', 'značková cenová nabídka #NAB-2026-441 vygenerována za 2.1 s', 'ok'],
            ['08:32:02', 'EXPEDICE', 'nabídka odeslána zákazníkovi e-mailem (celkový čas 11 minut)', 'ok'],
            ['08:32:04', 'ERP STAGING', 'založena zakázka v ERP systému · čeká na potvrzení zákazníkem', 'ok']
          ]
        },
        fact1Val: '< 15 min', fact1Desc: 'Cílový čas expedice nabídky (oproti 3–4 dnům bez automatizace)',
        fact2Val: '100 %', fact2Desc: 'Lidský dozor technologa před odesláním (Human-in-the-Loop)',
        fact3Val: '30–45 min', fact3Desc: 'Průměrná úspora času technologa na položku (odstranění ručního přepisování a počítání)',
        fact4Val: '0 Kč', fact4Desc: 'Nulové náklady na nové CAD/CAM licence pro kalkulanty',
        sec1Eye: '01 · KDE VZNIKÁ ZPOŽDĚNÍ',
        sec1Title: 'Problém zakázkové strojírenské výroby',
        sec1Sub: 'V zakázkovém kovoobrábění (soustružení, frézování, zámečnictví) vyhrává zakázku ten, kdo pošle přesnou a profesionální nabídku jako první. Většina firem ale naráží na stejné úzké hrdlo.',
        sec2Eye: '02 · ŘEŠENÍ V PRAXI',
        sec2Title: 'Architektura 4 modulů akvizičního systému',
        sec2Sub: 'Systém nestavíme jako teoretický software z katalogu. Běží přímo nad konkrétními výkresovými formáty, ceníky hutního materiálu a historií zakázek dané strojírenské firmy.',
        sec3Eye: '03 · JAK TO FUNGUJE',
        sec3Title: 'Průchod poptávky systémem',
        sec3Sub: 'Od nahrání souborů zákazníkem až po odeslanou cenovou nabídku a zápis do výroby.',
        sec4Eye: '04 · ROZDĚLENÍ ROLÍ',
        sec4Title: 'Co dělá AI a co zůstává člověku',
        sec4Sub: 'Cílem není nahradit zkušeného technologa, ale zbavit ho rutinního přepisování a počítání, které ho brzdí v inženýrské práci.',
        sec5Eye: '05 · CO MUSÍTE VYČLENIT',
        sec5Title: 'Požadavky na nasazení: Lidská síla, materiál a strojní park',
        sec5Sub: 'Žádné zbytečné IT projekty ani nákupy drahého hardware. Podívejte se přesně na to, kolik lidí ze své firmy musíte zapojit, jaké materiálové vstupy potřebujeme a jaké typy CNC i konvenčních strojů systém zvládá obsloužit.',
        sec6Eye: '06 · AKTUÁLNĚ VE VÝVOJI',
        sec6Title: 'Rozšíření: Kapacitní plánování CNC strojů a směn',
        sec6Sub: 'Na akviziční kanál přirozeně navazuje další úzké hrdlo zakázkových dílen — plánování vytížení strojního parku a kapacit mistrů.',
        sec7Eye: '07 · PROCESNÍ AUDIT STROJÍRENSTVÍ',
        sec7Title: 'Zjistěte, jak zkrátit dobu nacenění u vašich zakázek',
        sec7Sub: 'Během 20minutového strategického callu projdeme vaše stávající toky poptávek, používané ERP a ukážeme konkrétní model nasazení výkresového parseru a schvalovacího panelu.',
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Rychlejší cenové nabídky', 'Čtení výkresů a materiálu', 'Předkalkulace z historie zakázek', 'Přehled poptávek na jednom místě'],
        formSizeQ: 'Kolik poptávek měsíčně naceňujete?',
        formSizes: ['Do 20', '20–60', 'Víc než 60']
      },
      en: {
        metaTitle: 'Case Study: Quoting & RFQ Intake for Machining & Manufacturing — AerisQ',
        metaDesc: 'Automated engineering drawing extraction, machine hour estimation from historical orders, and human-in-the-loop technologist oversight. Quotes dispatched in 15 minutes.',
        crumbCurrent: 'Machining & Manufacturing System',
        heroBadge: 'CASE STUDY · MACHINING & MANUFACTURING · PILOT & DEVELOPMENT SINCE 10/2026',
        heroTitle: 'Automated RFQ Intake: Engineering quotes dispatched in 15 minutes.',
        heroLead: 'Clients upload technical drawings in PDF or CAD. AI parses material grades, dimensions, and tolerances, benchmarks against historical job orders in your ERP, and drafts a norm-hour cost estimate. Technologists review in a 1-click dashboard and dispatch quotes before competitors even open the email.',
        heroCtaCall: 'Book Strategy Call →',
        heroCtaDemo: 'Explore Live Solution Preview ➔',
        check1: '✓ Zero manual drawing transcription',
        check2: '✓ 100% human-in-the-loop oversight',
        check3: '✓ ERP integration (Helios, SAP, ABRA)',
        check4: '✓ Code & data stay in your infrastructure',
        termTitle: 'aerisq-mfg-engine · rfq intake live pipeline',
        termFoot: 'CAD & ERP PARSER ONLINE · PILOT PHASE',
        termTabs: ['DRAWING (PDF)', 'ESTIMATION', 'APPROVAL (HITL)', 'ERP SYNC'],
        termLogs: {
          'DRAWING (PDF)': [
            ['08:30:10', 'INTAKE', 'customer RFQ #RFQ-2026-441 uploaded · drawing flange_shaft_v2.pdf', 'ok'],
            ['08:30:12', 'OCR', 'title block parsed: Part #FS-9041 · Mat: 42CrMo4+QT · DIN EN 10083', 'ok'],
            ['08:30:14', 'DIMENSIONS', 'stock envelope bar ⌀ 65 × 320 mm · critical tolerance ⌀ 45 h6', 'ok'],
            ['08:30:15', 'AI PARSER', 'drawing validation complete · routed to cycle estimation', 'ok']
          ],
          'ESTIMATION': [
            ['08:30:16', 'VECTOR SEARCH', 'historical match found · 94% similarity to job #Z-2025-1102', 'ok'],
            ['08:30:18', 'OPERATIONS', 'CNC lathe rough + finish (14.2 min) · 4-axis milling (8.5 min)', 'ok'],
            ['08:30:20', 'MATERIAL', 'raw bar stock €18.40 · heat treatment co-op €4.20 / pc', 'ok'],
            ['08:30:22', 'ESTIMATE', 'drafted €58.60 / pc at qty 50 · margin preset 32%', 'ok']
          ],
          'APPROVAL (HITL)': [
            ['08:31:05', 'HITL CARD', 'technologist card loaded on workstation · drawing side-by-side', 'ok'],
            ['08:31:35', 'REVIEW', 'tolerance ⌀ 45 h6 verified · Ra 0.8 grinding step confirmed', 'ok'],
            ['08:31:48', 'MARGIN', 'technologist adjusted margin to 35% · 1-click authorization', 'w']
          ],
          'ERP SYNC': [
            ['08:32:00', 'PDF QUOTE', 'branded quotation PDF #Q-2026-441 generated in 2.1s', 'ok'],
            ['08:32:02', 'DISPATCH', 'quote emailed to customer (turnaround: 11 minutes total)', 'ok'],
            ['08:32:04', 'ERP STAGING', 'staging job created in ERP · awaiting client PO confirmation', 'ok']
          ]
        },
        fact1Val: '< 15 min', fact1Desc: 'Target quote turnaround time (compared to 3–4 days with manual workflows)',
        fact2Val: '100%', fact2Desc: 'Senior technologist oversight before client quote dispatch (Human-in-the-Loop)',
        fact3Val: '30–45 min', fact3Desc: 'Average technologist time saved per drawing item (eliminating manual drafting and spreadsheet math)',
        fact4Val: '€0', fact4Desc: 'Zero recurring CAD/CAM seat licenses required for commercial estimators',
        sec1Eye: '01 · WHERE DELAYS OCCUR',
        sec1Title: 'The operational bottleneck in custom machining',
        sec1Sub: 'In custom CNC machining (turning, milling, toolmaking), contracts go to whoever delivers an accurate, professional quote first. Yet most shops hit the same operational ceiling.',
        sec2Eye: '02 · THE ARCHITECTURE',
        sec2Title: 'Four modules of the automated RFQ intake system',
        sec2Sub: 'Built specifically around actual drawing standards, raw material price feeds, and your shop\'s historical machining data.',
        sec3Eye: '03 · HOW IT WORKS',
        sec3Title: 'Step-by-step RFQ lifecycle',
        sec3Sub: 'From customer upload to verified engineering quote and shop-floor scheduling.',
        sec4Eye: '04 · DIVISION OF RESPONSIBILITY',
        sec4Title: 'What AI handles vs what remains human responsibility',
        sec4Sub: 'The objective is never to replace senior manufacturing technologists, but to eliminate the manual data entry that holds them back from high-value engineering.',
        sec5Eye: '05 · OPERATIONAL REQUIREMENTS',
        sec5Title: 'Deployment requirements: People, materials, and machinery',
        sec5Sub: 'No expensive IT overhauls or costly CAD seats. Here is exactly what is needed from your shop.',
        sec6Eye: '06 · IN ACTIVE DEVELOPMENT',
        sec6Title: 'Roadmap: Real-time machine & shift capacity planning',
        sec6Sub: 'Connecting the RFQ front-end directly to shop-floor CNC scheduling and operator availability.',
        sec7Eye: '07 · PROCESS AUDIT FOR MANUFACTURING',
        sec7Title: 'Discover how to cut quotation turnaround for your machining RFQs',
        sec7Sub: 'During a 20-minute engineering discovery call, we review your current drawing intake, ERP setup, and show live parsing on your sample drawings.',
        formNeedQ: 'What is your primary estimation bottleneck? (select all that apply)',
        formNeeds: ['Faster turnaround on RFQ quotes', 'Automated drawing & material parsing', 'Cycle time estimates from past orders', 'Unified RFQ pipeline visibility'],
        formSizeQ: 'How many RFQs do you estimate per month?',
        formSizes: ['Up to 20 RFQs', '20–60 RFQs', 'Over 60 RFQs']
      }
    },

    resort: {
      cs: {
        metaTitle: 'Případová studie: Autonomní provoz resortu, hotelu a restaurace — AerisQ',
        metaDesc: 'AI agent na hotelovou poštu s kontrolou recepce (HITL), automatická příjemka z fotky dodacího listu a propojení hotelu, restaurace a pivovaru. V provozu od října 2026.',
        crumbCurrent: 'Autonomní provoz resortu & hotelu',
        heroBadge: 'V PROVOZU OD ŘÍJNA 2026 · HOTELNICTVÍ & RESORT',
        heroTitle: 'Autonomní provoz resortu, hotelu a restaurace.',
        heroLead: 'Propojili jsme hotelovou recepci v PMS, objednávky z Bookingu a e-mailu, dodací listy v restauraci a sklad vlastního pivovaru. Recepce schvaluje odpovědi jedním klikem, dodáky se načítají z fotky za 4 vteřiny a personál se věnuje hostům, ne rutinní administrativě.',
        heroCtaCall: 'Spočítat úsporu vašeho hotelu ↓',
        heroCtaDemo: 'Prohlédnout živou ukázku resortu →',
        check1: '✓ 24/7 vícejazyčný concierge (30+ jazyků)',
        check2: '✓ 100% lidská kontrola recepce (HITL)',
        check3: '✓ Příjemky z fotky rovnou do pokladny (OCR)',
        check4: '✓ Propojeno na Mews / Previo / Storyous',
        termTitle: 'aerisq-hospitality-engine · resort dispatch live pipeline',
        termFoot: 'PMS & POS INTEGRATION BUS · ONLINE VÝMĚNA DAT',
        termTabs: ['HOTELOVÁ POŠTA', 'DODÁKY & SKLAD', 'SMĚNY & OBSAZENOST', 'HOTEL ↔ RESTAURACE'],
        termLogs: {
          'HOTELOVÁ POŠTA': [
            ['08:14:02', 'INBOX', 'nová zpráva z Booking.com: rodina Muller (Německo), pobyt 14.-17.11.', 'ok'],
            ['08:14:04', 'ANALÝZA', 'dotaz na parkování dodávky + poplatek za labradora + bezlepkovou snídani', 'ok'],
            ['08:14:06', 'PMS KONTROLA', 'rezervace #REZ-8812 nalezena v Mews PMS · pokoj Superior #204 volný', 'ok'],
            ['08:14:08', 'DRAFT', 'sestaven německý koncept odpovědi s potvrzením stravy a parkingu', 'ok'],
            ['08:14:10', 'HITL', 'předáno k 1-klik schválení recepční (návrh připraven za 8 sekund)', 'w']
          ],
          'DODÁKY & SKLAD': [
            ['09:30:15', 'FOTO SCAN', 'přijat snímek dodacího listu z mobilu šéfkuchaře (Maso Klouda)', 'ok'],
            ['09:30:17', 'OCR EXTRAKCE', 'vytěženo 7 položek: Hovězí svíčková 12.4kg, Vepřová panenka 8.1kg...', 'ok'],
            ['09:30:19', 'KONTROLA DPH', 'součet 14 820 Kč odpovídá sazbě 12 % · nulový rozdíl', 'ok'],
            ['09:30:21', 'POS ZÁPIS', 'příjemka automaticky zaúčtována do skladu Storyous POS (čas 3.8s)', 'ok']
          ],
          'SMĚNY & OBSAZENOST': [
            ['11:00:10', 'DATA FEED', 'analýza rezervací na víkend: 42/45 pokojů obsazeno (93.3 % kapacity)', 'ok'],
            ['11:00:12', 'POČASÍ', 'předpověď sobota slunečno 18°C → vysoká zátěž venkovní terasy restaurace', 'ok'],
            ['11:00:15', 'ROZPIS', 'doporučeno posílení obsluhy o 2 brigádníky od 12:00 do 21:00', 'w'],
            ['11:00:18', 'NOTIFIKACE', 'rozpis směn odeslán vedoucímu provozu ke schválení', 'ok']
          ],
          'HOTEL ↔ RESTAURACE': [
            ['19:42:01', 'OBJEDNÁVKA', 'stůl #14 restaurace: host pan Novák (pokoj #302) objednává degustační menu', 'ok'],
            ['19:42:03', 'PREFERENCE', 'systém hlásí: bezlaktózová dieta · kuchyně okamžitě informována', 'ok'],
            ['19:42:05', 'ÚČET POKOJE', 'útrata 1 850 Kč připsána přímo na hotelový účet pokoje #302 v PMS', 'ok'],
            ['19:42:07', 'SKLAD PIVOVARU', 'odpis 2x ležák 12° zaznamenán v centrálním skladu pivovaru', 'ok']
          ]
        },
        fact1Val: '< 30 sec', fact1Desc: 'Průměrná doba přípravy vícejazyčné odpovědi hostovi (Booking / e-mail)',
        fact2Val: '100 %', fact2Desc: 'Lidský dohled personálu recepce před odesláním (Human-in-the-Loop)',
        fact3Val: '~4 sec', fact3Desc: 'Vytěžení papírového dodacího listu z fotky mobilem rovnou do skladu',
        fact4Val: '+18 %', fact4Desc: 'Nárůst doplňkových tržeb (wellness, degustace, parkování) přes včasný upsell',
        sec1Eye: '01 · ÚZKÁ HRDLA HOTELŮ A RESORTŮ',
        sec1Title: 'Kde vzniká chaos, zpoždění a vyčerpání personálu',
        sec1Sub: 'Typický resort s 30–80 pokoji, restaurací a wellness čelí roztříštěným datům napříč několika nesouvisejícími systémy. Personál tráví hodiny denně zbytečným přeposíláním informací a papírováním.',
        sec2Eye: '02 · ARCHITEKTURA SYSTÉMU AERISQ',
        sec2Title: 'Čtyři pilíře autonomního provozu',
        sec2Sub: 'Nestavíme další uzavřenou aplikaci, kterou byste se museli učit. Nasazujeme inteligentní vrstvu přímo nad vaše stávající PMS (Mews, Previo, HotelTime) a pokladní systémy (Storyous, Dotykačka, Vento).',
        sec3Eye: '03 · JEDEN DEN V PROVOZU',
        sec3Title: 'Jak vypadá provoz resortu s asistencí AI',
        sec3Sub: 'Od ranního check-outu po noční samoobslužný příjezd. Podívejte se, jak se jednotlivé moduly synchronizují v průběhu celého dne.',
        sec4Eye: '04 · NEZÁVAZNÁ KONZULTACE',
        sec4Title: 'Ukážeme vám to nad vaším hotelem či restaurací',
        sec4Sub: 'Tři klepnutí a kontakt, hned potom si vyberete termín 30minutového hovoru. Připravíme ho jen na to, co řešíte vy.',
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Pošta a dotazy hostů', 'Stoly, plac a kuchyň', 'Sklad a zásoby', 'Směny a brigádníci na sezonu'],
        formSizeQ: 'Jak velký je váš provoz?',
        formSizes: ['Jen restaurace', 'Do 40 pokojů', '40 a více pokojů'],
        sec5Eye: '05 · ČASTO KLADENÉ OTÁZKY',
        sec5Title: 'Vše, co potřebujete vědět před nasazením'
      },
      en: {
        metaTitle: 'Case Study: Autonomous Operations for Resorts, Hotels & Dining — AerisQ',
        metaDesc: 'AI guest messaging assistant with human-in-the-loop reception approval, mobile delivery note OCR into POS inventory, and unified management across hotel, dining, and craft brewery. Live since October 2026.',
        crumbCurrent: 'Autonomous Resort Operations',
        heroBadge: 'LIVE IN PRODUCTION SINCE OCT 2026 · HOSPITALITY & RESORT',
        heroTitle: 'Autonomous resort operations: Front desk, guest inbox, F&B and craft brewery.',
        heroLead: 'We unified front desk PMS workflows, guest inquiries from OTAs and email, restaurant supplier delivery note ingestion, and brewery stock control. Front desk staff approve multilingual replies in 1 click, delivery notes parse into inventory in 4 seconds, and staff focus on guests, not paperwork.',
        heroCtaCall: 'Calculate Hotel ROI ↓',
        heroCtaDemo: 'Explore Live Resort Preview →',
        check1: '✓ 24/7 multilingual guest concierge (30+ languages)',
        check2: '✓ 100% front desk staff confirmation (HITL)',
        check3: '✓ Delivery notes from photo into POS inventory (OCR)',
        check4: '✓ Native sync with Mews, Previo & Storyous',
        termTitle: 'aerisq-hospitality-engine · resort dispatch live pipeline',
        termFoot: 'PMS & POS INTEGRATION BUS · REAL-TIME SYNC',
        termTabs: ['GUEST INBOX', 'DELIVERY NOTES', 'SHIFTS & OCCUPANCY', 'HOTEL ↔ RESTAURANT'],
        termLogs: {
          'GUEST INBOX': [
            ['08:14:02', 'INBOX', 'new message from Booking.com: Muller family (Germany), staying Nov 14-17', 'ok'],
            ['08:14:04', 'ANALYSIS', 'query: van parking + pet fee for retriever + gluten-free breakfast', 'ok'],
            ['08:14:06', 'PMS SYNC', 'booking #REZ-8812 verified in Mews PMS · Superior room #204 confirmed', 'ok'],
            ['08:14:08', 'DRAFT', 'contextual German response drafted with dietary & parking confirmation', 'ok'],
            ['08:14:10', 'HITL', 'queued for 1-click front desk authorization (drafted in 8 seconds)', 'w']
          ],
          'DELIVERY NOTES': [
            ['09:30:15', 'SCAN', 'mobile photo received from head chef (Meat Supplier Klouda)', 'ok'],
            ['09:30:17', 'OCR', '7 line items parsed: Beef Tenderloin 12.4kg, Pork Tenderloin 8.1kg...', 'ok'],
            ['09:30:19', 'VAT CHECK', 'invoice total €582 matches 12% reduced rate · 0 discrepancy', 'ok'],
            ['09:30:21', 'POS SYNC', 'inventory intake posted into Storyous POS stock (duration: 3.8s)', 'ok']
          ],
          'SHIFTS & OCCUPANCY': [
            ['11:00:10', 'OCCUPANCY', 'weekend forecast analysis: 42/45 rooms booked (93.3% capacity)', 'ok'],
            ['11:00:12', 'WEATHER', 'Saturday forecast: sunny, 18°C → peak terrace dining expected', 'ok'],
            ['11:00:15', 'ROSTER', 'recommend 2 additional dining room staff scheduled 12:00–21:00', 'w'],
            ['11:00:18', 'NOTIFY', 'shift adjustment draft dispatched to operations manager', 'ok']
          ],
          'HOTEL ↔ RESTAURANT': [
            ['19:42:01', 'ORDER', 'table #14: hotel guest Mr. Novak (Room #302) orders tasting menu', 'ok'],
            ['19:42:03', 'PREFERENCES', 'system notes: dairy intolerance · kitchen alert triggered', 'ok'],
            ['19:42:05', 'POS CHARGE', '€78 bill transferred directly to Room #302 folio in PMS', 'ok'],
            ['19:42:07', 'STOCK', 'craft beer keg depletion logged in brewery inventory bus', 'ok']
          ]
        },
        fact1Val: '< 30 sec', fact1Desc: 'Average time to draft contextual multilingual replies to incoming guest queries',
        fact2Val: '100%', fact2Desc: 'Front desk staff oversight before guest dispatch (Human-in-the-Loop)',
        fact3Val: '~4 sec', fact3Desc: 'Mobile photo OCR ingestion of paper delivery notes directly into POS stock',
        fact4Val: '+18%', fact4Desc: 'Growth in ancillary revenues (wellness, tastings, parking) via automated pre-arrival upsell',
        sec1Eye: '01 · HOSPITALITY & RESORT BOTTLENECKS',
        sec1Title: 'Where operational chaos, friction, and staff exhaustion occur',
        sec1Sub: 'A typical resort property with 30–80 rooms, dining, and wellness deals with fragmented data across disconnected legacy systems. Teams spend hours every day re-typing information between screens.',
        sec2Eye: '02 · THE AERISQ SYSTEM ARCHITECTURE',
        sec2Title: 'Four pillars of autonomous resort operations',
        sec2Sub: 'We do not introduce another rigid software portal to learn. We deploy an intelligent automation layer on top of your existing PMS (Mews, Previo, HotelTime) and POS systems (Storyous, Dotykačka, Vento).',
        sec3Eye: '03 · A DAY IN OPERATIONS',
        sec3Title: 'How resort operations run with AI assistance',
        sec3Sub: 'From morning departures to self-service midnight arrivals. See how each module synchronizes throughout the day.',
        sec4Eye: '04 · EXPLORATORY CONSULTATION',
        sec4Title: 'See it modeled around your hotel or restaurant property',
        sec4Sub: 'Answer three quick questions, leave your contact, and select a convenient 30-minute slot. We tailor it specifically to your active challenges.',
        formNeedQ: 'What is your primary operational bottleneck? (select all that apply)',
        formNeeds: ['Guest messaging & multilingual inquiries', 'Dining, table turns & kitchen prep', 'Inventory ingestion & supply tracking', 'Seasonal shift rostering & staff coordination'],
        formSizeQ: 'What is the scale of your property?',
        formSizes: ['Restaurant / F&B only', 'Boutique hotel (up to 40 rooms)', 'Resort complex (40+ rooms)'],
        sec5Eye: '05 · FREQUENTLY ASKED QUESTIONS',
        sec5Title: 'Everything you need to know before deployment'
      }
    }
  };

  // Dedicated Terminal Controller for Dynamic Bilingual Cycling
  let termTimer = null;
  let termStepTimer = null;
  let activeTabIdx = 0;

  function setupTerminal(slug, lang) {
    const d = DICTS[slug] && DICTS[slug][lang];
    if (!d || !d.termTabs || !d.termLogs) return;

    const termEl = document.getElementById('term');
    const tabsContainer = document.querySelector('.term-tabs');
    if (!termEl || !tabsContainer) return;

    if (termTimer) clearInterval(termTimer);
    if (termStepTimer) clearTimeout(termStepTimer);

    // Rebuild tabs in current language
    tabsContainer.innerHTML = '';
    d.termTabs.forEach((tabName, i) => {
      const span = document.createElement('span');
      span.textContent = tabName;
      if (i === activeTabIdx) span.className = 'on';
      span.addEventListener('click', () => {
        activeTabIdx = i;
        renderTerminalTab(d, i);
      });
      tabsContainer.appendChild(span);
    });

    renderTerminalTab(d, activeTabIdx);

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      termTimer = setInterval(() => {
        activeTabIdx = (activeTabIdx + 1) % d.termTabs.length;
        renderTerminalTab(d, activeTabIdx);
      }, 7000);
    }
  }

  function renderTerminalTab(dict, tabIndex) {
    const termEl = document.getElementById('term');
    const tabs = document.querySelectorAll('.term-tabs span');
    if (!termEl || !dict || !dict.termTabs) return;

    tabs.forEach((tab, i) => {
      tab.classList.toggle('on', i === tabIndex);
    });

    const tabName = dict.termTabs[tabIndex];
    const logs = dict.termLogs[tabName] || [];
    const promptCommand = currentLang === 'en' ? 'aerisq --stream' : 'aerisq --stream';

    termEl.innerHTML = `<div><span class="k">$</span> ${promptCommand} ${tabName.toLowerCase().replace(/[\s&/]+/g, '-')}</div>`;

    const row = l => `<div><span class="k">[${l[0]}]</span> ${l[1]} → <span class="${l[3]}">${l[2]}</span></div>`;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    logs.forEach((l, i) => {
      if (reduce) {
        termEl.insertAdjacentHTML('beforeend', row(l));
      } else {
        setTimeout(() => {
          if (termEl) termEl.insertAdjacentHTML('beforeend', row(l));
        }, 350 + i * 550);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    // Update URL param without refreshing
    try {
      const url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState({}, '', url.toString());
    } catch (e) {}

    // Update active button state in header
    document.querySelectorAll('.aqn-lang a').forEach(a => {
      const isCsBtn = a.textContent.trim().toUpperCase() === 'CS';
      const shouldBeOn = (lang === 'cs' && isCsBtn) || (lang === 'en' && !isCsBtn);
      a.classList.toggle('on', shouldBeOn);
      if (shouldBeOn) {
        a.setAttribute('aria-current', 'true');
      } else {
        a.removeAttribute('aria-current');
      }
    });

    const c = CHROME[lang];
    const d = DICTS[slug] && DICTS[slug][lang];
    if (!c || !d) return;

    // 1. Title & Meta
    if (d.metaTitle) document.title = d.metaTitle;
    if (d.metaDesc) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', d.metaDesc);
    }

    // 2. Navigation Header & Drawer
    const navOfferBtn = document.querySelector('.aqn-links .aqn-menu:first-child .aqn-trigger');
    if (navOfferBtn) navOfferBtn.childNodes[0].textContent = c.navOffer + ' ';
    const navSectorBtn = document.querySelector('.aqn-links .aqn-menu:nth-child(2) .aqn-trigger');
    if (navSectorBtn) navSectorBtn.childNodes[0].textContent = c.navSectors + ' ';

    document.querySelectorAll('.aqn-all[href*="nabidka"], .aqn-all[href*="services"]').forEach(a => {
      a.textContent = c.navAllOffers;
      a.href = lang === 'en' ? '/services' : '/nabidka';
    });

    document.querySelectorAll('.aqn-all[href*="obory"], .aqn-all[href*="industries"]').forEach(a => {
      a.textContent = c.navAllSectors;
      a.href = lang === 'en' ? '/industries' : '/obory';
    });

    document.querySelectorAll('.aqn-link[href*="case-studies"], .aqn-mlink[href*="case-studies"]').forEach(a => a.textContent = c.navCases);
    document.querySelectorAll('.aqn-link[href*="careers"], .aqn-mlink[href*="careers"]').forEach(a => a.textContent = c.navCareers);
    document.querySelectorAll('.aqn-cta').forEach(a => a.textContent = c.navCta);

    // Breadcrumbs
    const crumbs = document.querySelector('.crumbs');
    if (crumbs) {
      const firstA = crumbs.querySelector('a');
      if (firstA) firstA.textContent = c.crumbRoot;
      if (d.crumbCurrent) crumbs.childNodes[crumbs.childNodes.length - 1].textContent = d.crumbCurrent;
    }

    // 3. Hero Section
    const badgeEl = document.querySelector('.lbl');
    if (badgeEl && d.heroBadge) {
      const dot = badgeEl.querySelector('i');
      badgeEl.innerHTML = '';
      if (dot) badgeEl.appendChild(dot);
      badgeEl.appendChild(document.createTextNode(' ' + d.heroBadge.replace(/^[•\s\w]+·\s*/, '')));
    }

    const h1 = document.querySelector('.hero h1');
    if (h1 && d.heroTitle) h1.textContent = d.heroTitle;
    const lead = document.querySelector('.hero .lead');
    if (lead && d.heroLead) lead.innerHTML = d.heroLead;

    const callBtn = document.querySelector('.hero .ctas a[href*="#"]');
    if (callBtn && d.heroCtaCall) callBtn.textContent = d.heroCtaCall;
    const demoBtn = document.querySelector('.hero .ctas a[href*="/demo/"]');
    if (demoBtn && d.heroCtaDemo) demoBtn.textContent = d.heroCtaDemo;

    const checkSpans = document.querySelectorAll('.hero .checks span');
    if (checkSpans.length >= 3 && d.check1) {
      checkSpans[0].textContent = d.check1;
      checkSpans[1].textContent = d.check2;
      checkSpans[2].textContent = d.check3;
      if (checkSpans[3] && d.check4) checkSpans[3].textContent = d.check4;
    }

    // 4. Live Terminal
    const termHeadSpan = document.querySelector('.term-h span:last-child');
    if (termHeadSpan && d.termTitle) termHeadSpan.textContent = d.termTitle;
    const termFoot = document.querySelector('.term-f');
    if (termFoot && d.termFoot) {
      const dot = termFoot.querySelector('.dot');
      termFoot.innerHTML = '';
      if (dot) termFoot.appendChild(dot);
      termFoot.appendChild(document.createTextNode(' ' + d.termFoot));
    }
    setupTerminal(slug, lang);

    // 5. Facts / Metrics Grid
    const factEls = document.querySelectorAll('.facts .fact');
    if (factEls.length >= 4) {
      if (d.fact1Val) factEls[0].querySelector('b').textContent = d.fact1Val;
      if (d.fact1Desc) factEls[0].querySelector('span').textContent = d.fact1Desc;
      if (d.fact2Val) factEls[1].querySelector('b').textContent = d.fact2Val;
      if (d.fact2Desc) factEls[1].querySelector('span').textContent = d.fact2Desc;
      if (d.fact3Val) factEls[2].querySelector('b').textContent = d.fact3Val;
      if (d.fact3Desc) factEls[2].querySelector('span').textContent = d.fact3Desc;
      if (d.fact4Val) factEls[3].querySelector('b').textContent = d.fact4Val;
      if (d.fact4Desc) factEls[3].querySelector('span').textContent = d.fact4Desc;
    }

    // 6. Section 01: Baseline / Challenges
    const sec1 = document.querySelector('#situace, main section:nth-of-type(1)');
    if (sec1 && d.sec1Eye) {
      const eye = sec1.querySelector('.sec-h .eyebrow');
      if (eye) eye.textContent = d.sec1Eye;
      const h2 = sec1.querySelector('.sec-h h2');
      if (h2 && d.sec1Title) h2.textContent = d.sec1Title;
      const sub = sec1.querySelector('.sec-h .sub');
      if (sub && d.sec1Sub) sub.textContent = d.sec1Sub;

      const situCards = sec1.querySelectorAll('.situ > div');
      if (situCards.length >= 3) {
        if (d.sec1BeforeT) situCards[0].querySelector('h3').textContent = d.sec1BeforeT;
        if (d.sec1BeforeList) {
          const lis = situCards[0].querySelectorAll('li');
          lis.forEach((li, i) => { if (d.sec1BeforeList[i]) li.textContent = d.sec1BeforeList[i]; });
        }
        if (d.sec1GoalT) situCards[1].querySelector('h3').textContent = d.sec1GoalT;
        if (d.sec1GoalList) {
          const lis = situCards[1].querySelectorAll('li');
          lis.forEach((li, i) => { if (d.sec1GoalList[i]) li.textContent = d.sec1GoalList[i]; });
        }
        if (d.sec1ResultT) situCards[2].querySelector('h3').textContent = d.sec1ResultT;
        if (d.sec1ResultDesc) {
          const p = situCards[2].querySelector('p');
          if (p) p.textContent = d.sec1ResultDesc;
        }
      }
    }

    // 7. Section 02: Core Modules & Architecture
    const sec2 = document.querySelector('#jak, main section:nth-of-type(2)');
    if (sec2 && d.sec2Eye) {
      const eye = sec2.querySelector('.sec-h .eyebrow');
      if (eye) eye.textContent = d.sec2Eye;
      const h2 = sec2.querySelector('.sec-h h2');
      if (h2 && d.sec2Title) h2.textContent = d.sec2Title;
      const sub = sec2.querySelector('.sec-h .sub');
      if (sub && d.sec2Sub) sub.textContent = d.sec2Sub;

      const modCards = sec2.querySelectorAll('.mods .mod');
      if (modCards.length >= 3) {
        if (d.mod1Eye) modCards[0].querySelector('.eyebrow, .idx').textContent = d.mod1Eye;
        if (d.mod1Title) modCards[0].querySelector('h3').textContent = d.mod1Title;
        if (d.mod1Desc) modCards[0].querySelector('p').textContent = d.mod1Desc;
        if (d.mod1List) {
          const lis = modCards[0].querySelectorAll('li');
          lis.forEach((li, i) => { if (d.mod1List[i]) li.textContent = d.mod1List[i]; });
        }

        if (d.mod2Eye) modCards[1].querySelector('.eyebrow, .idx').textContent = d.mod2Eye;
        if (d.mod2Title) modCards[1].querySelector('h3').textContent = d.mod2Title;
        if (d.mod2Desc) modCards[1].querySelector('p').textContent = d.mod2Desc;
        if (d.mod2List) {
          const lis = modCards[1].querySelectorAll('li');
          lis.forEach((li, i) => { if (d.mod2List[i]) li.textContent = d.mod2List[i]; });
        }

        if (d.mod3Eye) modCards[2].querySelector('.eyebrow, .idx').textContent = d.mod3Eye;
        if (d.mod3Title) modCards[2].querySelector('h3').textContent = d.mod3Title;
        if (d.mod3Desc) modCards[2].querySelector('p').textContent = d.mod3Desc;
        if (d.mod3List) {
          const lis = modCards[2].querySelectorAll('li');
          lis.forEach((li, i) => { if (d.mod3List[i]) li.textContent = d.mod3List[i]; });
        }

        if (modCards[3] && d.mod4Eye) {
          modCards[3].querySelector('.eyebrow, .idx').textContent = d.mod4Eye;
          if (d.mod4Title) modCards[3].querySelector('h3').textContent = d.mod4Title;
          if (d.mod4Desc) modCards[3].querySelector('p').textContent = d.mod4Desc;
          if (d.mod4List) {
            const lis = modCards[3].querySelectorAll('li');
            lis.forEach((li, i) => { if (d.mod4List[i]) li.textContent = d.mod4List[i]; });
          }
        }
      }
    }

    // 8. Section 03: Flow & Feat Grid (if present)
    const secFlow = document.querySelector('#vse, main section:nth-of-type(3)');
    if (secFlow && d.sec3Eye) {
      const eye = secFlow.querySelector('.sec-h .eyebrow');
      if (eye) eye.textContent = d.sec3Eye;
      const h2 = secFlow.querySelector('.sec-h h2');
      if (h2 && d.sec3Title) h2.textContent = d.sec3Title;
      const sub = secFlow.querySelector('.sec-h .sub');
      if (sub && d.sec3Sub) sub.textContent = d.sec3Sub;

      if (d.flowSteps) {
        const steps = secFlow.querySelectorAll('.flow > div');
        steps.forEach((step, i) => {
          if (d.flowSteps[i]) {
            const t = step.querySelector('.t');
            if (t) t.textContent = d.flowSteps[i].t;
            const b = step.querySelector('b');
            if (b) b.textContent = d.flowSteps[i].b;
            const p = step.querySelector('p');
            if (p) p.textContent = d.flowSteps[i].p;
          }
        });
      }
    }

    // 9. Section 04: Current Status & Running processes (if present)
    const secStav = document.querySelector('#stav');
    if (secStav && d.sec4Eye) {
      const eye = secStav.querySelector('.sec-h .eyebrow');
      if (eye) eye.textContent = d.sec4Eye;
      const h2 = secStav.querySelector('.sec-h h2');
      if (h2 && d.sec4Title) h2.textContent = d.sec4Title;
      const sub = secStav.querySelector('.sec-h .sub');
      if (sub && d.sec4Sub) sub.textContent = d.sec4Sub;

      if (d.facts) {
        const factBoxes = secStav.querySelectorAll('.facts .fact');
        factBoxes.forEach((f, i) => {
          if (d.facts[i]) {
            f.querySelector('b').textContent = d.facts[i].b;
            f.querySelector('span').textContent = d.facts[i].s;
          }
        });
      }

      if (d.procs) {
        const procBoxes = secStav.querySelectorAll('.procs .proc');
        procBoxes.forEach((p, i) => {
          if (d.procs[i]) {
            p.querySelector('b').textContent = d.procs[i].b;
            p.querySelector('span').textContent = d.procs[i].s;
            const em = p.querySelector('em.tag');
            if (em) em.textContent = d.procs[i].tag;
          }
        });
      }
    }

    // 10. Booking Form & Side Card
    const formSec = document.querySelector('.form-side')?.closest('section') || document.querySelector('#audit, #hovor')?.closest('section');
    if (formSec) {
      if (d.formSecEye) {
        const eye = formSec.querySelector('.sec-h .eyebrow');
        if (eye) eye.textContent = d.formSecEye;
      }
      if (d.formSecTitle) {
        const h2 = formSec.querySelector('.sec-h h2');
        if (h2) h2.textContent = d.formSecTitle;
      }
      if (d.formSecSub) {
        const sub = formSec.querySelector('.sec-h .sub');
        if (sub) sub.textContent = d.formSecSub;
      }

      const timeSpan = formSec.querySelector('.aqx-time');
      if (timeSpan) timeSpan.textContent = c.formTime;

      // Update question legends and options
      const legends = formSec.querySelectorAll('.aqx-q legend');
      if (legends.length >= 3) {
        if (d.formNeedQ) legends[0].childNodes[0].textContent = d.formNeedQ + ' ';
        if (d.formSizeQ) legends[1].childNodes[0].textContent = d.formSizeQ;
        if (c.formWhenQ) legends[2].childNodes[0].textContent = c.formWhenQ;
      }

      const q1Opts = formSec.querySelectorAll('.aqx-q:nth-of-type(1) .aqx-opt');
      if (d.formNeeds) {
        q1Opts.forEach((opt, i) => {
          if (d.formNeeds[i]) {
            opt.querySelector('input').value = d.formNeeds[i];
            opt.querySelector('span').textContent = d.formNeeds[i];
          }
        });
      }

      const q2Opts = formSec.querySelectorAll('.aqx-q:nth-of-type(2) .aqx-opt');
      if (d.formSizes) {
        q2Opts.forEach((opt, i) => {
          if (d.formSizes[i]) {
            opt.querySelector('input').value = d.formSizes[i];
            opt.querySelector('span').textContent = d.formSizes[i];
          }
        });
      }

      const q3Opts = formSec.querySelectorAll('.aqx-q:nth-of-type(3) .aqx-opt');
      if (c.formWhenOpts) {
        q3Opts.forEach((opt, i) => {
          if (c.formWhenOpts[i]) {
            opt.querySelector('input').value = c.formWhenOpts[i];
            opt.querySelector('span').textContent = c.formWhenOpts[i];
          }
        });
      }

      const fields = formSec.querySelectorAll('.aqx-f');
      if (fields.length >= 3) {
        fields[0].querySelector('span').textContent = c.formName;
        fields[1].querySelector('span').textContent = c.formEmail;
        fields[2].querySelector('span').innerHTML = c.formPhone.replace(/\((.*?)\)/, '<small>($1)</small>');
      }

      const submitBtn = formSec.querySelector('.aqx-btn');
      if (submitBtn && !submitBtn.disabled) submitBtn.textContent = c.formBtn;

      const note = formSec.querySelector('.aqx-note');
      if (note) {
        note.innerHTML = `${c.formConsent} <a href="/privacy">${c.formPrivacy}</a>`;
      }

      // Side Card
      const aside = formSec.querySelector('.side-card');
      if (aside) {
        if (d.sideCardTitle) {
          const titleEl = aside.querySelector('b');
          if (titleEl) titleEl.textContent = d.sideCardTitle;
        }
        if (d.sideCardSteps) {
          const spans = aside.querySelectorAll('span');
          spans.forEach((sp, i) => {
            if (d.sideCardSteps[i]) sp.textContent = d.sideCardSteps[i];
          });
        } else {
          const eye = aside.querySelector('.eyebrow');
          if (eye) eye.textContent = c.sideEyebrow;
          const spans = aside.querySelectorAll('span:not(.eyebrow)');
          if (spans.length >= 4) {
            spans[0].innerHTML = `<b>${lang === 'en' ? 'Live demo walkthrough' : 'Ukážeme plnou verzi'}</b> ${lang === 'en' ? 'tailored to your bottlenecks.' : 'nad tím, co vás pálí nejvíc.'}`;
            spans[1].innerHTML = `<b>${lang === 'en' ? 'We calculate' : 'Spočítáme'}</b>, ${lang === 'en' ? 'how much margin is leaking in your operations.' : 'kolik vám dnes uniká na jednom vašem projektu.'}`;
            spans[2].innerHTML = `<b>${lang === 'en' ? 'Honest assessment' : 'Řekneme na rovinu'}</b>, ${lang === 'en' ? 'whether AI engineering makes financial sense.' : 'jestli to pro vás má smysl.'}`;
            spans[3].textContent = c.sideNote;
          }
        }
      }
    }

    // 11. FAQ Section
    const faqSec = document.querySelector('.faq')?.closest('section') || document.querySelector('.faq-grid')?.closest('section');
    if (faqSec) {
      const eye = faqSec.querySelector('.sec-h .eyebrow');
      if (eye) eye.textContent = d.sec5Eye || c.faqEye;
      const h2 = faqSec.querySelector('.sec-h h2');
      if (h2) h2.textContent = d.sec5Title || c.faqTitle;

      if (d.faqItems) {
        const details = faqSec.querySelectorAll('.faq details');
        details.forEach((det, i) => {
          if (d.faqItems[i]) {
            const sum = det.querySelector('summary');
            if (sum) sum.textContent = d.faqItems[i].q;
            const p = det.querySelector('p');
            if (p) p.textContent = d.faqItems[i].a;
          }
        });
      }
    }

    // 12. Final CTA Section
    const finalSec = document.querySelector('.final')?.closest('section') || document.querySelector('main section:last-of-type');
    if (finalSec) {
      const eye = finalSec.querySelector('.eyebrow, .lbl');
      if (eye && (d.finalEye || c.nextEye)) {
        const dot = eye.querySelector('i');
        eye.innerHTML = '';
        if (dot) eye.appendChild(dot);
        eye.appendChild(document.createTextNode(' ' + (d.finalEye || c.nextEye)));
      }
      const h2 = finalSec.querySelector('h2');
      if (h2 && d.finalTitle) h2.textContent = d.finalTitle;
      const sub = finalSec.querySelector('.sub');
      if (sub && d.finalSub) sub.textContent = d.finalSub;
      const ctaCall = finalSec.querySelector('.ctas a[href*="#"], a.btn[href*="#"]');
      if (ctaCall && (d.finalCta || d.heroCtaCall)) ctaCall.textContent = d.finalCta || d.heroCtaCall;
      const ctaDemo = finalSec.querySelector('.ctas a[href*="/demo/"], a.btn[href*="/demo/"]');
      if (ctaDemo && d.heroCtaDemo) ctaDemo.textContent = d.heroCtaDemo;
    }

    // 13. Sticky Mobile CTA
    const stickyDemo = document.querySelector('.sticky-cta a[href*="/demo/"]');
    if (stickyDemo) stickyDemo.textContent = c.stickyDemo;
    const stickyCall = document.querySelector('.sticky-cta a[href*="#"]');
    if (stickyCall) stickyCall.textContent = c.stickyCall;

    // 14. Footer
    const foot = document.querySelector('.aqf');
    if (foot) {
      const madeIn = foot.querySelector('.aqf-id span:nth-child(2)');
      if (madeIn) madeIn.textContent = c.footMadeIn;
      const tag = foot.querySelector('.aqf-tag');
      if (tag) tag.textContent = c.footTag;
      const portal = foot.querySelector('.aqf-portal');
      if (portal) portal.textContent = c.footPortal;
      const priv = foot.querySelector('a[href*="privacy"]');
      if (priv) priv.textContent = c.footPrivacy;
      const terms = foot.querySelector('a[href*="terms"]');
      if (terms) terms.textContent = c.footTerms;
      const home = foot.querySelector('a[href="/"]');
      if (home) home.textContent = c.footHome;
      const cases = foot.querySelector('a[href="/case-studies"]');
      if (cases) cases.textContent = c.footCases;
      const cta = foot.querySelector('.aqf-cta');
      if (cta) cta.textContent = c.navCta;
    }
  }

  // Intercept click on navigation language switchers
  function initLangLinks() {
    document.addEventListener('click', function(e) {
      const target = e.target.closest('.aqn-lang a');
      if (!target) return;
      e.preventDefault();
      const isCs = target.textContent.trim().toUpperCase() === 'CS';
      const newLang = isCs ? 'cs' : 'en';
      applyLanguage(newLang);
    });
  }

  window.AerisQ_i18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang),
    init: function() {
      initLangLinks();
      applyLanguage(currentLang);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.AerisQ_i18n.init());
  } else {
    window.AerisQ_i18n.init();
  }
})();
