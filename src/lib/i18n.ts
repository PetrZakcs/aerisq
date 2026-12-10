export type Lang = "cs" | "en";

export function resolveLang(raw: string | string[] | undefined): Lang {
  return raw === "en" ? "en" : "cs";
}

const dict = {
  en: {
    navSectors: "Sectors",
    navSectorsAll: "All sectors",
    navOffering: "Offering",
    caseFilterEnterprise: "Tailored automation & apps",
    offeringTrainingLabel: "Workshops and talks",
    bookCallBtn: "Book a consultation",
    pgApproachEyebrow: "Approach",
    pgApproachTitle: "What we actually deploy. Not slides in a strategy deck",
    pgApproachSub: "We pick one pain point we can fix in weeks, not quarters, and connect it to what already works in your business.",
    pgProcessEyebrow: "How it plays out",
    pgProcessTitle: "What working together looks like",
    pgDelivEyebrow: "First 30 days",
    pgDelivTitle: "What you actually get, not promises",
    pgFaqEyebrow: "FAQ",
    pgFaqTitle: "Before you reach out",
    pgClosingTitle: "Want to see where you’re actually losing time?",
    pgClosingSub:
      "A non-binding 20-minute consultation. We look at the real flow and tell you straight whether AI automation makes commercial sense.",
    pgRelatedOfferingEyebrow: "Other services",
    navCaseStudies: "Showcases",
    navCareers: "Careers",
    navAudit: "Book 20 minutes →",
    readCaseStudyCta: "Explore Showcase →",
    liveDemoCta: "Live Demo →",
    caseEyebrow: "CASE STUDIES & SHOWCASES",
    caseTitle: "Real-world systems, not agency slides.",
    caseSub1: "Systems running at our clients that we keep extending. Each shows what held the business back, what we built and a demo to try.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
    footerCookies: "Cookie Policy",
    footerCookieSettings: "Cookie Preferences",
    footerEuBadge: "Prague",
    clientPortal: "Client Portal",

    heroBadge: "14-DAY PILOT ON YOUR DATA · ROI GUARANTEE",
    heroTitle1: "Assistive AI for Hospitality, Resorts & Operations.",
    heroTitle2: "A First Working Part Within 14 Days.",
    heroSub:
      "We build AI concierge systems connected to hotel PMS, automated parcel checks for developers, and operations automation. Seamlessly over your existing systems, 100% human-approved.",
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
    aboutBizTitle: "Works inside the tools you already run",
    aboutBizRole: "SEAMLESS SOFTWARE INTEGRATION",
    aboutBizDesc:
      "We plug directly into your booking desk, accounting and warehouse without replacing your software.",
    aboutFinopsTitle: "Low running costs with zero per-seat fees",
    aboutFinopsRole: "LOW MONTHLY COST · NO VENDOR LOCK-IN",
    aboutFinopsDesc:
      "Once delivered, the system is yours and runs for hundreds to low thousands of CZK per month — never endless per-employee subscriptions.",
    aboutAiTitle: "Land registry, maps and 3D site tracking",
    aboutAiRole: "MAPS, PARCEL CHECKS & 3D SITES",
    aboutAiDesc:
      "Fast parcel checks across registry, flood zones and utilities via PhasQ plus 3D views of ongoing construction from mobile photos.",
    aboutSweTitle: "Tools your staff adopt in 5 minutes",
    aboutSweRole: "DATA SECURITY & CLEAN DESIGN",
    aboutSweDesc:
      "We design calm interfaces for busy front desks and site managers — clear 1-click approvals with strict GDPR data protection.",
    aboutBizdevTitle: "Focused on margin and payback, not tech hype",
    aboutBizdevRole: "OPERATIONS, SALES & REAL PAYBACK",
    aboutBizdevDesc:
      "Hands-on experience across hospitality, real estate and retail. Before building anything, we find where hours and money actually leak.",
    aboutTrust1: "STRV Academy graduate & Avast background",
    aboutTrust2: "Proprietary Product Development (Speaso, PhasQ)",
    aboutTrust3: "Low monthly running costs",
    aboutTrust4: "On your server or a private EU cloud (GDPR)",


    problemLabel: "PROBLEM",
    solutionLabel: "SOLUTION",
    homeCaseStudies: [
      {
        kicker: "LIVE · BOUTIQUE HOTEL",
        tag: "HOTELS & RESTAURANTS",
        title: "The Whole Hotel in One System: Front Desk, Events, Restaurant, Stock and Shifts",
        subhead: "A boutique hotel with a spa and about 30 rooms. The small team saves 35–45 hours a month.",
        problem: "The front desk answered guests in several languages by hand and wedding arrangements lived in one person's head.",
        solution: "Reply drafts in 3–5 s from the booking system, a second brain for events and weddings, stock from a delivery-note photo.",
        tagList: ["Booking system", "5 languages", "Staff approval", "Delivery notes from photos"],
        safeUrl: "/case-studies/resort?lang=en",
      },
      {
        kicker: "PARTLY LIVE · DEVELOPER",
        tag: "REAL ESTATE & DEVELOPMENT",
        title: "From Listing to Selling Units: One System for a Developer",
        subhead: "A seven-part parcel check in under 2 minutes and a 3D site view from phone photos in under 60 s, running on 4 sites.",
        problem: "Checking one parcel took 2–4 hours by hand and risks showed up late. Management saw sites only through chat photos.",
        solution: "Parcel check across seven risk areas, an acquisition memo with a traffic light, the site in 3D, budget and invoice checks.",
        tagList: ["Land Registry (ČÚZK)", "PhasQ geo-check", "3D site view", "Budgets and invoices"],
        safeUrl: "/case-studies/developer?lang=en",
      },
      {
        kicker: "LIVE · EVALUATING THE SEASON",
        tag: "SURFACE RESTORATION & FIELD SERVICES",
        title: "Field Operations Dispatch, 3D Cadastral & LiDAR Area Calculation & Equipment Logistics",
        subhead: "Ran the whole season (until November): request sorting, 3D roof area, crew routes with lodging and billing. We are evaluating the numbers now.",
        problem: "Measuring in 2D maps ignored roof pitch, so the area came out smaller than it really is. Crew routes and equipment were tracked in spreadsheets.",
        solution: "Roof area with pitch from aerial 3D data in 10 seconds, a weekly crew plan with lodging, and deposit and final invoices.",
        tagList: ["3D GIS & LiDAR Area Calculation", "Nationwide Route Planning", "Automated Billing & Follow-up", "Jobsite Equipment Logistics"],
        safeUrl: "/case-studies/renovace-povrchu?lang=en",
      },
      {
        kicker: "LAUNCHED · RESULTS AFTER THE SEASON",
        tag: "E-COMMERCE & LOGISTICS",
        title: "E-Commerce Back-Office: Catalog Pipeline, Invoicing & Returns",
        subhead: "We built and launched catalog processing, payment matching and invoicing in the ERP, and self-service returns. Results will be evaluated after the season.",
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
        kicker: "SHOWCASE · ESTATE AGENCIES",
        tag: "REAL ESTATE AGENTS & BROKERAGES",
        title: "An Assistant for Estate Agents: Property Check, Price Estimate and Picking the Right Buyer",
        subhead: "Live at an estate agency: title deed check, a price estimate from real sales and every enquirer assessed for fit, so the agent knows whom to call first.",
        problem: "Agents read title deeds by hand, priced from inflated listings and called every enquirer the same way, including those who would never buy.",
        solution: "Title deed check within 60 s, a price range from real sales, and every enquirer assessed for financing, fit and seriousness; the agent decides whom to invite.",
        tagList: ["Title deed check", "Prices from real sales", "Enquirer suitability", "Viewing day"],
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
        q: "How much does it cost and how does the 14-day pilot work?",
        a: "The first 20-minute call is non-binding. For 25,000 CZK you get the 14-day pilot: an analysis of your operation, a tailored solution roadmap and a first working product on your data. The roadmap and the product stay yours. If you continue, the full 25,000 CZK is credited toward the final price.",
      },
      {
        q: "Do we need to replace our accounting or booking software?",
        a: "Not at all. We plug directly into your current booking desk, accounting or warehouse tools. Your team keeps working in the software they already know.",
      },
      {
        q: "Who owns the system once it goes live?",
        a: "Once settled, 100% of the system belongs to your company. No endless per-user subscriptions — you own it and stay completely independent.",
      },
      {
        q: "How do you protect contracts, financial records and guest data?",
        a: "Your data is never used to train external AI models and remains strictly GDPR-compliant.",
      },
      {
        q: "What stops the system from sending a wrong price or guest message?",
        a: "Nothing leaves without human sign-off. The assistant drafts the reply, quote or stock entry and your staff approves it with a single click.",
      },
      {
        q: "How much of our team's time does setup require?",
        a: "Very little. One 20-minute kickoff call, plus about 20 minutes per week with one person from operations to review live drafts. We handle all the technical work.",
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
        systems: "Online store · Stock · Carriers · Accounting",
        href: "/industries/ecommerce-logistics",
      },
      {
        badge: "Surface Restoration & Field Services",
        title: "Surface Restoration & Field Services",
        text: "Roof area from aerial 3D data in 10 seconds, quotes from your price list and a weekly crew plan across the country.",
        systems: "Land registry · Aerial 3D data · Pohoda · Crew plan",
        href: "/case-studies/renovace-povrchu",
      },
    ],
  },
  cs: {
    navSectors: "Obory",
    navSectorsAll: "Všechny obory",
    navOffering: "Nabídka",
    caseFilterEnterprise: "Automatizace a aplikace na míru",
    offeringTrainingLabel: "Workshopy a přednášky",
    bookCallBtn: "Domluvit 20 minut",
    pgApproachEyebrow: "Přístup",
    pgApproachTitle: "Co skutečně nasadíme, ne slidy ve strategii",
    pgApproachSub: "Vybíráme jednu bolest, kterou umíme vyřešit za týdny, ne kvartály, a napojíme ji na to, co už ve firmě funguje.",
    pgProcessEyebrow: "Průběh",
    pgProcessTitle: "Jak vypadá spolupráce v čase",
    pgDelivEyebrow: "Prvních 30 dní",
    pgDelivTitle: "Co konkrétně dostanete, ne sliby",
    pgFaqEyebrow: "Nejčastější otázky",
    pgFaqTitle: "Než napíšete zprávu",
    pgClosingTitle: "Chcete vidět, kde konkrétně u vás mizí čas?",
    pgClosingSub:
      "Nezávazná 20minutová konzultace, podíváme se na reálný tok a řekneme na rovinu, zda a jak má AI automatizace smysl.",
    pgRelatedOfferingEyebrow: "Další nabídka",
    navCaseStudies: "Ukázky řešení",
    navCareers: "Kariéra",
    navAudit: "Domluvit 20 minut →",
    readCaseStudyCta: "Prozkoumat ukázku →",
    liveDemoCta: "Živá ukázka (Demo)",
    caseEyebrow: "PŘÍPADOVÉ STUDIE & UKÁZKOVÁ ŘEŠENÍ",
    caseTitle: "Reálné systémy v provozu, ne agenturní slidy.",
    caseSub1: "Systémy, které běží u našich klientů a které dál rozšiřujeme. U každého najdete, co firmu brzdilo, co jsme postavili a ukázku na vyzkoušení.",
    footerPrivacy: "Zásady soukromí",
    footerTerms: "Obchodní podmínky",
    footerCookies: "Zásady cookies",
    footerCookieSettings: "Nastavení cookies",
    footerEuBadge: "Praha",
    clientPortal: "Klientský portál",

    heroBadge: "14DENNÍ PILOT NA VAŠICH DATECH · GARANCE NÁVRATNOSTI",
    heroTitle1: "Asistivní AI pro hotely, resorty a provoz firem.",
    heroTitle2: "První funkční část do 14 dnů.",
    heroSub:
      "Stavíme AI recepční napojené na hotelové PMS, expresní prověrky parcel pro development a provozní automatizaci. Bezpečně nad vašimi systémy, výstupy schvaluje člověk na 1 klik.",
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
    aboutBizTitle: "Propojíme programy, na které jste zvyklí",
    aboutBizRole: "NAPOJENÍ NA STÁVAJÍCÍ SYSTÉMY",
    aboutBizDesc:
      "Napojíme se přímo na vaši recepci, účetnictví i sklad bez výměny softwaru.",
    aboutFinopsTitle: "Nízké měsíční náklady bez poplatků za uživatele",
    aboutFinopsRole: "NÍZKÝ PROVOZ · ŽÁDNÝ DOŽIVOTNÍ PRONÁJEM",
    aboutFinopsDesc:
      "Po předání systém patří vám a běží s náklady ve stovkách korun měsíčně — žádné licenční poplatky za každého zaměstnance.",
    aboutAiTitle: "Katastr, mapy a přehledy staveb",
    aboutAiRole: "MAPY, POZEMKY & STAVBY VE 3D",
    aboutAiDesc:
      "Prověrky parcel, záplavových území a sítí přes vlastní geodata (PhasQ) i rychlé 3D modely rozpracovaných staveb z mobilu.",
    aboutSweTitle: "Rozhraní, které tým přijme za 5 minut",
    aboutSweRole: "BEZPEČNOST & JEDNODUCHÉ OVLÁDÁNÍ",
    aboutSweDesc:
      "Stavíme nástroje, se kterými lidé na recepci nebo stavbě rádi pracují — jasné schválení jedním klikem a ochrana dat v souladu s GDPR.",
    aboutBizdevTitle: "Hledáme úsporu peněz, ne práci pro IT",
    aboutBizdevRole: "OBCHOD, PROVOZ & NÁVRATNOST",
    aboutBizdevDesc:
      "Rozumíme reálnému chodu hotelů, realit i obchodu. Ještě před spuštěním spočítáme, kde firma ztrácí čas a kdy se systém zaplatí.",
    aboutTrust1: "Absolvent STRV Academy & praxe v Avastu",
    aboutTrust2: "Vývoj vlastních aplikací (Speaso, PhasQ)",
    aboutTrust3: "Nízké měsíční náklady na provoz",
    aboutTrust4: "Na vašem serveru nebo v privátním EU cloudu (GDPR)",


    problemLabel: "PROBLÉM",
    solutionLabel: "ŘEŠENÍ",
    homeCaseStudies: [
      {
        kicker: "V PROVOZU · BUTIKOVÝ HOTEL",
        tag: "HOTELNICTVÍ & GASTRO",
        title: "Celý provoz hotelu v jednom systému: recepce, akce, restaurace, sklad i směny",
        subhead: "Butikový hotel s wellness a zhruba 30 pokoji. Malý tým šetří 35–45 hodin měsíčně.",
        problem: "Recepce ručně odpovídala hostům v několika jazycích a domluvy svateb zůstávaly v hlavě jednoho člověka.",
        solution: "Návrh odpovědi za 3–5 s z rezervačního systému, druhý mozek pro akce a svatby, sklad z fotky dodacího listu.",
        tagList: ["Rezervační systém", "5 jazyků", "Schválení personálem", "Dodací listy z fotky"],
        safeUrl: "/case-studies/resort",
      },
      {
        kicker: "ČÁSTEČNĚ V PROVOZU · DEVELOPER",
        tag: "REALITY & DEVELOPMENT",
        title: "Od inzerátu po prodej bytů: jeden systém pro developera",
        subhead: "Prověrka parcely v sedmi okruzích do 2 minut a stavba ve 3D z fotek z mobilu do 60 s, v provozu na 4 stavbách.",
        problem: "Prověrka jedné parcely zabrala 2–4 hodiny a rizika se ukázala pozdě. Stav staveb vedení vidělo jen z fotek v chatu.",
        solution: "Prověrka sedmi okruhů rizik, akviziční list se semaforem, stavba ve 3D a kontrola rozpočtů a faktur.",
        tagList: ["Katastr (ČÚZK)", "Geo-prověrka PhasQ", "Stavba ve 3D", "Rozpočty a faktury"],
        safeUrl: "/case-studies/developer",
      },
      {
        kicker: "V PROVOZU · ČÍSLA ZA SEZÓNU VYHODNOCUJEME",
        tag: "RENOVACE POVRCHŮ & TERÉNNÍ SLUŽBY",
        title: "Dispečink renovací, 3D výpočet ploch z GIS a koordinace montážní techniky",
        subhead: "Běželo celou sezónu (do listopadu): třídění poptávek, 3D výměra střech, plánování tras part s ubytováním a fakturace. Čísla právě vyhodnocujeme.",
        problem: "Ruční měření ve 2D mapách neznalo sklon střechy, takže plocha vycházela menší, než ve skutečnosti je. Trasy montážních part se plánovaly ručně v tabulkách.",
        solution: "Plocha střechy i se sklonem z leteckého 3D měření do 10 sekund, týdenní plán part s ubytováním a zálohy i doplatky.",
        tagList: ["Výměra střechy do 10 s", "Týdenní plán part", "Záloha a doplatek", "Lešení a stroje"],
        safeUrl: "/case-studies/renovace-povrchu",
      },
      {
        kicker: "SPUŠTĚNO · VÝSLEDKY PO SEZÓNĚ",
        tag: "E-COMMERCE & LOGISTIKA",
        title: "Zpracování katalogu, fakturace v ERP a samoobslužné vratky",
        subhead: "Postavili jsme a spustili zpracování katalogu, párování plateb a fakturaci v ERP a samoobslužné vratky. Výsledky vyhodnotíme po sezóně (Black Friday a Vánoce).",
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
        kicker: "UKÁZKA · REALITNÍ KANCELÁŘE",
        tag: "REALITNÍ KANCELÁŘE & MAKLÉŘI",
        title: "Pomocník pro realitní makléře: prověrka nemovitosti, odhad ceny a výběr vhodného zájemce",
        subhead: "V provozu v realitní kanceláři: prověrka listu vlastnictví, odhad ceny ze skutečných prodejů a vyhodnocení vhodnosti každého zájemce, ať makléř ví, komu volat první.",
        problem: "Makléř ručně čte list vlastnictví, cenu odhaduje podle nadsazených inzerátů a obvolává všechny zájemce stejně, i ty, kteří nikdy nekoupí.",
        solution: "Prověrka listu vlastnictví do 60 s, rozpětí ceny ze skutečných prodejů a vyhodnocení každého zájemce: financování, shoda s nemovitostí a vážnost zájmu. Koho pozvat, rozhoduje makléř.",
        tagList: ["Prověrka listu vlastnictví", "Ceny ze skutečných prodejů", "Vhodnost zájemců", "Prohlídkový den"],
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
        q: "Kolik to stojí a jak funguje 14denní pilot?",
        a: "Úvodní 20minutový hovor je nezávazný. Za 25 000 Kč proběhne 14denní pilot: analýza vašeho provozu, roadmapa řešení na míru a první funkční produkt nad vašimi daty. Roadmapa i produkt vám zůstávají. Když pokračujete, celých 25 000 Kč odečteme z ceny finálního řešení.",
      },
      {
        q: "Musíme kvůli tomu měnit naše účetnictví nebo rezervační systém?",
        a: "Vůbec ne. Náš systém napojíme přímo na Pohodu, Previo, Shoptet nebo jiný program, ve kterém už firma funguje. Vaši lidé se nemusí učit nic úplně od začátku.",
      },
      {
        q: "Komu systém po spuštění patří?",
        a: "Po uhrazení patří systém ze 100 % vaší firmě. Neplatíte žádné doživotní pronájmy za každého zaměstnance. Běží u vás a můžete ho kdykoli rozšiřovat.",
      },
      {
        q: "Jsou naše smlouvy, účty a data hostů v bezpečí?",
        a: "Ano. Data nikde neuchováváme pro učení cizích modelů a vše splňuje přísná pravidla ochrany osobních údajů (GDPR).",
      },
      {
        q: "Co když systém připraví špatnou cenu nebo zprávu klientovi?",
        a: "Systém nikdy nic neodešle ani nezapíše bez člověka. Připraví návrh a váš pracovník ho zkontroluje a jedním klikem potvrdí. Konečné slovo máte vždy vy.",
      },
      {
        q: "Kolik času to zabere našemu týmu při zavádění?",
        a: "Minimum. Na začátku stačí 20minutový hovor, kde si vyjasníme cíl, a pak zhruba 20 minut týdně na odsouhlasení prvních výstupů z praxe. Veškerou práci děláme my.",
      },
    ],

    sectorsHomeEyebrow: "VÝBĚR Z REALIZACÍ // ANONYMIZOVANÉ UKÁZKY PROJEKTŮ",
    sectorsHomeTitle: "Systémy, které v českých firmách šetří stovky hodin měsíčně.",
    oboryCards: [
      {
        badge: "Hotelnictví & Gastro",
        title: "Hotelnictví & Gastro",
        text: "Vícejazyčné návrhy odpovědí ke schválení personálem, check-in komunikace a automatické dodací listy do skladu.",
        systems: "Rezervační systém · Prodejní kanály · Pokladna restaurace · Vaše systémy",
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
        systems: "E-shop · Sklad · Dopravci · Účetnictví",
        href: "/obory/ecommerce-logistika",
      },
      {
        badge: "Renovace povrchů & Terénní servis",
        title: "Renovace povrchů & Terénní servis",
        text: "Výměra střechy z leteckého 3D měření za 10 sekund, nabídka podle vašeho ceníku a týdenní plán part s ubytováním.",
        systems: "Katastr · Letecké 3D měření · Pohoda · Plán part",
        href: "/case-studies/surface-dispatch",
      },
    ],
  },
} as const;

export function getDictionary(lang: Lang) {
  return dict[lang];
}
