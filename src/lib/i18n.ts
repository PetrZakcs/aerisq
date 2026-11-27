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
      "A non-binding 20-minute consultation — we look at the real flow and tell you straight whether AI automation makes commercial sense.",
    pgRelatedOfferingEyebrow: "OTHER OFFERINGS",
    navCaseStudies: "Showcases",
    navCareers: "Careers",
    navAudit: "Book 20 minutes →",
    readCaseStudyCta: "Explore Showcase →",
    liveDemoCta: "Live Demo →",
    caseEyebrow: "CASE STUDIES & SHOWCASES",
    caseTitle: "Real-world systems, not agency slides.",
    caseSub1: "Production implementations running live at clients with interactive demos, architecture blueprints, and real operational outcomes.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    footerCookies: "Cookie Policy",
    footerCookieSettings: "Cookie Preferences",
    footerEuBadge: "Prague",
    clientPortal: "Client Portal",

    heroBadge: "14-DAY PILOT ON YOUR DATA · ROI GUARANTEE",
    heroTitle1: "Assistive AI for Hospitality, Resorts & Operations.",
    heroTitle2: "Live in Production Within 14 Days.",
    heroSub:
      "We build AI concierge systems connected to hotel PMS, automated parcel checks for developers, and operations automation. Seamlessly over your existing systems — 100% human-approved.",
    ctaDeployAI: "Book 20-min consultation",
    ctaBuildMVP: "View delivered projects ↓",
    heroTrust1: "Working pilot in 14 days with guarantee",
    heroTrust2: "Secure connectors to your systems (PMS Mews, PrevIO, ERP, SQL)",
    heroTrust3: "Zero Data Retention: data never leaves (GDPR)",
    heroTrust4: "100% human control: 1-click sign-off",
    stackEyebrow: "CONNECTING TO YOUR SYSTEMS",
    stackTitle: "Direct connection to your existing systems. Zero migration.",
    stackSub: "No need to replace your ERP, CRM, or POS. We connect AI assistants directly to your current tools.",
    stackErpLabel: "SYSTEM TYPES WE CONNECT TO",
    stackAiLabel: "AI, ORCHESTRATION & CODE INFRASTRUCTURE",

    aboutEyebrow: "ABOUT US",
    aboutTitle: "Direct collaboration with the people who build it.",
    aboutSub:
      "On the call, you talk directly with the engineer who builds your solution.",
    aboutBizTitle: "AI that keeps your data at home",
    aboutBizRole: "IN-HOUSE ENGINEERING & SYSTEM INTEGRATION",
    aboutBizDesc:
      "Engineering background and real enterprise development practice. We can run the models on your own server, so contracts, drawings and guest data never leave the company.",
    aboutFinopsTitle: "AI that does not drain your budget",
    aboutFinopsRole: "LOW MONTHLY COSTS · FAST REPLIES",
    aboutFinopsDesc:
      "We feed models only what they truly need. Running the system costs hundreds to low thousands of CZK per month, not tens of thousands.",
    aboutAiTitle: "Land registry, maps and our own products",
    aboutAiRole: "CZU GEOINFORMATICS · PHASQ & SPEASO FOUNDERS",
    aboutAiDesc:
      "Geoinformatics degree from CZU and founder experience building PhasQ (geodata) and Speaso (speech therapy). Fast land due diligence without clicking through maps.",
    aboutSweTitle: "Security and design people enjoy using",
    aboutSweRole: "EX-AVAST CYBERSECURITY · STRV DESIGN ACADEMY",
    aboutSweDesc:
      "Security standards from Avast and product design from STRV Design Academy. We build intuitive tools your team will actually use.",
    aboutBizdevTitle: "We Understand Your Business",
    aboutBizdevRole: "BUSINESS DEVELOPMENT · BUSINESS PROCESSES · ADOPTION",
    aboutBizdevDesc:
      "Hands-on business background across sales, operations, and purchasing. Before writing code, we find where the workflow bleeds money.",
    aboutTrust1: "STRV Academy graduate & Avast background",
    aboutTrust2: "Proprietary Product Development (Speaso, PhasQ)",
    aboutTrust3: "Low monthly running costs",
    aboutTrust4: "On your server or a private EU cloud (GDPR)",


    problemLabel: "PROBLEM",
    solutionLabel: "SOLUTION",
    homeCaseStudies: [
      {
        kicker: "LIVE IN PRODUCTION · RESORT",
        tag: "HOTELS & RESTAURANTS",
        title: "The Whole Resort in One System: Front Desk, Restaurant, Spa, Shifts and Stock",
        subhead: "Resort with 30 rooms, restaurant, and spa. Guest replies, upsell, shifts, predictive stock, and table service over PMS and POS.",
        problem: "Front desk staff manually answered multilingual inquiries, checked room availability, and built event quotes by hand.",
        solution: "AI checks dates in the PMS and drafts replies in the guest's language. For events, it bundles hall, rooms, and catering for staff approval.",
        tagList: ["Hotel PMS", "Replies in the guest's language", "Staff approval", "Delivery notes from photos"],
        safeUrl: "/case-studies/resort?lang=en",
      },
      {
        kicker: "LIVE IN PRODUCTION · DEVELOPER",
        tag: "REAL ESTATE & DEVELOPMENT",
        title: "From Listing to Building Site: Cadastre, Flood Risk, Terrain and Sites in 3D",
        subhead: "Real estate & construction: cadastre, flood zone, and terrain in one overview, and ongoing builds visible in 3D.",
        problem: "Manual screening of cadastre, insolvencies, and flood risk took hours and revealed risks too late. Management only saw construction via phone photos in chat.",
        solution: "Automated title deed retrieval from ČÚZK, PhasQ geo-screening, and an engineering risk summary. Construction sites displayed in 3D from phone photos.",
        tagList: ["Land Registry (ČÚZK)", "PhasQ geo-check", "Engineering review", "3D site view"],
        safeUrl: "/case-studies/developer?lang=en",
      },
      {
        kicker: "LIVE IN PRODUCTION",
        tag: "SURFACE RESTORATION & FIELD SERVICES",
        title: "Field Operations Dispatch, 3D Cadastral & LiDAR Area Calculation & Equipment Logistics",
        subhead: "Live deployment: lead scoring, true 3D roof calculation via GIS & LiDAR (DMP 1G), crew route dispatch with lodging, and automated billing.",
        problem: "Estimators spent 5–10 minutes measuring in 2D map tools that ignored roof pitch and underestimated area by 20–40%. Crew routes and equipment were tracked in spreadsheets.",
        solution: "System calculates true 3D surface area from LiDAR (DMP 1G) in 10 seconds, plans weekly crew routes with lodging, and automates advance billing.",
        tagList: ["3D GIS & LiDAR Area Calculation", "Nationwide Route Planning", "Automated Billing & Follow-up", "Jobsite Equipment Logistics"],
        safeUrl: "/case-studies/renovace-povrchu?lang=en",
      },
      {
        kicker: "LIVE IN PRODUCTION · DATA POST-SEASON",
        tag: "E-COMMERCE & LOGISTICS",
        title: "E-Commerce Back-Office: Catalog Pipeline, Invoicing & Returns",
        subhead: "Live in production: automated catalog copy, bank reconciliation in ERP, and self-service returns. Awaiting first post-season metrics.",
        problem: "Support spent hours verifying returns, copywriters struggled with catalog copy, and accounting hand-matched bank statements.",
        solution: "AI drafts product copy and photos for 1-click human approval, reconciles ERP invoices with bank statements, and runs a self-service return portal.",
        tagList: ["Catalog AI Pipeline", "ERP Invoicing", "Payment Matching", "Self-Service Returns"],
        safeUrl: "/case-studies/ecommerce?lang=en",
      },
      {
        kicker: "DESIGN PROPOSAL (NOT A PILOT)",
        tag: "MANUFACTURING & ENGINEERING",
        title: "Engineering Drawing Extraction & ERP Job Quoting in 20 Minutes",
        subhead: "Conceptual design proposal: blueprint extraction (PDF/CAD) and job estimation. Notice: this is an architectural proposal, not a deployed pilot.",
        problem: "Estimators transcribed drawing dimensions and searched historical ERP orders by hand, delaying quotes by days.",
        solution: "Multimodal AI parses blueprints and compares historical ERP jobs to draft labor and price quotes for engineer approval.",
        tagList: ["Drawing Extraction (PDF/CAD)", "ERP Job History", "Human-in-the-Loop", "Drafts in 20 Min"],
        safeUrl: "/case-studies/strojirenstvi?lang=en",
      },
      {
        kicker: "LIVE IN PRODUCTION · BROKERAGES",
        tag: "REAL ESTATE AGENTS & BROKERAGES",
        title: "Real Estate Broker Cockpit: Cadastre Title Deed Audit, CMA Valuation & Lead Triage",
        subhead: "Live in production: automated title deed audit (ČÚZK), CMA valuation from realized transaction deeds, listing copy, and viewing coordination.",
        problem: "Brokers spent hours manually downloading and deciphering title deeds, guessing market pricing from inflated portal ads, and handling dozens of inquiries by phone.",
        solution: "System audits cadastre title deeds (LV) in 60s, calculates market price brackets from realized deeds, drafts listing copy, and triages portal leads into viewing slots.",
        tagList: ["Cadastre Audit (ČÚZK)", "CMA Realized Price Maps", "Listing Copywriting", "Lead Triage & Viewings"],
        safeUrl: "/case-studies/makleri?lang=en",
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
      "Engagements only make sense when we can deliver measurable operational value and leadership is involved.",
    notForEveryoneItems: [
      {
        title: "You are looking for the cheapest generic chatbot",
        desc: "We do not build generic bots or Make templates. The core is custom Python, databases, and direct ERP integrations.",
      },
      {
        title: "Company leadership has zero time to engage",
        desc: "Automating core workflows without key decision-makers fails. We need 20–30 minutes weekly to validate logic.",
      },
      {
        title: "You are looking for an immediate full ERP replacement without prior analysis",
        desc: "We do not push risky software migrations. We connect assistive AI to what already works to cut manual routine.",
      },
      {
        title: "You want AI mainly for PR or a badge on your website",
        desc: "We only build where results show up in numbers: saved hours, faster quotes, and fewer operational errors.",
      },
    ],

    workshopBannerEyebrow: "EXECUTIVE BRIEFINGS & STRATEGIC ADOPTION",
    workshopBannerTitle: "Looking to align your leadership team or train key operational personnel?",
    workshopBannerSub:
      "We deliver keynotes and hands-on workshops for leadership and operations, covering real costs, local models, and a working prototype on your data.",
    workshopBannerItem1: "60–90 min leadership keynote (AI costs, security, what is viable today)",
    workshopBannerItem2: "Hands-on workshop (6–10 participants) with a prototype on your data",
    workshopBannerItem3: "100% of the workshop fee is credited toward subsequent engineering",
    workshopBannerCta: "Explore Keynote & Workshop Formats",
    workshopBannerHref: "/services/team-training",

    homeFaqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    homeFaqTitle: "Everything you need to know before we start",
    homeFaqItems: [
      {
        q: "How much does AI implementation cost and how does the pricing model work?",
        a: "The initial 20-minute consultation is non-binding. The 14-day pilot costs 25,000 CZK, which is 100% credited toward full implementation if you continue. No surprise extra fees.",
      },
      {
        q: "Do we need to replace our existing ERP or enterprise software?",
        a: "No. We build an assistive integration layer on top of your existing ERP, CRM, and databases. The AI reads and writes where your team already works.",
      },
      {
        q: "Who owns the source code and IP once the project is completed?",
        a: "Upon milestone settlement, 100% of the source code and documentation is yours. You can run it in-house, hand it to your IT, or use our SLA support.",
      },
      {
        q: "How do you protect business data and prevent public AI model training?",
        a: "We guarantee Zero Data Retention in full GDPR compliance. Your data is never used to train public models. For sensitive data, models run on your server.",
      },
      {
        q: "What prevents the AI from making costly errors in pricing or client messages?",
        a: "We build on Human-in-the-Loop governance. AI drafts the structured record and your expert approves it with a single click before anything is written.",
      },
      {
        q: "How much time and capacity does our team need to commit?",
        a: "Minimal. A 20-minute kickoff, and 20–30 minutes weekly with one domain expert during the pilot to verify outputs. We handle all engineering.",
      },
    ],

    sectorsHomeEyebrow: "SELECTED DELIVERIES // ANONYMIZED CASE SHOWCASES",
    sectorsHomeTitle: "Assistive systems saving hundreds of operational hours monthly.",
    oboryCards: [
      {
        badge: "Hotels & Restaurants",
        title: "Hotels & Restaurants",
        text: "Multilingual guest replies for staff sign-off, guest arrival workflows, and automated delivery note processing.",
        systems: "Hotel PMS · Channel Manager · Restaurant POS · Custom Systems",
        href: "/industries/hospitality-restaurants",
      },
      {
        badge: "Real Estate, Development & Construction",
        title: "Real Estate, Development & Construction",
        text: "Cadastre, flood zones, and terrain in one overview, an engineering risk summary, and builds in 3D from phone photos.",
        systems: "CUZK Land Registry · RUIAN · Real Estate CRM · Investment Financial Models",
        href: "/industries/real-estate-development",
      },
      {
        badge: "E-Commerce & Logistics",
        title: "E-commerce & Logistics",
        text: "Automated customer returns, bank reconciliation in ERP, and supplier catalog copy pipelines.",
        systems: "E-Commerce Platforms · WMS · Logistics APIs · Custom ERP",
        href: "/industries/ecommerce-logistics",
      },
      {
        badge: "Surface Restoration & Field Services",
        title: "Surface Restoration & Field Services",
        text: "3D roof and facade surface calculation from LiDAR DMP 1G, automated quote generation, and nationwide crew route dispatch.",
        systems: "CUZK Cadastre · 3D LiDAR (DMP 1G) · Pohoda ERP · Fleet Dispatch",
        href: "/case-studies/renovace-povrchu",
      },
    ],
  },
  cs: {
    navSectors: "Obory",
    navSectorsAll: "Všechny obory",
    navOffering: "Nabídka",
    caseFilterEnterprise: "Podnikový software & architektura",
    offeringTrainingLabel: "AI Prezentace & Workshopy",
    bookCallBtn: "Domluvit 20 minut",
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
      "Nezávazná 20minutová konzultace — podíváme se na reálný tok a řekneme na rovinu, zda a jak má AI automatizace smysl.",
    pgRelatedOfferingEyebrow: "DALŠÍ NABÍDKA",
    navCaseStudies: "Ukázky řešení",
    navCareers: "Kariéra",
    navAudit: "Domluvit 20 minut →",
    readCaseStudyCta: "Prozkoumat ukázku →",
    liveDemoCta: "Živá ukázka (Demo)",
    caseEyebrow: "PŘÍPADOVÉ STUDIE & UKÁZKOVÁ ŘEŠENÍ",
    caseTitle: "Reálné systémy v provozu, ne agenturní slidy.",
    caseSub1: "Případové studie nasazené v ostrém provozu u klientů i detailní ukázková řešení s interaktivními demy. U každého najdete popis provozního problému, architekturu řešení a použitý technologický stack.",
    footerPrivacy: "Zásady soukromí",
    footerTerms: "Obchodní podmínky",
    footerCookies: "Zásady cookies",
    footerCookieSettings: "Nastavení cookies",
    footerEuBadge: "Praha",
    clientPortal: "Klientský portál",

    heroBadge: "14DENNÍ PILOT NA VAŠICH DATECH · GARANCE NÁVRATNOSTI",
    heroTitle1: "Asistivní AI pro hotely, resorty a provoz firem.",
    heroTitle2: "Výsledky v ostrém provozu do 14 dnů.",
    heroSub:
      "Stavíme AI recepční napojené na hotelové PMS, expresní prověrky parcel pro development a provozní automatizaci. Bezpečně nad vašimi systémy — výstupy schvaluje člověk na 1 klik.",
    ctaDeployAI: "Domluvit 20min konzultaci",
    ctaBuildMVP: "Zobrazit realizované projekty ↓",
    heroTrust1: "Funkční pilot do 14 dnů s garancí",
    heroTrust2: "Bezpečné napojení na vaše systémy (PMS Mews, PrevIO, Helios, Pohoda)",
    heroTrust3: "Zero Data Retention: data neopustí firmu (GDPR)",
    heroTrust4: "100% kontrola: člověk schvaluje na 1 klik",
    stackEyebrow: "NAPOJENÍ NA VAŠE SYSTÉMY",
    stackTitle: "Napojení přímo na vaše systémy. Bez migrace dat.",
    stackSub: "Žádná výměna ERP, CRM ani pokladen. Asistivní AI propojíme s tím, co už ve firmě spolehlivě běží.",
    stackErpLabel: "TYPY SYSTÉMŮ, NA KTERÉ SE NAPOJUJEME",
    stackAiLabel: "AI, AUTOMATIZACE A INFRASTRUKTURA",

    aboutEyebrow: "O NÁS",
    aboutTitle: "Přímá spolupráce s lidmi, kteří to staví.",
    aboutSub:
      "Na hovoru mluvíte přímo s tím, kdo vám řešení postaví.",
    aboutBizTitle: "AI, se kterou data zůstanou doma",
    aboutBizRole: "INŽENÝRSKÝ VÝVOJ & SYSTÉMOVÁ INTEGRACE",
    aboutBizDesc:
      "Inženýrské zázemí a praxe s vývojem podnikových systémů. Modely umíme provozovat i na vašem serveru, takže smlouvy, výkresy ani data hostů neopustí firmu.",
    aboutFinopsTitle: "AI, která nevysává rozpočet",
    aboutFinopsRole: "NÍZKÉ MĚSÍČNÍ NÁKLADY · RYCHLÉ ODPOVĚDI",
    aboutFinopsDesc:
      "Modelům posíláme jen podstatná data. Systém odpovídá ve vteřinách a provoz stojí stovky až nižší tisíce korun měsíčně.",
    aboutAiTitle: "Katastr, mapy a vlastní produkty",
    aboutAiRole: "ČZU GEOINFORMATIKA · ZAKLADATEL PHASQ & SPEASO",
    aboutAiDesc:
      "Vysokoškolské zázemí z ČZU a zkušenost z vlastních produktů (PhasQ, Speaso). Prověrky parcel a katastru bez ručního klikání.",
    aboutSweTitle: "Bezpečnost a design, se kterým se dobře pracuje",
    aboutSweRole: "EX-AVAST CYBERSECURITY · STRV DESIGN ACADEMY",
    aboutSweDesc:
      "Návyky z Avastu a produktový design z STRV Design Academy. Stavíme přehledné nástroje, které lidé v provozu rádi používají.",
    aboutBizdevTitle: "Rozumíme vašemu byznysu",
    aboutBizdevRole: "BUSINESS DEVELOPMENT · FIREMNÍ PROCESY · ZAVEDENÍ DO PRAXE",
    aboutBizdevDesc:
      "Zkušenost z reálného byznysu: obchod, provoz, nákup i reporting. Hledáme místa, kde proces ztrácí peníze, ještě před kódem.",
    aboutTrust1: "Absolvent STRV Academy & praxe v Avastu",
    aboutTrust2: "Vývoj vlastních aplikací (Speaso, PhasQ)",
    aboutTrust3: "Nízké měsíční náklady na provoz",
    aboutTrust4: "Na vašem serveru nebo v privátním EU cloudu (GDPR)",


    problemLabel: "PROBLÉM",
    solutionLabel: "ŘEŠENÍ",
    homeCaseStudies: [
      {
        kicker: "V OSTRÉM PROVOZU · RESORT",
        tag: "HOTELNICTVÍ & GASTRO",
        title: "Celý provoz resortu v jednom systému: recepce, restaurace, wellness, směny i sklad",
        subhead: "Resort s 30 pokoji, restaurací a wellness. Rychlé odpovědi hostům, směny, sklad s predikcí a obsluha nad PMS a POS.",
        problem: "Recepce ručně odbavovala vícejazyčné dotazy, kontrolovala volné pokoje a skládala nabídky na svatby a firemní akce.",
        solution: "AI ověří termín v PMS a připraví odpověď v jazyce hosta. U akcí sestaví návrh sálu, pokojů a menu ke schválení recepcí.",
        tagList: ["Hotelový PMS", "Odpovědi v jazyce hosta", "Schválení personálem", "Dodací listy z fotky"],
        safeUrl: "/case-studies/resort",
      },
      {
        kicker: "V OSTRÉM PROVOZU · U DEVELOPERA",
        tag: "REALITY & DEVELOPMENT",
        title: "Od inzerátu po stavbu: katastr, záplavy, terén a stavby ve 3D",
        subhead: "Systém pro investice a stavby: katastr, záplavové území i terén v jednom přehledu a stavby ve 3D.",
        problem: "Ruční prověřování katastru, insolvencí a záplav zdržovalo akvizice. Stav staveb vedení vidělo jen z fotek v chatu.",
        solution: "Automatické stažení LV z ČÚZK, geo-prověrka PhasQ a inženýrský souhrn rizik. Modely staveb ve 3D z fotek z mobilu.",
        tagList: ["Katastr nemovitostí (ČÚZK)", "Geo-prověrka PhasQ", "Inženýrské posouzení", "Stavba ve 3D"],
        safeUrl: "/case-studies/developer",
      },
      {
        kicker: "V OSTRÉM PROVOZU · OSTRÉ NASAZENÍ",
        tag: "RENOVACE POVRCHŮ & TERÉNNÍ SLUŽBY",
        title: "Dispečink renovací, 3D výpočet ploch z GIS a koordinace montážní techniky",
        subhead: "Ostré nasazení: scoring poptávek, 3D výměra střech z LiDARu (DMP 1G), plánování tras part s ubytováním a automatická fakturace.",
        problem: "Ruční měření v 2D mapách neznalo sklon střechy a podstřelovalo plochu o 20–40 %. Trasy montážních part se plánovaly ručně v tabulkách.",
        solution: "Výpočet reálné 3D plochy z LiDARu do 10 sekund, optimalizace tras part s ubytováním a automatické zálohové faktury.",
        tagList: ["3D výpočet z GIS & LiDARu", "Plánování tras po ČR", "Automatická fakturace & follow-up", "Koordinace montážní techniky"],
        safeUrl: "/case-studies/renovace-povrchu",
      },
      {
        kicker: "V OSTRÉM PROVOZU · DATA PO SEZÓNĚ",
        tag: "E-COMMERCE & LOGISTIKA",
        title: "Zpracování katalogu, fakturace v ERP a samoobslužné vratky",
        subhead: "V ostrém provozu: produktové popisy se schválením, párování plateb v ERP a vratky. Čekáme na data po sezóně (Black Friday & Vánoce).",
        problem: "Ruční dohledávání vratek, párování plateb v účtárně a pomalé psaní popisků pro stovky položek z dodavatelských feedů.",
        solution: "AI připraví texty produktů ke schválení, spáruje platby a faktury v ERP a zákaznický portál přijímá vratky online.",
        tagList: ["Zpracování katalogu", "Fakturace v ERP", "Párování plateb", "Samoobslužné vratky"],
        safeUrl: "/case-studies/ecommerce",
      },
      {
        kicker: "KONCEPTUÁLNÍ NÁVRH (NENÍ PILOT)",
        tag: "STROJÍRENSTVÍ & ZAKÁZKOVÁ VÝROBA",
        title: "Vytěžování výkresů a předkalkulace zakázek v ERP",
        subhead: "Koncepční návrh: vytěžování výkresů v PDF/CAD a odhad pracnosti ke schválení technologem. Upozornění: jedná se o koncepční návrh, ne pilot.",
        problem: "Ruční přepisování kót z výkresů a dohledávání podobných zakázek v ERP zdržovalo nabídky o celé dny.",
        solution: "AI vytěží rozměry z výkresu, porovná historii dílů v ERP a navrhne časy i ceny. Technolog návrh zkontroluje před odesláním.",
        tagList: ["Vytěžování výkresů (PDF/CAD)", "Historie zakázek v ERP", "Kontrola technologem", "Návrh do 20 min"],
        safeUrl: "/case-studies/strojirenstvi",
      },
      {
        kicker: "V OSTRÉM PROVOZU · MAKLÉŘI",
        tag: "REALITNÍ KANCELÁŘE & MAKLÉŘI",
        title: "Cockpit pro realitní makléře: prověrka LV z katastru, odhad tržní ceny a třídění zájemců",
        subhead: "V ostrém provozu: prověrka listu vlastnictví (LV) z ČÚZK, odhad tržní ceny z realizovaných prodejů, inzerce a koordinace prohlídek.",
        problem: "Makléři trávili hodiny stahováním a luštěním LV z katastru, odhadováním cen podle nadsazených inzerátů a zdlouhavým obvoláváním desítek zájemců z portálů.",
        solution: "Systém prověří LV a zástavy do 60 s, spočítá reálnou cenu z kupních smluv ČÚZK, vytvoří inzerát a automaticky roztřídí zájemce na prohlídkový den.",
        tagList: ["Prověrka LV (ČÚZK)", "Cenové mapy prodejů", "Tvorba inzerce", "Kvalifikace zájemců & prohlídky"],
        safeUrl: "/case-studies/makleri",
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
      "Spolupráce dává smysl, když umíme přinést měřitelnou úsporu a vedení firmy se do ní zapojí.",
    notForEveryoneItems: [
      {
        title: "Hledáte nejlevnější řešení nebo obecný chatbot za pár tisíc",
        desc: "Nestavíme generické chatboty ani no-code šablony v Make. Jádro tvoří robustní kód v Pythonu, databáze a přímé napojení na vaše ERP.",
      },
      {
        title: "Vedení firmy nemá čas se projektu věnovat",
        desc: "Automatizace bez zapojení klíčových lidí nefunguje. Potřebujeme 20–30 minut týdně na validaci zadání s někým, kdo procesům do hloubky rozumí.",
      },
      {
        title: "Hledáte okamžitou kompletní výměnu celého podnikového systému bez analýzy",
        desc: "Nenutíme vás do rizikových výměn softwaru. Primárně napojujeme asistivní AI na to, co u vás už spolehlivě běží, abychom odstranili manuální rutinu.",
      },
      {
        title: "Chcete AI hlavně kvůli PR nebo nálepce na webu",
        desc: "Stavíme jen tam, kde je vidět měřitelný výsledek: ušetřené hodiny, rychlejší nabídky nebo méně chyb v datech.",
      },
    ],

    workshopBannerEyebrow: "PŘEDNÁŠKY A WORKSHOPY",
    workshopBannerTitle: "Hledáte nejprve inspiraci pro vedení nebo proškolení klíčového týmu?",
    workshopBannerSub:
      "Přednášky a praktické workshopy pro vedení i provoz. Ukážeme reálné náklady na AI, lokální modely a společně postavíme první prototyp nad vašimi daty.",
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
        a: "Úvodní 20minutová konzultace je nezávazná. 14denní pilot stojí 25 000 Kč a při pokračování celou částku 100% odečteme z ceny implementace. Žádné nečekané vícepráce.",
      },
      {
        q: "Musíme kvůli nasazení AI vyměnit naše stávající podnikové ERP?",
        a: "Zásadně ne. Stavíme integrační vrstvu přímo nad vaším stávajícím ERP či databází. AI čte i zapisuje přesně tam, kde je váš tým zvyklý pracovat.",
      },
      {
        q: "Komu po dokončení patří vytvořený software a zdrojový kód?",
        a: "Po uhrazení milníků je 100 % vytvořeného kódu a dokumentace vaše. Systém můžete provozovat sami, předat svému IT, nebo využít naši podporu (SLA).",
      },
      {
        q: "Jak chráníte firemní data a zajistíte, že se na nich nebudou trénovat modely?",
        a: "Garantujeme nulové ukládání dat (Zero Data Retention) v souladu s GDPR. Vaše data se na modelech netrénují. Pro citlivá data provozujeme modely přímo na vašem serveru.",
      },
      {
        q: "Co když AI udělá chybu v cenotvorbě nebo komunikaci s klienty?",
        a: "Pracujeme na principu Human-in-the-Loop. AI připraví rutinní podklad a váš odborník ho jedním klikem schvaluje. Žádný neověřený údaj neodejde bez lidského schválení.",
      },
      {
        q: "Kolik času a personální kapacity projekt vyžadovat od našeho týmu?",
        a: "Minimum. Na začátku 20 minut na vyjasnění priorit, během pilotu 20–30 minut týdně s jedním člověkem z provozu k ověření výstupů. Veškerý vývoj řešíme sami.",
      },
    ],

    sectorsHomeEyebrow: "VÝBĚR Z REALIZACÍ // ANONYMIZOVANÉ UKÁZKY PROJEKTŮ",
    sectorsHomeTitle: "Systémy, které v českých firmách šetří stovky hodin měsíčně.",
    oboryCards: [
      {
        badge: "Hotelnictví & Gastro",
        title: "Hotelnictví & Gastro",
        text: "Vícejazyčné návrhy odpovědí ke schválení personálem, check-in komunikace a automatické dodací listy do skladu.",
        systems: "Hotelové PMS · Channel manager · Gastro POS · Vlastní systémy",
        href: "/obory/hotelnictvi-restaurace",
      },
      {
        badge: "Reality, Development & Stavby",
        title: "Reality, Development & Stavby",
        text: "Katastr, záplavové území i terén v jednom přehledu, inženýrské posouzení rizik a stavby ve 3D z fotek z mobilu.",
        systems: "Katastr ČÚZK · RÚIAN · Realitní CRM · Investiční Excel modely",
        href: "/obory/reality-development",
      },
      {
        badge: "E-Commerce & Logistika",
        title: "E-commerce & Logistika",
        text: "Automatizace vratek, párování plateb z banky a příprava katalogu z dodavatelských feedů ke schválení.",
        systems: "E-Commerce platformy · WMS · Dopravci · Vlastní ERP",
        href: "/obory/ecommerce-logistika",
      },
      {
        badge: "Renovace povrchů & Terénní servis",
        title: "Renovace povrchů & Terénní servis",
        text: "3D výpočet plochy střech a fasád z LiDARu DMP 1G, automatická tvorba cenových nabídek a plánování tras posádek s ubytováním.",
        systems: "ČÚZK Katastr · 3D LiDAR (DMP 1G) · Pohoda ERP · Flotilový dispečink",
        href: "/case-studies/surface-dispatch",
      },
    ],
  },
} as const;

export function getDictionary(lang: Lang) {
  return dict[lang];
}
