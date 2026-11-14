export type Lang = "cs" | "en";

export function resolveLang(raw: string | string[] | undefined): Lang {
  return raw === "en" ? "en" : "cs";
}

const dict = {
  en: {
    navSectors: "Sectors",
    navSectorsAll: "All sectors",
    navOffering: "Offering",
    caseFilterEnterprise: "Enterprise Software & Architecture",
    offeringTrainingLabel: "AI Keynotes & Workshops",
    bookCallBtn: "Book a consultation",
    pgApproachEyebrow: "APPROACH",
    pgApproachTitle: "What we actually deploy — not slides in a strategy deck",
    pgApproachSub: "We pick one pain point we can fix in weeks, not quarters, and connect it to what already works in your business.",
    pgProcessEyebrow: "HOW IT PLAYS OUT",
    pgProcessTitle: "What working together looks like",
    pgDelivEyebrow: "FIRST 30 DAYS",
    pgDelivTitle: "What you actually get, not promises",
    pgFaqEyebrow: "FAQ",
    pgFaqTitle: "Before you reach out",
    pgClosingTitle: "Want to see where you’re actually losing time?",
    pgClosingSub:
      "A free, non-binding 30-minute consultation — we look at the real flow and tell you straight whether AI automation makes commercial sense.",
    pgRelatedOfferingEyebrow: "OTHER OFFERINGS",
    navCaseStudies: "Showcases",
    navCareers: "Careers",
    navAudit: "Book a consultation →",
    readCaseStudyCta: "Explore Showcase →",
    liveDemoCta: "Live Demo →",
    caseEyebrow: "CASE STUDIES & SHOWCASES",
    caseTitle: "Real-world systems, not agency slides.",
    caseSub1: "Production implementations running live at clients, alongside detailed solution showcases with interactive demos. Each covers the operational bottleneck, architecture, and technology stack.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    footerCookies: "Cookie Policy",
    footerCookieSettings: "Cookie Preferences",
    footerEuBadge: "Engineered in Prague · European Union",
    clientPortal: "Client Portal",

    heroBadge: "OPERATIONAL AI AUTOMATION · WORKING PILOT IN 14 BUSINESS DAYS",
    heroTitle1: "Operational AI automation.",
    heroTitle2: "Zero ERP migration required.",
    heroSub:
      "Assistive AI for hotels, developers, e-commerce and manufacturing. AI prepares the work, a person approves it. A working pilot on your data within 14 business days.",
    ctaDeployAI: "Book 30-min free consultation",
    ctaBuildMVP: "Select your industry ↓",
    heroTrust1: "Working pilot within 14 business days",
    heroTrust2: "Zero migration: Direct API layer on your legacy ERP/CRM",
    heroTrust3: "Secure deployment: On-Premise or Private Cloud (GDPR)",
    heroTrust4: "Free & non-binding: honest feasibility check for your workflow",
    stackEyebrow: "CONNECTING TO YOUR SYSTEMS",
    stackTitle: "We connect directly to your existing systems. Zero migration.",
    stackSub: "No need to replace your ERP, CRM, or POS. We connect AI assistants to what you already use and check your specific ERP during the consultation.",
    stackErpLabel: "SYSTEM TYPES WE CONNECT TO",
    stackAiLabel: "AI, ORCHESTRATION & CODE INFRASTRUCTURE",

    aboutEyebrow: "ABOUT US",
    aboutTitle: "Direct collaboration with the people who build it.",
    aboutSub:
      "No sales reps in between. You talk to the people who design and build your system.",
    aboutBizTitle: "AI that keeps your data at home",
    aboutBizRole: "CTU · CHARLES UNIV · EX-AVAST AI RESEARCH",
    aboutBizDesc:
      "Background from CTU, Charles University and AI research at Avast. We can run the models on your own server, so contracts, drawings and guest data never leave the company.",
    aboutFinopsTitle: "AI that does not drain your budget",
    aboutFinopsRole: "LOW MONTHLY COSTS · FAST REPLIES",
    aboutFinopsDesc:
      "Many companies fear unpredictable AI bills. We send the models only what they really need, so running the system costs hundreds to a few thousand crowns a month, not tens of thousands.",
    aboutAiTitle: "Land registry, maps and our own products",
    aboutAiRole: "CZU GEOINFORMATICS · PHASQ & SPEASO FOUNDERS",
    aboutAiDesc:
      "Geoinformatics background from CZU and experience building our own products: the PhasQ land-data startup and the Speaso speech-therapy app. Parcels get checked without clicking through maps by hand.",
    aboutSweTitle: "Security and design people enjoy using",
    aboutSweRole: "EX-AVAST CYBERSECURITY · STRV DESIGN ACADEMY",
    aboutSweDesc:
      "Security habits from Avast and product design from STRV Design Academy. First we find where your work gets stuck, then we build something your people will actually use.",
    aboutBizdevTitle: "We Understand Your Business",
    aboutBizdevRole: "BUSINESS DEVELOPMENT · BUSINESS PROCESSES · ADOPTION",
    aboutBizdevDesc:
      "An experienced business developer on the team knows how companies really run: sales, operations, purchasing and reporting. Before any code, we find where the process loses money and set it up so people actually use the new tool.",
    aboutTrust1: "Background from STRV & Avast",
    aboutTrust2: "Proprietary AI Products (Speaso, PhasQ)",
    aboutTrust3: "Low monthly running costs",
    aboutTrust4: "On your server or a private EU cloud (GDPR)",


    problemLabel: "PROBLEM",
    solutionLabel: "SOLUTION",
    homeCaseStudies: [
      {
        kicker: "LIVE IN PRODUCTION",
        tag: "SURFACE RESTORATION & FIELD SERVICES",
        title: "Field Operations Dispatch, 3D Cadastral & LiDAR Area Calculation & Machinery Rental Hub",
        subhead: "Live deployment for a nationwide contractor: lead scoring, true 3D roof and paving area calculation via GIS & LiDAR (slope, overhangs), crew route dispatch with lodging, and automated billing.",
        problem: "Estimators spent 5–10 minutes manually measuring in 2D map tools that ignored roof pitch, nationwide dispatch caused redundant mileage, and machinery rentals were tracked in spreadsheets.",
        solution: "The system couples ČÚZK cadastre polygons with LiDAR elevation models (DMR 5G) to compute true 3D surface area with pitch and overhangs within 10 seconds, optimizes weekly crew routes with smart lodging, and automates staged billing.",
        tagList: ["3D GIS & LiDAR Area Calculation", "Nationwide Route Planning", "Automated Billing & Follow-up", "Machinery & Scaffolding Rental"],
        safeUrl: "/case-studies/renovace-povrchu?lang=en",
      },
      {
        kicker: "LIVE · AT A DEVELOPER",
        tag: "REAL ESTATE & DEVELOPMENT",
        title: "From Listing to Building Site: Cadastre, Flood Risk, Terrain and Sites in 3D",
        subhead: "Showcase for real estate and construction: cadastre, flood zone, and terrain of a property in one overview, and ongoing builds visible in 3D.",
        problem: "The cadastre, insolvencies, flood maps and terrain are checked by hand, important risks show up only after the purchase, and management sees ongoing builds only through photos in a chat.",
        solution: "The system screens listings and ISIR, pulls the title deed from ČÚZK, runs a geo-check with our PhasQ technology, and compiles an engineering review for your team. Sites are shown in 3D from phone photos.",
        tagList: ["Land Registry (ČÚZK)", "PhasQ geo-check", "Engineering review", "3D site view"],
        safeUrl: "/case-studies/developer?lang=en",
        demoUrl: "/demo/developer?lang=en",
      },
      {
        kicker: "LIVE · 29-ROOM RESORT",
        tag: "HOTELS & RESTAURANTS",
        title: "The Whole Resort in One System: Front Desk, Restaurant, Spa, Shifts and Stock",
        subhead: "A resort with 29 rooms, a restaurant, spa and event halls. Guest replies, upsell, shifts, stock with prediction and table service analytics on top of the PMS and POS.",
        problem: "A small front desk answers guests in several languages, checks free rooms and assembles wedding and corporate event proposals by hand.",
        solution: "Assistive AI checks dates in the PMS and drafts a reply in the guest's language; for events it assembles a first proposal from hall, rooms and menu. The front desk sends it.",
        tagList: ["Hotel PMS", "Replies in the guest's language", "Staff approval", "Delivery notes from photos"],
        safeUrl: "/case-studies/resort?lang=en",
        demoUrl: "/demo/resort?lang=en",
      },
      {
        kicker: "SOLUTION SHOWCASE",
        tag: "E-COMMERCE & LOGISTICS",
        title: "E-Commerce Back-Office: Catalog Pipeline, Invoicing & Returns",
        subhead: "Showcase for an e-commerce brand — automated catalog copy, bank reconciliation in ERP, and self-service returns.",
        problem: "Support agents can spend entire mornings verifying returns, copywriters struggle with catalog copy for new products, and accountants hand-match bank transfers.",
        solution: "AI pipeline prepares product copy and photos for human approval (HITL), automates payment matching and invoicing in ERP, and powers a self-service customer return portal.",
        tagList: ["Catalog AI Pipeline", "ERP Invoicing", "Payment Matching", "Self-Service Returns"],
        safeUrl: "/case-studies/ecommerce?lang=en",
        demoUrl: "/demo/ecommerce?lang=en",
      },
      {
        kicker: "DESIGN PROPOSAL (NOT A PILOT)",
        tag: "MANUFACTURING & ENGINEERING",
        title: "Engineering Drawing Extraction & ERP Job Quoting in 20 Minutes",
        subhead: "Conceptual design proposal: a demonstration of how blueprint extraction (PDF/CAD) and job estimation could work. Notice: this is an architectural proposal, not a deployed pilot.",
        problem: "Estimators extract dimensions and tolerances from drawings by hand and search historical ERP orders, which with queueing can take days per quote.",
        solution: "Multimodal Vision AI parses technical blueprints and matches past jobs in ERP to propose accurate labor standards and machining times, for the engineer to review before the quote goes out.",
        tagList: ["Drawing Extraction (PDF/CAD)", "ERP Job History", "Human-in-the-Loop", "Drafts in 20 Min"],
        safeUrl: "/case-studies/strojirenstvi?lang=en",
        demoUrl: "/demo/strojirenstvi?lang=en",
      },
    ],

    compareEyebrow: "WHERE OTHERS STOP",
    compareTitle: "What you get from us and where others stop",
    compareSub:
      "How the usual options compare, from an advisory study to a working tool on your ERP.",
    compareColWho: "Partner type",
    compareColWhat: "What they deliver",
    compareColWhere: "Where they stop",
    compareRows: [
      { who: "General management consultancies", what: "Slide decks & organizational studies", where: "End with a recommendation. Connecting it to your systems is left to you.", isUs: false },
      { who: "Classic dev agencies", what: "Custom software to rigid spec", where: "Hand over the code. Whether your people actually use it is not their concern.", isUs: false },
      { who: "No-code AI tools", what: "Generic out-of-the-box chatbots", where: "Look good in a demo, fail on exceptions and messy documents in real use.", isUs: false },
      { who: "AerisQ", what: "Assistive AI connected to your ERP, tuned on your data. The code is yours.", where: "A working pilot with written acceptance criteria, optional support afterwards.", isUs: true },
    ],

    notForEveryoneEyebrow: "FILTERING EXPECTATIONS",
    notForEveryoneTitle: "When we are NOT the right fit for you",
    notForEveryoneSub:
      "We respect your time and ours. An engagement only makes sense when we can deliver proven operational value and company leadership is actively involved.",
    notForEveryoneItems: [
      {
        title: "You are looking for the cheapest generic chatbot",
        desc: "We are not a no-code agency assembling generic Make templates. We use workflow tools like n8n strictly for lightweight orchestration — the core engine is custom Python, databases, and direct ERP API integrations.",
      },
      {
        title: "Company leadership has zero time to engage",
        desc: "Automating core operations without decision-makers fails. We need 20 minutes weekly with someone who genuinely understands the business processes.",
      },
      {
        title: "You are looking for an immediate full ERP replacement without prior analysis",
        desc: "We consider complete core system replacement only after thoroughly analyzing its structural limits and true ROI. Primarily, we connect AI assistants to the software and databases you already run, eliminating manual routine without multi-year migration risks.",
      },
      {
        title: "You want AI mainly for PR or a badge on your website",
        desc: "We only build where the result shows up in operations: saved hours, faster quotes or fewer errors. If you do not yet know which process to start with, that is fine. That is exactly what we find together in the free 30-minute consultation.",
      },
    ],

    workshopBannerEyebrow: "EXECUTIVE BRIEFINGS & STRATEGIC ADOPTION",
    workshopBannerTitle: "Looking to align your leadership team or train key operational personnel?",
    workshopBannerSub:
      "We deliver keynotes for leadership and hands-on workshops for leadership and operations. We show what AI costs and how local models work, and build a first prototype on your data in the workshop.",
    workshopBannerItem1: "60–90 min keynote for leadership (AI costs, data privacy, what is realistic today)",
    workshopBannerItem2: "Hands-on workshop (6–10 participants) with a first prototype on your data",
    workshopBannerItem3: "100% of the workshop investment is credited toward subsequent engineering",
    workshopBannerCta: "Explore Keynote & Workshop Formats",
    workshopBannerHref: "/services/team-training",

    homeFaqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    homeFaqTitle: "Everything you need to know before we start",
    homeFaqItems: [
      {
        q: "How much does AI implementation cost and how does the pricing model work?",
        a: "The initial 30-minute consultation is free and non-binding. The follow-up 14-day pilot costs 25,000 CZK: it covers the analysis of your needs and the first working automation with written acceptance criteria. If you continue, the full 25,000 CZK is deducted from the implementation. We are not VAT registered, so the price is final. No surprise extras or hourly billing.",
      },
      {
        q: "Do we need to replace our existing ERP or enterprise software?",
        a: "Absolutely not. We do not force you into risky, multi-year software migrations. We build an assistive integration layer directly on top of the databases, APIs, and systems that already run your business. The AI reads and writes data where your team is already accustomed to working.",
      },
      {
        q: "Who owns the source code and IP once the project is completed?",
        a: "Upon settlement of agreed project milestones, 100% of the custom software, data pipelines, and scripts become your exclusive property. We build no proprietary black boxes. You can run the system in-house, hand it to your IT team, or engage our optional support agreement (SLA).",
      },
      {
        q: "How do you protect business data and prevent public AI model training?",
        a: "We set up zero data retention with AI providers under enterprise data processing agreements and in line with GDPR. Your data is never used to train public models. For the most sensitive documents we can run open models on your own server behind your firewall, without any outbound connection.",
      },
      {
        q: "What prevents the AI from making costly errors in pricing or client messages?",
        a: "We never deploy unconstrained black-box automation. Every workflow operates with Human-in-the-Loop governance: the AI performs the heavy cognitive routine (extracting drawings, calculating surface area, drafting messages) and presents a structured preview. Your expert reviews and approves with a single click. Nothing leaves without human sign-off.",
      },
      {
        q: "How much time and capacity does our team need to commit?",
        a: "Minimal. We require an initial 30-minute scoping session and sample data, followed by 20–30 minutes weekly with one designated domain expert during the 14-day pilot to validate edge cases. All engineering, API integration, and system provisioning are handled entirely by us.",
      },
    ],

    sectorsHomeEyebrow: "SECTOR VERTICALS",
    sectorsHomeTitle: "Operations we understand from the inside.",
    oboryCards: [
      {
        badge: "Real Estate, Development & Construction",
        title: "Real Estate, Development & Construction",
        text: "Cadastre, flood zone and terrain of a property in one overview, a suitability review for the acquisition team, and ongoing builds in 3D from phone photos.",
        systems: "CUZK Land Registry · RUIAN · Real Estate CRM · Investment Financial Models",
        href: "/industries/real-estate-development",
      },
      {
        badge: "Hotels & Restaurants",
        title: "Hotels & Restaurants",
        text: "Multilingual guest reply drafts for staff approval, check-in communication, and daily POS reconciliation.",
        systems: "Hotel PMS · Channel Managers · Gastro POS · Booking APIs",
        href: "/industries/hospitality-restaurants",
      },
      {
        badge: "E-Commerce & Logistics",
        title: "E-commerce & Logistics",
        text: "Automated customer returns, bank payment reconciliation, and supplier catalog feeds; a design for warehouse wave picking.",
        systems: "E-Commerce Platforms · WMS · Logistics APIs · Custom ERP",
        href: "/industries/ecommerce-logistics",
      },
      {
        badge: "Machining & Manufacturing",
        title: "Machining & Manufacturing",
        text: "Drawing-to-quote parsing, BOM norm calculation, and shop floor work order sync.",
        systems: "Enterprise ERP · Industrial MES · CAD / CAM · SQL Databases",
        href: "/industries/machining-manufacturing",
      },
    ],
  },
  cs: {
    navSectors: "Obory",
    navSectorsAll: "Všechny obory",
    navOffering: "Nabídka",
    caseFilterEnterprise: "Podnikový software & architektura",
    offeringTrainingLabel: "AI Prezentace & Workshopy",
    bookCallBtn: "Domluvit konzultaci",
    pgApproachEyebrow: "PŘÍSTUP",
    pgApproachTitle: "Co skutečně nasadíme — ne slidy ve strategii",
    pgApproachSub: "Vybíráme jednu bolest, kterou umíme vyřešit za týdny, ne kvartály, a napojíme ji na to, co už ve firmě funguje.",
    pgProcessEyebrow: "PRŮBĚH",
    pgProcessTitle: "Jak vypadá spolupráce v čase",
    pgDelivEyebrow: "PRVNÍCH 30 DNÍ",
    pgDelivTitle: "Co konkrétně dostanete, ne sliby",
    pgFaqEyebrow: "NEJČASTĚJŠÍ OTÁZKY",
    pgFaqTitle: "Než napíšete zprávu",
    pgClosingTitle: "Chcete vidět, kde konkrétně u vás mizí čas?",
    pgClosingSub:
      "30minutová konzultace zdarma a nezávazně — podíváme se na reálný tok a řekneme na rovinu, zda a jak má AI automatizace smysl.",
    pgRelatedOfferingEyebrow: "DALŠÍ NABÍDKA",
    navCaseStudies: "Ukázky řešení",
    navCareers: "Kariéra",
    navAudit: "Domluvit konzultaci →",
    readCaseStudyCta: "Prozkoumat ukázku →",
    liveDemoCta: "Živá ukázka (Demo)",
    caseEyebrow: "PŘÍPADOVÉ STUDIE & UKÁZKOVÁ ŘEŠENÍ",
    caseTitle: "Reálné systémy v provozu, ne agenturní slidy.",
    caseSub1: "Případové studie nasazené v ostrém provozu u klientů i detailní ukázková řešení s interaktivními demy. U každého najdete popis provozního problému, architekturu řešení a použitý technologický stack.",
    footerPrivacy: "Zásady soukromí",
    footerTerms: "Obchodní podmínky",
    footerCookies: "Zásady cookies",
    footerCookieSettings: "Nastavení cookies",
    footerEuBadge: "Vyvíjeno v Praze · Evropská unie",
    clientPortal: "Klientský portál",

    heroBadge: "AI AUTOMATIZACE PROVOZU FIRMY · FUNKČNÍ PILOT DO 14 PRACOVNÍCH DNŮ",
    heroTitle1: "AI automatizace firemních procesů.",
    heroTitle2: "Bez výměny vašeho ERP.",
    heroSub:
      "Asistivní AI pro hotely, developery, e-commerce i výrobu. Práci připraví AI, schvaluje člověk. Funkční pilot na vašich datech do 14 pracovních dnů.",
    ctaDeployAI: "Domluvit 30min nezávaznou konzultaci",
    ctaBuildMVP: "Vybrat váš obor ↓",
    heroTrust1: "Funkční pilot do 14 pracovních dnů",
    heroTrust2: "Bez migrace: napojení na stávající ERP bez odstávky",
    heroTrust3: "Bezpečný provoz: u vás ve firmě nebo v privátním cloudu (GDPR)",
    heroTrust4: "Nezávazně a zdarma: řekneme na rovinu, zda má AI smysl",
    stackEyebrow: "NAPOJENÍ NA VAŠE SYSTÉMY",
    stackTitle: "Propojíme se přímo s tím, co už ve firmě běží. Bez migrace dat.",
    stackSub: "Nenutíme vás měnit zavedené ERP, CRM ani pokladní systémy. Asistivní AI napojíme na to, co už používáte. Vaše konkrétní ERP prověříme na konzultaci.",
    stackErpLabel: "TYPY SYSTÉMŮ, NA KTERÉ SE NAPOJUJEME",
    stackAiLabel: "AI, AUTOMATIZACE A INFRASTRUKTURA",

    aboutEyebrow: "O NÁS",
    aboutTitle: "Přímá spolupráce s lidmi, kteří to staví.",
    aboutSub:
      "Žádní obchodníci mezi námi. Mluvíte přímo s lidmi, kteří váš systém navrhují a programují.",
    aboutBizTitle: "AI, se kterou data zůstanou doma",
    aboutBizRole: "ČVUT · MFF UK · EX-AVAST AI RESEARCH",
    aboutBizDesc:
      "Zázemí z ČVUT, MFF UK a výzkumu AI v Avastu. Modely umíme provozovat i na vašem serveru, takže smlouvy, výkresy ani data hostů neopustí firmu.",
    aboutFinopsTitle: "AI, která nevysává rozpočet",
    aboutFinopsRole: "NÍZKÉ MĚSÍČNÍ NÁKLADY · RYCHLÉ ODPOVĚDI",
    aboutFinopsDesc:
      "Spousta firem se bojí nepředvídatelných faktur za AI. Modelům posíláme jen to, co opravdu potřebují, takže provoz stojí stovky až nižší tisíce korun měsíčně, ne desítky tisíc.",
    aboutAiTitle: "Katastr, mapy a vlastní produkty",
    aboutAiRole: "ČZU GEOINFORMATIKA · ZAKLADATEL PHASQ & SPEASO",
    aboutAiDesc:
      "Zázemí v geoinformatice z ČZU a zkušenost se stavěním vlastních produktů: startupu PhasQ (geodata a katastr) a aplikace Speaso pro vady řeči. Parcely prověříme bez ručního klikání v mapách.",
    aboutSweTitle: "Bezpečnost a design, se kterým se dobře pracuje",
    aboutSweRole: "EX-AVAST CYBERSECURITY · STRV DESIGN ACADEMY",
    aboutSweDesc:
      "Návyky z kyberbezpečnosti v Avastu a produktový design z STRV Design Academy. Nejdřív zjistíme, kde vám práce drhne, a pak postavíme něco, co lidé budou opravdu používat.",
    aboutBizdevTitle: "Rozumíme vašemu byznysu",
    aboutBizdevRole: "BUSINESS DEVELOPMENT · FIREMNÍ PROCESY · ZAVEDENÍ DO PRAXE",
    aboutBizdevDesc:
      "Zkušený business developer v týmu ví, jak firmy doopravdy fungují: obchod, provoz, nákup i reporting. Ještě před kódem najdeme, kde proces ztrácí peníze, a nastavíme to tak, aby lidé nový nástroj opravdu používali.",
    aboutTrust1: "Zkušenosti z STRV & Avastu",
    aboutTrust2: "Vlastní AI produkty (Speaso, PhasQ)",
    aboutTrust3: "Nízké měsíční náklady na provoz",
    aboutTrust4: "Na vašem serveru nebo v privátním EU cloudu (GDPR)",


    problemLabel: "PROBLÉM",
    solutionLabel: "ŘEŠENÍ",
    homeCaseStudies: [
      {
        kicker: "V PROVOZU · OSTRÉ NASAZENÍ",
        tag: "RENOVACE POVRCHŮ & TERÉNNÍ SLUŽBY",
        title: "Dispečink renovací, 3D výpočet ploch z GIS a LiDARu a správa půjčovny lešení",
        subhead: "Ostré nasazení pro celorepublikovou firmu: scoring poptávek, skutečná 3D výměra střech ze znalosti GIS a LiDARu (sklon, přesahy), plánování tras montážních part s ubytováním, automatická fakturace a follow-up péče.",
        problem: "Obchodníci trávili 5–10 minut na poptávku ručním měřením v 2D mapách, které neznaly sklon a podstřelovaly plochu o 20–40 %, dispečink skládal trasy po republice ručně a pronájem techniky se evidoval v tabulkách.",
        solution: "Systém z parcelního polygonu ČÚZK a laserového výškového modelu (LiDAR DMR 5G) spočítá reálnou 3D plochu se sklonem do 10 sekund, naplánuje optimální týdenní trasy part s ubytováním, automaticky vystavuje zálohové faktury a hlídá zápůjčky techniky.",
        tagList: ["3D výpočet z GIS & LiDARu", "Plánování tras po ČR", "Automatická fakturace & follow-up", "Půjčovna lešení a strojů"],
        safeUrl: "/case-studies/renovace-povrchu",
      },
      {
        kicker: "V PROVOZU · U DEVELOPERA",
        tag: "REALITY & DEVELOPMENT",
        title: "Od inzerátu po stavbu: katastr, záplavy, terén a stavby ve 3D",
        subhead: "Ukázka pro investice a stavby: katastr, záplavové území a terén nemovitosti v jednom přehledu a každá rozpracovaná stavba vidět ve 3D.",
        problem: "Katastr, insolvence, záplavové mapy a terén se dohledávají ručně, podstatná rizika se ukážou až po koupi a stav rozpracovaných staveb zná vedení jen z fotek v chatu.",
        solution: "Systém prověří nabídky a ISIR, stáhne list vlastnictví z ČÚZK, udělá geo-prověrku naší technologií PhasQ a připraví inženýrské posouzení pro váš tým. Stavby ukazuje ve 3D z fotek z mobilu.",
        tagList: ["Katastr nemovitostí (ČÚZK)", "Geo-prověrka PhasQ", "Inženýrské posouzení", "Stavba ve 3D"],
        safeUrl: "/case-studies/developer",
        demoUrl: "/demo/developer",
      },
      {
        kicker: "V PROVOZU · RESORT S 29 POKOJI",
        tag: "HOTELNICTVÍ & GASTRO",
        title: "Celý provoz resortu v jednom systému: recepce, restaurace, wellness, směny i sklad",
        subhead: "Resort s 29 pokoji, restaurací, wellness a sály pro akce. Odpovědi hostům, upsell, směny, sklad s predikcí a přehled obsluhy stolů nad PMS a pokladnou.",
        problem: "Malá recepce odpovídá hostům v několika jazycích, kontroluje volné pokoje a ručně skládá nabídky na svatby a firemní akce.",
        solution: "Asistivní AI ověří termín v PMS a připraví odpověď v jazyce hosta, u akce poskládá první nabídku ze sálu, pokojů a menu. Odesílá recepce.",
        tagList: ["Hotelový PMS", "Odpovědi v jazyce hosta", "Schválení personálem", "Dodací listy z fotky"],
        safeUrl: "/case-studies/resort",
        demoUrl: "/demo/resort",
      },
      {
        kicker: "UKÁZKOVÉ ŘEŠENÍ",
        tag: "E-COMMERCE & LOGISTIKA",
        title: "Zpracování katalogu, fakturace v ERP a samoobslužné vratky",
        subhead: "Ukázka pro e-commerce: produktové popisy a fotky se schválením, párování plateb a faktur v ERP a kanál vratek.",
        problem: "Zákaznická podpora a účtárna tráví hodiny ručním dohledáváním vratek a párováním plateb. Copywriteři nestíhají psát popisky pro stovky nových položek z dodavatelských feedů.",
        solution: "AI připravuje produktové texty a fotky ke schválení, páruje platby a připravuje faktury v ERP a samoobslužný kanál přijímá žádosti o vratku online.",
        tagList: ["Zpracování katalogu", "Fakturace v ERP", "Párování plateb", "Samoobslužné vratky"],
        safeUrl: "/case-studies/ecommerce",
        demoUrl: "/demo/ecommerce",
      },
      {
        kicker: "KONCEPTUÁLNÍ NÁVRH (NENÍ PILOT)",
        tag: "STROJÍRENSTVÍ & ZAKÁZKOVÁ VÝROBA",
        title: "Vytěžování výkresů a předkalkulace zakázek v ERP: návrh nabídky ke kontrole technologem",
        subhead: "Koncepční návrh možného řešení: ukázka, jak by mohlo vypadat vytěžování výkresů v PDF/CAD a odhad pracnosti ke schválení technologem. Upozornění: jedná se o koncepční návrh, nejedná se o nasazený pilot.",
        problem: "Technologové ručně přepisují kótování a materiály z výkresů do tabulek a dohledávají historii podobných zakázek v ERP, což zdržuje odeslání nabídek o několik dní.",
        solution: "AI přečte technický výkres, vyhledá v historii ERP podobné díly a navrhne časy i ceny. Technolog návrh zkontroluje a teprve potom nabídka odchází.",
        tagList: ["Vytěžování výkresů (PDF/CAD)", "Historie zakázek v ERP", "Kontrola technologem", "Návrh do 20 min"],
        safeUrl: "/case-studies/strojirenstvi",
        demoUrl: "/demo/strojirenstvi",
      },
    ],

    compareEyebrow: "V ČEM JSME JINÍ",
    compareTitle: "Co od nás dostanete a kde jiní končí",
    compareSub:
      "Srovnání běžných možností na trhu: od poradenské studie po funkční nástroj nad vaším ERP.",
    compareColWho: "Typ partnera",
    compareColWhat: "Co vám dodají",
    compareColWhere: "Kde jejich práce končí",
    compareRows: [
      { who: "Obecné manažerské poradenství", what: "Strategické prezentace a organizační studie", where: "Skončí doporučením. Napojení na vaše systémy už musíte řešit jinde.", isUs: false },
      { who: "Klasické vývojářské agentury", what: "Kód na zakázku podle striktního zadání", where: "Předají kód. Jestli ho vaši lidé opravdu používají, už neřeší.", isUs: false },
      { who: "Krabicové no-code AI nástroje", what: "Generické chatboty a šablony", where: "Na demu vypadají hezky, v provozu narazí na výjimky a nepořádek v dokumentech.", isUs: false },
      { who: "AerisQ", what: "Asistivní AI napojená na vaše ERP, vyladěná na vašich datech. Kód je váš.", where: "Funkční pilot s písemnými akceptačními kritérii, potom volitelná podpora.", isUs: true },
    ],

    notForEveryoneEyebrow: "ROZUMNÁ OČEKÁVÁNÍ",
    notForEveryoneTitle: "Kdy pro vás nejsme vhodný partner",
    notForEveryoneSub:
      "Spolupráce dává smysl, když umíme přinést měřitelnou úsporu a někdo z vedení se do toho zapojí.",
    notForEveryoneItems: [
      {
        title: "Hledáte nejlevnější řešení nebo obecný chatbot za pár tisíc",
        desc: "Nejsme no-code agentura skládající obecné šablony v Make. Nástroje jako n8n používáme jen pro jednoduché propojení kroků. Jádro řešení tvoří kód na zakázku v Pythonu, databáze a přímé napojení na vaše ERP.",
      },
      {
        title: "Vedení firmy nemá čas se projektu věnovat",
        desc: "Automatizace klíčových procesů bez účasti lidí s rozhodovací pravomocí nefunguje. Potřebujeme 20 minut týdně na validaci zadání s někým, kdo procesům v podniku do hloubky rozumí.",
      },
      {
        title: "Hledáte okamžitou kompletní výměnu celého podnikového systému bez analýzy",
        desc: "Kompletní výměnu stávajícího softwaru zvažujeme až po důkladné analýze jeho limitů a reálné návratnosti. Primárně napojujeme asistivní AI na to, co u vás už běží a funguje, abychom odstranili manuální rutinu bez zbytečných rizik a nákladů.",
      },
      {
        title: "Chcete AI hlavně kvůli PR nebo nálepce na webu",
        desc: "Stavíme jen tam, kde je vidět výsledek v provozu: ušetřené hodiny, rychlejší nabídka nebo méně chyb. Pokud zatím nevíte, kterým procesem začít, nevadí. Právě to společně najdeme na 30minutové konzultaci zdarma.",
      },
    ],

    workshopBannerEyebrow: "PŘEDNÁŠKY A WORKSHOPY",
    workshopBannerTitle: "Hledáte nejprve inspiraci pro vedení nebo proškolení klíčového týmu?",
    workshopBannerSub:
      "Připravíme přednášku pro vedení a praktické workshopy pro vedení i provoz. Ukážeme, kolik AI stojí a jak fungují lokální modely, a na workshopu společně postavíme první prototyp nad vašimi daty.",
    workshopBannerItem1: "Přednáška pro vedení na 60–90 minut (náklady na AI, bezpečnost dat, co je dnes reálné)",
    workshopBannerItem2: "Praktický workshop pro 6–10 lidí s prvním prototypem nad vašimi daty",
    workshopBannerItem3: "100 % ceny workshopu se v plné výši odečítá z následné realizace",
    workshopBannerCta: "Zobrazit přednášky a workshopy",
    workshopBannerHref: "/nabidka/trenink-a-prednasky",

    homeFaqEyebrow: "ČASTÉ DOTAZY",
    homeFaqTitle: "Vše, co potřebujete vědět před zahájením spolupráce",
    homeFaqItems: [
      {
        q: "Kolik implementace AI stojí a jak funguje cenový model?",
        a: "Úvodní 30minutová konzultace je zdarma a nezávazná. Navazující 14denní pilot stojí 25 000 Kč: zahrnuje analýzu vašich potřeb a první funkční automatizaci s písemnými akceptačními kritérii. Když pokračujete, celých 25 000 Kč odečteme z ceny implementace. Nejsme plátci DPH, takže cena je konečná. Žádné nečekané vícepráce ani hodinová fakturace.",
      },
      {
        q: "Musíme kvůli nasazení AI vyměnit naše stávající podnikové ERP?",
        a: "Zásadně ne. Nenutíme vás do drahých a riskantních migrací softwaru. Naše práce spočívá ve vybudování asistivní integrační vrstvy přímo nad systémy a databázemi, které u vás již spolehlivě běží. AI čte a zapisuje data přesně tam, kde jsou vaši lidé zvyklí pracovat.",
      },
      {
        q: "Komu po dokončení patří vytvořený software a zdrojový kód?",
        a: "Po uhrazení sjednaných milníků přechází 100 % vytvořeného kódu, datových modelů a skriptů do vašeho výhradního vlastnictví. Nestavíme proprietární černé skříňky. Systém můžete provozovat sami, předat svému IT týmu, nebo využít naši volitelnou servisní smlouvu (SLA) pro garantovaný dohled.",
      },
      {
        q: "Jak chráníte firemní data a zajistíte, že se na nich nebudou trénovat modely?",
        a: "S poskytovateli AI nastavujeme nulové ukládání dat (Zero Data Retention) na základě smluv o zpracování a v souladu s GDPR. Vaše data se nikdy nepoužijí k trénování veřejných modelů. Pro nejcitlivější dokumenty můžeme provozovat otevřené modely přímo na vašem serveru za firewallem, bez odchozího připojení.",
      },
      {
        q: "Co když AI udělá chybu v cenotvorbě nebo komunikaci s klienty?",
        a: "Zásadně nenasazujeme autonomní automaty bez kontroly. Každé řešení stavíme na principu Human-in-the-Loop: AI provede zdlouhavou rutinu (vytěžení výkresu, přepočet plochy z katastru, návrh odpovědi) a připraví strukturovaný náhled. Váš odborník návrh jedním kliknutím schvaluje. Žádná neověřená hodnota neodejde bez lidského schválení.",
      },
      {
        q: "Kolik času a personální kapacity projekt vyžadovat od našeho týmu?",
        a: "Minimum. Na začátku potřebujeme 30 minut na vyjasnění priorit a předání vzorků dat. Během 14denního pilotu nám stačí 20–30 minut týdně s jedním člověkem z provozu k ověření výstupů. Veškeré programování, napojení API i infrastrukturu řešíme samostatně.",
      },
    ],

    sectorsHomeEyebrow: "OBORY",
    sectorsHomeTitle: "Provozy, kterým rozumíme zevnitř.",
    oboryCards: [
      {
        badge: "Reality, Development & Stavby",
        title: "Reality, Development & Stavby",
        text: "Katastr, záplavové území a terén nemovitosti v jednom přehledu, inženýrské posouzení pro akviziční tým a rozpracované stavby ve 3D z fotek z mobilu.",
        systems: "Katastr ČÚZK · RÚIAN · Realitní CRM · Investiční Excel modely",
        href: "/obory/reality-development",
      },
      {
        badge: "Hotelnictví & Gastro",
        title: "Hotelnictví & Gastro",
        text: "Vícejazyčné návrhy odpovědí ke schválení personálem, check-in komunikace a denní tržby.",
        systems: "Hotelové PMS · Channel manager · Gastro POS · Vlastní systémy",
        href: "/obory/hotelnictvi-restaurace",
      },
      {
        badge: "E-Commerce & Logistika",
        title: "E-commerce & Logistika",
        text: "Automatizace vratek, párování plateb z banky a dodavatelských feedů; návrh chytré expedice.",
        systems: "E-Commerce platformy · WMS · Dopravci · Vlastní ERP",
        href: "/obory/ecommerce-logistika",
      },
      {
        badge: "Strojírenství & Výroba",
        title: "Strojírenství & Výroba",
        text: "Poptávky z výkresů, normování materiálu, párování zakázek a plánování výroby.",
        systems: "Podnikové ERP · Výrobní MES · CAD/CAM · SQL databáze",
        href: "/obory/strojirenstvi-vyroba",
      },
    ],
  },
} as const;

export function getDictionary(lang: Lang) {
  return dict[lang];
}
