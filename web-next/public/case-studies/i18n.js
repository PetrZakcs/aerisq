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
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & RETAIL · HLEDÁME PILOTNÍ E-SHOP',
        heroTitle: 'Jak e-shop připravit na vánoční nápor bez brigádníků a zbytečných chyb.',
        heroLead: 'Ukázka 4 procesů, které umíme e-shopu nasadit před hlavní sezónou: pipeline pro produkty i studiové čištění fotek, automatizace expedice a sledování zásilek (napojení e-shopu na Balíkobot a dopravce bez ručního přepisování adres), automatické doklady a párování plateb přes API a AI zákaznická podpora s vyhodnocením hovorů. Data v ukázce jsou smyšlená. Hledáme první e-shop, se kterým to nasadíme naostro.',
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
        heroBadge: 'E-COMMERCE & RETAIL · SOLUTION BLUEPRINT · LOOKING FOR A PILOT STORE',
        heroTitle: 'How to prepare an e-commerce store for peak holiday rush without temp hires or errors.',
        heroLead: 'A blueprint of four automations we can deploy for an online store ahead of peak season: product onboarding with AI studio photo cleanup, courier dispatch and proactive tracking (connecting the store to Balíkobot and couriers without manual address typing), automated invoicing and payment matching via APIs, and AI customer support with call summaries. The demo runs on fictional data. We are looking for the first store to run it in production.',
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
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · STROJÍRENSTVÍ & VÝROBA · HLEDÁME PILOTNÍHO KLIENTA',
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
        heroBadge: 'MACHINING & MANUFACTURING · SOLUTION BLUEPRINT · LOOKING FOR A PILOT CLIENT',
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
        heroBadge: 'UKÁZKOVÉ ŘEŠENÍ · HOTELNICTVÍ & RESORT · HLEDÁME PILOTNÍ PROVOZ',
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
        heroBadge: 'HOSPITALITY & RESORT · SOLUTION BLUEPRINT · LOOKING FOR A PILOT PROPERTY',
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
