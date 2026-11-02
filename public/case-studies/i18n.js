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
          { q: 'Where is our data stored?', a: 'Within the European Union in encrypted private infrastructure. Both source code and business data belong to you from day one.' },
          { q: 'How much does it cost?', a: 'Investment depends on scope and integration depth. We provide an exact transparent estimate by the end of our initial 30-minute discovery call.' }
        ],
        finalTitle: 'Want to see where your margins are leaking today?',
        finalSub: 'Thirty minutes, your operational numbers, one clear ROI calculation. Walk away knowing exactly where to start.'
      }
    },

    ecommerce: {
      cs: {
        metaTitle: 'Ukázkové řešení: systém pro e-shop & logistiku — AerisQ',
        metaDesc: 'Příprava na sezónu — automatická tvorba produktů i studiových fotek, expedice přes Balíkobot, bezobslužná fakturace přes API a AI zákaznická podpora.',
        crumbCurrent: 'Systém pro e-shop & logistiku',
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & RETAIL',
        heroTitle: 'Jak e-shop připravit na vánoční nápor bez brigádníků a zbytečných chyb.',
        heroLead: 'Ukázka 4 procesů, které umíme e-shopu nasadit před hlavní sezónou: pipeline pro produkty i studiové čištění fotek, automatizace expedice a sledování zásilek (napojení e-shopu na Balíkobot a dopravce bez ručního přepisování adres), automatické doklady a párování plateb přes API a AI zákaznická podpora s vyhodnocením hovorů. Data v ukázce jsou smyšlená.',
        heroCtaCall: 'Rezervovat audit →',
        heroCtaDemo: 'Prohlédnout živou ukázku rozhraní →',
        check1: '✓ Ukázka na smyšlených datech',
        check2: '✓ Nasazení po modulech',
        check3: '✓ Shoptet ↔ Balíkobot ↔ Dopravci',
        check4: '✓ Méně ruční rutiny a chyb',
        termTitle: 'aerisq@eshop-engine · ukázka',
        termFoot: 'Ukázková data · simulace provozu',
        termTabs: ['Katalog & AI Studio', 'Expedice & Balíkobot', 'Call centrum & AI'],
        termLogs: {
          'Katalog & AI Studio': [
            ['09:15', 'FEED', 'import 48 položek od dodavatele NordSport', 'ok'],
            ['09:16', 'AI COPY', 'vygenerovány prodejní texty a parametry dle zadání', 'w'],
            ['09:17', 'AI STUDIO', 'vyčištěná pozadí fotek + studiové stíny a promo formáty', 'ok'],
            ['09:18', 'PUBLIKOVÁNO', '48 produktů odesláno do e-shopu (1-click schváleno)', 'ok']
          ],
          'Expedice & Balíkobot': [
            ['08:15', 'OBJEDNÁVKY', 'převzato 64 nových objednávek z e-shopu', 'ok'],
            ['08:16', 'BALÍKOBOT', 'vygenerovány štítky DPD, Zásilkovna a GLS bez ručního přepisu', 'ok'],
            ['11:35', 'SVOZ & TRACKING', 'balíky předány kurýrům · odeslán tracking zákazníkům', 'ok'],
            ['14:20', 'WATCHDOG', 'zjištěn zásek zásilky ZAS-8942 na depu · odeslána notifikace', 'w'],
            ['15:10', 'VRATKA HUB', 'přijata vratka s fotodokumentací · automatický dobropis', 'ok']
          ],
          'Call centrum & AI': [
            ['11:05', 'HOVOR', 'délka 01:42 · nahrávka uložena do EU cloudu', 'w'],
            ['11:06', 'PŘEPIS', 'přepis řeči · téma: „Změna doručovací adresy v objednávce“', 'ok'],
            ['11:06', 'VYHODNOCENÍ', 'AI debrief pro volače za 3,8 s · zápis do CRM hotov', 'ok'],
            ['11:07', 'DASHBOARD', 'agregováno do manažerského reportu pro vedení', 'ok']
          ]
        },
        sec1Eye: 'Typická výchozí situace',
        sec1Title: 'Rostoucí katalog, blížící se Black Friday a desítky hodin ztracených v manuální rutině.',
        sec1Sub: 'Typický český e-shop s tisíci položkami před hlavní sezónou: hrozí kolaps zákaznické podpory, zalistování zboží z dodavatelských feedů trvá dlouho, balíky se dopravcům předávají se zpožděním a faktury i platby se klikají ručně.',
        sec1BeforeT: 'Jak to dnes často funguje',
        sec1BeforeList: [
          'zdlouhavé zalistování: dodavatelská data se ručně přepisují do e-shopu a fotky se hodiny ořezávají',
          'chyby v expedici: ruční přepisování adres do systémů dopravců a zpoždění při předávání svozům',
          'nevyzvednuté balíky: nikdo nehlídá zásilky zaseknuté na depu dopravce, dokud se nevrátí zpět',
          'manuální fakturace: operátoři denně hodiny ručně vystavují faktury a dohledávají nespárované platby',
          'spory o stav vratek: chybí fotodokumentace vráceného zboží, dohady o poškození při přepravě',
          'přetížená zákaznická linka: operátoři zahlcení stejnými dotazy na stav doručení a výměnu velikostí'
        ],
        sec1GoalT: 'Co e-shopy obvykle chtějí',
        sec1GoalList: [
          'zvládnout Black Friday a Vánoce se stávajícím týmem bez dočasných brigádníků',
          'propojit e-shop na expediční nástroje (Balíkobot, DPD, Zásilkovna) bez ručního přepisování údajů',
          'proaktivní hlídání záseků v doručení a online portál pro rychlou evidenci vratek',
          'pipeline, která z dodavatelských feedů automaticky připraví texty, parametry i čisté studiové fotky',
          'automatické vystavování dokladů a párování plateb přes fakturační API a banku v reálném čase',
          'AI zákaznickou podporu na webu a rychlé vyhodnocení hovorů z call centra přímo do CRM'
        ],
        sec1ResultT: 'Co navrhujeme',
        sec1ResultDesc: 'Automatizační a AI vrstva napojená na e-shop, Balíkobot / dopravce (DPD, Zásilkovna, GLS), fakturační API a banku. Nasazuje se po modulech, nejdřív to, co vás před sezónou pálí nejvíc. Konkrétní napojení na vaše systémy ověříme na prvním hovoru.',
        sec2Eye: 'Jak to řešíme',
        sec2Title: 'Čtyři moduly, čistý tok. Od importu produktů po spokojeného zákazníka.',
        sec2Sub: 'Místo desítek hodin ručního klikání a neustálého přeposílání tabulek běží celá provozní rutina v automatizované pipeline.',
        mod1Eye: '01 · Katalog & AI Studio',
        mod1Title: 'Produkty i čisté studiové vizuály z dodavatelských podkladů',
        mod1Desc: 'Automatizovaná pipeline vezme feed nebo data od dodavatele, podle zadání vygeneruje čtivé prodejní texty, SEO strukturovaná data a pomocí AI automaticky vyčistí produktové fotografie na čisté studiové pozadí se stíny a parametry.',
        mod1List: [
          'generování popisků a parametrů v jednotném tónu e-shopu',
          'AI čištění pozadí na studiovou bílou s realistickými stíny',
          'automatická tvorba promo formátů s parametry pro sociální sítě',
          'hromadné 1-click schválení a okamžitý export do Shoptetu / e-shopu'
        ],
        mod2Eye: '02 · Expedice, Dopravci & Sledování (Balíkobot)',
        mod2Title: 'Blesková expedice bez chyb v adresách a hlídání doručení',
        mod2Desc: 'Kompletní automatizace předávání balíků dopravcům. Propojení objednávek ze Shoptetu přes Balíkobot nebo přímá API dopravců (DPD, Zásilkovna, GLS). Tisk štítků na jedno pípnutí čtečky, watchdog hlídající zpožděné balíky na depech a online vratkový hub s fotodokumentací poškození.',
        mod2List: [
          'tisk přepravních štítků DPD, Zásilkovna i GLS na jedno pípnutí bez ručního přepisování',
          'automatické předání sledovacího čísla do e-shopu a okamžitá SMS/e-mail notifikace zákazníkovi',
          'Delivery Watchdog: proaktivní detekce balíků zaseknutých na depu před naštváním zákazníka',
          'online vratkový hub s fotodokumentací rozbalení balíku a okamžitým zápočtem',
          'podpora pro vlastní balicí stoly, dropshipping i externí 3PL fulfillment přes API'
        ],
        mod3Eye: '03 · Automatizace fakturace & plateb (Zero-touch finance)',
        mod3Title: 'Okamžité vystavení dokladů a automatické párování plateb',
        mod3Desc: 'Nenahrazujeme váš osvědčený účetní software (Fakturoid, iDoklad, Pohoda), ale propojujeme ho přes API se skladem a bankou. Faktury se vystavují automaticky vteřinu po expedici balíku a bankovní platby se párují v reálném čase i při překlepu ve variabilním symbolu.',
        mod3List: [
          'automatické vystavení daňového dokladu ve Fakturoidu / iDokladu při zabalení balíku',
          'inteligentní párování plateb s bankovním API (i při chybějícím variabilním symbolu dle shody částky a jména)',
          'automatické vystavování dobropisů při schválení vratky bez nutnosti zásahu účetní',
          'konec ručního přepisování a dohledávání plateb v bankovním výpisu'
        ],
        mod4Eye: '04 · Zákaznická podpora & Voice AI debrief',
        mod4Title: 'AI asistent na webu a okamžité shrnutí hovorů do CRM',
        mod4Desc: 'AI asistent na webu řeší 24/7 nejčastější dotazy na trasování balíků, dostupnost a doporučení velikostí. Na zákaznické lince proběhne po každém hovoru do 3 vteřin automatický přepis a strukturovaný debrief přes Whisper, který uloží 3 klíčové body přímo do poznámky v CRM / Shoptetu.',
        mod4List: [
          '24/7 webový asistent s živým napojením na stav objednávek a dopravce',
          'automatický přepis hovorů a strukturované 3-bodové shrnutí do 3 vteřin',
          'zápis do poznámky v Shoptetu / CRM bez nutnosti ručního datlování operátora',
          'detekce nespokojenosti a eskalace problematických zásilek vedoucímu podpory'
        ],
        sec3Eye: 'Cesta zboží a dokladů',
        sec3Title: 'Od naskladnění z feedu přes Balíkobot po bezstarostné doručení zákazníkovi.',
        sec3Sub: 'Žádné prodlevy při zalistování, žádné ruční vypisování štítků a žádné ztracené zásilky.',
        flowSteps: [
          { t: '01 · Import & AI Copy', b: 'Zalistování z feedu', p: 'Z dodavatelských dat vzniknou během minuty prodejní texty, strukturované parametry i SEO data.' },
          { t: '02 · AI Studio Vizuál', b: 'Čisté fotky & stíny', p: 'Automatické vyčištění pozadí na studiovou bílou, měkký stín a promo šablony pro sítě.' },
          { t: '03 · Expedice & Balíkobot', b: 'Štítky na 1 klik', p: 'Pípnutí čárového kódu objednávky okamžitě vytiskne správný štítek DPD / Zásilkovny.' },
          { t: '04 · Faktura & Hlídání', b: 'Watchdog & Auto-účetnictví', p: 'Okamžitá faktura přes API, párování plateb a watchdog proaktivně hlídající záseky na depech.' }
        ],
        sec4Eye: 'Co ukázka obsahuje',
        sec4Title: 'Čtyři procesy, které si můžete proklikat v ukázce.',
        sec4Sub: 'Hodnoty níže jsou cíle, se kterými do nasazení jdeme, ne naměřené výsledky. Skutečná čísla zveřejníme po prvním pilotu.',
        facts: [
          { b: '≈ 0 min', s: 'cíl: ruční klikání faktur a párování plateb' },
          { b: '2 min', s: 'cíl: zalistování produktu včetně textů a fotek' },
          { b: '1 kanál', s: 'e-shop, expedice, Balíkobot i vratky na jednom místě' },
          { b: '3 s', s: 'cíl: shrnutí hovoru zapsané do CRM' }
        ],
        procs: [
          { b: 'AI katalog & studiové čištění fotek', s: 'z feedu dodavatele tvoří prodejní texty, parametry i studiové fotky', tag: 'V UKÁZCE' },
          { b: 'Expedice & Balíkobot integrace', s: 'tisk štítků DPD/Zásilkovna, sledování zásilek a vratkový hub', tag: 'V UKÁZCE' },
          { b: 'Automatizace fakturace a banky', s: 'okamžité doklady přes API a automatické tolerantní párování plateb', tag: 'V UKÁZCE' },
          { b: 'AI podpora & debrief hovorů', s: 'webový asistent 24/7 a rychlý rozbor hovorů do CRM', tag: 'V UKÁZCE' }
        ],
        formSecEye: 'Příprava na Black Friday & Vánoce',
        formSecTitle: 'Chcete před sezónou odbourat manuální rutinu a chyby v expedici?',
        formSecSub: 'Tři klepnutí a kontakt, hned potom si vyberete termín hovoru. Na něm projdeme, kde v provozu ztrácíte nejvíc času.',
        sideCardTitle: 'Jak audit probíhá:',
        sideCardSteps: [
          '1. Projdeme vaše současné toky (produkty, expedice, faktury, podpora).',
          '2. Ukážeme architekturu a přesná místa, kde se automatizace vyplatí.',
          '3. Řekneme na rovinu, co dává smysl nasadit ještě před sezónou a co počká.',
          'Cena auditu se při zahájení realizace 100% odečítá z ceny projektu.'
        ],
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Produkty a fotky do e-shopu', 'Expedice, Balíkobot a sledování', 'Automatizace fakturace a plateb', 'Zákaznická podpora a hovory'],
        formSizeQ: 'Kolik máte objednávek měsíčně?',
        formSizes: ['Do 500', '500–2 500', 'Víc než 2 500'],
        faqItems: [
          { q: 'Stihne se systém nasadit ještě před Black Friday a vánoční špičkou?', a: 'Ano, proto stavíme modulárně. Nemusíte nasazovat vše najednou — nejčastěji před sezónou prioritně spouštíme katalogovou pipeline se studiovým čištěním fotek a expediční můstek (Balíkobot / dopravci) s AI podporou, což jsou úzká hrdla, která pálí nejvíce.' },
          { q: 'Musíme mít vlastní fyzický sklad, nebo systém funguje i bez něj?', a: 'Vlastní sklad mít nemusíte. AerisQ je od základu připraven na všechny 3 modely e-commerce logistiky: 3PL Fulfillment (externí partner přes REST API), dropshipping ze skladů dodavatelů i vlastní sklad či balicí stůl s Balíkobotem.' },
          { q: 'Na jaké e-shopové platformy a ERP dokážete systém napojit?', a: 'Napojujeme se na běžné e-shopové platformy (Shoptet, WooCommerce, Shopify, custom řešení), expediční nástroje (Balíkobot, DPD, Zásilkovna, GLS), české účetní systémy (Fakturoid, iDoklad, Pohoda, Money S3) i bankovní API. Konkrétní napojení u vás ověříme na úvodním hovoru.' },
          { q: 'Jak funguje AI čištění a úprava produktových fotografií?', a: 'Pipeline vezme fotku z dodavatelského feedu nebo skladu, automaticky vyčistí rušivé či nekvalitní pozadí na čisté bílé nebo neutrální studiové pozadí, dopočítá realistický měkký stín a připraví webové formáty (WebP/AVIF) pro e-shop i promo šablony pro sítě.' },
          { q: 'Nahrazujete stávající fakturační a účetní software (Fakturoid, iDoklad, Pohoda)?', a: 'Nenahrazujeme a ani to nedoporučujeme — daňovou a legislativní stránku je nejbezpečnější nechat prověřenému účetnímu softwaru. My nad něj stavíme automatizační vrstvu přes API: okamžité vystavení faktury při expedici a inteligentní párování plateb s bankou bez ručního klikání.' },
          { q: 'Jak je zajištěno soukromí a bezpečnost u přepisu hovorů na call centru?', a: 'Všechny hovory jsou zpracovávány v zabezpečeném evropském cloudu v souladu s GDPR. Přepis řeší privátní modely bez sdílení dat třetím stranám a nahrávky jsou archivovány dle vámi nastavených retenčních pravidel.' }
        ],
        finalEye: 'Začněte včas',
        finalTitle: 'Neztrácejte v hlavní sezóně čas ručním přepisem a dohady se skladem.',
        finalSub: 'Domluvte si 30minutový úvodní hovor. Projdeme váš provoz a ukážeme konkrétní čísla pro váš e-shop.',
        finalCta: 'Rezervovat úvodní hovor →'
      },
      en: {
        metaTitle: 'Solution Blueprint: Automation System for E-Commerce & Logistics — AerisQ',
        metaDesc: 'Peak season preparation — AI catalog onboarding and studio photo cleanup, Balíkobot courier dispatch, zero-touch invoicing via API, and AI support.',
        crumbCurrent: 'E-Commerce & Logistics System',
        heroBadge: 'E-COMMERCE & RETAIL · SOLUTION BLUEPRINT',
        heroTitle: 'How to prepare an e-commerce store for peak holiday rush without temp hires or errors.',
        heroLead: 'A blueprint of four automations we can deploy for an online store ahead of peak season: product onboarding with AI studio photo cleanup, courier dispatch and proactive tracking (connecting the store to Balíkobot and couriers without manual address typing), automated invoicing and payment matching via APIs, and AI customer support with call summaries. The demo runs on fictional data.',
        heroCtaCall: 'Book Discovery Audit →',
        heroCtaDemo: 'Explore Live Solution Preview →',
        check1: '✓ Demo on fictional data',
        check2: '✓ Rolled out module by module',
        check3: '✓ Shoptet ↔ Balíkobot ↔ Couriers',
        check4: '✓ Less manual routine & errors',
        termTitle: 'aerisq@eshop-engine · demo',
        termFoot: 'Sample data · simulated operations',
        termTabs: ['Catalog & AI Studio', 'Dispatch & Balíkobot', 'Call Center & AI'],
        termLogs: {
          'Catalog & AI Studio': [
            ['09:15', 'FEED', 'supplier feed ingested · 48 new items from NordSport', 'ok'],
            ['09:16', 'AI COPY', 'sales copy, SEO attributes & technical specifications generated', 'w'],
            ['09:17', 'AI STUDIO', 'studio backdrops cleaned · realistic drop shadows rendered', 'ok'],
            ['09:18', 'PUBLISHED', '48 SKUs pushed live to store (1-click batch approval)', 'ok']
          ],
          'Dispatch & Balíkobot': [
            ['08:15', 'ORDERS', '64 new orders ingested from storefront', 'ok'],
            ['08:16', 'BALÍKOBOT', 'DPD, Packeta & GLS shipping labels generated with zero typing', 'ok'],
            ['11:35', 'DISPATCH', 'packages transferred to courier · tracking links sent to customers', 'ok'],
            ['14:20', 'WATCHDOG', 'carrier delay detected on parcel ZAS-8942 · proactive alert fired', 'w'],
            ['15:10', 'RETURNS HUB', 'returned parcel photo-inspected · automated credit memo issued', 'ok']
          ],
          'Call Center & AI': [
            ['11:05', 'CALL', 'inbound call 01:42 duration · recorded & encrypted in EU cloud', 'w'],
            ['11:06', 'TRANSCRIBE', 'speech-to-text · inquiry topic: "Change of delivery address"', 'ok'],
            ['11:06', 'DEBRIEF', 'AI customer debrief in 2.4s · CRM record updated automatically', 'ok'],
            ['11:07', 'DASHBOARD', 'aggregated to executive trend report for operations team', 'ok']
          ]
        },
        sec1Eye: 'Typical Starting Point',
        sec1Title: 'Expanding catalog, approaching Black Friday, and dozens of hours lost to manual routine.',
        sec1Sub: 'A typical merchant with thousands of SKUs heading into peak Q4: support overload, slow manual product onboarding, courier handoff delays, and hours spent clicking invoices and matching bank payments.',
        sec1BeforeT: 'How It Often Works Today',
        sec1BeforeList: [
          'prolonged catalog listing: supplier spreadsheets were typed into Shoptet manually and photos retouched for hours',
          'shipping errors: manual copying of delivery addresses into courier portals and delays during daily carrier pickups',
          'unclaimed packages: nobody proactively tracked stuck parcels on transit depots until they bounced back',
          'manual invoicing: operators spent hours daily generating invoices and searching for unmatched bank transfers',
          'disputes over returns: lack of unboxing photo evidence caused friction over in-transit damage claims',
          'overloaded support lines: phone agents overwhelmed with identical parcel tracking and sizing questions'
        ],
        sec1GoalT: 'What Merchants Usually Want',
        sec1GoalList: [
          'scale through Black Friday and Christmas peak volume with the existing core team without temp staff',
          'connect store directly to shipping hubs (Balíkobot, DPD, Packeta) without manual data re-entry',
          'proactively monitor transit delays and establish a streamlined return hub with photo audit',
          'automated pipeline that drafts copy, specs, and clean white studio product photos from feeds',
          'zero-touch invoice generation and bank payment matching via APIs in real time',
          '24/7 web AI support and fast call center summaries directly into CRM'
        ],
        sec1ResultT: 'What We Propose',
        sec1ResultDesc: 'An automation and AI layer connected to the storefront, courier networks via Balíkobot (DPD, Packeta, GLS), billing APIs, and bank statements. Rolled out module by module, starting with what hurts most before peak season. We confirm the integrations for your systems on the first call.',
        sec2Eye: 'Our Approach',
        sec2Title: 'Four modules, seamless flow. From supplier feed to customer doorstep.',
        sec2Sub: 'Instead of dozens of hours spent clicking and forwarding spreadsheets, the entire operational flow runs inside an automated pipeline.',
        mod1Eye: '01 · Catalog & AI Studio',
        mod1Title: 'Publish-ready products and studio photography from supplier feeds',
        mod1Desc: 'Automated pipeline ingests supplier feeds, drafts brand-aligned copywriting and structured SEO attributes, and automatically cleans product photos to studio white backgrounds with soft shadows.',
        mod1List: [
          'copywriting and structured specs generated in brand tone-of-voice',
          'AI studio photo cleanup on pure white backgrounds with realistic shadows',
          'automated generation of social promo formats with key specifications',
          'unified 1-click batch approval interface with instant Shoptet export'
        ],
        mod2Eye: '02 · Shipping, Couriers & Tracking Bridge (Balíkobot)',
        mod2Title: 'Rapid error-free dispatch and proactive delivery watchdog',
        mod2Desc: 'Complete courier dispatch automation. Direct integration of storefront orders via Balíkobot or carrier APIs (DPD, Packeta, GLS). Single-scan label printing, delivery watchdog alerting on stuck packages at courier depots, and an online return portal with photo audit.',
        mod2List: [
          'instant label printing for DPD, Packeta, and GLS on single barcode scan',
          'automatic tracking number handoff to storefront and instant customer SMS/email notifications',
          'Delivery Watchdog: proactive alerts on packages stuck at transit depots before customer complaints',
          'online return hub with unboxing photo audit and automated credit notes',
          'supports in-house packing benches, dropshipping, and 3PL fulfillment via API'
        ],
        mod3Eye: '03 · Invoice & Payment Automation (Zero-touch finance)',
        mod3Title: 'Instant document generation and automated payment matching',
        mod3Desc: 'We do not replace your trusted accounting software (Fakturoid, iDoklad, Pohoda); we connect it via API to fulfillment and banking. Invoices are issued the moment a package is packed, and payments match automatically even with typoed variable symbols.',
        mod3List: [
          'automated tax invoice creation via billing API upon package completion',
          'tolerant payment reconciliation via bank APIs (matching by amount and customer name if reference code is missing)',
          'automated credit memo generation upon verified returns without bookkeeping overhead',
          'zero manual invoice clicking or manual reconciliation of bank statements'
        ],
        mod4Eye: '04 · Support & Call Center AI',
        mod4Title: 'AI web assistant and instant post-call debrief into CRM',
        mod4Desc: 'An on-site AI concierge answers routine parcel tracking, stock, and sizing inquiries 24/7. In the call center, phone calls are transcribed and summarized within 3 seconds of hanging up via Whisper, saving 3 bullet points directly into Shoptet/CRM notes.',
        mod4List: [
          '24/7 web customer concierge with live integration into order status and carrier tracking',
          'automatic call transcription and 3-bullet structured summary generated in 3 seconds',
          'automatic ticket note saved in Shoptet/CRM without manual agent note-taking',
          'sentiment analysis and automated escalation of problematic shipments to support leads'
        ],
        sec3Eye: 'Merchandise & Document Lifecycle',
        sec3Title: 'From catalog feed to Balíkobot dispatch and seamless customer delivery.',
        sec3Sub: 'Zero listing delays, zero handwritten shipping labels, zero lost or forgotten packages.',
        flowSteps: [
          { t: '01 · Import & AI Copy', b: 'Catalog Onboarding', p: 'Supplier feeds turn into SEO copy, specifications, and structured catalog data within minutes.' },
          { t: '02 · AI Studio Visuals', b: 'Clean Photos & Shadows', p: 'Automated background cleanup to studio white, realistic drop shadows, and promo cards.' },
          { t: '03 · Dispatch & Balíkobot', b: '1-Click Label Printing', p: 'Scanning an order barcode prints the carrier label (DPD / Packeta) immediately on the bench.' },
          { t: '04 · Invoicing & Delivery', b: 'Watchdog & Auto-Finance', p: 'Instant invoice via API, automated payment reconciliation, and transit watchdog tracking depot delays.' }
        ],
        sec4Eye: 'What the Demo Covers',
        sec4Title: 'Four processes you can click through in the demo.',
        sec4Sub: 'The figures below are the targets we design for, not measured results. Real numbers will be published after the first pilot.',
        facts: [
          { b: '≈ 0 min', s: 'target: manual invoice clicking and payment matching' },
          { b: '2 min', s: 'target: publishing a new SKU incl. copy & photos' },
          { b: '1 channel', s: 'store, dispatch, Balíkobot and returns in one place' },
          { b: '3 s', s: 'target: call summary filed into CRM' }
        ],
        procs: [
          { b: 'AI Catalog & Studio Photography', s: 'drafts copy, specs, and clean studio photos from supplier feeds', tag: 'IN DEMO' },
          { b: 'Dispatch & Balíkobot Bridge', s: 'DPD/Packeta label printing, proactive tracking, and return hub', tag: 'IN DEMO' },
          { b: 'Invoice & Bank Automation', s: 'instant documents via API and automated tolerant payment matching', tag: 'IN DEMO' },
          { b: 'AI Support & Call Debrief', s: '24/7 web concierge & instant 3-second audio debriefs into CRM', tag: 'IN DEMO' }
        ],
        formSecEye: 'Black Friday & Peak Q4 Strategy',
        formSecTitle: 'Ready to eliminate manual bottlenecks and shipping errors before holiday rush?',
        formSecSub: 'Answer three quick questions, leave your contact, and select a time slot. We review exactly where your fulfillment flow leaks margin today.',
        sideCardTitle: 'How the discovery audit works:',
        sideCardSteps: [
          '1. We analyze your existing workflows (product onboarding, dispatch, billing, support).',
          '2. We map the exact points where automation pays off.',
          '3. We deliver an honest timeline of what can be deployed before peak season vs next quarter.',
          'The full audit investment is 100% credited toward implementation upon kickoff.'
        ],
        formNeedQ: 'What is your primary operational bottleneck? (select all that apply)',
        formNeeds: ['Product onboarding & studio photography', 'Dispatch, Balíkobot & parcel tracking', 'Invoice & payment automation via API', 'Customer support overload & call triage'],
        formSizeQ: 'What is your monthly order volume?',
        formSizes: ['Up to 500 orders', '500–2,500 orders', 'Over 2,500 orders'],
        faqItems: [
          { q: 'Can this architecture be deployed in time for Black Friday and Christmas peak?', a: 'Yes, because our architecture is strictly modular. You do not need to deploy everything at once — before peak season, clients typically prioritize the catalog pipeline with studio photo cleanup and shipping automation (Balíkobot / couriers) with AI support, which relieves the biggest bottlenecks.' },
          { q: 'Do we need our own physical warehouse, or does this work with 3PL fulfillment?', a: 'You do not need a physical warehouse. AerisQ supports all three logistics models: 3PL Fulfillment (integrating via REST API / webhooks), dropshipping from supplier warehouses, and in-house packing benches using Balíkobot.' },
          { q: 'Which e-commerce platforms and ERP systems can you connect to?', a: 'We connect directly with major platforms (Shoptet, WooCommerce, Shopify, custom stores), shipping hubs (Balíkobot, DPD, Packeta, GLS), accounting software (Fakturoid, iDoklad, Pohoda, Money S3), and bank APIs. We confirm the specific integrations for your setup on the first call.' },
          { q: 'How does AI studio photo retouching work in practice?', a: 'The pipeline takes a basic supplier photo or warehouse snapshot, automatically removes distracting backgrounds onto clean studio white or neutral gray, renders a natural soft shadow, and prepares web formats (WebP/AVIF) and social promo templates.' },
          { q: 'Do you replace our existing billing software (Fakturoid, iDoklad, Pohoda)?', a: 'No, and we advise against it — tax and accounting compliance is best left to dedicated, compliant accounting platforms. We build an automation layer on top via API: issuing invoices instantly upon package dispatch and matching bank payments automatically without manual clicks.' },
          { q: 'How is customer privacy and GDPR compliance handled for call recordings?', a: 'All audio processing occurs within encrypted European private cloud infrastructure in strict compliance with GDPR. Audio is transcribed using private models with zero third-party training, and recordings follow your data retention policies.' }
        ],
        finalEye: 'Act Ahead of Peak',
        finalTitle: 'Do not lose peak season revenue to manual data entry and warehouse friction.',
        finalSub: 'Book a 30-minute strategic consultation. We review your workflow and calculate concrete savings for your store.',
        finalCta: 'Book Introductory Call →'
      }
    },

    strojirenstvi: {
      cs: {
        metaTitle: 'Ukázkové řešení: systém pro strojírenství & zakázkovou výrobu — AerisQ',
        metaDesc: 'Ukázkové řešení akvizičního poptávkového kanálu pro zakázkovou strojírenskou výrobu: automatické vytěžování PDF výkresů, AI předkalkulace z historie zakázek a schvalovací panel pro technologa.',
        crumbCurrent: 'Systém pro strojírenství & výrobu',
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · STROJÍRENSTVÍ & VÝROBA',
        heroTitle: 'Akviziční poptávkový kanál: Nabídky do 15 minut.',
        heroLead: 'Zákazník nahraje technický výkres v PDF nebo CAD. AI z něj vytěží rozměry, materiál i tolerance, najde podobné realizované zakázky v ERP a navrhne předkalkulaci normohodin. Technolog zkontroluje návrh v 1-klik panelu a expeduje nabídku dřív než konkurence otevře e-mail.',
        heroCtaCall: 'Domluvit procesní audit',
        heroCtaDemo: 'Prohlédnout živou ukázku rozhraní ➔',
        check1: '✓ Bez ručního přepisování výkresů',
        check2: '✓ 100% lidská kontrola (HITL)',
        check3: '✓ Data připravená pro vaše ERP',
        check4: '✓ Kód i data v infrastruktuře firmy',
        termTitle: 'aerisq-mfg-engine · ukázka',
        termFoot: 'UKÁZKOVÁ DATA · SIMULACE',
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
            ['08:32:04', 'ERP STAGING', 'data zakázky připravena pro ERP · čeká na potvrzení zákazníkem', 'ok']
          ]
        },
        fact1Val: '< 15 min', fact1Desc: 'Cílový čas expedice nabídky (oproti 3–4 dnům bez automatizace)',
        fact2Val: '100 %', fact2Desc: 'Lidský dozor technologa před odesláním (Human-in-the-Loop)',
        fact3Val: '30–45 min', fact3Desc: 'Odhad času technologa na položku, který dnes padne na ruční přepis a počítání',
        fact4Val: '0 Kč', fact4Desc: 'Nulové náklady na nové CAD/CAM licence pro kalkulanty',
        sec1Eye: '01 · KDE VZNIKÁ ZPOŽDĚNÍ',
        sec1Title: 'Problém zakázkové strojírenské výroby',
        sec1Sub: 'V zakázkovém kovoobrábění (soustružení, frézování, zámečnictví) vyhrává zakázku ten, kdo pošle přesnou a profesionální nabídku jako první. Většina firem ale naráží na stejné úzké hrdlo.',
        sec2Eye: '02 · ŘEŠENÍ V PRAXI',
        sec2Title: 'Architektura 4 modulů akvizičního systému',
        sec2Sub: 'Nejde o software z katalogu. Systém se staví přímo nad výkresovými formáty, ceníky hutního materiálu a historií zakázek konkrétní firmy.',
        sec3Eye: '03 · JAK TO FUNGUJE',
        sec3Title: 'Průchod poptávky systémem',
        sec3Sub: 'Od nahrání souborů zákazníkem až po odeslanou cenovou nabídku a zápis do výroby.',
        sec4Eye: '04 · ROZDĚLENÍ ROLÍ',
        sec4Title: 'Co dělá AI a co zůstává člověku',
        sec4Sub: 'Cílem není nahradit zkušeného technologa, ale zbavit ho rutinního přepisování a počítání, které ho brzdí v inženýrské práci.',
        sec5Eye: '05 · CO MUSÍTE VYČLENIT',
        sec5Title: 'Požadavky na nasazení: Lidská síla, materiál a strojní park',
        sec5Sub: 'Žádné zbytečné IT projekty ani nákupy drahého hardware. Podívejte se přesně na to, kolik lidí ze své firmy musíte zapojit, jaké materiálové vstupy potřebujeme a jaké typy CNC i konvenčních strojů systém zvládá obsloužit.',
        sec6Eye: '06 · NAVAZUJÍCÍ KROK',
        sec6Title: 'Rozšíření: Kapacitní plánování CNC strojů a směn',
        sec6Sub: 'Na akviziční kanál přirozeně navazuje další úzké hrdlo zakázkových dílen — plánování vytížení strojního parku a kapacit mistrů.',
        sec7Eye: '07 · PROCESNÍ AUDIT STROJÍRENSTVÍ',
        sec7Title: 'Zjistěte, jak zkrátit dobu nacenění u vašich zakázek',
        sec7Sub: 'Během 30minutového strategického callu projdeme vaše stávající toky poptávek, používané ERP a ukážeme konkrétní model nasazení výkresového parseru a schvalovacího panelu.',
        formNeedQ: 'Co chcete vyřešit jako první? (můžete víc)',
        formNeeds: ['Rychlejší cenové nabídky', 'Čtení výkresů a materiálu', 'Předkalkulace z historie zakázek', 'Přehled poptávek na jednom místě'],
        formSizeQ: 'Kolik poptávek měsíčně naceňujete?',
        formSizes: ['Do 20', '20–60', 'Víc než 60']
      },
      en: {
        metaTitle: 'Solution Blueprint: Quoting & RFQ Intake for Machining & Manufacturing — AerisQ',
        metaDesc: 'Automated engineering drawing extraction, machine hour estimation from historical orders, and human-in-the-loop technologist oversight. Target: quotes in 15 minutes.',
        crumbCurrent: 'Machining & Manufacturing System',
        heroBadge: 'MACHINING & MANUFACTURING · SOLUTION BLUEPRINT',
        heroTitle: 'Automated RFQ Intake: Engineering quotes dispatched in 15 minutes.',
        heroLead: 'Clients upload technical drawings in PDF or CAD. AI parses material grades, dimensions, and tolerances, benchmarks against historical job orders in your ERP, and drafts a norm-hour cost estimate. Technologists review in a 1-click dashboard and dispatch quotes before competitors even open the email.',
        heroCtaCall: 'Book Strategy Call →',
        heroCtaDemo: 'Explore Live Solution Preview ➔',
        check1: '✓ Zero manual drawing transcription',
        check2: '✓ 100% human-in-the-loop oversight',
        check3: '✓ Data prepared for your ERP',
        check4: '✓ Code & data stay in your infrastructure',
        termTitle: 'aerisq-mfg-engine · demo',
        termFoot: 'SAMPLE DATA · SIMULATION',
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
            ['08:32:04', 'ERP STAGING', 'job data prepared for ERP · awaiting client PO confirmation', 'ok']
          ]
        },
        fact1Val: '< 15 min', fact1Desc: 'Target quote turnaround time (compared to 3–4 days with manual workflows)',
        fact2Val: '100%', fact2Desc: 'Senior technologist oversight before client quote dispatch (Human-in-the-Loop)',
        fact3Val: '30–45 min', fact3Desc: 'Estimated technologist time per drawing spent today on manual transcription and spreadsheet math',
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
        sec6Eye: '06 · NEXT STEP',
        sec6Title: 'Roadmap: Real-time machine & shift capacity planning',
        sec6Sub: 'Connecting the RFQ front-end directly to shop-floor CNC scheduling and operator availability.',
        sec7Eye: '07 · PROCESS AUDIT FOR MANUFACTURING',
        sec7Title: 'Discover how to cut quotation turnaround for your machining RFQs',
        sec7Sub: 'During a 30-minute engineering discovery call, we review your current drawing intake, ERP setup, and show live parsing on your sample drawings.',
        formNeedQ: 'What is your primary estimation bottleneck? (select all that apply)',
        formNeeds: ['Faster turnaround on RFQ quotes', 'Automated drawing & material parsing', 'Cycle time estimates from past orders', 'Unified RFQ pipeline visibility'],
        formSizeQ: 'How many RFQs do you estimate per month?',
        formSizes: ['Up to 20 RFQs', '20–60 RFQs', 'Over 60 RFQs']
      }
    },

    resort: {
      cs: {
        metaTitle: 'Ukázkové řešení: Autonomní provoz resortu, hotelu a restaurace — AerisQ',
        metaDesc: 'AI agent na hotelovou poštu s kontrolou recepce (HITL), automatická příjemka z fotky dodacího listu a propojení hotelu, restaurace a pivovaru. Ukázka na smyšlených datech.',
        crumbCurrent: 'Autonomní provoz resortu & hotelu',
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · HOTELNICTVÍ & RESORT',
        heroTitle: 'Autonomní provoz resortu, hotelu a restaurace.',
        heroLead: 'Jak může vypadat resort, kde jsou hotelová recepce v PMS, dotazy z Bookingu a e-mailu, dodací listy v restauraci i sklad vlastního pivovaru v jednom systému. Recepce schvaluje odpovědi jedním klikem, dodáky se načítají z fotky a personál se věnuje hostům, ne administrativě. Data v ukázce jsou smyšlená.',
        heroCtaCall: 'Spočítat úsporu vašeho hotelu ↓',
        heroCtaDemo: 'Prohlédnout živou ukázku resortu →',
        check1: '✓ Vícejazyčný concierge 24/7',
        check2: '✓ Recepce schvaluje každou odpověď (HITL)',
        check3: '✓ Příjemky z fotky rovnou do pokladny (OCR)',
        check4: '✓ Napojení na vaše PMS a pokladnu',
        termTitle: 'aerisq-hospitality-engine · ukázka',
        termFoot: 'UKÁZKOVÁ DATA · SIMULACE PROVOZU',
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
        fact1Val: '< 30 s', fact1Desc: 'Cíl: příprava vícejazyčné odpovědi hostovi (Booking / e-mail)',
        fact2Val: '100 %', fact2Desc: 'Lidský dohled personálu recepce před odesláním (Human-in-the-Loop)',
        fact3Val: 'foto', fact3Desc: 'Dodací list stačí vyfotit mobilem, příjemka se připraví do skladu',
        fact4Val: '1 fronta', fact4Desc: 'Booking, web i e-mail hostů v jedné schránce',
        sec1Eye: '01 · ÚZKÁ HRDLA HOTELŮ A RESORTŮ',
        sec1Title: 'Kde vzniká chaos, zpoždění a vyčerpání personálu',
        sec1Sub: 'Typický resort s 30–80 pokoji, restaurací a wellness čelí roztříštěným datům napříč několika nesouvisejícími systémy. Personál tráví hodiny denně zbytečným přeposíláním informací a papírováním.',
        sec2Eye: '02 · ARCHITEKTURA SYSTÉMU AERISQ',
        sec2Title: 'Čtyři pilíře autonomního provozu',
        sec2Sub: 'Nestavíme další uzavřenou aplikaci, kterou byste se museli učit. Inteligentní vrstva jde nad vaše stávající PMS (např. Mews, Previo, HotelTime) a pokladnu (např. Storyous, Dotykačka). Konkrétní napojení ověříme v discovery.',
        sec3Eye: '03 · MODELOVÝ DEN',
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
        metaTitle: 'Solution Blueprint: Autonomous Operations for Resorts, Hotels & Dining — AerisQ',
        metaDesc: 'AI guest messaging assistant with human-in-the-loop reception approval, mobile delivery note OCR into POS inventory, and unified management across hotel, dining, and craft brewery. Demo on fictional data.',
        crumbCurrent: 'Autonomous Resort Operations',
        heroBadge: 'HOSPITALITY & RESORT · SOLUTION BLUEPRINT',
        heroTitle: 'Autonomous resort operations: Front desk, guest inbox, F&B and craft brewery.',
        heroLead: 'What a resort looks like when front desk PMS workflows, guest inquiries from OTAs and email, restaurant delivery notes, and brewery stock live in one system. Front desk staff approve multilingual replies in 1 click, delivery notes are read from a photo, and staff focus on guests, not paperwork. The demo runs on fictional data.',
        heroCtaCall: 'Calculate Hotel ROI ↓',
        heroCtaDemo: 'Explore Live Resort Preview →',
        check1: '✓ 24/7 multilingual guest concierge',
        check2: '✓ Front desk approves every reply (HITL)',
        check3: '✓ Delivery notes from photo into POS inventory (OCR)',
        check4: '✓ Connects to your PMS and POS',
        termTitle: 'aerisq-hospitality-engine · demo',
        termFoot: 'SAMPLE DATA · SIMULATED OPERATIONS',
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
        fact1Val: '< 30 s', fact1Desc: 'Target: drafting a multilingual reply to a guest query',
        fact2Val: '100%', fact2Desc: 'Front desk staff oversight before guest dispatch (Human-in-the-Loop)',
        fact3Val: 'photo', fact3Desc: 'Snap the paper delivery note, the stock intake is prepared',
        fact4Val: '1 queue', fact4Desc: 'Booking, web and email guest messages in one inbox',
        sec1Eye: '01 · HOSPITALITY & RESORT BOTTLENECKS',
        sec1Title: 'Where operational chaos, friction, and staff exhaustion occur',
        sec1Sub: 'A typical resort property with 30–80 rooms, dining, and wellness deals with fragmented data across disconnected legacy systems. Teams spend hours every day re-typing information between screens.',
        sec2Eye: '02 · THE AERISQ SYSTEM ARCHITECTURE',
        sec2Title: 'Four pillars of autonomous resort operations',
        sec2Sub: 'We do not introduce another rigid software portal to learn. The automation layer sits on top of your existing PMS (e.g. Mews, Previo, HotelTime) and POS (e.g. Storyous, Dotykačka). We confirm the integrations in discovery.',
        sec3Eye: '03 · A MODEL DAY',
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


  // Full-text EN dictionary for the copy that the selector-based DICTS above do not cover. Keys are the
  // Czech text of a single text node (whitespace-collapsed); applied after applyLanguage('en').
  const TEXT_EN = {
   "strojirenstvi": {
    "Rychlé prototypování": "Rapid prototyping",
    "Enterprise škálovatelnost": "Enterprise scalability",
    "Trénink týmů & přednášky": "Team training & talks",
    "Hotelnictví & restaurace": "Hotels & restaurants",
    "Strojírenství & Výroba": "Machining & Manufacturing",
    "Nabídka": "Offering",
    "Odvětví": "Sectors",
    "PŘÍJEM POPTÁVKY →": "RFQ INTAKE →",
    "přijat e-mail s přílohami: Hridel_prevodovky_42CrMo4.pdf (4.2 MB)": "e-mail received with attachments: Drive_shaft_42CrMo4.pdf (4.2 MB)",
    "detekována rohová tabulka ČSN EN ISO · materiál: 42CrMo4+QT": "ČSN EN ISO title block detected · material: 42CrMo4+QT",
    "Poptávky ležící ve frontě e-mailů": "RFQs stuck in the e-mail queue",
    "Zákazník pošle e-mailem poptávku s desítkami PDF výkresů, kusovníkem a CAD modely. V kanceláři technologů se poptávky hromadí ve frontě — než se k nim někdo dostane, uběhnou 2 až 3 dny.": "A customer e-mails an RFQ with dozens of PDF drawings, a bill of materials and CAD models. In the estimating office the requests pile up — 2 to 3 days pass before anyone gets to them.",
    "Desítky e-mailů s velkými přílohami": "Dozens of e-mails with large attachments",
    "Žádný centrální přehled o stavu rozpracovanosti": "No central overview of what is in progress",
    "Riziko přehlédnutí revize výkresu (Rev A vs Rev B)": "Risk of missing a drawing revision (Rev A vs Rev B)",
    "Rutinní počítání polotovarů a norem": "Routine stock and time-standard calculations",
    "Technolog tráví 30–45 minut u každého výkresu: ručně odečítá rozměry polotovaru, počítá hmotnost tyčoviny, dohledává aktuální cenu oceli a z hlavy či tabulek odhaduje řezné časy.": "An estimator spends 30–45 minutes on every drawing: reading blank dimensions by hand, working out bar stock weight, looking up current steel prices and estimating cutting times from memory or tables.",
    "Opakující se rutinní matematika místo inženýrské práce": "Repetitive routine maths instead of engineering work",
    "Zbytečné zdržení zkušeného technologa": "An experienced estimator held up for no reason",
    "Riziko lidské početní chyby v materiálových nákladech": "Risk of human error in material costs",
    "Zákazník poptá 3 firmy a koupí u první": "The customer asks 3 shops and buys from the first",
    "Když zákazník potřebuje 50 hřídelí nebo 20 přírub, poptá 3 strojírenské firmy najednou. Pokud nabídka dorazí za 4 dny, zakázka už je dávno zadána konkurentovi, který odpověděl tentýž den.": "When a customer needs 50 shafts or 20 flanges, they ask 3 machine shops at once. If your quote arrives after 4 days, the job went to the competitor who answered the same day.",
    "Ztráta zakázek kvůli pomalé reakční době": "Jobs lost to slow response times",
    "Desítky hodin práce kalkulanta přijdou vniveč": "Dozens of estimating hours wasted",
    "Nemožnost škálovat objem přijatých poptávek": "No way to scale the volume of incoming RFQs",
    "Výkresový parser & CAD extrakce": "Drawing parser & CAD extraction",
    "Multimodální AI model specializovaný na technické výkresy ČSN a ISO. Automaticky vytěží rohovou tabulku (razítko), jakost materiálu, rozměry polotovaru i kritické geometrické tolerance bez ručního přepisování.": "A multimodal AI model specialised in ČSN and ISO technical drawings. It extracts the title block, material grade, blank dimensions and critical geometric tolerances automatically, with no retyping.",
    "Přečtení razítka & materiálu": "Reading the title block & material",
    "Tyč ⌀ 65 × 320 mm": "Bar ⌀ 65 × 320 mm",
    "Kritické tolerance & drsnosti": "Critical tolerances & surface finish",
    "Vstupy: PDF výkresy (ČSN EN ISO); CAD formáty DXF / DWG a 3D STEP v přípravě": "Inputs: PDF drawings (ČSN EN ISO); CAD formats DXF / DWG and 3D STEP in preparation",
    "Rozpoznává oceli (11 523, 42CrMo4), nerez (1.4301), dural i slitiny": "Recognises steels (11 523, 42CrMo4), stainless (1.4301), aluminium and alloys",
    "Upozorní technologa na úzké tolerance vyžadující broušení": "Flags tight tolerances that need grinding for the estimator",
    "AI Předkalkulace z historie zakázek": "AI pre-calculation from job history",
    "Ne tabulkové vzorečky. Vektorové párování vyhledá v databázi dříve realizovaných zakázek firmy tvarově a technologicky nejbližší díly a navrhne přesné normohodiny na konkrétních CNC strojích.": "Not table formulas. Vector matching finds the parts in your own past jobs that are closest in shape and process, and proposes time standards on your specific CNC machines.",
    "Shoda s historií firmy": "Match with company history",
    "94 % (Zakázka #Z-2025-1102)": "94 % (Job #Z-2025-1102)",
    "Návrh řezného času (CNC Okuma)": "Proposed cutting time (CNC Okuma)",
    "Kalkulovaný polotovar z ceníku": "Blank cost from the price list",
    "320 Kč / kus": "320 CZK / piece",
    "Zohledňuje konkrétní strojní park (CNC soustruhy, 3/5osé frézky)": "Accounts for your actual machine park (CNC lathes, 3/5-axis mills)",
    "Automatický výpočet hmotnosti a prořezu materiálu": "Automatic calculation of material weight and cut-off",
    "Kalkulace kooperací (kalení, zušlechtění, zinkování)": "Costing of outsourced operations (hardening, quenching & tempering, zinc plating)",
    "Schvalovací panel technologa (HITL)": "Estimator approval panel (HITL)",
    "Principiální pravidlo: Žádná nabídka neodchází zákazníkovi bez lidského posouzení. Technolog má k dispozici přehlednou schvalovací kartu na obrazovce počítače. Zkontroluje časy, upraví marži a jedním klikem schválí.": "Core rule: no quote reaches a customer without human review. The estimator gets a clear approval card on screen, checks the times, adjusts the margin and approves with one click.",
    "Náhled originálního výkresu": "Original drawing preview",
    "Souběžně s parametry": "Side by side with the parameters",
    "Rychlá korekce marže": "Quick margin adjustment",
    "1-kliková autorizace": "One-click authorisation",
    "[ Schválit a odeslat ]": "[ Approve and send ]",
    "Kontrola zabere technologovi 1 až 2 minuty": "The review takes the estimator 1 to 2 minutes",
    "Možnost okamžitě připsat technologickou poznámku": "Option to add a process note on the spot",
    "Prevence odeslání ztrátové kalkulace díky povinné kontrole technologem": "Prevents loss-making quotes through the mandatory estimator review",
    "Generátor PDF nabídek & Příprava pro ERP": "PDF quote generator & ERP preparation",
    "Po schválení technologem systém okamžitě sestaví značkovou PDF cenovou nabídku s položkovým rozpočtem, termínem dodání a platností. Zároveň připraví data pro zápis do podnikového ERP.": "Once the estimator approves, the system immediately builds a branded PDF quote with line items, delivery date and validity, and prepares the data for your ERP.",
    "Cílový čas odeslání nabídky": "Target quote dispatch time",
    "< 15 min od poptávky": "< 15 min from the RFQ",
    "ERP zápis": "ERP write",
    "přes API nebo staging tabulky": "via API or staging tables",
    "Navazující krok": "Next step",
    "Kapacitní plánování CNC": "CNC capacity planning",
    "Profesionální vzhled nabídky s technickým náhledem dílu": "Professional-looking quote with a technical preview of the part",
    "Můstek do podnikového ERP přes API nebo staging tabulky (napojení ověříme v discovery)": "Bridge to your ERP via API or staging tables (the connection is verified in discovery)",
    "Připraveno na automatické plánování vytížení strojů a směn": "Ready for automatic planning of machine load and shifts",
    "Prohlédnout tyto 4 moduly v interaktivní ukázce ➔": "Explore these 4 modules in the interactive demo ➔",
    "KROK 01 · PŘÍJEM": "STEP 01 · INTAKE",
    "Poptávka & výkresy": "RFQ & drawings",
    "Zákazník nahraje výkresy (PDF/DXF/STEP) přes klientský portál nebo je zašle e-mailem. Systém založí poptávku a zařadí soubory do fronty.": "The customer uploads drawings (PDF/DXF/STEP) through the client portal or sends them by e-mail. The system creates the RFQ and queues the files.",
    "Vision model přečte rohovou tabulku, jakost materiálu a tolerance. Porovná geometrii s historií zakázek a navrhne normohodiny.": "The vision model reads the title block, material grade and tolerances, compares the geometry with past jobs and proposes time standards.",
    "Lidský dozor (HITL)": "Human oversight (HITL)",
    "Technolog na přehledné kartě zkontroluje navržené výrobní časy, ověří náročné kóty, nastaví marži a jedním klikem schválí.": "On a clear card the estimator checks the proposed production times, verifies demanding dimensions, sets the margin and approves with one click.",
    "Nabídka & ERP zápis": "Quote & ERP write",
    "Zákazník obdrží značkovou PDF nabídku do 15 minut. Zakázka se propíše do ERP a čeká na potvrzení zákazníkem.": "The customer receives a branded PDF quote within 15 minutes. The job is written to the ERP and waits for the customer's confirmation.",
    "04 · ROZDĚLENÍ ROLÍ": "04 · DIVISION OF ROLES",
    "Co dělá AI a co zůstává člověku": "What the AI does and what stays with people",
    "Cílem není nahradit zkušeného technologa, ale zbavit ho rutinního přepisování a počítání, které ho brzdí v inženýrské práci.": "The goal is not to replace an experienced estimator but to free them from the routine retyping and arithmetic that keeps them from engineering work.",
    "AUTONOMNÍ PRÁCE AI AGENTA": "AUTONOMOUS AI AGENT WORK",
    "Rutinní čtení, přepočty a párování": "Routine reading, recalculation and matching",
    "Přečtení razítka výkresu:": "Reading the title block:",
    "Název dílu, číslo výkresu, norma, měřítko.": "Part name, drawing number, standard, scale.",
    "Extrakce materiálu:": "Material extraction:",
    "Detekce jakosti oceli, duralu či nerezu a ověření v ceníku.": "Detecting the grade of steel, aluminium or stainless and checking it against the price list.",
    "Výpočet polotovaru:": "Blank calculation:",
    "Odhad potřebného rozměru tyče/bloku včetně přídavků na obrábění.": "Estimating the bar/block size needed, including machining allowances.",
    "Párování s historií zakázek:": "Matching against job history:",
    "Nalezení tvarově podobných dílců v databázi realizací.": "Finding parts of similar shape in the database of completed jobs.",
    "Sestavení návrhu kalkulace:": "Building the draft quote:",
    "Automatický rozpad normy dle ČSN (seřízení dávky": "Automatic breakdown of the time standard per ČSN (batch setup",
    "+ kusový řezný čas": "+ cycle time per piece",
    "), polotovaru s prořezem a kooperací.": "), the blank with cut-off and outsourced operations.",
    "Generování PDF dokladu:": "Generating the PDF document:",
    "Automatické vysázení značkové nabídky pro zákazníka.": "Automatic typesetting of a branded quote for the customer.",
    "ODPOVĚDNOST LIDSKÉHO TECHNOLOGA": "RESPONSIBILITY OF THE HUMAN ESTIMATOR",
    "Inženýrské posouzení a finální schválení": "Engineering judgement and final approval",
    "Posouzení kritických tolerancí:": "Assessing critical tolerances:",
    "Vyhodnocení úzkých lícování (H7, h6) a geometrických úchylek.": "Evaluating tight fits (H7, h6) and geometric deviations.",
    "Volba výrobní technologie:": "Choosing the manufacturing process:",
    "Potvrzení pořadí operací (např. zda soustružit na jedno upnutí nebo dělit).": "Confirming the order of operations (e.g. whether to turn in one clamping or split it).",
    "Možnost upravit seřízení stroje (": "Option to adjust machine setup (",
    ") pro netypické upnutí, čelisti nebo měření na 3D CMM.": ") for unusual clamping, jaws or measurement on a 3D CMM.",
    "Nastavení marže:": "Setting the margin:",
    "Rozhodnutí o konečné cenové politice pro daného zákazníka.": "Deciding the final pricing for the given customer.",
    "Autorizace odeslání:": "Authorising dispatch:",
    "Žádná nabídka neodejde zákazníkovi bez kliknutí na „Schválit“.": "No quote goes to a customer without clicking “Approve”.",
    "05 · CO MUSÍTE VYČLENIT": "05 · WHAT YOU NEED TO PROVIDE",
    "Požadavky na nasazení: Lidská síla, materiál a strojní park": "Deployment requirements: people, material data and machine park",
    "Žádné zbytečné IT projekty ani nákupy drahého hardware. Podívejte se přesně na to, kolik lidí ze své firmy musíte zapojit, jaké materiálové vstupy potřebujeme a jaké typy CNC i konvenčních strojů systém zvládá obsloužit.": "No unnecessary IT projects or expensive hardware. See exactly how many people from your company need to be involved, which material inputs we need, and which CNC and conventional machines the system can handle.",
    "01 · LIDSKÁ SÍLA": "01 · PEOPLE",
    "Personální kapacita & role": "Staffing & roles",
    "Systém nevyžaduje žádné interní programátory ani IT specialisty. Veškerou integraci a napojení řeší inženýři AerisQ.": "The system needs no in-house programmers or IT specialists. AerisQ engineers handle all integration and connections.",
    "Zavedení (pilot 2–4 týdny):": "Rollout (pilot 2–4 weeks):",
    "1 hlavní technolog nebo kalkulant věnuje": "1 lead estimator or cost engineer spends",
    "2 až 3 hodiny týdně": "2 to 3 hours a week",
    "na předání vzorků výkresů, definici strojních sazeb a kalibraci prvních 20 nabídek.": "handing over sample drawings, defining machine rates and calibrating the first 20 quotes.",
    "Ostrý provoz:": "Live operation:",
    "1 technolog věnuje": "1 estimator spends",
    "1–2 minuty na zakázku": "1–2 minutes per job",
    "(vizuální kontrola razítka, potvrzení řezného času a marže na kartě HITL).": "(visual check of the title block, confirming cutting time and margin on the HITL card).",
    "Úspora času týmu:": "Team time savings:",
    "cílem je zbavit kalkulanta většiny rutinního odměřování a datlování do ERP. Kolik hodin to u vás dělá, spočítáme v discovery.": "the aim is to free the estimator from most routine measuring and typing into the ERP. How many hours that is for you, we calculate in discovery.",
    "Obsluha ve výrobě:": "Shop floor:",
    "Mistři a operátoři CNC přistupují k hotovým datům zakázky v ERP/terminálu bez ručních papírových průvodek.": "Foremen and CNC operators access finished job data in the ERP/terminal without paper job travellers.",
    "02 · MATERIÁL & DATA": "02 · MATERIAL & DATA",
    "CENÍKY & HISTORIE": "PRICE LISTS & HISTORY",
    "Materiálové vstupy & data": "Material inputs & data",
    "Systém nepočítá z teoretických tabulek, ale z reálných nákupních cen a materiálové historie vaší dílny.": "The system does not calculate from theoretical tables but from real purchase prices and the material history of your shop.",
    "Ceníky hutního materiálu:": "Metal price lists:",
    "Napojení na aktuální nákupní ceníky tyčoviny, profilů i plechů (oceli 11 523, 42CrMo4, 16MnCr5, nerez 1.4301, dural EN AW-6060/7075, bronz, plasty POM-C).": "Connection to current purchase price lists for bars, profiles and sheets (steels 11 523, 42CrMo4, 16MnCr5, stainless 1.4301, aluminium EN AW-6060/7075, bronze, POM-C plastics).",
    "AI parser automaticky připočítává technologický prořez a přídavky na čelní i obvodové zarovnání.": "The AI parser automatically adds process cut-off and allowances for facing and outer diameter.",
    "Historická data pro start:": "Historical data to start with:",
    "Stačí poskytnout": "It is enough to provide",
    "50 až 150 vzorových zakázek": "50 to 150 sample jobs",
    "z minulosti (PDF výkres + výrobní časy), aby se model naučil specifika vaší dílny.": "from the past (PDF drawing + production times) for the model to learn the specifics of your shop.",
    "0 Kč za nový hardware:": "0 CZK for new hardware:",
    "Běží v privátním cloudu nebo na stávajícím serveru — netřeba kupovat drahé grafické karty ani univerzální CAD licence pro kalkulanty.": "Runs in a private cloud or on your existing server — no need to buy expensive GPUs or general-purpose CAD licences for estimators.",
    "03 · STROJNÍ PARK": "03 · MACHINE PARK",
    "3 AŽ 50+ STROJŮ": "3 TO 50+ MACHINES",
    "Typy a počet strojů": "Machine types and count",
    "Architektura je odladěna pro zakázkové dílny a provozy disponující od 3 až po desítky obráběcích strojů.": "The architecture is tuned for job shops running anything from 3 to dozens of machine tools.",
    "2osé soustruhy, soustruhy s poháněnými nástroji a osou Y, dvouvřetenová centra (Okuma, DMG Mori, Haas, Mazak, Doosan).": "2-axis lathes, lathes with live tooling and Y-axis, twin-spindle centres (Okuma, DMG Mori, Haas, Mazak, Doosan).",
    "Frézovací centra:": "Milling centres:",
    "3osé vertikální frézky, 4osá a 5osá plynulá obráběcí centra (Hermle, DMG Mori DMU, Haas VF/UMC).": "3-axis vertical mills, 4-axis and simultaneous 5-axis machining centres (Hermle, DMG Mori DMU, Haas VF/UMC).",
    "Dělící technika:": "Cutting:",
    "Pásové pily na tyče a profily (Bomar, Pegas), laserové / plazmové pálení plechů.": "Band saws for bars and profiles (Bomar, Pegas), laser / plasma sheet cutting.",
    "Zámečnictví & svařování:": "Fabrication & welding:",
    "Pracoviště ručního i poloautomatického svařování MIG/MAG a TIG dle ČSN EN ISO 5817.": "Manual and semi-automatic MIG/MAG and TIG welding stations per ČSN EN ISO 5817.",
    "Automatická kalkulace nákladů na tepelné zpracování (zušlechtění, kalení) a povrchové úpravy (zinkování, elox, černění).": "Automatic costing of heat treatment (quenching & tempering, hardening) and surface finishing (zinc plating, anodising, blackening).",
    "06 · NAVAZUJÍCÍ KROK": "06 · NEXT STEP",
    "Rozšíření: Kapacitní plánování CNC strojů a směn": "Extension: capacity planning for CNC machines and shifts",
    "Na akviziční kanál přirozeně navazuje další úzké hrdlo zakázkových dílen — plánování vytížení strojního parku a kapacit mistrů.": "The RFQ channel leads naturally to the next bottleneck of job shops — planning machine load and foremen capacity.",
    "MILNÍK 01 · DYNAMICKÉ CNC ROZVRHY": "MILESTONE 01 · DYNAMIC CNC SCHEDULES",
    "Vytížení strojního parku v reálném čase": "Real-time machine park load",
    "Jakmile zákazník potvrdí cenovou nabídku, zakázka se automaticky zařadí do fronty konkrétního CNC soustruhu nebo obráběcího centra podle parametrů dílu a dostupnosti nástrojů.": "As soon as the customer confirms the quote, the job is queued automatically on a specific CNC lathe or machining centre according to the part parameters and tool availability.",
    "MILNÍK 02 · ZOHLEDNĚNÍ SMĚN A DOCHÁZKY": "MILESTONE 02 · SHIFTS AND ATTENDANCE",
    "Plánování směn a kapacit obsluhy": "Shift and operator capacity planning",
    "Systém propojí výrobní příkazy s docházkovým systémem. Zohledňuje plánované dovolené mistrů, seřizovačů i operátorů a navrhuje realistické expediční termíny bez přesčasů.": "The system links production orders with the attendance system. It accounts for planned leave of foremen, setters and operators and proposes realistic delivery dates without overtime.",
    "MILNÍK 03 · ZPĚTNÁ VAZBA Z DÍLNY": "MILESTONE 03 · FEEDBACK FROM THE SHOP FLOOR",
    "Učení se ze skutečných výrobních časů": "Learning from actual production times",
    "Zpětná vazba z odvedených operací mistrů se propisuje zpět do AI kalkulačního modelu. Pokud operace na stroji trvala déle než předkalkulace, systém automaticky zpřesní budoucí nabídky.": "Feedback from completed operations flows back into the AI costing model. If an operation took longer on the machine than pre-calculated, the system automatically sharpens future quotes.",
    "Konzultovat nasazení u vaší výroby ➔": "Discuss a deployment in your shop ➔",
    "Zjistěte, jak zkrátit dobu nacenění u vašich zakázek": "Find out how to cut quoting time for your jobs",
    "Během 30minutového strategického callu projdeme vaše stávající toky poptávek, používané ERP a ukážeme konkrétní model nasazení výkresového parseru a schvalovacího panelu.": "In a 30-minute strategy call we go through your current RFQ flow and ERP and show a concrete deployment model for the drawing parser and the approval panel.",
    "Jak probíhá úvodní spolupráce": "How we start working together",
    "Nezačínáme univerzálním ročním IT projektem. Vždy postupujeme po konkrétních krocích:": "We don't start with a generic year-long IT project. We always go step by step:",
    "Discovery přímo u vašich technologů (1–2 týdny):": "Discovery with your estimators (1–2 weeks):",
    "Podíváme se na reálné vzorky výkresů, které k vám chodí, a projdeme, jak technolog dnes počítá ceny.": "We look at real sample drawings you receive and go through how your estimator prices them today.",
    "Pilotní nasazení na reálných datech (2–3 týdny):": "Pilot on real data (2–3 weeks):",
    "Nasadíme parser výkresů a schvalovací kartu nad vaším strojním parkem a historií zakázek. Měříme čas expedice nabídek.": "We deploy the drawing parser and the approval card on top of your machine park and job history, and measure quote turnaround.",
    "Plná ERP integrace & Kapacity:": "Full ERP integration & capacity:",
    "Můstek do vašeho ERP (napojení ověříme v discovery) a postupné zapojení kapacitního plánování strojů.": "A bridge to your ERP (the connection is verified in discovery) and gradual roll-out of machine capacity planning.",
    "Kód i data patří vám od 1. dne:": "Code and data are yours from day one:",
    "Systém nasazujeme do vaší firemní infrastruktury nebo privátního cloudu. Nemáme přístup k vašim výkresům ani cenovým kalkulacím.": "We deploy the system into your own infrastructure or private cloud. We have no access to your drawings or pricing.",
    "(můžete víc)": "(select all that apply)",
    "✓ 30 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik.": "✓ 30 minutes, no obligation · We look at 1 specific process of yours and tell you straight whether it makes sense to automate it and at what cost.",
    "AerisQ © 2026 · Provozovatel: Petr Žák ·": "AerisQ © 2026 · Operated by: Petr Žák ·"
   },
   "ecommerce": {
    "Rychlé prototypování": "Rapid prototyping",
    "Enterprise škálovatelnost": "Enterprise scalability",
    "Trénink týmů & přednášky": "Team training & talks",
    "Hotelnictví & restaurace": "Hotels & restaurants",
    "Strojírenství & Výroba": "Machining & Manufacturing",
    "Nabídka": "Offering",
    "Odvětví": "Sectors",
    "import 48 položek od dodavatele NordSport": "importing 48 items from supplier NordSport",
    "Před": "Before",
    "Zadání": "Brief",
    "Výsledek": "Result",
    "AI Studio (Čisté pozadí & stíny)": "AI Studio (clean background & shadows)",
    "Grafický kontext pro sítě": "Graphic context for social media",
    "Import 48 položek od dodavatele": "Importing 48 items from the supplier",
    "Čištění pozadí na studiové plátno": "Background cleanup to a studio canvas",
    "1-click schválení": "1-click approval",
    "Vyzkoušet AI Studio v demu ➔": "Try AI Studio in the demo ➔",
    "✓ Tisk štítku: DPD / Zásilkovna": "✓ Label printed: DPD / Packeta",
    "Watchdog: Zásilka v doručování": "Watchdog: parcel out for delivery",
    "Bez chyb v doručovací adrese": "No errors in the delivery address",
    "Objednávka ze Shoptetu": "Order from Shoptet",
    "PŘEDÁNO DO EXPEDICE": "HANDED OVER TO DISPATCH",
    "Balíkobot / DPD / Zásilkovna": "Balíkobot / DPD / Packeta",
    "AUTOMATICKÝ TISK ŠTÍTKU": "AUTOMATIC LABEL PRINTING",
    "Watchdog trasování zásilky": "Parcel tracking watchdog",
    "PROAKTIVNÍ MONITORING": "PROACTIVE MONITORING",
    "Zákaznická vratka s foto-auditem": "Customer return with photo audit",
    "okamžitý pokyn k dobropisu": "instant credit note instruction",
    "Vyzkoušet Expedici v demu ➔": "Try Dispatch in the demo ➔",
    "OKAMŽITĚ PŘI EXPEDICI": "INSTANTLY ON DISPATCH",
    "Párování s bankovním API": "Matching via the bank API",
    "AUTOMATICKY (I PŘI CHYBNÉM VS)": "AUTOMATIC (EVEN WITH A WRONG REFERENCE)",
    "Čas týmu strávený ruční fakturací": "Team time spent on manual invoicing",
    "CÍL: ≈ 0 MINUT / DEN": "TARGET: ≈ 0 MINUTES / DAY",
    "Vyzkoušet Fakturaci v demu ➔": "Try Invoicing in the demo ➔",
    "Přepis řeči · Zákaznický hovor": "Speech transcript · Customer call",
    "„Potřebuji změnit doručovací adresu na balíku…“": "“I need to change the delivery address on my parcel…”",
    "AI Debrief za 2,4 s · Sentiment: Pozitivní (94 %)": "AI debrief in 2.4 s · Sentiment: Positive (94 %)",
    "✓ Zápis do CRM: Adresa změněna · Vyřešeno": "✓ Written to CRM: address changed · Resolved",
    "Vyzkoušet Call centrum v demu ➔": "Try the Call Centre in the demo ➔",
    "AI generování popisků dle promptu": "AI product descriptions from a prompt",
    "Texty psané přesně podle firemního tone-of-voice a prodejních argumentů.": "Copy written exactly in your brand's tone of voice and sales arguments.",
    "Studiové čištění fotografií": "Studio photo cleanup",
    "Automatické odstranění rušivého šedého pozadí a čisté bílé plátno se stíny.": "Automatic removal of distracting grey backgrounds, clean white canvas with shadows.",
    "Grafické kontextové vizuály": "Contextual graphic visuals",
    "Příprava produktových karet a bannerů pro sociální sítě s klíčovými parametry.": "Product cards and social media banners with the key parameters.",
    "SEO parametry a strukturovaná data": "SEO parameters and structured data",
    "Meta tagy, klíčová slova a kategorie připravené pro vyhledávače.": "Meta tags, keywords and categories ready for search engines.",
    "1-Click schvalovací rozhraní": "1-click approval interface",
    "Správce schvaluje celé série produktů v řádu vteřin před exportem do e-shopu.": "The manager approves whole product batches in seconds before export to the store.",
    "02 · Expedice & Sledování": "02 · Dispatch & Tracking",
    "Přímé napojení na Balíkobot / dopravce": "Direct connection to Balíkobot / couriers",
    "Automatické předání údajů o zásilkách bez ručního kopírování adres.": "Shipment data handed over automatically, no manual copying of addresses.",
    "Zero-touch tisk přepravních štítků": "Zero-touch shipping label printing",
    "Štítky DPD, Zásilkovny a GLS se generují automaticky na balicí stůl.": "DPD, Packeta and GLS labels are generated automatically at the packing bench.",
    "Proaktivní Watchdog doručení": "Proactive delivery watchdog",
    "Automatické zachycení balíků zaseknutých na depu dopravce déle než 24 h.": "Automatic detection of parcels stuck at a courier depot for more than 24 h.",
    "Automatické stavové SMS/e-maily": "Automatic status texts and e-mails",
    "Zákazník má včasné informace o doručení dřív, než začne psát na podporu.": "Customers get delivery updates before they start writing to support.",
    "Vratkový hub s fotodokumentací": "Returns hub with photo records",
    "Každá vrácená zásilka je zaevidována se snímkem stavu pro rychlé posouzení.": "Every returned parcel is logged with a photo of its condition for a quick assessment.",
    "Okamžitý pokyn k naskladnění": "Instant restocking instruction",
    "Systém po potvrzení vratky ihned vrátí položku do prodeje a vygeneruje dobropis.": "Once a return is confirmed, the item goes straight back on sale and a credit note is issued.",
    "Vystavování dokladů přes API": "Issuing documents via API",
    "Faktury se generují automaticky v momentě expedice přes stávající fakturační software.": "Invoices are generated automatically at dispatch through your existing invoicing software.",
    "Párování plateb v reálném čase": "Real-time payment matching",
    "Přímé napojení na banku přes API okamžitě označí objednávky jako uhrazené.": "A direct bank API connection marks orders as paid instantly.",
    "Tolerantní párování i bez VS": "Tolerant matching even without a reference",
    "AI algoritmus spáruje platbu podle jména, částky či e-mailu i při překlepu zákazníka.": "The AI matches a payment by name, amount or e-mail even when the customer made a typo.",
    "Automatické dobropisy u vratek": "Automatic credit notes for returns",
    "Při schválené vratce se automaticky vystaví dobropis a odešle platba zpět na kartu.": "An approved return automatically triggers a credit note and a refund to the card.",
    "Žádné ruční datlování dokladů": "No manual typing of documents",
    "Podklady pro účetní se generují samy bez chyb a zpoždění.": "Accounting records are generated on their own, without errors or delays.",
    "Okamžité vyhodnocení pro volače": "Instant summary for the agent",
    "Pár vteřin po položení má operátor na obrazovce shrnutí a další kroky.": "Seconds after hanging up, the agent sees a summary and next steps on screen.",
    "Automatický zápis do CRM": "Automatic CRM entry",
    "Ušetří odhadem 3–5 minut ručního sepisování poznámek po každém hovoru.": "Saves an estimated 3–5 minutes of manual note-taking after every call.",
    "Přepis řeči do textu": "Speech to text",
    "Automatický přepis každého zákaznického hovoru do čitelného textu.": "Every customer call is transcribed automatically into readable text.",
    "AI clustering témat pro vedení": "AI topic clustering for management",
    "Manažerský report ukazuje, co zákazníky nejvíc pálí a co na webu chybí.": "A management report shows what bothers customers most and what the website is missing.",
    "Odbaví rutinní dotazy na stav objednávky, dopravu a výběr velikosti.": "Handles routine questions about order status, shipping and sizing.",
    "✓ Automatická katalogová pipeline": "✓ Automated catalogue pipeline",
    "✓ Čištění produktových fotografií": "✓ Product photo cleanup",
    "✓ Propojení expedice (Balíkobot, DPD, Zásilkovna)": "✓ Dispatch integration (Balíkobot, DPD, Packeta)",
    "✓ Automatická fakturace a párování plateb": "✓ Automated invoicing and payment matching",
    "✓ AI podpora a okamžité vyhodnocení hovorů": "✓ AI support and instant call summaries",
    "✓ Data v EU, kód je váš": "✓ Data in the EU, the code is yours",
    "Příprava na Black Friday & Vánoce": "Getting ready for Black Friday & Christmas",
    "Chcete před sezónou odbourat manuální rutinu a chyby?": "Want to cut manual routine and errors before the season?",
    "Tři klepnutí a kontakt, hned potom si vyberete termín hovoru. Na něm projdeme, kde v provozu ztrácíte nejvíc času.": "Three taps and your contact, then you pick a time for a call. On it we go through where your operation loses the most time.",
    "(můžete víc)": "(select all that apply)",
    "✓ 30 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik.": "✓ 30 minutes, no obligation · We look at 1 specific process of yours and tell you straight whether it makes sense to automate it and at what cost.",
    "AerisQ © 2026 · Provozovatel: Petr Žák ·": "AerisQ © 2026 · Operated by: Petr Žák ·"
   },
   "resort": {
    "Rychlé prototypování": "Rapid prototyping",
    "Enterprise škálovatelnost": "Enterprise scalability",
    "Trénink týmů & přednášky": "Team training & talks",
    "Hotelnictví & restaurace": "Hotels & restaurants",
    "Strojírenství & Výroba": "Machining & Manufacturing",
    "Nabídka": "Offering",
    "Odvětví": "Sectors",
    "nová zpráva z Booking.com: rodina Muller (Německo), pobyt 14.-17.11.": "new message from Booking.com: the Muller family (Germany), stay 14–17 Nov",
    "ANALÝZA →": "ANALYSIS →",
    "dotaz na parkování dodávky + poplatek za labradora + bezlepkovou snídani": "question about van parking + a fee for a labrador + gluten-free breakfast",
    "PROBLÉM 01": "PROBLEM 01",
    "Přetížená recepce a noční e-maily": "An overloaded front desk and night-time e-mails",
    "Hosté píší v němčině, angličtině i polštině. Recepční tráví dopoledne dohledáváním pravidel pro pejsky, parkování nebo pozdní check-in a ručním psaním odpovědí místo věnování se příchozím hostům.": "Guests write in German, English and Polish. Receptionists spend the morning looking up the rules for dogs, parking or late check-in and typing replies by hand instead of looking after arriving guests.",
    "Zpožděné odpovědi v cizích jazycích": "Late replies in foreign languages",
    "Zbytečné telefonáty kvůli základním dotazům": "Unnecessary phone calls about basic questions",
    "Neobsazené wellness sloty bez včasného upsellu": "Empty wellness slots without a timely upsell",
    "PROBLÉM 02": "PROBLEM 02",
    "Papírové dodací listy v kuchyni a baru": "Paper delivery notes in the kitchen and bar",
    "Každé ráno přijíždí závozy zeleniny, masa, nápojů a surovin do pivovaru. Šéfkuchař a provozní tráví večery ručním přepisováním cen a gramáží z umaštěných papírů do pokladního skladu.": "Every morning deliveries of vegetables, meat, drinks and brewery ingredients arrive. The head chef and the manager spend evenings retyping prices and weights from greasy paper into the POS stock system.",
    "Až 8 hodin týdně ztracených přepisováním položek": "Up to 8 hours a week lost retyping items",
    "Zpožděné naskladnění a zkreslený přehled o maržích": "Late stock-in and a distorted view of margins",
    "Riziko chybného zaúčtování DPH a cen surovin": "Risk of wrong VAT postings and ingredient prices",
    "PROBLÉM 03": "PROBLEM 03",
    "Roztříštěný tým a zmatky mezi patry": "A fragmented team and confusion between floors",
    "Recepce neví, které pokoje jsou už uklizené, úklidový tým běhá s papírovým seznamem a restaurace nemá ponětí, kolik hotelových hostů dnes přijde na večeři. Výsledkem jsou prostoje a zbytečný stres.": "The front desk doesn't know which rooms are already clean, housekeeping runs around with a paper list and the restaurant has no idea how many hotel guests will come for dinner. The result is downtime and needless stress.",
    "Zpožděný check-in pro čekající rodiny": "Delayed check-in for waiting families",
    "Plánování směn od oka bez ohledu na počasí a rezervace": "Shift planning by gut feeling, ignoring weather and bookings",
    "Zbytečné odpisy nespotřebovaných surovin (Food Waste)": "Needless write-offs of unused ingredients (food waste)",
    "AI Agent pro hotelovou poštu (Guest Inbox & Concierge)": "AI agent for the hotel inbox (Guest Inbox & Concierge)",
    "Zprávy z Bookingu, webových formulářů i e-mailu padají do jedné fronty. AI okamžitě identifikuje jazyk, záměr hosta i stav jeho rezervace v PMS a navrhne přesnou, přátelskou odpověď k potvrzení jedním klikem.": "Messages from Booking.com, web forms and e-mail land in one queue. The AI instantly identifies the language, the guest's intent and the booking status in the PMS, and drafts an accurate, friendly reply to confirm with one click.",
    "Jazyková detekce:": "Language detection:",
    "Kontrola hotelových pravidel (parking/zvířata):": "House rules check (parking/pets):",
    "Ověřeno v PMS": "Verified in the PMS",
    "Odpověď připravena do 30 vteřin bez ručního psaní": "Reply ready within 30 seconds, no manual typing",
    "Lidská kontrola recepčním před odesláním (HITL)": "Human review by the receptionist before sending (HITL)",
    "Automatická nabídka doplňkových služeb před příjezdem": "Automatic offer of extra services before arrival",
    "Multimodální OCR příjemka z fotky mobilu": "Multimodal OCR goods receipt from a phone photo",
    "Kuchař nebo skladník namíří telefon na papírový dodací list. Vision model vytěží dodavatele, jednotlivé položky, šarže, jednotkové ceny i sazby DPH a propíše příjemku do pokladního skladu.": "The chef or storekeeper points a phone at the paper delivery note. The vision model extracts the supplier, line items, batches, unit prices and VAT rates and writes the goods receipt into the POS stock system.",
    "Digitalizace dodáku:": "Digitising the delivery note:",
    "Párování položek na skladové karty:": "Matching items to stock cards:",
    "Automaticky dle IČO": "Automatic by company ID",
    "Konec ručnímu přepisování po večerech": "No more retyping in the evenings",
    "Okamžitá kontrola rozdílu nákupních cen oproti smlouvě": "Instant check of purchase prices against the contract",
    "Přímé napojení na skladové hospodářství": "Direct connection to stock management",
    "Prediktivní plánování směn a personálu": "Predictive shift and staff planning",
    "Systém kombinuje potvrzené hotelové rezervace, vytížení wellness, předpověď počasí a historickou návštěvnost restaurace. Výsledkem je návrh rozpisu směn, který schvaluje vedoucí provozu.": "The system combines confirmed hotel bookings, wellness occupancy, the weather forecast and historical restaurant traffic. The result is a draft shift roster for the operations manager to approve.",
    "rezervace, počasí, historie": "bookings, weather, history",
    "Výstup:": "Output:",
    "návrh ke schválení": "draft for approval",
    "Rozpis směn pro housekeeping, kuchyni i plac": "Shift roster for housekeeping, kitchen and floor",
    "Notifikace personálu přímo do mobilu": "Staff notifications straight to their phones",
    "Flexibilní reakce na náhlé změny počasí a rezervací": "Flexible response to sudden changes in weather and bookings",
    "Propojený profil hosta (Hotel ↔ Gastro ↔ Wellness)": "Connected guest profile (Hotel ↔ Restaurant ↔ Wellness)",
    "Když host večeří v restauraci nebo navštíví pivovar, obsluha okamžitě vidí jeho preference, případné alergie a účtuje konzumaci přímo na hotelový pokoj bez přepisování meziskladů.": "When a guest dines in the restaurant or visits the brewery, the staff instantly see their preferences and any allergies, and charge consumption straight to the room without manual transfers.",
    "Přenos účtů z restaurace na pokoj:": "Restaurant bills posted to the room:",
    "Okamžitě v reálném čase": "Instantly, in real time",
    "Food waste (odpisy kuchyně):": "Food waste (kitchen write-offs):",
    "přehled denně": "daily overview",
    "Jeden přehledný účet při check-outu": "One clear bill at check-out",
    "Doporučení jídel a degustací na míru profilu hosta": "Dish and tasting recommendations tailored to the guest profile",
    "Hladká koordinace mezi kuchyní, barem a recepcí": "Smooth coordination between kitchen, bar and front desk",
    "07:00 · RÁNO": "07:00 · MORNING",
    "Host odhlášen. Pokojská dostává notifikaci, uklízí a označuje pokoj jako volný pro brzký příjezd bez telefonátů na recepci.": "Guest checked out. Housekeeping gets a notification, cleans and marks the room ready for an early arrival without calling the front desk.",
    "10:00 · ZÁVOZ": "10:00 · DELIVERY",
    "Sklad & Dodáky": "Stock & delivery notes",
    "Závoz masa a zeleniny. Fotka dodáku z mobilu šéfkuchaře se za 4 vteřiny propíše do skladové příjemky pokladny.": "Meat and vegetables delivered. A photo of the delivery note from the chef's phone becomes a POS goods receipt in 4 seconds.",
    "14:00 · PŘÍJEZD": "14:00 · ARRIVAL",
    "AI odesílá přehled wellness procedur a rezervuje hostům stůl v restauraci.": "The AI sends an overview of wellness treatments and books the guests a table in the restaurant.",
    "19:30 · VEČER": "19:30 · EVENING",
    "Plná restaurace. Útraty jdou přímo na pokoje hostů, kuchyně vidí predikci zátěže a minimalizuje zbytečné odpisy surovin.": "A full restaurant. Bills go straight to guest rooms, the kitchen sees the load forecast and keeps ingredient write-offs to a minimum.",
    "Pozdní check-in": "Late check-in",
    "Host přijíždí o půlnoci. Zabezpečený kód z SMS otevírá zámek, ráno se host staví na recepci jen pro snídani.": "A guest arrives at midnight. A secure code from a text message opens the lock; in the morning the guest stops at the front desk only for breakfast.",
    "04 · NEZÁVAZNÁ KONZULTACE": "04 · NO-OBLIGATION CONSULTATION",
    "Ukážeme vám to nad vaším hotelem či restaurací": "We'll show it to you on top of your hotel or restaurant",
    "Tři klepnutí a kontakt, hned potom si vyberete termín 30minutového hovoru. Připravíme ho jen na to, co řešíte vy.": "Three taps and your contact, then you pick a time for a 30-minute call. We prepare it only around what you need to solve.",
    "(můžete víc)": "(select all that apply)",
    "✓ 30 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik.": "✓ 30 minutes, no obligation · We look at 1 specific process of yours and tell you straight whether it makes sense to automate it and at what cost.",
    "Musíme měnit náš stávající rezervační systém nebo pokladnu?": "Do we have to change our current booking system or POS?",
    "V žádném případě. Stavíme integrační můstek nad vašimi stávajícími nástroji (např. Mews, Previo, HotelTime, Storyous, Dotykačka, Vento). Personál i hosté pracují v prostředí, na které jsou zvyklí, a AI funguje jako neviditelný motor na pozadí.": "Not at all. We build an integration bridge on top of your existing tools (e.g. Mews, Previo, HotelTime, Storyous, Dotykačka, Vento). Staff and guests keep working in the environment they know, and the AI runs as an invisible engine in the background.",
    "Co se stane, když AI špatně pochopí dotaz hosta?": "What happens if the AI misunderstands a guest's question?",
    "Veškerá komunikace s hosty funguje v režimu Human-in-the-Loop. AI připraví návrh odpovědi ve správném jazyce včetně odkazu na hotelová pravidla a recepční zprávu jedním klikem schválí, upraví nebo odmítne. Nic neodchází bez vědomí vašeho týmu.": "All guest communication runs in Human-in-the-Loop mode. The AI drafts a reply in the right language, including a link to the house rules, and the receptionist approves, edits or rejects it with one click. Nothing goes out without your team knowing.",
    "Jak přesné je vytěžování dodacích listů v kuchyni?": "How accurate is the delivery note extraction in the kitchen?",
    "Model čte běžné české dodací listy a faktury včetně DPH. Přesnost záleží na kvalitě papíru a fotky, proto systém kontroluje součty a sporné položky zvýrazní k rychlé kontrole člověkem. Přesnost na vašich dodácích změříme v pilotu.": "The model reads common Czech delivery notes and invoices including VAT. Accuracy depends on the paper and photo quality, so the system checks totals and highlights doubtful items for a quick human check. We measure the accuracy on your own delivery notes in the pilot.",
    "Jak rychle je možné systém uvést do provozu?": "How quickly can the system go live?",
    "První modul (např. asistent hotelové pošty nebo digitalizace dodáků) nasazujeme a testujeme na reálných datech během 14–21 dní od odsouhlasení integračních bodů.": "We deploy and test the first module (e.g. the hotel inbox assistant or delivery note digitisation) on real data within 14–21 days of agreeing the integration points.",
    "AerisQ © 2026 · Provozovatel: Petr Žák ·": "AerisQ © 2026 · Operated by: Petr Žák ·"
   },
   "developer": {
    "Rychlé prototypování": "Rapid prototyping",
    "Enterprise škálovatelnost": "Enterprise scalability",
    "Trénink týmů & přednášky": "Team training & talks",
    "Hotelnictví & restaurace": "Hotels & restaurants",
    "Strojírenství & Výroba": "Machining & Manufacturing",
    "Nabídka": "Offering",
    "Odvětví": "Sectors",
    "1 284 inzerátů · 3 nové v zadání": "1,284 listings · 3 new matching the brief",
    "Před": "Before",
    "Zadání": "Brief",
    "Výsledek": "Result",
    "Hlavní třída 63 · 3+1": "Hlavní třída 63 · 2-bed",
    "Brněnská 21 · 2+1": "Brněnská 21 · 1-bed",
    "ukázková data": "sample data",
    "marže po všech nákladech": "margin after all costs",
    "Kape nám baterie v kuchyni.": "The kitchen tap is dripping.",
    "reklamace · voda · předáno instalatérovi": "complaint · water · passed to the plumber",
    "Opravu jsme předali, navrhuje úterý 9–11.": "We've passed on the repair, the plumber suggests Tuesday 9–11.",
    "Všechno, co za vás udělá": "Everything it does for you",
    "Práci, kterou dnes dělá člověk ručně, udělá systém sám.": "Work a person does by hand today, the system does on its own.",
    "Žádné opisování z účtenek, žádné propočty v Excelu, žádné hledání v e-mailech. Tady je celý výčet.": "No copying from receipts, no Excel calculations, no digging through e-mails. Here is the full list.",
    "01 · Na stavbě": "01 · On site",
    "Vyfotíte účtenku": "You photograph the receipt",
    "Fakturu nebo účtenku stačí vyfotit telefonem, třeba hned u pokladny.": "Just snap the invoice or receipt with your phone, right at the till if you like.",
    "Systém ji přečte": "The system reads it",
    "Vyčte dodavatele, položky, částku i DPH. Nic se nepřepisuje ručně.": "It reads the supplier, items, amount and VAT. Nothing is retyped by hand.",
    "Zařadí výdaj": "It files the expense",
    "Sám pozná, ke které stavbě a etapě doklad patří, a navrhne zařazení.": "It works out which project and phase the document belongs to and proposes the posting.",
    "Rozpočet i účetní ví": "The budget and the accountant know",
    "Rozpočet stavby se přepočítá a účetní doklad vidí bez přeposílání.": "The project budget is recalculated and the accountant sees the document without forwarding.",
    "Hledá za vás každý den": "It searches for you every day",
    "Prochází realitní portály, makléře a přímé prodejce podle vašeho zadání.": "It goes through property portals, agents and direct sellers according to your brief.",
    "Slučuje duplicity": "It merges duplicates",
    "Stejný byt od pěti makléřů uvidíte jednou, ne pětkrát.": "You see the same flat from five agents once, not five times.",
    "Počítá marži po všech nákladech": "It calculates the margin after all costs",
    "Kupní cena, rekonstrukce, rezerva, financování, provoz i prodej v jednom čísle.": "Purchase price, renovation, contingency, financing, running costs and sale in one number.",
    "Zná tržní cenu a nájem v lokalitě": "It knows the market price and rent in the area",
    "Porovná nabídku se skutečnými prodeji a nájmy v okolí.": "It compares the offer with actual sales and rents nearby.",
    "Z popisu inzerátu, mapy a fotek pozná, kolik bude stát rekonstrukce.": "From the listing text, the map and the photos it estimates the renovation cost.",
    "Učí se z vašich staveb": "It learns from your projects",
    "Ceny rekonstrukcí zpřesňuje z faktur vašich dokončených projektů.": "It refines renovation costs from the invoices of your completed projects.",
    "Vše v jedné tabulce a v reportu": "Everything in one table and one report",
    "Denní a týdenní přehled nejlepších nabídek rovnou v e-mailu.": "A daily and weekly overview of the best offers straight to your inbox.",
    "Účtenka z fotky": "Receipt from a photo",
    "Vyfotit, zkontrolovat, uložit. Údaje se vyplní samy.": "Snap, check, save. The details fill themselves in.",
    "Automatické zařazení výdajů": "Automatic expense filing",
    "Každý doklad skončí u správné stavby a etapy.": "Every document ends up with the right project and phase.",
    "Rozpočet v reálném čase": "Real-time budget",
    "Kolik je vyčerpáno a kolik zbývá, vidíte ve chvíli, kdy výdaj vznikne.": "You see how much is spent and how much is left the moment the expense happens.",
    "Všechny stavby v telefonu": "All projects on your phone",
    "Náklady a časová osa každého projektu na jednom místě, i na stavbě.": "Costs and the timeline of every project in one place, on site too.",
    "Účetní bez přeposílání": "Accountant without forwarding",
    "Vlastní přístup jen pro čtení. Žádné faktury v e-mailu, žádné ztracené účtenky.": "Their own read-only access. No invoices in e-mails, no lost receipts.",
    "Data pro další nákup": "Data for the next purchase",
    "Skutečné náklady staveb zpřesňují výpočty u dalších nabídek.": "Actual project costs sharpen the calculations for the next offers.",
    "03 · Nájemníci a platby": "03 · Tenants and payments",
    "Jedna schránka pro všechno": "One inbox for everything",
    "E-mail, SMS i WhatsApp nájemníků na jednom místě, bez osobního telefonu.": "Tenants' e-mails, texts and WhatsApp messages in one place, without a personal phone.",
    "Automatické odpovědi": "Automatic replies",
    "Běžné dotazy a reklamace vyřídí systém sám, rychle a s historií.": "Routine questions and complaints are handled by the system, quickly and with full history.",
    "Reklamace se roztřídí samy": "Complaints sort themselves",
    "Systém pozná, o co jde, a předá požadavek správnému dodavateli.": "The system recognises the issue and passes the request to the right contractor.",
    "Párování plateb z banky": "Payment matching from the bank",
    "Ví, kdo zaplatil a kdo ne, bez kontroly výpisů.": "It knows who has paid and who hasn't, without checking statements.",
    "Upomínky samy": "Reminders on their own",
    "Po splatnosti odejde upomínka automaticky, potvrzení platby taky.": "After the due date a reminder goes out automatically, and so does the payment confirmation.",
    "Citlivé věci schvalujete vy": "You approve the sensitive things",
    "Vady, spory a výpovědi systém jen připraví, odeslání je na vás.": "Defects, disputes and notices are only prepared by the system; sending them is up to you.",
    "✓ Jedna databáze od nákupu po nájem": "✓ One database from purchase to lease",
    "✓ Web i mobilní aplikace": "✓ Web and mobile app",
    "✓ Denní a týdenní reporty": "✓ Daily and weekly reports",
    "✓ Data v EU, kód je váš": "✓ Data in the EU, the code is yours",
    "✓ Bez dalších licencí": "✓ No extra licences",
    "Co už běží · stav k 25. 10. 2026": "What is already running · status as of 25 Oct 2026",
    "Žádná roadmapa. Běžící provoz u developera.": "No roadmap. Live operation at a developer.",
    "Klienta nejmenujeme a čísla nezaokrouhlujeme. Tohle je jediné místo na stránce, kde jsou čísla o nás.": "We don't name the client and we don't round the numbers. This is the only place on the page with numbers about us.",
    "Sken nabídek podle zadání": "Offer scan by brief",
    "najde nové inzeráty, sloučí duplicity, spočítá marži a výnos": "finds new listings, merges duplicates, calculates margin and yield",
    "BĚŽÍ": "LIVE",
    "Denní a týdenní report": "Daily and weekly report",
    "pošle souhrn nabídek nad cílovou marží": "sends a summary of offers above the target margin",
    "přečte účtenku nebo fakturu a zařadí výdaj do etapy stavby": "reads a receipt or invoice and files the expense to a construction phase",
    "Přístup účetní": "Accountant access",
    "doklady a platby jen pro čtení, bez přeposílání": "read-only documents and payments, no forwarding",
    "Třídění zpráv nájemníků": "Tenant message triage",
    "rozpozná požadavek, předá ho dodavateli, připraví odpověď": "recognises the request, passes it to a contractor, drafts a reply",
    "Párování plateb a upomínky": "Payment matching and reminders",
    "spáruje platby z banky, po splatnosti pošle upomínku": "matches bank payments, sends a reminder after the due date",
    "Modelový výpočet": "Model calculation",
    "40 nabídek týdně × 20 minut ručního propočtu = přes 13 hodin práce analytika každý týden. Systém je přepočítá při každém skenu.": "40 offers a week × 20 minutes of manual calculation = over 13 hours of analyst work every week. The system recalculates them on every scan.",
    "Ilustrativní předpoklady, ne naměřený výsledek. Skutečná čísla z provozu doplníme po vyhodnocení 30. 11. 2026.": "Illustrative assumptions, not a measured result. We will add real operating numbers after the review on 30 Nov 2026.",
    "Co z toho máte vy": "What's in it for you",
    "Vyděláte na tom, co víte dřív než ostatní.": "You profit from knowing earlier than everyone else.",
    "Nejde o další aplikaci. Jde o to, abyste nekupovali naslepo, nestavěli bez přehledu a nenechávali peníze ležet v administrativě.": "It's not another app. It's about not buying blind, not building without an overview and not leaving money stuck in admin.",
    "Kupujete jen to, co vydělá": "You only buy what makes money",
    "U každé nabídky víte marži po všech nákladech dřív, než pojedete na prohlídku. Špatné obchody odpadnou, než vás stojí čas.": "For every offer you know the margin after all costs before you go to a viewing. Bad deals drop out before they cost you time.",
    "Víc projektů bez dalších lidí": "More projects without more people",
    "Prověřování nabídek, zařazování dokladů a odpovědi nájemníkům dělá systém. Kapacita firmy přestane stát na jednom člověku.": "The system vets offers, files documents and answers tenants. The company's capacity stops depending on one person.",
    "Víte to hned, ne na kontrolním dnu": "You know right away, not at the site meeting",
    "Náklady, časovou osu staveb i platby nájemníků vidíte v telefonu ve chvíli, kdy vzniknou. Rozhodujete o příčině, ne o následku.": "You see costs, project timelines and tenant payments on your phone the moment they happen. You decide about the cause, not the consequence.",
    "Kudy odtékají peníze": "Where the money leaks",
    "Marže se neztrácí jednou velkou chybou. Odtéká po kapkách.": "Margin isn't lost in one big mistake. It drips away.",
    "Každá z těch kapek je malá. Dohromady jsou to obchody, které jste nestihli, a faktury, o kterých se dozvíte poslední.": "Each drop is small. Together they are the deals you missed and the invoices you hear about last.",
    "Nákup": "Purchasing",
    "dobrá nabídka zmizí, než ji někdo spočítá": "a good offer disappears before anyone runs the numbers",
    "propočet v Excelu bez rezervy a úroků": "an Excel calculation with no contingency or interest",
    "nabídky se procházejí ručně, portál po portálu": "offers are checked by hand, portal by portal",
    "účtenka zůstane v autě, rozpočet se dozví pozdě": "the receipt stays in the car, the budget finds out too late",
    "vícepráce domluvená ústně na stavbě": "extra work agreed verbally on site",
    "stav projektu jen v hlavě stavbyvedoucího": "project status only in the site manager's head",
    "Nájem": "Leasing",
    "nájemník čeká na odpověď a odchází": "a tenant waits for a reply and leaves",
    "platba po splatnosti, kterou nikdo nehlídá": "an overdue payment nobody is watching",
    "Přehled": "Overview",
    "čísla z pěti nástrojů a Excelu": "numbers from five tools and Excel",
    "report se skládá ručně před poradou": "the report is put together by hand before the meeting",
    "rozhoduje se podle paměti, ne podle dat": "decisions are made from memory, not from data",
    "developerů trápí zdlouhavé povolování": "of developers struggle with lengthy permitting",
    "firem nesežene dost subdodavatelů": "of companies can't find enough subcontractors",
    "je průměrný zisk developera, stavba tvoří 49 % ceny m²": "is the average developer profit; construction makes up 49 % of the price per m²",
    "Čísla popisují trh, ne naše výsledky.": "These figures describe the market, not our results.",
    "Veřejná ukázka": "Public demo",
    "Než se rozhodnete, proklikejte si to sami.": "Before you decide, click through it yourself.",
    "Přehled, stavby, nájemníci a mobilní aplikace na smyšlených datech. Zbytek systému ukážeme na online hovoru, nad tím, co řešíte vy.": "Overview, projects, tenants and the mobile app on fictional data. We show the rest of the system on an online call, around what you need to solve.",
    "Otevřít ukázku →": "Open the demo →",
    "Mobilní verze": "Mobile version",
    "Přehled, stavby, nájemníci, kalendář": "Overview, projects, tenants, calendar",
    "v ukázce": "in the demo",
    "Mobilní aplikace": "Mobile app",
    "Detailní kalkulace a předpoklady": "Detailed calculations and assumptions",
    "Financování, banka a cash-flow": "Financing, bank and cash flow",
    "Dodavatelé, faktury, záruky, povolení": "Suppliers, invoices, warranties, permits",
    "Data zůstanou vaše": "Your data stays yours",
    "Vaše ceny a smlouvy nikam neodtečou.": "Your prices and contracts don't leak anywhere.",
    "Uložená v EU": "Stored in the EU",
    "Data leží v EU a kód je váš od prvního dne. Žádná licence, kterou vám někdo vypne.": "The data lives in the EU and the code is yours from day one. No licence anyone can switch off.",
    "Účetní jen pro čtení": "Read-only accountant",
    "Účetní vidí doklady a platby, ale nic nezmění. Žádné přeposílání faktur e-mailem.": "The accountant sees documents and payments but can't change anything. No forwarding invoices by e-mail.",
    "Každé číslo má původ": "Every number has a source",
    "Marže není odhad od oka. U každé nabídky je rozpis, ze kterého vyšla.": "The margin isn't a guess. Every offer comes with the breakdown it was calculated from.",
    "Prvních 30 dní": "The first 30 days",
    "Co konkrétně dostanete, ne sliby.": "What exactly you get, not promises.",
    "Mapa vašeho provozu": "A map of your operation",
    "Kde dnes mizí čas a peníze mezi nákupem, stavbou a nájmem.": "Where time and money disappear today between purchasing, construction and leasing.",
    "Odhad úspory z vašich dat": "Savings estimate from your data",
    "Konkrétní číslo z vašich projektů, ne obecný slajd.": "A concrete number from your projects, not a generic slide.",
    "Návrh, co postavit první": "A proposal of what to build first",
    "Jeden modul, který se vám vrátí nejdřív, s cenou a termínem.": "One module that pays back first, with a price and a date.",
    "Start stavby podle návrhu": "Build starts according to the proposal",
    "První modul se staví nad vašimi daty a nástroji, ne v prezentaci.": "The first module is built on top of your data and tools, not in a presentation.",
    "(můžete víc)": "(select all that apply)",
    "✓ 30 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik.": "✓ 30 minutes, no obligation · We look at 1 specific process of yours and tell you straight whether it makes sense to automate it and at what cost.",
    "Kolik to stojí?": "How much does it cost?",
    "Záleží na rozsahu. Orientační cenu řekneme na konci prvního hovoru, dřív než se k čemukoli zavážete.": "It depends on the scope. We give you an indicative price at the end of the first call, before you commit to anything.",
    "AerisQ © 2026 · Provozovatel: Petr Žák ·": "AerisQ © 2026 · Operated by: Petr Žák ·"
   }
  };

  const touchedText = new Map();   // text node -> original Czech text
  const touchedPh = new Map();     // input/textarea -> original placeholder
  const collapse = (s) => s.replace(/\s+/g, ' ').trim();
  let translating = false;

  function translateText() {
    const map = TEXT_EN[slug];
    if (!map) return;
    translating = true;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(n) {
      const en = map[collapse(n.textContent)];
      if (!en) return;
      if (!touchedText.has(n)) touchedText.set(n, n.textContent);
      const lead = n.textContent.match(/^\s*/)[0], trail = n.textContent.match(/\s*$/)[0];
      n.textContent = lead + en + trail;
    });
    document.querySelectorAll('[placeholder]').forEach(function(el) {
      const en = map[collapse(el.getAttribute('placeholder') || '')];
      if (!en) return;
      if (!touchedPh.has(el)) touchedPh.set(el, el.getAttribute('placeholder'));
      el.setAttribute('placeholder', en);
    });
    translating = false;
  }

  function restoreText() {
    touchedText.forEach(function(orig, n) { n.textContent = orig; });
    touchedPh.forEach(function(orig, el) { el.setAttribute('placeholder', orig); });
    touchedText.clear(); touchedPh.clear();
  }

  // Content rendered later (form steps, terminal tabs) gets translated as it appears.
  let pending = false;
  const observer = new MutationObserver(function() {
    if (translating || currentLang !== 'en' || pending) return;
    pending = true;
    requestAnimationFrame(function() { pending = false; translateText(); });
  });

  function setLanguage(lang) {
    if (lang === 'cs') restoreText();
    applyLanguage(lang);
    if (lang === 'en') translateText();
  }

  // Intercept click on navigation language switchers
  function initLangLinks() {
    document.addEventListener('click', function(e) {
      const target = e.target.closest('.aqn-lang a');
      if (!target) return;
      e.preventDefault();
      const isCs = target.textContent.trim().toUpperCase() === 'CS';
      const newLang = isCs ? 'cs' : 'en';
      setLanguage(newLang);
    });
  }

  window.AerisQ_i18n = {
    getLang: () => currentLang,
    setLang: (lang) => setLanguage(lang),
    init: function() {
      initLangLinks();
      setLanguage(currentLang);
      observer.observe(document.body, { childList: true, subtree: true });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.AerisQ_i18n.init());
  } else {
    window.AerisQ_i18n.init();
  }
})();
