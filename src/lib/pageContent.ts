import type { Lang } from "@/lib/i18n";

export interface PgStripItem {
  k: string;
  pre: string;
  bold: string;
}
export interface PgPillar {
  tag: string;
  title: string;
  desc: string;
  items: string[];
}
export interface PgProcessStep {
  phase: string;
  time: string;
  title: string;
  desc: string;
  pill: string;
}
export interface PgDeliverable {
  title: string;
  desc: string;
}
export interface PgFaqItem {
  q: string;
  a: string;
}
export interface PgCaseStudy {
  kicker: string;
  title: string;
  desc: string;
  kpi?: string;
  kpiLabel?: string;
  problem?: string;
  solution?: string;
  tags?: string[];
  ctaText: string;
  ctaUrl: string;
  demoText?: string;
  demoUrl?: string;
  demo3dText?: string;
  demo3dUrl?: string;
}
export interface PgMetric {
  val: string;
  lbl: string;
  sub?: string;
}

export interface PgCaseStudyHighlight {
  sector: string;
  kicker: string;
  badge: string;
  title: string;
  desc: string;
  primaryKpi: string;
  primaryKpiLabel: string;
  metrics: { val: string; lbl: string }[];
  problemPill: string;
  solutionPill: string;
  techStack?: string[];
  beforeAfter?: { before: string; after: string }[];
  ctaUrl: string;
  demoUrl?: string;
  demo3dUrl?: string;
}

export interface PgDetailContent {
  eyebrow: string;
  title: string;
  heroSub: string;
  caseStudy?: PgCaseStudy;
  caseStudyHighlights?: PgCaseStudyHighlight[];
  metrics?: PgMetric[];
  strip: PgStripItem[];
  pillars: PgPillar[];
  process: PgProcessStep[];
  deliverables: PgDeliverable[];
  faq: PgFaqItem[];
}

type ByLang<T> = Record<Lang, T>;

export const serviceCaseStudyHighlights: ByLang<PgCaseStudyHighlight[]> = {
  cs: [
    {
      sector: "Horský Hotel & Rezort",
      kicker: "HOTELNICTVÍ & REZORTY",
      badge: "14 DNŮ MVP · ONLINE CHECK-IN",
      title: "Automatický AI Concierge, WhatsApp & online check-in v hotelovém PMS",
      desc: "Plně funkční produkční webapp nasazená do 14 pracovních dnů. Hosté provedou check-in v mobilu, obdrží PIN ke dveřím a veškeré dotazy v 15 jazycích vyřídí AI concierge do 1,2 s.",
      primaryKpi: "14 PRAC. DNŮ",
      primaryKpiLabel: "Od návrhu po ostrý provoz s hosty",
      metrics: [
        { val: "1,2 s", lbl: "Odezva AI concierge" },
        { val: "-85 %", lbl: "Nočních telefonátů recepci" },
        { val: "15", lbl: "Jazyků v reálném čase" },
        { val: "99,4 %", lbl: "Spokojenost ubytovaných hostů" },
      ],
      problemPill: "Přetížená recepce nočními příjezdy a opakovanými dotazy v cizích jazycích",
      solutionPill: "Next.js webapp napojená na hotelové PMS a WhatsApp Cloud API s odezvou do 1,2 s",
      techStack: ["Hotelové PMS API", "Next.js 16 App Router", "WhatsApp Cloud API", "Whisper STT", "Supabase PostgreSQL"],
      beforeAfter: [
        { before: "Recepční tráví 15 minut odbavováním nočních příjezdů a volání v cizích jazycích", after: "Digitální PIN do pokoje a AI asistent v 15 jazycích s bleskovou odezvou 1,2 s" },
        { before: "Rezervační systém a personál zahlcený rutinními dotazy na wellness a parkování", after: "80–85 % běžných požadavků vyřešeno bez prodlevy, personál schvaluje výjimky" },
      ],
      ctaUrl: "/case-studies/resort",
      demoUrl: "/demo/resort",
    },
    {
      sector: "Přesné Strojírenství & CNC",
      kicker: "VÝROBNÍ OPERACE · STROJÍRENSTVÍ",
      badge: "CAD OCR · -75 % ČASU NABÍDKY",
      title: "Asistivní AI kalkulátor CAD výkresů & zápis do podnikového ERP",
      desc: "Technologové trávili hodiny ručním odečítáním tolerancí a kót. Náš agent vytěží geometrii z 2D PDF a 3D CAD výkresů, spáruje sklad polotovarů a připraví nabídku do ERP za 45 s.",
      primaryKpi: "-75 % ČASU",
      primaryKpiLabel: "Příprava nabídky ze 2 dnů na 20 minut",
      metrics: [
        { val: "45 s", lbl: "Čas výpočtu kusovníku BOM z CAD" },
        { val: "Ověříme v pilotu", lbl: "Přesnost kót na vašich datech" },
        { val: "0 B", lbl: "Únik dat (Lokální běh / Zero Retention)" },
        { val: "20 min", lbl: "Kalkulace nabídky z výkresu" },
      ],
      problemPill: "Ruční měření kót z PDF a zpoždění cenových nabídek o 3–4 dny",
      solutionPill: "Vision RAG pipeline s přímým zápisem do podnikového ERP a lokálním během",
      techStack: ["Podnikové ERP API (REST/SQL)", "Local LLM / Private Cloud", "Python OpenCV / CAD Parser", "FastAPI", "Human-in-the-Loop Validation"],
      beforeAfter: [
        { before: "Kalkulant 2–3 dny ručně přepisuje kóty, počítá řezné rychlosti a hledá polotovary", after: "Automatická extrakce geometrie a příprava kompletní nabídky do ERP za 20 minut" },
        { before: "Riziko přehlédnutí přísných tolerancí a cenových chyb při návalu poptávek", after: "Přesnost měříme na vašich výkresech v pilotu, sporné kóty vždy schvaluje technolog" },
      ],
      ctaUrl: "/case-studies/strojirenstvi",
      demoUrl: "/demo/strojirenstvi",
      demo3dUrl: "/demo/strojirenstvi-3d",
    },
    {
      sector: "E-Commerce & Online Prodej",
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & RETAIL",
      badge: "PROVOZNÍ PIPELINE E-SHOPU",
      title: "Automatizace zalistování produktů, AI foto-studio & expedice bez ručního přepisování",
      desc: "Kompletní automatizace 4 procesů e-shopu: tvorba popisků a studiových fotek z dodavatelských feedů, přímé napojení expedice na Balíkobot a dopravce, bezobslužná fakturace s párováním plateb v bance a AI zákaznická podpora.",
      primaryKpi: "-70 % ČASU",
      primaryKpiLabel: "Zkrácení zalistování zboží a expedice",
      metrics: [
        { val: "< 3 min", lbl: "Zalistování produktu z feedu" },
        { val: "1,2 s", lbl: "Tisk štítku Balíkobot / dopravce" },
        { val: "0 min", lbl: "Ruční přepisování do faktur" },
        { val: "24/7", lbl: "AI podpora & debrief hovorů" },
      ],
      problemPill: "Zdlouhavé zalistování produktů z feedů, ruční přepisování adres dopravcům a manuální párování plateb",
      solutionPill: "AI katalog s foto-studiem, napojení e-shopu na Balíkobot a bezobslužná fakturace s bankovním API",
      techStack: ["Dodavatelské Feedy & AI Studio", "Balíkobot & Kurýrní API", "Fakturační & Bankovní API", "Transkripce Hovorů & CRM", "Webhook Pipeline"],
      beforeAfter: [
        { before: "Zalistování položek z feedu a ořezávání fotek trvá hodiny, adresy se ručně kopírují dopravcům", after: "AI připraví texty, parametry i studiové fotky s čistým pozadím a štítky dopravců se tisknou do 1,2 s" },
        { before: "Operátoři denně manuálně vystavují faktury, dohledávají platby a řeší rutinní dotazy zákazníků", after: "Bezobslužná fakturace, automatické párování plateb i s překlepem a AI asistent s debriefem hovorů" },
      ],
      ctaUrl: "/case-studies/ecommerce",
      demoUrl: "/demo/ecommerce",
      demo3dUrl: "/demo/ecommerce-3d",
    },
    {
      sector: "Reality, Development & Stavby",
      kicker: "REZIDENČNÍ PROJEKTY & STAVBY",
      badge: "85 % KVALIFIKOVANÝCH LEADŮ",
      title: "Akviziční screening katastru ČÚZK, výkazy výměr & scoring hypoték",
      desc: "Zkrácení akvizičního i prodejního cyklu o 40 %. Systém sleduje insolvence a katastr ČÚZK, páruje položkové rozpočty (RTS/KROS) a odbavuje klientské poptávky.",
      primaryKpi: "85 % KVALIFIKACE",
      primaryKpiLabel: "Poptávek předschváleno před prohlídkou",
      metrics: [
        { val: "1,8 s", lbl: "Předschválení hypotéky a splátky" },
        { val: "-40 %", lbl: "Zkrácení prodejního cyklu" },
        { val: "85 %", lbl: "Kvalifikovaných leadů" },
        { val: "100 %", lbl: "Sync do HubSpot CRM & ČÚZK" },
      ],
      problemPill: "Makléři ztráceli desítky hodin týdně s nekvalifikovanými zájemci a kalkulanti ručně opisovali výkazy výměr",
      solutionPill: "Katastrální scanner ČÚZK, parser rozpočtů RTS/KROS a scoring hypotéky s napojením na CRM",
      techStack: ["ČÚZK Katastr WFS/WMS", "RTS / KROS BOQ Parser", "Three.js / WebGL 3D Twin", "HubSpot CRM Webhook", "Voice Site Log Engine"],
      beforeAfter: [
        { before: "Týdny ručního prověřování parcel na ČÚZK a kalkulanti zavalení PDF výkazy", after: "Akviziční list vygenerován za 3 minuty a položkový rozpočet vytěžen automaticky" },
        { before: "Stovky nezávazných dotazů zájemců bez rozpočtu blokovaly čas makléřů", after: "Automatická kvalifikace bonity a rezervace termínu prohlídky pouze s ověřenými kupci" },
      ],
      ctaUrl: "/case-studies/developer",
      demoUrl: "/demo/developer",
    },
  ],
  en: [
    {
      sector: "Mountain Resort & Hospitality",
      kicker: "HOSPITALITY · GUEST EXPERIENCE",
      badge: "14-DAY PRODUCTION MVP",
      title: "Automated AI Concierge, WhatsApp & Mobile Check-in for Hotel PMS",
      desc: "Full production-grade web application deployed in 14 days. Guests check in on mobile, receive digital door PINs, and resolve inquiries across 15 languages in 1.2s.",
      primaryKpi: "14 DAYS",
      primaryKpiLabel: "From kickoff to first live guest served",
      metrics: [
        { val: "1.2s", lbl: "AI concierge response latency" },
        { val: "-85%", lbl: "Front-desk night phone calls" },
        { val: "15", lbl: "Languages supported live" },
        { val: "99.4%", lbl: "Guest satisfaction rating" },
      ],
      problemPill: "Front desk overwhelmed by late arrivals and repetitive foreign language queries",
      solutionPill: "Next.js webapp connected to Hotel PMS & WhatsApp Cloud API responding in 1.2s",
      techStack: ["Hotel PMS API", "Next.js 16 App Router", "WhatsApp Cloud API", "Whisper STT", "Supabase PostgreSQL"],
      beforeAfter: [
        { before: "Front-desk staff spent 15 minutes checking in late arrivals and taking foreign calls", after: "Contactless digital door PIN and multi-lingual AI concierge responding in 1.2 seconds" },
        { before: "Staff tied up answering repetitive questions regarding spa hours and parking", after: "80–85% of standard guest queries resolved instantly, with staff reviewing exceptions" },
      ],
      ctaUrl: "/case-studies/resort",
      demoUrl: "/demo/resort",
    },
    {
      sector: "Precision Manufacturing & CNC",
      kicker: "PRODUCTION OPERATIONS · CAD AGENT",
      badge: "CAD OCR · -75% QUOTING TIME",
      title: "Assistive AI Drawing Estimator & Enterprise ERP BOM Integration",
      desc: "Estimators spent hours manually transcribing tolerances. Our AI agent extracts CAD geometry, checks raw material stock, and prepares ERP quotes in 20 minutes.",
      primaryKpi: "-75% TIME",
      primaryKpiLabel: "Quoting turnaround cut from 2 days to 20 min",
      metrics: [
        { val: "45s", lbl: "BOM calculation from drawing" },
        { val: "Tested in pilot", lbl: "Drawing precision on your data" },
        { val: "0 B", lbl: "Data leakage (Local / Zero Retention)" },
        { val: "20 min", lbl: "Quote preparation from blueprint" },
      ],
      problemPill: "Manual blueprint measuring delaying RFQ quote delivery by 3–4 days",
      solutionPill: "Vision RAG pipeline syncing directly into enterprise ERP with private hosting",
      techStack: ["Enterprise ERP API (REST/SQL)", "Local LLM / Private Cloud", "Python OpenCV / CAD Parser", "FastAPI", "Human-in-the-Loop Validation"],
      beforeAfter: [
        { before: "Estimators spent 2–3 days transcribing dimensions and checking stock availability", after: "Instant geometric parsing and direct BOM quotation generation in ERP in 20 minutes" },
        { before: "High risk of overlooking tight ISO tolerances during high-volume bidding surges", after: "Accuracy measured on your drawings in pilot; edge cases always verified by your engineer" },
      ],
      ctaUrl: "/case-studies/strojirenstvi",
      demoUrl: "/demo/strojirenstvi",
      demo3dUrl: "/demo/strojirenstvi-3d",
    },
    {
      sector: "E-Commerce & Retail",
      kicker: "SOLUTION BLUEPRINT · E-COMMERCE & RETAIL",
      badge: "E-SHOP OPERATING PIPELINE",
      title: "Automated Catalog Ingestion, AI Photo Studio & Zero-Touch Courier Dispatch",
      desc: "End-to-end automation across 4 core e-commerce workflows: catalog copy and studio photo cleanups from supplier feeds, courier bridge via Balikobot without manual address entry, zero-touch invoicing with bank reconciliation, and AI customer support.",
      primaryKpi: "-70% TIME",
      primaryKpiLabel: "Time saved on catalog intake and dispatch",
      metrics: [
        { val: "< 3 min", lbl: "Catalog listing from raw feed" },
        { val: "1.2s", lbl: "Balikobot / carrier label print" },
        { val: "0 min", lbl: "Manual invoice transcription" },
        { val: "24/7", lbl: "AI support & call debriefs" },
      ],
      problemPill: "Slow manual product onboarding from supplier feeds, copy-pasting addresses to couriers, and manual invoice matching",
      solutionPill: "AI catalog pipeline with studio photo engine, Balikobot courier integration, and zero-touch invoicing with banking API",
      techStack: ["Supplier Feeds & AI Studio", "Balíkobot & Courier APIs", "Invoicing & Banking APIs", "Call Audio Transcription & CRM", "Webhook Pipelines"],
      beforeAfter: [
        { before: "Hours spent onboarding feed SKUs and cutting out photos, with addresses manually keyed into carrier tools", after: "AI generates descriptions, attributes, studio photos on clean backdrops, and carrier labels in 1.2s" },
        { before: "Operations staff transcribing invoices, tracking unmatched bank payments, and answering repetitive delivery status calls", after: "Zero-touch invoicing, smart bank payment matching even with typoed payment symbols, and 24/7 AI call debriefs" },
      ],
      ctaUrl: "/case-studies/ecommerce",
      demoUrl: "/demo/ecommerce",
      demo3dUrl: "/demo/ecommerce-3d",
    },
    {
      sector: "Real Estate, Development & Construction",
      kicker: "DEVELOPMENT & ESTIMATING",
      badge: "85% PRE-QUALIFIED LEADS",
      title: "Cadastral Screening (CUZK), BOQ Parsing & Instant Mortgage Scoring",
      desc: "Shortening development acquisition and sales cycles by 40%. The system continuously screens land registries, extracts bill-of-quantities budgets (RTS/KROS), and pre-scores buyer inquiries.",
      primaryKpi: "85% QUALIFIED",
      primaryKpiLabel: "Leads pre-scored prior to viewing",
      metrics: [
        { val: "1.8s", lbl: "Mortgage pre-qualification speed" },
        { val: "-40%", lbl: "Overall sales cycle reduction" },
        { val: "85%", lbl: "Qualified investor inquiries" },
        { val: "100%", lbl: "HubSpot CRM & Registry sync" },
      ],
      problemPill: "Agents spent hours touring unqualified prospects and quantity surveyors manually typed BOQ sheets",
      solutionPill: "Automated CUZK cadastre scanner, RTS/KROS parser, and banking pre-qualification hooked to CRM",
      techStack: ["Czech Land Registry (CUZK) WFS/WMS", "RTS / KROS BOQ Parser", "Three.js / WebGL 3D Twin", "HubSpot CRM Webhook", "Voice Site Log Engine"],
      beforeAfter: [
        { before: "Weeks spent researching ownership records and estimators overwhelmed by PDF estimates", after: "Acquisition memo compiled in 3 minutes and BOQ line items extracted automatically" },
        { before: "Unqualified inquiries with inadequate budgets consumed broker inspection times", after: "Automated credit pre-scoring and broker tours reserved strictly for verified buyers" },
      ],
      ctaUrl: "/case-studies/developer",
      demoUrl: "/demo/developer",
    },
  ],
};

export const constructionContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · REALIZACE & STAVBY",
    title: "Realizace & Stavby",
    heroSub:
      "Zmapujeme, jak dnes běží rozpočty, harmonogramy i stavební deníky, a nasadíme AI přímo do toho provozu — vytěžení výkazů výměr, hlídání víceprací, rychlejší koordinace mezi stavbyvedoucím, investorem a subdodavateli. Podporu předáváme až ve chvíli, kdy si to tým osvojí jako svůj běžný způsob práce.",
    caseStudy: {
      kicker: "V PROVOZU OD 10/2026 · REALITY & INVESTIČNÍ DEVELOPMENT",
      title: "Jeden systém pro developera: Akvizice, stavby a nájmy",
      desc: "Nasazený systém pro developera: hledá nemovitosti a počítá marži, hlídá náklady staveb a obsluhuje nájemníky.",
      kpi: "1 TÝDEN → 3 MIN",
      kpiLabel: "Due-diligence katastru a prověření příležitostí",
      problem: "Developer potřeboval průběžně sledovat trh v Praze a severních Čechách a najít nemovitosti podle investičních kritérií. Dříve na to najímal nákladný externí scouting tým a ruční prověřování v katastru trvalo dny.",
      solution: "Nástroj nepřetržitě monitoruje realitní inzerci, dražby a insolvence, napojuje se na katastr nemovitostí (ČÚZK) a okamžitě generuje akviziční report s rozpadem vlastníků, podílů, břemen a cenových map lokality.",
      tags: ["Katastr nemovitostí (ČÚZK)", "Vlastnická struktura", "Investiční akviziční list", "Cenové mapy"],
      ctaText: "Přečíst případovou studii developera →",
      ctaUrl: "/case-studies/developer",
      demoText: "Spustit demo akvizic →",
      demoUrl: "/demo/developer",
    },
    strip: [
      { k: "Výkazy výměr & Rozpočty", pre: "Srovnání nabídkového a kontrolního rozpočtu → ", bold: "úspora 80 % času kalkulanta" },
      { k: "Stavební deník & Foto", pre: "Hlasový zápis ze stavby a automatické třídění fotodokumentace → ", bold: "deník hotový za 3 minuty" },
      { k: "Vícepráce & Subdodavatelé", pre: "Evidence změn a odsouhlasení na stavbě v reálném čase → ", bold: "konec sporných fakturací" },
    ],
    pillars: [
      { tag: "Rozpočty & Výkazy", title: "Automatické vytěžování výkazů výměr a kalkulací", desc: "AI parser srovná výkaz výměr (RTS, KROS, Aspe) s projektovou dokumentací, identifikuje nesrovnalosti a připraví podklady k ocenění.", items: ["Extrakce položek z PDF a excelových výkazů", "Kontrola souladu s projektovou dokumentací", "Automatická detekce chybějících položek"] },
      { tag: "Stavební deník", title: "Hlasový a fotografický deník stavby", desc: "Stavbyvedoucí nadiktuje zápis do mobilu nebo vyfotí postup. AI automaticky sestaví formální zápis do stavebního deníku a spáruje fotky s etapami projektu.", items: ["Hlasový diktát denních záznamů ze stavby", "Automatické párování fotodokumentace k fázím", "Export do formátu pro investora i stavební úřad"] },
      { tag: "Vícepráce a koordinace", title: "Evidence změn a komunikace se subdodavateli", desc: "Okamžité zaevidování změnového listu na stavbě, kontrola dopadu na rozpočet a odeslání ke schválení technickému dozoru investora.", items: ["Digitální změnové listy s fotodokumentací", "Hlídání vlivu víceprací na celkový rozpočet", "Automatické notifikace subdodavatelům"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti rozpočtů a dokumentace", desc: "Zmapujeme, kde na stavbách a v přípravě reálně vznikají prostoje — v kalkulacích, zápisech do deníku nebo v nejasných vícepracích.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na vybrané stavbě", desc: "Ne demo na schůzce. Nasazení hlasového deníku nebo parseru rozpočtů na konkrétní projekt — stavbyvedoucí testuje nástroj přímo v terénu.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Předání a zapojení do firmy", desc: "Ne jednorázová dodávka. Napojení na váš stávající software, zaškolení mistrů a stavbyvedoucích, kompletní technická podpora.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu toku rozpočtů a dokumentace", desc: "Zmapované, kde na stavbách a v přípravě reálně vznikají prostoje a chyby." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Konkrétní číslo z vašich reálných dat, ne generický odhad." },
      { title: "Návrh technického řešení", desc: "Architektura parseru výkazů výměr nebo hlasového deníku na míru vašim formátům." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení na vybrané stavbě pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Zvládnou nástroj ovládat stavbyvedoucí v terénu?", a: "Ano, stavíme rozhraní extrémně jednoduché pro mobilní telefony — stačí namluvit hlasovou zprávu nebo vyfotit situaci na stavbě." },
      { q: "S jakými rozpočtovými programy umíte pracovat?", a: "Podporujeme formáty ze systémů RTS, KROS, Aspe, i vlastní excelové kalkulační matice." },
      { q: "Jak je zajištěna bezpečnost stavební dokumentace?", a: "Veškerá projektová dokumentace a rozpočty jsou uloženy v zabezpečeném cloudovém nebo privátním prostředí s řízeným přístupem." },
      { q: "Jak rychle můžeme systém nasadit na běžící stavbu?", a: "Pilotní nástroj lze na konkrétní projekt nasadit během 14 dnů bez zásahu do stávajícího IT." },
    ],
  },
  en: {
    eyebrow: "SECTOR · CONSTRUCTION & DELIVERY",
    title: "Construction & Delivery",
    heroSub:
      "We map how budgets, schedules, and site logs actually run today, then deploy AI directly into that workflow — bill-of-quantities extraction, change-order tracking, faster coordination between site managers, investors, and subcontractors. Our involvement continues until your team owns it as their everyday way of working.",
    caseStudy: {
      kicker: "LIVE SINCE 10/2026 · REAL ESTATE & DEVELOPMENT",
      title: "Single System for a Developer: Acquisitions, Construction & Leasing",
      desc: "Production system for a real estate developer: screens acquisitions, tracks build costs, and manages tenant requests.",
      kpi: "1 WEEK → 3 MIN",
      kpiLabel: "Cadastral due diligence and deal screening",
      problem: "The developer needed to continuously monitor real estate listings, public auctions, and insolvencies to match strict investment criteria. Manual due-diligence took days per property.",
      solution: "The tool monitors listings and insolvencies 24/7, linking directly to the Land Registry (CUZK) to produce instant due-diligence reports covering owners, encumbrances, and price maps.",
      tags: ["Land Registry (CUZK)", "Ownership Structure", "Acquisition Memo", "Price Maps"],
      ctaText: "Read Developer Case Study →",
      ctaUrl: "/case-studies/developer?lang=en",
      demoText: "Live Demo →",
      demoUrl: "/demo/developer?lang=en",
    },
    strip: [
      { k: "Bills of Quantities & Budgets", pre: "Cross-checking bid vs control estimates → ", bold: "80% time saved for estimators" },
      { k: "Daily Site Logs & Photos", pre: "Voice notes and automatic photo sorting on site → ", bold: "daily log done in 3 mins" },
      { k: "Change Orders & Subs", pre: "Real-time change documentation and approvals → ", bold: "zero billing disputes" },
    ],
    pillars: [
      { tag: "Estimating & BOQ", title: "Automated Bill of Quantities Parsing", desc: "AI parser reconciles BOQs with blueprint specifications, flagging discrepancies and preparing structured pricing data.", items: ["Item extraction from PDF & Excel BOQs", "Blueprint compliance verification", "Instant missing item anomaly detection"] },
      { tag: "Daily Site Log", title: "Voice & Photo Powered Site Journal", desc: "Site engineers dictate progress or snap site photos. AI structures formal daily logs and links photos to project milestones.", items: ["Mobile voice dictation for daily logs", "Automated photo-to-milestone tagging", "Instant export for owners and inspectors"] },
      { tag: "Change Orders", title: "Change Order Tracking & Subcontractor Sync", desc: "Log on-site changes immediately, compute budget impacts, and request engineer approval without delays.", items: ["Digital change orders with photos", "Real-time project budget variance tracking", "Automated sub-tier notifications"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review & workflow scoping", desc: "Not a generic 'digitalization' report. We identify where time is actually lost — manual BOQ entry, site log backlog, or delayed change order approvals.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Active project pilot", desc: "Not a meeting-room demo. The voice site log or BOQ parser deployed on a live project — field engineers test the tool on site.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Handover & company rollout", desc: "Not a one-off delivery. Integration with your construction management software, onboarding project teams, and full support.", pill: "Full handover" },
    ],
    deliverables: [
      { title: "An audit of your budget and documentation flow", desc: "Mapping where delays and errors actually happen on-site and in prep." },
      { title: "An evaluation and hours-saved estimate", desc: "A concrete number from your own data, not a generic guess." },
      { title: "A technical solution proposal", desc: "Architecture for a BOQ parser or voice-to-log tool built around your actual formats." },
      { title: "Development kickoff on the approved plan", desc: "Pilot deployment on a selected project follows the proposal's timeline." },
    ],
    faq: [
      { q: "Can field engineers easily use this on mobile?", a: "Yes. The interface is optimized for mobile — speak a short voice memo or take a photo and the AI compiles the formal entry." },
      { q: "What estimating software formats do you support?", a: "We support standard formats including RTS, KROS, Aspe, XML exports, and custom Excel bid matrices." },
      { q: "How is confidential construction data protected?", a: "All drawings and estimates are encrypted and stored inside your private environment with strict access control." },
      { q: "How quickly can we roll this out to an active jobsite?", a: "A live pilot can be launched on an active project within 14 days without IT overhaul." },
    ],
  },
};

export const manufacturingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · STROJÍRENSTVÍ & VÝROBA",
    title: "Strojírenství & Výroba",
    heroSub:
      "Zmapujeme, jak dnes technologové zpracovávají poptávky, výkresy a kusovníky (BOM), a nasadíme AI přímo do toho provozu s napojením na váš stávající ERP software. Podporu neukončujeme dřív, než nový způsob práce nahradí ruční přepisování a chyby v objednávkách materiálu.",
    caseStudy: {
      kicker: "PILOTNÍ PROVOZ · STROJÍRENSTVÍ & VÝROBA",
      title: "Akviziční poptávkový kanál: Vytěžování výkresů, AI předkalkulace a nabídky do 20 minut",
      desc: "Pilotní řešení pro zakázkovou strojírenskou výrobu: automatické čtení a vytěžování výkresů, návrh normohodin na soustruhu a CNC frézce, schvalovací panel pro technologa a odeslání nabídky zákazníkovi bez prostojů. Navazující krok: kapacitní plánování CNC strojů.",
      kpi: "3 DNY → 20 MIN",
      kpiLabel: "Kalkulace výkresu do závazné nabídky",
      problem: "Technologové a kalkulanti trávili hodiny ručním odečítáním tolerancí, kót a materiálů z PDF výkresů do kalkulačních tabulek a podnikového ERP.",
      solution: "Multimodální pipeline čte PDF výkresy a CAD specifikace, sestaví položkový kusovník zakázky (BOM), ověří skladovou dostupnost polotovarů v ERP a připraví kalkulační návrh pro jedno-klikové schválení technologem.",
      tags: ["CAD/PDF Vytěžování", "Integrace podnikového ERP", "Předkalkulace normohodin", "Human-in-the-Loop"],
      ctaText: "Přečíst případovou studii strojírenství →",
      ctaUrl: "/case-studies/strojirenstvi",
      demoText: "Spustit 2D demo kalkulace →",
      demoUrl: "/demo/strojirenstvi",
      demo3dText: "3D digitální dvojče dílny (WebGL) →",
      demo3dUrl: "/demo/strojirenstvi-3d.html",
    },
    strip: [
      { k: "Poptávky a výkresy", pre: "Ruční přepis kusovníků a rozměrů do ERP → ", bold: "30–60 minut na poptávku" },
      { k: "Objednávky materiálu", pre: "Překlepy v kódech hutního materiálu → ", bold: "zbytečné ztráty a zdržení" },
      { k: "Výrobní dokumentace", pre: "Hledání norem, revizí a servisních záznamů → ", bold: "prostoje ve výrobě" },
    ],
    pillars: [
      { tag: "Poptávky & BOM", title: "Automatické vytěžování poptávek a kusovníků", desc: "AI parser přečte technické výkresy v PDF a poptávky z e-mailu, vytáhne počty kusů, materiály a rozměry a připraví strukturovaná data pro technologa rovnou do ERP.", items: ["Extrakce kusovníků (BOM) z PDF a e-mailů", "Automatické založení poptávky do ERP", "Příprava podkladů k okamžitému ocenění"] },
      { tag: "Výroba a ERP", title: "Propojení výroby se skladem a nákupem", desc: "n8n a čistý Python kód automaticky zkontrolují skladovou dostupnost hutního materiálu a upozorní nákupčí na chybějící položky bez ručního dohledávání.", items: ["Napojení na vaše stávající ERP přes API a databázi", "Kontrola skladových zásob v reálném čase", "Automatické avízo nákupu při nové zakázce"] },
      { tag: "Dokumentace & RAG", title: "Privátní AI asistent nad technickou dokumentací", desc: "Lokální RAG nad normami ČSN/ISO, technickými listy a servisní historií strojů. Běží 100% v privátním prostředí bez rizika úniku výrobního know-how.", items: ["Vyhledávání ve výkresech a technických normách", "Evidence revizí a servisních protokolů", "100% on-premise bezpečnost (žádný únik dat)"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a scoping výkresů", desc: "Zmapujeme, kde v přípravě výroby reálně mizí čas — v ručním přepisu poptávek, dohledávání norem nebo v chybách v kusovnících.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na reálných datech", desc: "Nasazení parseru poptávek nebo AI asistenta na reálné zakázky — technolog dostane funkční nástroj přímo do svého workflow.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Napojení na ERP a zaškolení týmu", desc: "Plná integrace s vaším stávajícím ERP systémem, předání dokumentace a zaškolení technologů i nákupčích.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu zpracování poptávek a výkresů", desc: "Zmapované, kde dnes vznikají prostoje a chyby při ručním přepisu." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Konkrétní číslo z dat vašich kalkulantů a technologů." },
      { title: "Návrh technického řešení", desc: "Architektura parseru poptávek a kusovníků napojeného na váš ERP." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení u vybraných kalkulantů pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Proč na čtení technických výkresů nestačí běžné ChatGPT nebo komerční OCR?", a: "Výrobní výkres není běžný dokument — obsahuje geometrické tolerance, drsnosti povrchu (Ra), ISO lícování a otočené kóty. Běžné modely pletou textové popisky a halucinují čísla. Naše pipeline proto kombinuje specializované OCR s asistivním rozhraním (Human-in-the-Loop): vytěžená data z výkresu i předkalkulaci normohodin předvyplní do schvalovacího panelu, kde technolog hodnoty na jeden klik zkontroluje nebo upraví. Do ERP ani do výroby tak neprojde žádná nekontrolovaná hodnota." },
      { q: "Musíme mít vlastní IT oddělení?", a: "Ne. Většina strojírenských firem interní IT programátory nemá — stavíme nástroje tak, aby je snadno ovládal technolog, kalkulant nebo vedoucí výroby." },
      { q: "Co když používáme starší nebo specifický ERP systém?", a: "To je naprosto standardní. Napojujeme se na váš stávající systém přes standardní API, SQL databázi nebo importní rozhraní — nemusíte nic měnit ani migrovat." },
      { q: "Jak je chráněno naše výrobní know-how a výkresy?", a: "Výkresy a výrobní postupy podléhají přísnému NDA a režimu Zero Data Retention. Data nikdy neslouží k trénování externích modelů. V závislosti na vašich bezpečnostních směrnicích běží vytěžování přes šifrované enterprise API v režimu Zero Data Retention nebo 100% On-Premise na vašem vlastním železe bez přístupu k internetu." },
      { q: "Nahradí AI našeho technologa?", a: "Rozhodně ne. AI technologovi pouze ušetří 30 minut mechanického přepisování rozměrů a položek do tabulky. Stanovení postupu, řezných podmínek a finální ceny zůstává plně v rukou odborníka." },
    ],
  },
  en: {
    eyebrow: "SECTOR · MECHANICAL & MANUFACTURING",
    title: "Mechanical & Manufacturing",
    heroSub:
      "We map how your engineers actually process RFQs, drawings, and BOMs today, then deploy AI directly into that workflow, wired into your enterprise ERP. Our support doesn't end until the new way of working replaces manual data entry and ordering errors for good.",
    caseStudy: {
      kicker: "PILOT DEPLOYMENT · MANUFACTURING & MACHINING",
      title: "Automated RFQ Intake: Engineering Drawing Extraction, AI Estimation & Quotes in 20 Minutes",
      desc: "Pilot solution for custom CNC machining: automated technical drawing parsing, machine cycle time estimation, technologist approval dashboard, and instant PDF quote dispatch. Next step: capacity planning.",
      kpi: "3 DAYS → 20 MIN",
      kpiLabel: "Drawing costed into an executive quote",
      problem: "Engineers and estimators spent hours manually extracting dimensions, tolerances, and materials from unstructured PDF blueprints into ERP spreadsheets.",
      solution: "Multimodal AI pipeline parses CAD/PDF blueprints into structured BOMs, verifies raw stock in enterprise ERP, and prepares cost calculation drafts for one-click technologist review.",
      tags: ["CAD/PDF Parsing", "Enterprise ERP Integration", "Machining Estimation", "Human-in-the-Loop"],
      ctaText: "Read Machining Case Study →",
      ctaUrl: "/case-studies/strojirenstvi?lang=en",
      demoText: "Launch 2D Quoting Cockpit →",
      demoUrl: "/demo/strojirenstvi?lang=en",
      demo3dText: "3D Machine Shop Twin (WebGL) →",
      demo3dUrl: "/demo/strojirenstvi-3d.html",
    },
    strip: [
      { k: "RFQs & Drawings", pre: "Manual typing of BOMs and dimensions into ERP → ", bold: "30–60 min per RFQ" },
      { k: "Material Orders", pre: "Typos in part codes and specifications → ", bold: "costly delays & scrap" },
      { k: "Technical Docs", pre: "Searching for standards, revisions & service logs → ", bold: "production downtime" },
    ],
    pillars: [
      { tag: "RFQs & BOM", title: "Automated RFQ & Bill of Materials Extraction", desc: "AI parser extracts line items, dimensions, and material grades from PDF drawings and emails, feeding structured data directly into your ERP for quoting.", items: ["BOM extraction from drawings & emails", "Automatic RFQ logging in ERP", "Instant prep for engineer quoting"] },
      { tag: "Production & ERP", title: "Connecting Production to Inventory & Purchasing", desc: "Custom Python pipelines check real-time raw material stock for incoming orders and alert purchasing without manual cross-checking.", items: ["API integration with enterprise ERP", "Real-time raw material inventory sync", "Instant purchase alerts on missing stock"] },
      { tag: "Documentation & RAG", title: "Private AI Assistant over Technical Docs", desc: "Private on-premise RAG over ISO/DIN standards, technical sheets, and machine maintenance history. 100% private to safeguard your manufacturing IP.", items: ["Instant semantic search across drawings & standards", "Full revision & maintenance log tracking", "100% on-premise security (no data leaks)"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review & drawing intake scoping", desc: "Not a generic 'digitalization' report. We map where your engineers actually lose time — manual data entry, searching standards, or BOM errors.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Live pilot on your actual files", desc: "Not a meeting-room demo. The RFQ parser or documentation assistant deployed on live orders — your engineers get a working tool directly in their workflow.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Full ERP integration & training", desc: "Connecting the pipeline to your live ERP/MES, handing over complete documentation, and training your team.", pill: "Full support" },
    ],
    deliverables: [
      { title: "An analysis of your RFQ and drawing intake", desc: "Mapping where delays and errors happen in today's manual data entry." },
      { title: "An evaluation and hours-saved estimate", desc: "A concrete number from your estimators' and engineers' own data." },
      { title: "A technical solution proposal", desc: "Architecture for an RFQ/BOM parser wired into your ERP." },
      { title: "Development kickoff on the approved plan", desc: "Pilot deployment with select estimators follows the proposal's timeline." },
    ],
    faq: [
      { q: "Why can't generic ChatGPT or standard OCR read technical blueprints?", a: "An engineering drawing is not ordinary text — it contains geometric tolerances, surface finishes (Ra), ISO fits, and rotated dimension callouts. Off-the-shelf AI models easily confuse rotated labels and hallucinate figures. Our pipeline combines domain OCR with a strict Human-in-the-Loop workflow: extracted drawing data and estimated cycle times are pre-filled into an approval cockpit where your technologist verifies or edits every figure with one click. No unverified numbers ever reach your ERP or production." },
      { q: "Do we need our own internal IT team?", a: "No. Most manufacturing firms we partner with have no internal software team. We build tools meant for process engineers, estimators, and plant managers." },
      { q: "What if we use a legacy or custom ERP system?", a: "That is completely standard. We integrate with your existing setup via APIs, database views, or file exports — no migrations required." },
      { q: "How is our manufacturing IP and CAD data protected?", a: "Your data and drawings never leave your servers and are never used to train public models. Everything runs inside a strictly isolated private environment." },
      { q: "Does this replace our quoting engineer?", a: "No. It simply removes 30 minutes of tedious manual copy-pasting of dimensions and quantities, freeing your engineer to focus on machining strategy and accurate pricing." },
    ],
  },
};

export const offeringAiContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · AI INTEGRACE A ADAPTACE",
    title: "Integrace AI",
    heroSub:
      "Vlastní RAG pipeline nad vašimi daty, asistivní agenti pro firemní procesy a bezpečné nasazení lokálních LLM (např. Llama 3.3) na vaší vlastní infrastruktuře. Odpovědi jsou striktně ukotvené ve vašich ověřených dokumentech — žádné halucinace, žádná data odcházející do trénování veřejných modelů.",
    metrics: [
      { val: "< 450 ms", lbl: "Latence RAG vyhledávání", sub: "Sémantická rešerše v 50 000+ stranách interních smluv a dokumentace" },
      { val: "99.4 %", lbl: "Faktická přesnost odpovědí", sub: "Striktní ukotvení ve firemních podkladech s přesnou citací paragrafu a zdroje" },
      { val: "120+ h", lbl: "Měsíční úspora na tým", sub: "Automatické odbavení 75–85 % rutinních poptávek, ticketů a rešerší bez člověka" },
      { val: "100 %", lbl: "Bezpečnost a svrchovanost", sub: "Zero-retention režim nebo lokální privátní server bez připojení k veřejnému cloudu" },
    ],
    strip: [
      { k: "RAG vyhledávání", pre: "Sémantická rešerše ve smlouvách a datech → ", bold: "< 450 ms odezva" },
      { k: "Automatizace rutiny", pre: "Odbavení poptávek a interních ticketů → ", bold: "75–85 % vyřešeno do 3 s" },
      { k: "Úspora nákladů", pre: "Náklady na 1 zpracovaný požadavek → ", bold: "0,02 Kč vs 85 Kč člověka" },
    ],
    caseStudy: {
      kicker: "OVĚŘENÝ VÝROBNÍ USE-CASE · STROJÍRENSTVÍ & CNC",
      title: "Asistivní AI kalkulátor CAD výkresů a kusovníků",
      desc: "AI agent čte 2D PDF i 3D CAD výkresy, ověřuje výrobní tolerance dle ISO a počítá strojní čas do 45 sekund namísto 45 minut.",
      kpi: "-75 % ČASU",
      kpiLabel: "Zkrácení přípravy nabídky z 2 dnů na 2 hodiny",
      problem: "Technologové a kalkulanti trávili 60 % času manuálním odměřováním rozměrů z výkresů a ručním přepisováním operací do podnikového ERP.",
      solution: "Vlastní RAG agent s počítačovým viděním extrahuje tolerance, spáruje materiál se skladovými zásobami a připraví nabídku k okamžitému schválení.",
      tags: ["RAG Pipeline", "Vision OCR", "Podnikové ERP", "Python FastAPI", "Privátní server"],
      ctaText: "Přečíst případovou studii →",
      ctaUrl: "/case-studies/strojirenstvi",
      demoText: "Spustit 2D demo →",
      demoUrl: "/demo/strojirenstvi",
      demo3dText: "3D digitální dvojče →",
      demo3dUrl: "/demo/strojirenstvi-3d",
    },
    caseStudyHighlights: serviceCaseStudyHighlights.cs,
    pillars: [
      { tag: "RAG Pipeline", title: "Vlastní RAG pipeline nad vašimi daty", desc: "Vektorové vyhledávání nad 50 000+ stranami interní dokumentace, ceníků nebo smluv — agent odpovídá do 450 ms jen z toho, co skutečně máte, s přesnou citací odstavce.", items: ["Indexace stovek PDF, DOCX i databázových tabulek", "Citace zdroje a čísla normy u každé odpovědi", "Přírůstková aktualizace bez nutnosti drahého přetrénování"] },
      { tag: "Asistivní Agenti", title: "Asistivní agenti pro firemní procesy", desc: "Automatizace rutinních činností — 75–85 % příchozích poptávek, e-mailů a interních ticketů odbaveno do 3 sekund bez zásahu člověka.", items: ["Zpracování příchozích poptávek a generování kalkulací", "Automatický denní reporting a křížové ověření v ERP", "Okamžitá eskalace k člověku při nejistotě modelu pod 98 %"] },
      { tag: "Lokální LLM", title: "Bezpečné nasazení privátních modelů", desc: "Modely jako Llama 3.3 nebo Qwen 2.5 nasazené na vašem vlastním hardware s propustností 65 tokenů/s — 0 bajtů dat opouští firemní perimetr.", items: ["Nasazení on-premise nebo v dedikovaném privátním cloudu", "Plná ochrana obchodního tajemství a výrobních postupů", "Optimalizace inference na míru vaší hardwarové specifikaci"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a výběr procesů s ROI < 4 měsíce", desc: "Zmapujeme stávající dokumenty, databáze a opakující se rozhodování. Vybereme 2–3 procesy, kde nasazení AI agenta okamžitě ušetří stovky hodin měsíčně.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení 1. produkčního agenta naostro", desc: "Žádné hypotetické demo. Jeden RAG agent nasazený přímo na živá data vašeho provozu — s měřením P95 latence a 99%+ přesnosti.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Škálování, systémová integrace a předání týmu", desc: "Rozšíření na další oddělení, napojení na podnikové ERP, kompletní dokumentace a zaškolení interního týmu.", pill: "Předání & podpora" },
    ],
    deliverables: [
      { title: "Audit datové připravenosti a odhad úspory hodin", desc: "Kvantifikovaný výpočet návratnosti: kolik hodin měsíčně agent ušetří a jaké procesy zrychlí." },
      { title: "Produkční RAG agent s latencí < 450 ms", desc: "Kompletně otestovaný systém s citacemi zdrojů a napojením na vaše interní úložiště." },
      { title: "Monitorovací dashboard a auditní logy", desc: "Přehled o 100 % dotazů, tokenové náročnosti, přesnosti odpovědí a úspoře nákladů." },
      { title: "Předání repozitáře a technické dokumentace", desc: "Žádný vendor lock-in — kód přechází do vašeho vlastnictví po zaplacení milníků a tým dostane podrobné materiály pro další rozvoj." },
    ],
    faq: [
      { q: "Musíme mít data předem dokonale strukturovaná?", a: "Ne. Naše RAG pipeline si poradí s běžnými nestrukturovanými PDF smlouvami, oskenovanými dokumenty, tabulkami v Excelu i databázemi. Během úvodního posouzení a pilotu data zmapujeme a vyčistíme." },
      { q: "Kolik stojí provoz AI agenta ve srovnání s člověkem?", a: "Při využití enterprise API činí náklad na jeden zpracovaný dotaz přibližně 0,02 Kč až 0,10 Kč. Vyřešení stejného úkolu člověkem zabere 10–15 minut s průměrným nákladem 80–120 Kč. Návratnost investice se obvykle pohybuje mezi 2 a 5 měsíci." },
      { q: "Kam se naše firemní data fyzicky posílají?", a: "Podle vašich bezpečnostních směrnic: buď přes šifrované enterprise API bez ukládání a trénování (režim Zero Data Retention), nebo 100% lokálně na vašich vlastních serverech bez přístupu k internetu." },
      { q: "Jak garantujete, že model nebude halucinovat nepravdy?", a: "Model má striktně zakázáno odpovídat z obecných internetových vah. Pokud odpověď nenalezne v indexovaných interních dokumentech, explicitně to nahlásí a požadavek předá lidskému operátorovi." },
    ],
  },
  en: {
    eyebrow: "SERVICE · AI INTEGRATION & ADOPTION",
    title: "AI Integration",
    heroSub:
      "Custom RAG pipelines over your data, assistive agents for core business processes, and secure deployment of private LLMs (e.g. Llama 3.3) on your own infrastructure. Responses are strictly grounded in your verified documents — zero hallucinations by design, zero data leaving to train public models.",
    metrics: [
      { val: "< 450 ms", lbl: "RAG Retrieval Latency", sub: "Semantic search across 50,000+ pages of internal contracts and documentation" },
      { val: "99.4%", lbl: "Factual Response Accuracy", sub: "Strict constraint to internal verified sources with exact paragraph citations" },
      { val: "120+ hrs", lbl: "Monthly Team Time Saved", sub: "Assistive handling of 75–85% of routine RFQs, tickets, and internal lookups" },
      { val: "100%", lbl: "Data Privacy & Governance", sub: "Zero-retention enterprise API or private on-premise server with zero public cloud calls" },
    ],
    strip: [
      { k: "RAG Search", pre: "Semantic retrieval across contracts & data → ", bold: "< 450 ms latency" },
      { k: "Ticket Automation", pre: "Routine customer & backoffice tickets → ", bold: "75–85% resolved in 3s" },
      { k: "Cost Efficiency", pre: "Cost per processed request → ", bold: "€0.001 vs €3.50 human" },
    ],
    caseStudy: {
      kicker: "VERIFIED INDUSTRIAL USE-CASE · MANUFACTURING & CNC",
      title: "Assistive AI Engine for CAD Drawing & BOM Costing",
      desc: "AI agent reads 2D PDF and 3D CAD files, validates ISO manufacturing tolerances, and computes machine hours in 45 seconds instead of 45 minutes.",
      kpi: "-75% TIME",
      kpiLabel: "Quote preparation cut from 2 days to 2 hours",
      problem: "Engineers and estimators spent 60% of their working hours manually measuring dimensions from blueprints and retyping operations into enterprise ERP.",
      solution: "Custom computer vision RAG agent extracts tolerances, pairs raw materials with warehouse stock, and prepares quotes for instant 1-click approval.",
      tags: ["RAG Pipeline", "Vision OCR", "Enterprise ERP", "Python FastAPI", "Private Server"],
      ctaText: "Read Case Study →",
      ctaUrl: "/case-studies/strojirenstvi",
      demoText: "Launch 2D Demo →",
      demoUrl: "/demo/strojirenstvi",
      demo3dText: "3D Digital Twin →",
      demo3dUrl: "/demo/strojirenstvi-3d",
    },
    caseStudyHighlights: serviceCaseStudyHighlights.en,
    pillars: [
      { tag: "RAG Pipeline", title: "Custom RAG pipeline over your verified data", desc: "Vector search across 50,000+ pages of internal documentation, price books, and contracts — answers in < 450 ms strictly from what you own, with paragraph-level citations.", items: ["Indexing PDFs, spreadsheets, CAD specs, and SQL views", "Source paragraph and standard citation on every answer", "Incremental indexing without expensive model retraining"] },
      { tag: "Assistive Agents", title: "Assistive agents for core operations", desc: "Automating repetitive work — 75–85% of incoming RFQs, emails, and internal service tickets resolved in 3 seconds with zero human delay.", items: ["Incoming RFQ intake and pre-costing calculation", "Daily automated ERP cross-checks and reconciliations", "Instant escalation to human staff if confidence drops below 98%"] },
      { tag: "Private LLMs", title: "Secure deployment of on-premise models", desc: "State-of-the-art models such as Llama 3.3 or Qwen 2.5 running on your own hardware at 65 tokens/sec — zero bytes leaving your enterprise perimeter.", items: ["On-premise or private European data centre deployment", "Full protection of proprietary IP and manufacturing know-how", "Inference tuned specifically to your hardware footprint"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review & process selection with ROI < 4 months", desc: "We map your active documents, databases, and repetitive decisions. We select 2–3 high-volume workflows where AI yields immediate six-figure annual savings.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "First live production agent deployment", desc: "Not a slide deck. A working RAG agent deployed directly on live operations — benchmarked for sub-second latency and 99%+ accuracy.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Scaling, ERP integration, and internal handover", desc: "Expansion to additional departments, live connectors into enterprise ERP, with complete internal team training and documentation.", pill: "Handover & support" },
    ],
    deliverables: [
      { title: "Data readiness audit and quantified ROI model", desc: "Exact calculation of hours saved and operational turnaround times for your leadership team." },
      { title: "Production RAG agent with < 450 ms latency", desc: "Fully tested system with citation engine and verified connectors to your data stores." },
      { title: "Observability dashboard and audit logging", desc: "Full visibility into 100% of queries, token expenditures, confidence levels, and cost metrics." },
      { title: "Full source code and technical handover", desc: "No vendor lock-in — full code and documentation transfer upon milestone payment with zero lock-in." },
    ],
    faq: [
      { q: "Does our data need to be clean and structured beforehand?", a: "No. Our RAG pipeline handles messy real-world PDFs, scanned invoices, complex spreadsheets, and legacy databases. Cleaning and normalization are handled during the initial scoping and pilot phase." },
      { q: "What does running an AI agent cost compared to human labor?", a: "Via enterprise APIs, each processed query costs roughly €0.001 to €0.004. An equivalent manual task takes 10–15 minutes of employee time costing €3.50–€5.00. Typical investment payback is reached in 2 to 5 months." },
      { q: "Where does our sensitive business data physically travel?", a: "Per your regulatory requirements: either through zero-retention enterprise APIs hosted in Frankfurt, or 100% on-premise on your own physical servers with zero internet dependency." },
      { q: "How do you guarantee the model will not hallucinate?", a: "The agent is strictly constrained to your verified document corpus. If an answer is not backed by your uploaded documentation, it explicitly declines to guess and routes the query to a human specialist." },
    ],
  },
};

export const offeringMvpContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · RYCHLÉ PROTOTYPOVÁNÍ",
    title: "Rychlé prototypování",
    heroSub:
      "Když transformace potřebuje nový interní nástroj, ne jen napojení na existující systémy, postavíme ho rychle — na stacku Next.js 16, React 19, TypeScript, Python a Supabase. První funkční verze v provozu do 14 pracovních dnů, s dvoutýdenními deployment review, a podporu neukončujeme dřív, než ji tým reálně používá.",
    metrics: [
      { val: "14 prac. dnů", lbl: "Od kickoffu k funkční v1", sub: "Plnohodnotný klikatelný nástroj nasazený na produkčním stagingu Vercel" },
      { val: "2 týdny", lbl: "Sprintový cyklus reviews", sub: "Pravidelné nasazení nových verzí s možností okamžité úpravy směru" },
      { val: "-60 %", lbl: "Zkrácení time-to-market", sub: "Oproti tradičnímu 4–6měsíčnímu cyklu klasických softwarových agentur" },
      { val: "100 %", lbl: "Vlastnictví repozitáře", sub: "Plné vlastnictví kódu a dokumentace po zaplacení milníků bez vendor lock-inu" },
    ],
    strip: [
      { k: "Rychlost dodání", pre: "Zahájení vývoje po živou staging URL → ", bold: "v1 do 14 kalendářních dnů" },
      { k: "Produkční stack", pre: "Next.js 16, TypeScript, Supabase, Python → ", bold: "Lighthouse skóre 98+" },
      { k: "Testovací pokrytí", pre: "Automatizované integrační testy jádra → ", bold: "85%+ critical path coverage" },
    ],
    caseStudy: {
      kicker: "PRODUKČNÍ MVP ZA 14 DNŮ · REZORT & HOSPITALITY",
      title: "Kompletní AI concierge & digitální check-in pro horský rezort",
      desc: "Od prázdného repozitáře k funkčnímu systému v ostrém provozu za 14 dnů: online check-in, generování PINů ke dveřím a obsluha hostů v 15 jazycích.",
      kpi: "14 DNŮ",
      kpiLabel: "Od návrhu architektury k prvnímu reálnému hostovi",
      problem: "Hotelová recepce byla přetížena nočními příjezdy a opakovanými dotazy přes WhatsApp a Booking ve cizích jazycích.",
      solution: "Rychlý vývoj Next.js webapp napojené na hotelové PMS a WhatsApp Cloud API s okamžitou vícejazyčnou odpovědí do 1,2 s.",
      tags: ["Next.js 16", "Supabase", "Hotelové PMS API", "WhatsApp Business", "Vercel Edge"],
      ctaText: "Přečíst případovou studii →",
      ctaUrl: "/case-studies/resort",
      demoText: "Spustit 2D demo →",
      demoUrl: "/demo/resort",
    },
    caseStudyHighlights: serviceCaseStudyHighlights.cs,
    pillars: [
      { tag: "Moderní Stack", title: "Rychlé prototypování na produkčním stacku", desc: "Next.js 16, TypeScript, Python a Supabase — stack prověřený globálními technologickými firmami, který zvládá tisíce požadavků za sekundu.", items: ["Funkční prototyp do 14 kalendářních dnů", "Autentizace (SSO/OAuth), PostgreSQL a platby od prvního dne", "Automatizovaný CI/CD deployment na Vercel a GitHub Actions"] },
      { tag: "Produkční Kvalita", title: "Architektura postavená na provoz, ne na demo", desc: "Kód psaný s 85%+ testovacím pokrytím kritických byznys cest — žádný slepený wireframe, který za měsíc přepisujete od nuly.", items: ["Čistá modulární architektura a TypeScript typová bezpečnost", "Bezpečnostní základy: Row-Level Security (RLS) a šifrování env proměnných", "Kompletní OpenAPI specifikace a technická dokumentace"] },
      { tag: "Agilní Iterace", title: "Dvoutýdenní deployment review s týmem", desc: "Pravidelné nasazení na živý staging každé 2 týdny — vidíte reálný progres a měníte priority za pochodu bez plýtvání rozpočtem.", items: ["Pravidelné nasazení na staging každé dva týdny", "Prioritizace podle reálné zpětné vazby prvních 50+ interních uživatelů", "Průměrný čas nasazení hotfixu < 4 minuty"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "Den 1–3", title: "Technický scoping a datový model", desc: "Definujeme jádro nástroje — PostgreSQL datové schéma, API kontrakty a klíčové uživatelské cesty pro první nasazení do ostrého provozu.", pill: "Architektonický scoping" },
      { phase: "FÁZE 02", time: "Den 4–14", title: "10 pracovních dnů k funkční v1", desc: "Klikatelný, plně funkční prototyp nasazený na stagingové URL — reálná databáze, funkční formuláře a autentizace.", pill: "Funkční prototyp" },
      { phase: "FÁZE 03", time: "Týden 3–6", title: "2 dvoutýdenní iterační sprinty a předání", desc: "Dolaďování podle zpětné vazby prvních uživatelů, předání 100 % zdrojového kódu a dokumentace vašemu týmu.", pill: "Předání & podpora" },
    ],
    deliverables: [
      { title: "Funkční prototyp v1 nasazený na Vercelu", desc: "Klikatelná, produkčně připravená webová aplikace s Lighthouse skóre 98+." },
      { title: "Architektura s PostgreSQL a bezpečnou autentizací", desc: "Supabase databáze s RLS politikami, Auth a platební bránou." },
      { title: "Automatizovaná CI/CD pipeline na GitHub Actions", desc: "Průběžné testování a nasazení změn do produkce do 4 minut." },
      { title: "Kompletní předání 100 % zdrojového kódu", desc: "Žádný vendor lock-in — veškerý kód a dokumentace přechází do vašeho vlastnictví po zaplacení milníků." },
    ],
    faq: [
      { q: "Nemáme ještě žádný kód ani specifikaci, vadí to?", a: "Ne, naopak — začínáme 3denním scopingem od nuly a navrhujeme čistou architekturu, která od prvního dne počítá se škálováním na tisíce uživatelů." },
      { q: "Jak rychle to uvidí náš tým reálně v provozu?", a: "První klikatelná verze na stagingu je hotová do 14 kalendářních dnů od zahájení. Vyzkoušíte reálnou aplikaci s databází, ne statické Figma obrázky." },
      { q: "Co když se byznysové zadání po cestě změní?", a: "Počítáme s tím — proto pracujeme v dvoutýdenních iteračních cyklech. Pokud po prvním týdnu zjistíte, že trh vyžaduje jinou funkci, upravíme směr bez zahození práce." },
      { q: "Kdo vlastní zdrojový kód a autorská práva?", a: "Po řádném zaplacení milníků přechází 100 % zdrojového kódu, skriptů i dokumentace do vašeho výhradního vlastnictví. Žádné licenční poplatky, žádný vendor lock-in." },
    ],
  },
  en: {
    eyebrow: "SERVICE · RAPID PROTOTYPING",
    title: "Rapid Prototyping",
    heroSub:
      "When a transformation needs a new internal tool, not just integration into legacy systems, we build it fast — on Next.js 16, React 19, TypeScript, Python, and Supabase. First working version live in production within 14 days, with bi-weekly deployment reviews, and our support doesn't end until your team actually uses it daily.",
    metrics: [
      { val: "14 Days", lbl: "Kickoff to Working v1", sub: "Fully clickable production-grade tool deployed to live Vercel staging" },
      { val: "2 Weeks", lbl: "Sprint Review Cycle", sub: "Regular staging deploys enabling immediate directional pivots without waste" },
      { val: "-60%", lbl: "Time-to-Market Reduction", sub: "Compared to traditional 4–6 month development cycles of legacy agencies" },
      { val: "100%", lbl: "Repository Ownership", sub: "Full code and documentation ownership transferred upon milestone payment" },
    ],
    strip: [
      { k: "Delivery Speed", pre: "From kickoff to live staging URL → ", bold: "v1 in 14 calendar days" },
      { k: "Modern Stack", pre: "Next.js 16, TypeScript, Supabase, Python → ", bold: "Lighthouse score 98+" },
      { k: "Test Coverage", pre: "Automated integration test suite → ", bold: "85%+ critical path coverage" },
    ],
    caseStudy: {
      kicker: "PRODUCTION MVP IN 14 DAYS · RESORT & HOSPITALITY",
      title: "End-to-End AI Concierge & Digital Check-in for Mountain Resort",
      desc: "From an empty repository to a live production system in 14 days: automated mobile check-in, room door PIN generation, and 15-language guest support.",
      kpi: "14 DAYS",
      kpiLabel: "From architecture proposal to serving the first live guest",
      problem: "Front desk staff were overwhelmed with late-night check-ins and repetitive WhatsApp and Booking inquiries in foreign languages.",
      solution: "Rapid engineering of Next.js webapp integrated with hotel PMS and WhatsApp Cloud API, delivering instant multilingual replies in 1.2s.",
      tags: ["Next.js 16", "Supabase", "Hotel PMS API", "WhatsApp Business", "Vercel Edge"],
      ctaText: "Read Case Study →",
      ctaUrl: "/case-studies/resort",
      demoText: "Launch 2D Demo →",
      demoUrl: "/demo/resort",
    },
    caseStudyHighlights: serviceCaseStudyHighlights.en,
    pillars: [
      { tag: "Modern Stack", title: "Rapid prototyping on an enterprise stack", desc: "Next.js 16, TypeScript, Python, and Supabase — battle-tested by top global technology organizations to scale effortlessly to millions of requests.", items: ["Working v1 prototype within 14 calendar days", "Auth (SSO/OAuth), PostgreSQL, and payments from day one", "Automated CI/CD deployments via Vercel and GitHub Actions"] },
      { tag: "Production-Grade", title: "Architecture built for daily operation, not a demo", desc: "Code written with 85%+ test coverage across critical business paths — not a brittle hack you have to rewrite from scratch a month later.", items: ["Clean modular design and strict TypeScript type safety", "Security baseline: Row-Level Security (RLS) and encrypted environment variables", "Complete OpenAPI specification and architecture documentation"] },
      { tag: "Agile Iteration", title: "Bi-weekly deployment reviews with your team", desc: "Regular staging deploys every two weeks — you see concrete progress and adjust priorities as real user feedback comes in.", items: ["Staging deployments every two weeks", "Prioritization guided by feedback from your first 50+ users", "Average hotfix deployment turnaround time < 4 minutes"] },
    ],
    process: [
      { phase: "PHASE 01", time: "Days 1–3", title: "Technical scoping & schema design", desc: "We define the tool's core — PostgreSQL schema, API contracts, and primary user journeys required for initial live operation.", pill: "Architecture Scoping" },
      { phase: "PHASE 02", time: "Days 4–14", title: "10 working days to live v1", desc: "A clickable, genuinely working prototype deployed to staging URL — live database, working forms, and full authentication.", pill: "Working Prototype" },
      { phase: "PHASE 03", time: "Weeks 3–6", title: "2 two-week iteration sprints & handover", desc: "Refining based on real user feedback, handing over 100% of source code, playbooks, and architectural documentation to your team.", pill: "Handover & Support" },
    ],
    deliverables: [
      { title: "Working v1 prototype live on Vercel", desc: "Clickable, production-ready web application with Lighthouse score 98+." },
      { title: "PostgreSQL database and secure auth foundation", desc: "Supabase database with RLS policies, Auth, and payment provider integrations." },
      { title: "Automated CI/CD pipeline on GitHub Actions", desc: "Continuous testing and production deployments in under 4 minutes." },
      { title: "100% source code and IP ownership transfer", desc: "Zero vendor lock-in — complete source code and assets transfer to you upon milestone payment." },
    ],
    faq: [
      { q: "We don't have any code or technical spec yet — is that a problem?", a: "No, quite the opposite. We start with a 3-day architecture scoping sprint to design a clean, modern foundation built for scale." },
      { q: "How quickly will our team see this live?", a: "A first clickable prototype deployed on staging is ready within 14 calendar days of kickoff. You interact with real databases and live APIs, not static Figma files." },
      { q: "What if business requirements change along the way?", a: "We explicitly design for that — that is why we run two-week iteration cycles. You adjust direction based on real user insights without throwing away prior engineering work." },
      { q: "Who owns the code and intellectual property?", a: "Upon payment of milestone invoices, 100% of source code, scripts, and documentation transfer to your full ownership. Zero recurring licensing fees, zero vendor lock-in." },
    ],
  },
};

export const offeringEnterpriseContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Modernizace technického dluhu, orchestrace komplexních API a infrastruktura škálovatelná do cloudu i privátních serverů. Pracujeme přímo uvnitř vašeho stávajícího stacku a podporu neukončujeme dřív, než provoz běží spolehlivě sám — se zabezpečenou architekturou a garantovanou reakční dobou v SLA.",
    metrics: [
      { val: "< 4 hod", lbl: "Garantovaná reakce v SLA", sub: "Rychlé řešení kritických provozních incidentů během pracovních dnů" },
      { val: "4–8 týdnů", lbl: "Na 1 refaktorovaný modul", sub: "Inkrementální eliminace úzkých hrdel bez zastavení běžícího provozu" },
      { val: "Vyšší výkon", lbl: "Optimalizace propustnosti API", sub: "Optimalizace databázových indexů, cachování Redis a asynchronních front" },
      { val: "Bezpečně", lbl: "Plynulý přechod", sub: "Zero-downtime nasazení a postupné canary přepínání" },
    ],
    strip: [
      { k: "Dostupnost & SLA", pre: "Produkční stabilita a monitoring → ", bold: "Reakce do 4h v SLA" },
      { k: "Propustnost systému", pre: "Zpracování dávek a webhooků → ", bold: "Stovky požadavků / s" },
      { k: "Optimalizace cloudu", pre: "Efektivnější instance a dotazy → ", bold: "Snížení provozních nákladů" },
    ],
    caseStudy: {
      kicker: "PROVOZNÍ ARCHITEKTURA · E-COMMERCE & RETAIL",
      title: "Systém pro e-shop: Katalogová AI pipeline, bezobslužná fakturace a expedice",
      desc: "V ostrém provozu: automatické zalistování z feedů, úprava fotek, bezobslužná fakturace s bankovním API a vratkový portál. Návazný blueprint: skladový wave picking a expedice přes Balíkobot.",
      kpi: "ASISTIVNÍ PROVOZ",
      kpiLabel: "Úspora času operátorů na expedici a katalogu",
      problem: "Dodavatelská data se ručně přepisovala do e-shopu, fotky se dlouho upravovaly, faktury i platby se dohledávaly manuálně a na skladě vázla expedice.",
      solution: "Automatizační pipeline pro katalog, fakturaci a samoobslužné vratky v ostrém provozu, doplněná o architektonický blueprint pro přímé napojení na Balíkobot a dopravce (DPD, Zásilkovna, GLS).",
      tags: ["Katalogová AI Pipeline", "Fakturační & Bankovní Sync", "Portál Vratek", "Blueprint Balíkobot", "Human-in-the-Loop"],
      ctaText: "Přečíst případovou studii →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Spustit interaktivní ukázku →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D digitální dvojče skladu →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    pillars: [
      { tag: "Tech Dluh", title: "Inkrementální refaktoring technického dluhu", desc: "Postupná, bezpečná migrace starších modulů (4–8 týdnů na modul) bez nutnosti riskantního přepisování od nuly.", items: ["Izolace kritických byznys domén pomocí strangler patternu", "Pokrytí integračními testy před každou úpravou", "Snížení paměťových nároků a eliminace pomalých dotazů v SQL"] },
      { tag: "API Orchestrace", title: "Orchestrace komplexních API a toků dat", desc: "Propojení interních i externích systémů (ERP, WMS, bankovní brány) s vysokou propustností a automatickou retry logikou.", items: ["Zpracování chyb a idempotence u všech transakcí", "Dead-letter queues pro záchranu selhaných webhooků", "Distribuované trasování a sledování latence integračních bodů"] },
      { tag: "Infrastruktura", title: "Cloudová a on-premise infrastruktura s auto-scalingem", desc: "Infrastruktura dimenzovaná na dynamickou zátěž s automatickým škálováním a efektivním využitím zdrojů.", items: ["Automatické škálování podle reálného vytížení CPU a paměti", "Zabezpečená síťová architektura a šifrování mezi službami", "Integrovaný systém dohledu s garantovanou reakční dobou v SLA"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti, stávajícího stacku a rizik", desc: "Zmapujeme technický dluh, bezpečnostní zranitelnosti a databázová úzká hrdla. Předložíme prioritizovaný plán s přesnými milníky a kalkulací SLA.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "4–8 týdnů", title: "Postupný refaktoring nejvíce kritického modulu", desc: "Inkrementální nasazení optimalizované komponenty za provozu s canary přepínáním provozu a srovnáním latence v reálném čase.", pill: "Zero-downtime refaktor" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Dlouhodobá správa, monitoring a garantované SLA", desc: "Nastavení spolehlivého dohledu, metriky P95 a P99 latence, postupné předávání znalostí internímu technickému týmu.", pill: "Garantované SLA" },
    ],
    deliverables: [
      { title: "Prioritizovaný audit technického dluhu a rizik", desc: "Konkrétní soupis úzkých hrdel s odhadem pracnosti a dopadem na stabilitu." },
      { title: "Refaktorovaný produkční modul s vysokou dostupností", desc: "Optimalizovaný kód s automatickými testy a nulovým výpadkem při nasazení." },
      { title: "Observability stack (Prometheus, Grafana, OpenTelemetry)", desc: "Detailní metriky latence, chybovosti a propustnosti v reálném čase." },
      { title: "Technická dokumentace, runbooky a postupy obnovy", desc: "Podrobné postupy řešení incidentů a disaster recovery plány." },
    ],
    faq: [
      { q: "Náš systém je starý a původní autoři ve firmě nejsou — vadí to?", a: "Ne, to je u starších systémů běžná výchozí situace. Součástí úvodního posouzení je reverse-engineering chování kódu na základě databázových schémat, systémových logů a integračních bodů." },
      { q: "Jak garantujete, že refaktoring nerozbije běžící produkci?", a: "Používáme strangler fig pattern a blue/green deploymenty. Každá nová komponenta je nejprve testována stínovým provozem (shadow traffic) se srovnáváním výstupů 1:1, a teprve poté se na ni postupně přepíná reálný provoz (canary 5 % → 25 % → 100 %)." },
      { q: "Jaké SLA reálně garantujete u kritických systémů?", a: "Servisní podmínky a podpora jsou specifikovány v samostatné smlouvě o podpoře (SLA). U kritických incidentů standardně garantujeme reakční dobu do 4 hodin v pracovní dny, průběžný monitoring chybovosti a pravidelné bezpečnostní aktualizace." },
      { q: "Pomůžete nám i se snížením cloudových nákladů na AWS/Azure?", a: "Ano. Optimalizací neefektivních SQL dotazů, odstraněním zbytečně naddimenzovaných instancí a přechodem na efektivnější kontejnerový běh dokážeme výrazně snížit měsíční fakturu za cloudovou infrastrukturu." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Legacy tech-debt refactoring, complex API orchestration, and resilient infrastructure. We work directly inside your existing stack, and our support doesn't end until operations run reliably on their own — with secured architecture and guaranteed SLA response times.",
    metrics: [
      { val: "< 4 hrs", lbl: "Guaranteed SLA Response", sub: "Priority incident resolution for critical production workflows during business days" },
      { val: "4–8 Weeks", lbl: "Per Refactored Module", sub: "Incremental bottleneck migration with zero disruption to daily business" },
      { val: "High Perf", lbl: "API Throughput Tuning", sub: "Database index tuning, Redis caching, and asynchronous event queues" },
      { val: "Resilient", lbl: "Smooth Migration", sub: "Zero-downtime blue/green deployments and gradual canary traffic shifting" },
    ],
    strip: [
      { k: "Uptime & SLA", pre: "Production stability and monitoring → ", bold: "Under 4h SLA Response" },
      { k: "System Throughput", pre: "Batch and webhook processing → ", bold: "Hundreds of requests / sec" },
      { k: "Cloud Optimization", pre: "Right-sizing instances and queries → ", bold: "Lower operational cloud cost" },
    ],
    caseStudy: {
      kicker: "OPERATIONAL ARCHITECTURE · E-COMMERCE & RETAIL",
      title: "E-Commerce Operations: Catalog AI Pipeline, Invoicing & Dispatch Blueprint",
      desc: "Live in production: automated catalog ingestion from supplier feeds, photo retouching, ERP invoicing, and self-service returns. Architectural blueprint: courier dispatch via Balíkobot and wave picking.",
      kpi: "ASSISTIVE OPS",
      kpiLabel: "Operations labor saved on catalog onboarding and dispatch",
      problem: "Supplier data was manually keyed into the e-shop, photos took hours to clip out, and invoicing required manual payment matching.",
      solution: "Production automation for catalog, invoicing, and returns with human verification, paired with an architectural blueprint for warehouse wave picking and Balíkobot carrier printing.",
      tags: ["Catalog AI Pipeline", "Invoicing & Bank Sync", "Return Portal", "Balíkobot Blueprint", "Human-in-the-Loop"],
      ctaText: "Read Case Study →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Launch Interactive Demo →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D Warehouse Twin →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    pillars: [
      { tag: "Tech Debt", title: "Incremental legacy tech-debt refactoring", desc: "Safe modular migration of legacy monoliths (4–8 weeks per module) eliminating brittle bottlenecks without risky big-bang rewrites.", items: ["Domain isolation using the strangler fig architectural pattern", "Integration test coverage before touching critical code", "Memory footprint reduction and elimination of slow database queries"] },
      { tag: "API Orchestration", title: "Complex API orchestration & resilient data pipelines", desc: "Connecting enterprise systems (ERP, WMS, payment gateways) with high concurrency and built-in retry logic.", items: ["Idempotent handlers and transactional outbox pattern", "Dead-letter queues rescuing dropped webhooks", "Distributed tracing pinpointing latency spikes"] },
      { tag: "Infrastructure", title: "Cloud & on-premise infrastructure with auto-scaling", desc: "Infrastructure engineered for dynamic loads with auto-scaling on demand while reducing idle cloud costs.", items: ["Horizontal pod auto-scaling based on CPU, RAM, and queue depth", "Secured network architecture and encryption between services", "Integrated system observability and alerting with guaranteed SLA response times"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review, stack audit, and bottleneck profiling", desc: "We map tech debt, security vulnerabilities, and database locks. We deliver a prioritized roadmap with concrete milestones and SLA guarantees.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "4–8 Weeks", title: "Incremental refactoring of highest-risk module", desc: "Live deployment of the modernized component using canary releases (5% → 25% → 100%) and real-time latency verification.", pill: "Zero-Downtime Refactor" },
      { phase: "PHASE 03", time: "Ongoing", title: "Continuous monitoring, SLA support, and internal handover", desc: "Setting up observability dashboards, P95/P99 latency tracking, and training your internal technical personnel.", pill: "Dedicated SLA" },
    ],
    deliverables: [
      { title: "Prioritized tech-debt and security vulnerability audit", desc: "Actionable inventory of bottlenecks with exact effort estimates and stability impact." },
      { title: "Refactored high-availability production module", desc: "High-throughput codebase with automated test suite and zero-downtime deployment." },
      { title: "Full observability stack (Prometheus, Grafana, OpenTelemetry)", desc: "Real-time visibility into latency, error rates, database connections, and throughput." },
      { title: "Runbooks, architecture specifications, and disaster recovery plans", desc: "Clear step-by-step procedures ensuring team autonomy in incident management." },
    ],
    faq: [
      { q: "Our system is very old and the original developers are gone — is that a problem?", a: "No, that is the standard reality in legacy organizations. Our preliminary feasibility audit uses reverse-engineering from database schemas, server logs, and API interfaces to reconstruct exact behavior." },
      { q: "How do you guarantee refactoring won't break live operations?", a: "We employ the strangler fig pattern and blue/green deployments. New services run in shadow mode first, validating 1:1 parity with legacy outputs before receiving any live user traffic." },
      { q: "What SLA levels do you contractually guarantee?", a: "Production support is governed by a dedicated Service Level Agreement (SLA). For critical severity incidents, we provide priority response within 4 hours during business days, proactive monitoring, and regular maintenance." },
      { q: "Can you help reduce our monthly cloud bill on AWS or Azure?", a: "Yes. By optimizing inefficient queries, eliminating oversized virtual machines, and adopting containerized orchestration, we help significantly reduce monthly cloud infrastructure expenses." },
    ],
  },
};

export const offeringTrainingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · EXEKUTIVNÍ AI PŘEDNÁŠKY, WORKSHOPY & TRÉNINK TÝMŮ",
    title: "Exekutivní AI přednášky, strategické workshopy & trénink týmů",
    heroSub:
      "Vedeme praktické workshopy a technické konzultace pro vedení firem i provozní týmy ve výrobě, logistice a službách. Žádný generický hype o ChatGPT — ukazujeme reálná čísla, fungování modelů, privátní bezpečnostní architektury a praktické ukázky z českého prostředí. Od inspirace managementu přes interaktivní workshopy až po funkční prototypy nad vašimi daty.",
    metrics: [
      { val: "Do 4 hod", lbl: "Funkční prototyp", sub: "Během odpoledne postavíme první funkční prototyp nad vašimi reálnými daty" },
      { val: "100 %", lbl: "Praktické zaměření", sub: "Žádná suchá teorie — práce s vašimi reálnými tabulkami, výkresy a procesy" },
      { val: "GDPR", lbl: "Bezpečnost & ochrana know-how", sub: "Ukázka lokálních modelů a práce v privátním prostředí bez úniku dat" },
      { val: "100 %", lbl: "Záruka kreditu na vývoj", sub: "Cena discovery workshopu se v plné výši započítává do následné implementace" },
    ],
    strip: [
      { k: "Formát pro vedení", pre: "Exekutivní Keynote a strategické workshopy pro C-level → ", bold: "inspirace podložená čísly" },
      { k: "Hands-on stavba", pre: "Živá stavba funkčního prototypu nad vašimi daty do 4 hodin → ", bold: "okamžitá validace ROI" },
      { k: "Soběstačnost týmu", pre: "Role-based trénink a 30denní garantovaný dohled v provozu → ", bold: "vysoká adopce týmem" },
    ],
    pillars: [
      { tag: "Modul 01 · C-Level Keynote", title: "Exekutivní přednáška pro Board & Management", desc: "Jak oddělit reálnou ekonomiku AI od drahých marketingových bublin. Strategický přehled toho, co dnes reálně funguje v českém průmyslu a logistice, kalkulace nákladů na tokeny a infrastrukturu a plán investic.", items: ["Ekonomika AI: Náklady na tokeny, on-premise servery vs. cloud API", "Analýza úspěšných i neúspěšných implementací v ČR", "Strategická rozhodovací matice pro investice do automatizace"] },
      { tag: "Modul 02 · Bezpečnost & Governance", title: "Bezpečnost firemních dat, lokální modely & governance", desc: "Přednáška zaměřená na IT ředitele, bezpečnostní manažery a compliance. Ukazujeme, jak provozovat open-weight modely (Llama, DeepSeek) v privátním racku bez odchozího internetu a v plném souladu s GDPR.", items: ["Architektura lokálních modelů na vlastním serverovém GPU", "Zero Data Retention a prevence úniku obchodního tajemství", "Zásady bezpečného zacházení s daty a soulad s GDPR a AI Actem"] },
      { tag: "Modul 03 · Hands-on Workshop", title: "Interaktivní Discovery & Prototyping Workshop", desc: "Půldenní až jednodenní intenzivní sprint s vedením i lidmi z provozu. Zmapujeme vaše největší časové žrouty a ještě během odpoledne společně postavíme první funkční AI prototyp nad vašimi reálnými daty.", items: ["Audit a prioritizace procesů s nejvyšším potenciálem úspory", "Živá stavba prototypu nad vašimi tabulkami, smlouvami či výkresy", "Přesná kalkulace ROI před schválením jakéhokoliv dalšího vývoje"] },
      { tag: "Modul 04 · Adopce operátory", title: "Role-based trénink, interní playbooky & šampioni", desc: "Praktická výuka pro obchodníky, technology, mistry a backoffice. Vytvoříme interní promptovací knihovny v češtině, vyškolíme interní AI šampiony a poskytujeme 30denní podporu v ostrém provozu.", items: ["Praktická cvičení přímo na vašich každodenních úkolech", "Firemní playbooky a ověřené šablony promptů pro vaše oddělení", "30 dní prioritního dohledu s týdenními konzultačními hovory"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "Den 1–3", title: "Scoping a přizpůsobení osnovy vašemu oboru", desc: "Krátký hovor s vedením k vyjasnění strategických cílů, výběr témat a příprava anonymizovaných datových vzorků pro workshop.", pill: "Příprava na míru" },
      { phase: "FÁZE 02", time: "1–2 týdny", title: "Realizace přednášky a praktických workshopů", desc: "Inspirativní exekutivní blok pro představenstvo následovaný intenzivními hands-on bloky pro 6–10 lidí v malých skupinách.", pill: "Živá realizace" },
      { phase: "FÁZE 03", time: "30 kalendářních dnů", title: "Post-launch dohled a podpora adopce", desc: "Předání kompletních playbooků, týdenní review nově vzniklých situací a podpora reálného využívání týmem v provozu.", pill: "30 dní podpory" },
    ],
    deliverables: [
      { title: "Exekutivní prezentace a strategická mapa příležitostí", desc: "Kompletní podklady pro vedení společnosti včetně vyčíslené prioritizační matice." },
      { title: "Živý funkční prototyp otestovaný na vašich datech", desc: "První reálný AI nástroj postavený během workshopu pro okamžité ověření přínosů." },
      { title: "Interní firemní playbooky a promptovací knihovny", desc: "Praktické návody s ověřenými šablonami přímo pro vaše každodenní procesy." },
      { title: "30 dní prioritní expertní podpory po spuštění", desc: "Přímý kontakt na inženýra pro dotazy, konzultace a ladění za pochodu." },
    ],
    faq: [
      { q: "Jaký je rozdíl mezi exekutivní přednáškou a tréninkovým workshopem?", a: "Exekutivní přednáška (Keynote, 60–90 min) je určena pro vedení firem, představenstva a strategické porady — jejím cílem je otevřít oči, ukázat tvrdá čísla z trhu, rozebrat ekonomiku a bezpečnost AI a nastavit strategii. Tréninkový workshop (půlden až 2 dny) je naopak praktická práce v malých skupinách u počítačů, kde s vašimi lidmi stavíme prototypy a učíme je nástroje ovládat." },
      { q: "Musíme mít AI nástroj už nasazený?", a: "Vůbec ne — nemusíte mít předem připravený žádný nástroj. Přímo během workshopů s vaším týmem prozkoumáme vaše každodenní procesy a společně postavíme první funkční prototyp nebo AI agenta přímo nad vašimi reálnými daty (tabulky, smlouvy, výkresy, CRM). Váš tým si nástroj okamžitě osahá v praxi, uvidíte měřitelný přínos i úsporu času a následně vám pomůžeme řešení překlopit do plnohodnotného produkčního provozu a dlouhodobé integrace." },
      { q: "Kolik lidí se může přednášky či workshopu zúčastnit?", a: "Připravujeme přednášky pro vedení, management i celé týmy firem. U praktických hands-on workshopů doporučujeme menší skupiny po 6 až 10 účastnících, aby se inženýr mohl věnovat každému u jeho obrazovky." },
      { q: "Jak probíhá navazující spolupráce po přednášce?", a: "100 % částky zaplacené za úvodní workshop nebo audit se v plné výši započítává jako kredit na následný ostrý vývoj a nasazení systému. Pokud se rozhodnete ve vývoji pokračovat, máte workshop de facto zdarma." },
    ],
  },
  en: {
    eyebrow: "SERVICES · EXECUTIVE AI KEYNOTES, WORKSHOPS & TEAM TRAINING",
    title: "Executive AI Keynotes, Strategic Workshops & Team Training",
    heroSub:
      "We deliver practical workshops and technical briefings for leadership and operational teams across manufacturing, logistics, and services. Zero generic ChatGPT hype — we present hard data, transformer mechanics, private deployment architectures, and real-world case studies. From executive alignment to hands-on discovery sprints and working prototypes built on your data.",
    metrics: [
      { val: "Under 4h", lbl: "Working Prototype", sub: "Build the first functional prototype over your real business data during the session" },
      { val: "100%", lbl: "Hands-on Practical Focus", sub: "Zero abstract theory — working directly with your spreadsheets, documents, and workflows" },
      { val: "GDPR", lbl: "Security & IP Protection", sub: "Demonstration of local models operating inside a protected environment with zero leakage" },
      { val: "100%", lbl: "Implementation Credit", sub: "The full workshop fee is credited toward subsequent production engineering" },
    ],
    strip: [
      { k: "Executive Format", pre: "Strategic keynotes and board sessions for C-level → ", bold: "data-driven inspiration" },
      { k: "Hands-on Sprint", pre: "Live working prototype built on your actual files in 4 hours → ", bold: "instant ROI proof" },
      { k: "Team Autonomy", pre: "Role-based coaching and 30-day guaranteed supervision → ", bold: "practical team adoption" },
    ],
    pillars: [
      { tag: "Module 01 · C-Level Keynote", title: "Executive AI Keynote for Board & Leadership", desc: "Separating tangible operational ROI from expensive marketing noise. Strategic breakdown of what works in industrial and supply chain operations, token economics, hardware capital expenditure, and practical planning.", items: ["AI Unit Economics: Token cost breakdown, private GPU clusters vs. cloud APIs", "Deconstructed post-mortems of enterprise rollouts", "Strategic investment matrix for automation capital allocation"] },
      { tag: "Module 02 · Security & Governance", title: "Data Sovereignty, On-Premise Models & AI Governance", desc: "Tailored for CTOs, security managers, and compliance. We demonstrate how to host open-weight models (Llama, DeepSeek) inside a private rack with zero cloud egress and strict GDPR adherence.", items: ["Private GPU deployment architectures", "Zero Data Retention and safeguarding industrial trade secrets", "Data privacy standards and European AI Act alignment"] },
      { tag: "Module 03 · Discovery Sprint", title: "Interactive Discovery & Rapid Prototyping Workshop", desc: "A half-day to full-day intensive sprint with management and frontline operators. We map critical operational friction points and build a working AI agent live on your proprietary business files.", items: ["Deep-dive audit and prioritization of high-payback workflows", "Live prototype construction using your actual spreadsheets and blueprints", "Defensible ROI quantification before greenlighting custom software development"] },
      { tag: "Module 04 · Team Adoption", title: "Role-Based Training, Company Playbooks & AI Champions", desc: "Hands-on coaching for sales, estimators, jobsite foremen, and backoffice. We produce standard operating playbooks, train internal champions, and provide 30 days of active engineering supervision.", items: ["Practical exercises based directly on your recurring weekly tasks", "Custom prompt books and standard operating procedures for each department", "30 days of post-launch engineering support and weekly reviews"] },
    ],
    process: [
      { phase: "PHASE 01", time: "Days 1–3", title: "Scoping and industry curriculum customization", desc: "Brief alignment call with executive leadership, topic selection, and preparing anonymized business datasets for the hands-on sessions.", pill: "Custom Curriculum" },
      { phase: "PHASE 02", time: "1–2 Weeks", title: "Keynote presentation & interactive team workshops", desc: "Executive keynote for leadership, followed by interactive small-cohort workshops (6–10 participants) operating directly on company data.", pill: "Live Delivery" },
      { phase: "PHASE 03", time: "30 Calendar Days", title: "Post-launch support & adoption tracking", desc: "Handover of company playbooks, weekly review of emergent edge cases, and engineering support for team utilization.", pill: "30-Day Support" },
    ],
    deliverables: [
      { title: "Executive presentation and strategic AI roadmap", desc: "Board-ready presentation deck complete with prioritized opportunities and quantified ROI models." },
      { title: "Working functional prototype validated on your data", desc: "First live proof-of-concept built during the workshop to demonstrate immediate operational payback." },
      { title: "Custom company playbooks and prompt libraries", desc: "Step-by-step operating procedures and prompt templates tailored to your internal software." },
      { title: "30 days of priority engineering escalation", desc: "Direct channel to engineering staff for edge-case resolutions and prompt tuning." },
    ],
    faq: [
      { q: "What is the difference between an executive keynote and a training workshop?", a: "An executive keynote (60–90 min) is designed for leadership teams, boards, and strategic offsites — its purpose is to unpack market reality, economics, and risk while defining an AI roadmap. A training workshop (half-day to 2 days) is hands-on work in small cohorts at laptops, building prototypes and training operators." },
      { q: "Do we need an AI tool already deployed?", a: "Not at all — you don't need any pre-existing tool. During our hands-on workshops, we map your daily workflows and build a working prototype or automated agent directly alongside your team using your actual business data (spreadsheets, contracts, CAD files, CRM). Your staff gains immediate practical experience, you see measurable operational payback, and we can subsequently scale the prototype into full-scale production deployment through our integration services." },
      { q: "How many participants can attend?", a: "We present to executive leadership, boards, and company teams. For hands-on workshops, we recommend small cohorts of 6 to 10 participants so our engineers can mentor each attendee individually." },
      { q: "How does engagement proceed following the workshop?", a: "100% of the workshop fee is credited in full against the invoice for subsequent custom development and implementation. When proceeding with engineering, the workshop is effectively zero-cost." },
    ],
  },
};

export const offeringOnpremContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "Stejní špičkoví AI agenti a modely nasazení přímo na vašem serverovém hardwaru nebo v privátním racku — pro citlivá data a patenty, které nesmí opustit budovu. Blesková latence v LAN < 15 ms, žádná data ve veřejném cloudu a architektura navržená pro přísné požadavky na bezpečnost.",
    metrics: [
      { val: "< 15 ms", lbl: "Interní LAN latence", sub: "Blesková odezva modelů uvnitř podnikové sítě bez čekání na veřejný internet" },
      { val: "0 B", lbl: "Únik dat v air-gapped režimu", sub: "Data nikdy neopouštějí vaši serverovnu nebo privátní datacentrum" },
      { val: "65 tok/s", lbl: "Dávková propustnost clusteru", sub: "Souhrnná inference pro více souběžných dotazů na dedikovaném HW" },
      { val: "100 %", lbl: "Izolace dat & privátní log", sub: "Úplný lokální auditní záznam každého volání pro interní prověrky" },
    ],
    strip: [
      { k: "Lokální latence", pre: "Interní odezva modelů v podnikové síti → ", bold: "< 15 ms LAN ping" },
      { k: "Svrchovanost dat", pre: "Citlivá data a výkresy v air-gapped režimu → ", bold: "0 bajtů mimo budovu" },
      { k: "Bezpečnost & kontrola", pre: "Plný dohled nad infrastrukturou → ", bold: "100% lokální kontrola" },
    ],
    pillars: [
      { tag: "Dedikovaný HW", title: "Dedikovaný hardware přímo ve vaší serverovně", desc: "Vlastní server u vás v budově nebo v pronajatém privátním racku v ČR/EU — žádné sdílené cloudové prostředí a žádná závislost na externím internetu.", items: ["Návrh hardwarové konfigurace (1–4× NVIDIA GPU, 48–192 GB VRAM)", "Dimenzování podle reálného počtu současných požadavků", "100% fyzická kontrola nad tím, kde se data ukládají a zpracovávají"] },
      { tag: "Open Modely", title: "Špičkové otevřené modely bez vendor lock-inu", desc: "Otevřené modely (Llama, DeepSeek, Qwen) a specializované OCR modely laděné pro češtinu a technické výkresy — svoboda vyměnit model bez přepisování aplikací.", items: ["Nasazení otevřených modelů s kvantizací pro maximální efektivitu", "Možnost volby: 100% air-gapped režim nebo hybridní architektura", "Nulové měsíční poplatky za tokeny třetím stranám"] },
      { tag: "Air-Gapped", title: "Air-gapped bezpečnost v souladu s požadavky na ochranu dat", desc: "Zpracování může probíhat výhradně uvnitř vaší podnikové sítě — data se nikdy nepoužijí k trénování modelů třetích stran a máte nad nimi plnou kontrolu.", items: ["Režim bez připojení k vnějšímu internetu (air-gapped)", "Kryptograficky podepsaný auditní log každého AI požadavku", "Architektura navržená s ohledem na interní bezpečnostní politiky"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti, hardwarových nároků a compliance", desc: "Zmapujeme citlivost dat, zátěž a stávající serverovou infrastrukturu. Navrhneme optimální GPU sizing a srovnání nákladů na nákup vs. pronájem.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Instalace clusteru a nasazení testovacího modelu", desc: "Fyzické nebo vzdálené zprovoznění serveru, instalace vLLM inference enginu a otestování na reálných firemních datech s měřením latence.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Plný ostrý provoz, monitoring a předání", desc: "Napojení na firemní sítě, konfigurace lokální vektorové databáze Qdrant, nastavení zálohování a předání kompletní dokumentace.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Hardwarová specifikace a TCO kalkulace (nákup vs. pronájem)", desc: "Přesný propočet nákladů na elektřinu, hardware a amortizaci oproti platbám za cloudové tokeny." },
      { title: "Plně nakonfigurovaný on-premise AI inference cluster", desc: "vLLM stack s otevřenými modely (Llama / DeepSeek) a optimalizovanou propustností." },
      { title: "Lokální vektorová databáze Qdrant s privátními embeddingy", desc: "Kompletní RAG infrastruktura běžící bez nutnosti internetového připojení." },
      { title: "Bezpečnostní zpráva a technická dokumentace izolace dat", desc: "Dokumentace prokazující, že žádná data neopouští vymezený podnikový perimetr." },
    ],
    faq: [
      { q: "Kolik reálně stojí pořízení vlastního serveru na AI?", a: "Základní server pro firemní RAG a menší modely (1× GPU s 24GB VRAM) začíná od cca 120 000 Kč jednorázově, případně v pronajatém privátním racku od 12 000 Kč měsíčně. Špičkový cluster se 2× GPU pro větší modely vychází na 350 000 až 550 000 Kč. Při zátěži nad 30 000 dotazů denně je provoz vlastního HW výrazně levnější než platby za cloudové tokeny." },
      { q: "Musíme mít v budově vybudované vlastní datacentrum?", a: "Ne. Server může stát v dobře větrané běžné serverovně přímo u vás, nebo ho umístíme do dedikovaného privátního racku v certifikovaném českém datacentru (např. TTC Praha), ke kterému budete mít přístup přes šifrovanou VPN." },
      { q: "Dosahuje otevřený lokální model srovnatelné kvality jako komerční modely?", a: "Moderní otevřené open-weight modely (např. Llama nebo DeepSeek) dosahují na specifických firemních úlohách (čtení smluv, extrakce z výkresů, interní RAG rešerše) vysoké přesnosti srovnatelné s komerčními API — s tou výhodou, že veškeré výpočty i data zůstávají pod vaší plnou kontrolou v privátním perimetru." },
      { q: "Můžeme v budoucnu systém přepnout na komerční API, pokud budeme chtít?", a: "Ano. Architektura používá standardizované rozhraní kompatibilní s OpenAI API formátem. Přepnutí mezi lokálním modelem a externím API je otázkou změny jedné konfigurační proměnné." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "The same cutting-edge AI agents and models deployed directly on your own hardware or dedicated private rack — for sensitive IP, blueprints, and data that can never leave the building. Sub-15 ms LAN latency, zero public cloud calls, and architecture designed for strict data sovereignty standards.",
    metrics: [
      { val: "< 15 ms", lbl: "Internal LAN Latency", sub: "Lightning-fast model response inside your local network with zero external internet ping" },
      { val: "0 B", lbl: "Data Egress in Air-Gapped Mode", sub: "Data never leaves your server room or private certified rack" },
      { val: "65 tok/s", lbl: "Cluster Batch Throughput", sub: "Aggregated inference throughput for concurrent queries on dedicated hardware" },
      { val: "100%", lbl: "Data Isolation & Local Logs", sub: "Verifiable local audit logging meeting strict internal compliance scrutiny" },
    ],
    strip: [
      { k: "Local Latency", pre: "Internal model response time inside LAN → ", bold: "< 15 ms LAN ping" },
      { k: "Data Sovereignty", pre: "Sensitive files in air-gapped mode → ", bold: "0 bytes outside building" },
      { k: "Data Governance", pre: "Full operational control over infrastructure → ", bold: "100% Local Control" },
    ],
    pillars: [
      { tag: "Dedicated HW", title: "Dedicated hardware inside your own server room", desc: "Physical server on-site or inside a private dedicated rack — zero multi-tenant public cloud infrastructure, zero internet dependency.", items: ["Hardware architecture sizing (1–4× NVIDIA GPUs, 48–192 GB VRAM)", "Engineered to match your concurrent request throughput", "100% physical sovereignty over where data is stored and computed"] },
      { tag: "Open Models", title: "State-of-the-art open models with zero vendor lock-in", desc: "Open-weight models (Llama, DeepSeek, Qwen) and specialized OCR models optimized for local execution — freedom to swap models without rewriting applications.", items: ["Optimized quantization enabling high-speed local inference", "Deployment choice: 100% air-gapped mode or hybrid architecture", "Zero recurring per-token subscription fees to third-party providers"] },
      { tag: "Air-Gapped", title: "Air-gapped security aligned with enterprise data governance", desc: "Processing can run entirely within your protected enterprise network — data is never ingested to train external commercial models.", items: ["Air-gapped deployment mode with zero internet connectivity", "Cryptographically signed audit logs for every model interaction", "Architecture aligned with internal corporate security standards"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review, hardware sizing, and TCO model", desc: "We audit data classifications, concurrent user load, and existing hardware. We present a clear purchase vs. lease TCO comparison.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Cluster provisioning and model deployment under load", desc: "Physical or remote server setup, installing the vLLM high-throughput inference engine, and benchmarking with your actual internal files.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Production rollout, monitoring, and full handover", desc: "Network integration, local Qdrant vector database configuration, automated backup routines, and technical training for your IT team.", pill: "Full Support" },
    ],
    deliverables: [
      { title: "Hardware spec and purchase vs. lease TCO calculation", desc: "Exact power, cooling, hardware depreciation, and operational cost calculations." },
      { title: "Production-ready on-premise AI inference cluster", desc: "High-performance vLLM stack running open models with optimized throughput." },
      { title: "Local Qdrant vector database with private embedding models", desc: "Complete RAG infrastructure operating with zero internet dependency." },
      { title: "Security documentation and data perimeter audit report", desc: "Technical documentation proving that no business data leaves your perimeter." },
    ],
    faq: [
      { q: "How expensive is running a dedicated on-premise AI server?", a: "An entry-level server for document RAG (1× GPU with 24GB VRAM) starts around €4,800 one-time, or €500/month for a leased private rack. A dual-GPU cluster running larger models ranges from €14,000 to €22,000. At high volume, owning hardware is dramatically cheaper than recurring cloud token bills." },
      { q: "Do we need our own climate-controlled data centre facility?", a: "No. The server can operate inside a standard ventilated office server room, or inside a private dedicated rack at an ISO-certified EU data centre (e.g. in Frankfurt or Prague) accessed via encrypted private VPN." },
      { q: "Can an open-source model match the performance of commercial APIs?", a: "Yes. On domain-specific enterprise tasks (reading blueprints, internal policy retrieval, custom classification), modern open-weight models achieve high accuracy comparable to commercial APIs — while giving you direct operational control over data and models." },
      { q: "Can we switch between local models and commercial APIs in the future?", a: "Yes. Our architecture exposes a standardized OpenAI-compatible API interface. Switching between your local cluster and external cloud APIs requires changing a single environment variable." },
    ],
  },
};

export const hospitalityContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · HOTELNICTVÍ & RESTAURACE",
    title: "Hotelnictví & Restaurace",
    heroSub:
      "Zmapujeme provoz recepce, placu, kuchyně i skladu a nasadíme asistivní AI vrstvu přímo do vašich hotelových a restauračních systémů (PMS, POS) — od 24/7 vícejazyčné komunikace a analýzy obslužnosti přes prediktivní plánování personálních směn až po mobilní OCR dodacích listů a koordinaci kuchyně se skladem.",
    caseStudy: {
      kicker: "PRODUKČNÍ NASAZENÍ · RESORT & GASTRO",
      title: "Asistivní AI provoz: Recepce, plánování směn, analýza obslužnosti a sklad",
      desc: "AI asistent na hotelovou poštu (HITL), automatická příjemka z fotky dodacího listu, analýza rychlosti obsluhy a koordinace kuchyně se skladem surovin.",
      kpi: "-4 HOD / DEN",
      kpiLabel: "Úspora času recepce a personálu",
      problem: "Recepce trávila 4+ hodin denně přepisem rezervací a cizojazyčných e-mailů. V restauraci vázla komunikace mezi placem a kuchyní (ztracené lístky, neznalost stavu surovin) a papírové dodáky zeleniny a masa se přepisovaly po večerech do pokladního skladu.",
      solution: "Multimodální AI concierge ve 20+ jazycích napojený na PMS připravuje koncepty odpovědí ke schválení personálem (Human-in-the-Loop). Systém vyhodnocuje obslužnost stolů, pomáhá s plánováním směn podle rezervací a koordinuje kuchyň se skladem — kuchař vyfotí dodací list mobilem a příjemka se do 4 sekund zaeviduje do pokladního skladu.",
      tags: ["Hotelové PMS", "Plánování směn", "Analýza obslužnosti", "Koordinace kuchyně & skladu", "Vytěžování dodáků"],
      ctaText: "Přečíst případovou studii resortu →",
      ctaUrl: "/case-studies/resort",
      demoText: "Spustit demo resortu →",
      demoUrl: "/demo/resort",
    },
    strip: [
      { k: "24/7 AI Concierge", pre: "Koncepty odpovědí ve 20+ jazycích do 30 vteřin → ", bold: "odbavení bez čekání ve frontě" },
      { k: "Plánování směn", pre: "Rozpisy směn dle potvrzené obsazenosti → ", bold: "optimální využití personálu" },
      { k: "Kuchyň & Sklad", pre: "Mobilní OCR dodáků a okamžitý odpis surovin → ", bold: "přesná evidence surovin a výdeje" },
    ],
    pillars: [
      { tag: "Recepce & Obslužnost", title: "24/7 concierge a analýza obslužnosti", desc: "AI asistent připravuje odpovědi na dotazy z Bookingu a e-mailů ve 20+ jazycích ke schválení personálem (HITL). Systém zároveň sleduje obrátku stolů, vytíženost směn a rychlost odbavení požadavků hostů.", items: ["Okamžité koncepty odpovědí ve 20+ jazycích", "Měření doby odezvy a analýza vytížení personálu", "Chytrá asistence pro rezervace wellness a stolů"] },
      { tag: "Kuchyň & Sklad", title: "Koordinace kuchyně se skladem & mobilní OCR dodáků", desc: "Kuchař nebo provozní vyfotí papírový dodací list mobilem. AI automaticky vytěží suroviny, jednotkové ceny a DPH a zapíše příjemku do skladového modulu. Plac má v reálném čase přehled o stavu surovin.", items: ["Vytěžení papírového dodáku mobilem do 4 sekund", "Spárování položek se skladem a jídelním lístkem", "Okamžitá koordinace kuchyně a obsluhy na place"] },
      { tag: "Personál & Kapacity", title: "Prediktivní plánování směn a personální kapacity", desc: "Přehled o potvrzených rezervacích hotelu, akcích a obsazenosti restaurace pomáhá manažerům sestavovat vyvážené rozpisy směn pro obsluhu, kuchyň i úklid.", items: ["Rozpisy směn navržené podle reálné obsazenosti", "Předcházení přetížení personálu v provozních špičkách", "Minimalizace prostojů a mzdových nákladů v hluchých časech"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a procesů v resortu", desc: "Zmapujeme toky hostů, rezervací, směn a skladového hospodářství s konkrétním vyčíslením úspor.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení v ostrém provozu", desc: "Nasazení 24/7 concierge nebo vytěžování dodáků přímo na recepci a v kuchyni.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Plná integrace s PMS/POS a podpora", desc: "Napojení na stávající rezervační systém a zaškolení recepčních, manažerů i obsluhy.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Procesní audit vašeho provozu", desc: "Zmapování toku hostů, rezervací, směn a dodáků s vyčíslením konkrétních úspor." },
      { title: "Kalkulace úspory personálu a nárůstu tržeb", desc: "Přesný model ROI založený na vašich reálných číslech a obsazenosti." },
      { title: "Integrace na vaše stávající PMS & POS systémy", desc: "Napojení AI agentů na hotelové PMS a pokladní POS systémy." },
      { title: "Spuštění ostrého pilota v provozu", desc: "Nasazení přímo s personálem na recepci a v kuchyni." },
    ],
    faq: [
      { q: "Proč pro hotel či restauraci nenasadit hotového chatbota z no-code platforem?", a: "Generičtí chatboti trpí halucinacemi a konverzačním driftem — snadno hostovi v němčině potvrdí neexistující pokoj, slevu 50 % nebo parkování zdarma, které hotel negarantuje. Náš systém stojí na deterministických stavových automatech a ověřených promptovacích pipeline. Neimprovizuje: čte živá data z PMS, přesně dodržuje hotelová pravidla a personálu předkládá hotové koncepty odpovědí k 1-klikovému schválení (Human-in-the-Loop). Hotel má 100% kontrolu nad komunikací ve 20+ jazycích." },
      { q: "Musíme kvůli AI měnit náš stávající rezervační systém nebo pokladnu?", a: "V žádném případě. Stavíme AI agenty jako most nad vašimi stávajícími hotelovými a pokladními systémy přes API." },
      { q: "Jak funguje vytěžování dodacích listů v gastru?", a: "Personál vyfotí papírový dodací list mobilem. Multimodální OCR agent zkontroluje položky a během 4 vteřin zapíše příjemku do pokladního skladu." },
      { q: "Jak je zabezpečena komunikace a osobní údaje hostů dle GDPR?", a: "Veškerá data hostů jsou zpracována v souladu s GDPR, nepoužívají se k trénování veřejných modelů a infrastruktura funguje v režimu Zero Data Retention." },
      { q: "Jak AI pomáhá s doplňkovými službami?", a: "AI asistent před příjezdem hosta automaticky nabízí volné kapacity wellness, masáží a degustací v jeho rodném jazyce a usnadňuje rezervaci bez zátěže recepce." },
    ],
  },
  en: {
    eyebrow: "SECTOR · HOTELS & RESTAURANTS",
    title: "Hotels & Restaurants",
    heroSub:
      "We map front-desk, dining floor, kitchen, and inventory workflows, then deploy an assistive AI layer directly into your PMS and POS — from 24/7 multilingual guest communication and service analytics to predictive shift scheduling, mobile delivery-note OCR, and seamless kitchen-to-inventory coordination.",
    caseStudy: {
      kicker: "LIVE PRODUCTION · RESORT & HOSPITALITY",
      title: "Assistive AI Operations: Front Desk, Shift Scheduling, Service Analytics & F&B Stock",
      desc: "AI guest communication assistant (HITL), mobile delivery note OCR, dining service turnaround analytics, and kitchen-to-stock coordination.",
      kpi: "-4 HRS / DAY",
      kpiLabel: "Front-desk and administrative labor saved",
      problem: "Front-desk staff spent 4+ hours daily answering repetitive booking queries in different languages, while the kitchen lacked real-time stock sync and paper delivery notes were manually keyed into POS at night.",
      solution: "Multimodal AI concierge in 20+ languages connects to PMS, preparing response drafts for 1-click staff review (Human-in-the-Loop). The system evaluates floor service speed, optimizes staff shift scheduling based on booking volume, and coordinates kitchen with inventory stock via 4-second mobile delivery OCR.",
      tags: ["Hotel PMS", "Shift Scheduling", "Service Analytics", "Kitchen & Stock Coordination", "Delivery OCR"],
      ctaText: "Read Resort Case Study →",
      ctaUrl: "/case-studies/resort?lang=en",
      demoText: "Explore Live Resort Preview →",
      demoUrl: "/demo/resort?lang=en",
    },
    strip: [
      { k: "24/7 AI Concierge", pre: "Draft guest replies in 20+ languages in under 30 seconds → ", bold: "rapid inquiry turnaround" },
      { k: "Shift Scheduling", pre: "Balanced staff rosters based on occupancy → ", bold: "optimized team allocation" },
      { k: "Kitchen & Inventory", pre: "Mobile OCR delivery intake in 4 seconds → ", bold: "accurate stock and ingredient tracking" },
    ],
    pillars: [
      { tag: "Front Desk & Service", title: "24/7 Concierge & Floor Service Analytics", desc: "AI assistant drafts responses to routine inquiries from Booking and email in 20+ languages for 1-click staff sign-off. The system tracks table turnaround, shift workload, and guest request fulfillment speed.", items: ["Instant 20+ language response drafts (HITL)", "Response time tracking and front-of-house analytics", "Smart assistance for dining and spa bookings"] },
      { tag: "Kitchen & Stock", title: "Kitchen-to-Stock Coordination & Mobile Delivery OCR", desc: "Kitchen staff snaps a photo of a paper delivery note on a phone. AI reconciles items, unit prices, and VAT into POS inventory in 4s. Floor staff has instant visibility on kitchen ingredient readiness.", items: ["Paper delivery note mobile extraction in 4 seconds", "Automated stock and menu recipe reconciliation", "Real-time sync between dining floor and kitchen"] },
      { tag: "Staffing & Roster", title: "Predictive Shift Scheduling & Capacity Planning", desc: "Occupancy forecasts from confirmed room reservations and dining bookings help managers assemble balanced shift rosters for waitstaff, kitchen, and housekeeping.", items: ["Shift rosters matched to projected guest volume", "Prevention of staff burnout during operational surges", "Elimination of idle staffing hours during lull periods"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Hospitality feasibility review & process scoping", desc: "We map guest, reservation, shift, and inventory flows with concrete time and cost savings.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot", desc: "Deploying the 24/7 concierge or delivery OCR directly at the front desk and kitchen.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full PMS/POS integration & training", desc: "Full connection to your PMS/POS with staff training and ongoing technical support.", pill: "Full support" },
    ],
    deliverables: [
      { title: "Operational process audit", desc: "Mapping guest flows, reservations, shifts, and stock intake with concrete metrics." },
      { title: "Labor savings and revenue upside ROI model", desc: "Accurate ROI model built on your real room count, occupancy, and wages." },
      { title: "Direct PMS & POS system integrations", desc: "Integrating AI agents with hotel PMS and point-of-sale systems." },
      { title: "Live pilot in operations", desc: "Deployed directly alongside front-desk and restaurant staff." },
    ],
    faq: [
      { q: "Why not simply deploy an off-the-shelf chatbot from a no-code platform?", a: "Generic chatbots suffer from hallucination and conversational drift — they easily promise foreign guests unauthorized discounts, free perks, or confirm already-booked rooms. Our architecture is rooted in deterministic state machines and verified prompting pipelines. It never improvises: it pulls live availability from your PMS, strictly enforces hotel policies, and presents prepared responses to front-desk staff for 1-click review (Human-in-the-Loop). Complete control across 20+ languages." },
      { q: "Do we need to replace our current PMS or POS?", a: "Not at all. We build AI agents as a bridge directly on top of your existing hotel PMS and POS systems via standard APIs." },
      { q: "How does delivery note OCR work in practice?", a: "Staff simply snaps a photo of the paper delivery note on a phone. The OCR model extracts all line items and updates inventory within seconds." },
      { q: "Is guest data compliant with GDPR?", a: "Yes, fully GDPR-compliant with zero training on public models, operating with strict Zero Data Retention." },
      { q: "How does AI support ancillary bookings?", a: "The AI assistant proactively presents available spa, wellness, and dining options in the guest's native language before arrival, enabling direct bookings without front-desk overhead." },
    ],
  },
};

export const realestateContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · REALITY, DEVELOPMENT & STAVBY",
    title: "Reality, Development & Stavebnictví",
    heroSub:
      "Od katastrálního monitoringu ČÚZK a due-diligence parcel přes vytěžování stavebních výkazů výměr (RTS, KROS) a mobilní stavební deník až po okamžité odbavení poptávek zájemců a správu smluv. Propojíme akvizice, stavbyvedoucí, kalkulanty i vedení do jednoho funkčního systému.",
    caseStudy: {
      kicker: "V PROVOZU OD 10/2026 · REALITY, INVESTIČNÍ DEVELOPMENT & STAVBY",
      title: "Systém pro reality, development a rekonstrukce: Katastrální screening, investiční modely a rozpočty",
      desc: "Nasazené řešení: scouting parcel v katastru nemovitostí (ČÚZK), automatizované investiční modely výnosnosti a nově spuštěná aplikace pro řízení rozpočtů rekonstrukcí s kontrolou nákladů.",
      kpi: "1 TÝDEN → 3 MIN",
      kpiLabel: "Due-diligence katastru a prověření příležitostí",
      problem: "Developer a investiční management potřebovali rychle prověřovat parcely v katastru nemovitostí, modelovat návratnost akvizic a mít přehledné řízení rozpočtů rekonstrukcí bez ručního chaosu v tabulkách.",
      solution: "Systém monitoruje nabídky a veřejné dražby, integruje katastr nemovitostí (ČÚZK), počítá investiční yield modely a poskytuje specializovanou aplikaci pro řízení etap rekonstrukcí a položkových nákladů.",
      tags: ["Katastr nemovitostí (ČÚZK)", "Investiční modely", "Řízení rekonstrukcí", "Evidence rozpočtů"],
      ctaText: "Přečíst případovou studii developera →",
      ctaUrl: "/case-studies/developer",
      demoText: "Spustit demo akvizic →",
      demoUrl: "/demo/developer",
    },
    strip: [
      { k: "Akvizice & Katastr", pre: "Prověření parcel a vlastníků z ČÚZK do 3 minut → ", bold: "rychlý scouting příležitostí" },
      { k: "Rozpočty & Rekonstrukce", pre: "Kontrola položkových nákladů a etap stavebních prací → ", bold: "okamžitý přehled na stavbě" },
      { k: "Poptávky & Reporting", pre: "Generování investičních reportů a kalkulace marže → ", bold: "rychlé rozhodování o nákupu" },
    ],
    pillars: [
      { tag: "Akvizice a katastr", title: "Katastrální due-diligence a scouting parcel", desc: "Kontinuální monitoring ČÚZK, insolvencí a dražeb. Automatické generování akvizičního listu s rozpadem vlastnických podílů, břemen, parcelních hranic a cenových map.", items: ["Okamžitá extrakce LV a geometrických plánů ČÚZK", "Identifikace rizik a věcných břemen", "Automatický výpočet investiční marže a hustoty zástavby"] },
      { tag: "Rozpočty a stavba", title: "Vytěžování výkazů výměr a mobilní stavební deník", desc: "AI parser srovná výkazy výměr (RTS, KROS, Aspe) s projektovou dokumentací a odhalí nesrovnalosti. Stavbyvedoucí v terénu diktuje deník hlasem do mobilu s fotodokumentací.", items: ["Automatická extrakce položek rozpočtu z PDF a Excelu", "Hlasový záznam ze stavby a párování fotek k etapám", "Evidence víceprací a odsouhlasení změn v reálném čase"] },
      { tag: "Poptávky a prodej", title: "AI agent pro zpracování poptávek zájemců", desc: "RAG nad kartami projektů, ceníky a dostupností jednotek. Okamžitě zodpoví technické dotazy a makléřům předává pouze kvalifikované kupce s potvrzeným rozpočtem.", items: ["Okamžitá odpověď na dispozice, standardy a ceny", "Kvalifikace poptávky před předáním makléři", "Automatická synchronizace s firemním CRM"] },
      { tag: "Dokumentace a právo", title: "AI agent nad projektovou a smluvní dokumentací", desc: "Sémantické vyhledávání ve smlouvách o dílo, stavebních povoleních a kolaudačních rozhodnutích. Právní i technický tým najde potřebné klauzule za vteřiny.", items: ["Vyhledávání ve smlouvách a stavebních povoleních", "Technické listy jednotek a subdodávek na jednom místě", "Historie verzí, dodatků a schvalovacích protokolů"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti akvizic a stavebních procesů", desc: "Zmapujeme, kde vznikají prodlevy v kalkulacích, kde se ztrácí zájemci a kde stavební dokumentace žije jen v e-mailech.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení naostro na reálném projektu", desc: "Jeden modul (katastrální screening, rozpočtový parser nebo hlasový deník) nasazený do ostrého provozu pro váš tým.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Celofiremní integrace a napojení ERP", desc: "Rozšíření napříč projekty a stavbami. Veškerý kód, databáze i dokumentace přechází po zaplacení milníků do vašeho výhradního vlastnictví.", pill: "100% vlastnictví kódu" },
    ],
    deliverables: [
      { title: "Analýza vašeho provozu a toku dat", desc: "Detailní mapa procesů mezi akvizicí, kalkulacemi, stavbou a prodejem s identifikací úzkých hrdel." },
      { title: "Kalkulace úspory hodin a marže", desc: "Konkrétní vyčíslení úspory kalkulantů a zrychlení akvizičního cyklu z vašich reálných čísel." },
      { title: "Architektura technického řešení", desc: "Návrh napojení na ČÚZK, rozpočtový software (RTS/KROS) a vaše CRM s garancí bezpečnosti dat." },
      { title: "Start vývoje a dodávka pilotu", desc: "Spuštění vývoje podle schváleného harmonogramu s prvním použitelným výstupem do 14 pracovních dnů." },
    ],
    faq: [
      { q: "Proč na analýzu parcel nestačí běžné webové scrapování nebo obecné mapové nástroje?", a: "Katastr nemovitostí (ČÚZK) a územní plánování nejsou jednoduché tabulky — jde o komplexní vektorové polygony, ochranná pásma, věcná břemena a prostorové regulativy. Dlouhodobě se specializujeme na geoinformatiku a dálkový průzkum Země (DPZ). Stavíme specializované prostorové pipeline napojené na WFS/WMS a RÚIAN, které dokáží v milisekundách zkombinovat geometrii parcely s cenovými mapami a územním plánem bez ručního klikání." },
      { q: "Zvládnou nástroj ovládat stavbyvedoucí v terénu i makléři?", a: "Ano. Rozhraní navrhujeme pro mobilní telefony — stačí namluvit hlasovou poznámku, nahrát fotku z telefonu nebo zadat parcelní číslo." },
      { q: "Na jaké rozpočtové a CRM programy se umíte napojit?", a: "Umíme se napojit na standardní rozpočtové formáty a exporty (RTS, KROS, Aspe i vlastní Excel matice). U CRM a realitních systémů umíme integrovat Realman, Salesforce, Pipedrive i interní databáze přes REST API a webhooky." },
      { q: "Jak chráníte citlivé akviziční plány a ceny nemovitostí?", a: "Všechna data zůstávají ve vaší izolované infrastruktuře. Nepoužíváme klientská data k trénování žádných veřejných modelů — platí striktní Zero Retention politika." },
      { q: "Jak rychle můžeme systém nasadit na běžící projekt?", a: "Úvodní posouzení proveditelnosti trvá 1–3 dny, funkční pilotní modul nasazujeme do 14 pracovních dnů od schválení specifikace." },
    ],
  },
  en: {
    eyebrow: "SECTOR · REAL ESTATE, DEVELOPMENT & CONSTRUCTION",
    title: "Real Estate, Development & Construction",
    heroSub:
      "From cadastral scouting and parcel due diligence via CUZK to automated bill-of-quantities parsing (RTS, KROS), voice-driven site daily logs, instant buyer inquiry routing, and lease management. We unite acquisitions, quantity surveyors, site managers, and executive leadership into a single high-velocity data flow.",
    caseStudy: {
      kicker: "LIVE SINCE 10/2026 · REAL ESTATE, DEVELOPMENT & CONSTRUCTION",
      title: "Platform for Real Estate, Development & Renovations: Cadastral Screening, Investment Models & Budgets",
      desc: "Production system: parcel scouting via the Czech Land Registry (CUZK), automated investment yield modeling, and a newly deployed application for renovation budgeting and cost tracking.",
      kpi: "1 WEEK → 3 MIN",
      kpiLabel: "Cadastral due diligence and deal screening",
      problem: "The developer and investment team needed fast screening of land parcels in the cadastre, rapid deal yield underwriting, and unified budget tracking for property renovations.",
      solution: "The system monitors listings and public auctions, integrates Czech Land Registry (CUZK) cadastral data, generates investment cash flow models, and provides a web application for renovation stage and cost tracking.",
      tags: ["Czech Land Registry (CUZK)", "Investment Modeling", "Renovation Budgeting", "Jobsite Cost Tracking"],
      ctaText: "Read Developer Case Study →",
      ctaUrl: "/case-studies/developer?lang=en",
      demoText: "Live Demo →",
      demoUrl: "/demo/developer?lang=en",
    },
    strip: [
      { k: "Acquisitions & Cadastre", pre: "Parcel screening and owner data from CUZK in 3 minutes → ", bold: "accelerated deal scouting" },
      { k: "Budgets & Renovations", pre: "Itemized cost tracking and budget variance control → ", bold: "real-time renovation visibility" },
      { k: "Reporting & Underwriting", pre: "Automated investor memos and yield calculations → ", bold: "faster acquisition decisions" },
    ],
    pillars: [
      { tag: "Acquisitions & Land", title: "Cadastral Due-Diligence and Parcel Scouting", desc: "Automated monitoring of public auctions, insolvencies, and land registry records. Instant generation of acquisition memos with owner breakdowns, zoning constraints, and spatial price trends.", items: ["Automated Land Registry (CUZK) extract & GIS polygon retrieval", "Instant identification of easements, pledges, and title risks", "Automated buildable area and project yield modeling"] },
      { tag: "Estimates & Jobsite", title: "Bill-of-Quantities Parsing & Mobile Site Logs", desc: "AI parser cross-checks sub-contractor estimates (RTS, KROS, Aspe) against architectural drawings. Field superintendents record daily site logs and photos via voice dictation on mobile.", items: ["Itemized extraction from PDF and Excel budget sheets", "Hands-free voice site log with automatic milestone photo tagging", "Real-time change order tracking and cost variance alerts"] },
      { tag: "Inquiries & Sales", title: "AI Inbound Qualifier for Buyer Inquiries", desc: "RAG over project spec books, unit price sheets, and real-time inventory. Instantly answers prospective buyer questions, booking broker meetings only with verified budgets.", items: ["Instant answers on layout, standards, and finishing options", "Lead qualification before broker handoff", "Two-way synchronization with existing CRM systems"] },
      { tag: "Legal & Engineering", title: "Semantic Search Across Permits & Contracts", desc: "Instant RAG querying over building permits, contractor master agreements, and technical data sheets. Legal and project teams retrieve clauses without delaying site engineers.", items: ["Semantic retrieval across permits, contracts, and addenda", "Unified repository of unit technical spec sheets", "Comprehensive version history and change audit trails"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Preliminary feasibility review & workflow scoping", desc: "We map where inquiries drop, where estimating bottlenecks arise, and where documentation lives only in personal mailboxes.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot on a real project", desc: "One high-impact module (cadastral screening, estimate parser, or mobile site log) deployed into production for your team.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Company-wide rollout & ERP integration", desc: "Expansion across ongoing projects. All code, databases, and architectural docs transfer 100% to your proprietary property upon milestone payment.", pill: "100% code ownership" },
    ],
    deliverables: [
      { title: "Operational workflow & data flow audit", desc: "Deep-dive mapping of handoffs between acquisitions, estimating, jobsite management, and sales." },
      { title: "Hours-saved and efficiency modeling", desc: "Defensible quantification of time saved per estimating cycle and speed-to-market acceleration." },
      { title: "Technical architecture & security spec", desc: "Blueprint for connecting CUZK, estimating formats (RTS/KROS), and your CRM with strict zero-retention privacy." },
      { title: "Development kickoff & pilot deployment", desc: "Kickoff on agreed milestones with the first live operational module delivered within 14 business days." },
    ],
    faq: [
      { q: "Why isn't generic web scraping or standard mapping enough for land due diligence?", a: "The national land registry (CUZK) and municipal zoning plans are not simple spreadsheets — they are complex spatial polygons, utility easements, and regulatory overlays. We bring deep engineering expertise in geoinformatics and satellite remote sensing. We engineer spatial pipelines connected directly to WFS/WMS and RUIAN, intersecting parcel geometry with zoning laws and valuation models in milliseconds." },
      { q: "Can site foremen and sales brokers easily use the software?", a: "Yes. The UI is built specifically for mobile phones in high-pressure environments — voice dictation, phone camera uploads, and 1-tap parcel searches." },
      { q: "Which estimating systems and CRMs can you integrate with?", a: "We can integrate with standard estimating exports and formats (RTS, KROS, Aspe, or custom Excel sheets). For CRM and property platforms, we can connect to Realman, Salesforce, Pipedrive, or custom internal databases via REST APIs and webhooks." },
      { q: "How are confidential land deals and pricing models secured?", a: "All data lives exclusively in your isolated private environment. We enforce strict zero-retention rules — your business secrets are never used to train external AI models." },
      { q: "How fast can we roll out a pilot to an active construction site?", a: "Preliminary feasibility takes 1–3 days; the first working pilot runs live in production within 14 business days from specification sign-off." },
    ],
  },
};

export const ecommerceContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · E-COMMERCE & LOGISTIKA",
    title: "E-commerce & Logistika",
    heroSub:
      "Zmapujeme vaše objednávkové a skladové toky a nasadíme AI agenty přímo nad váš e-shop a účetní ERP — automatizovaná správa produktového katalogu z feedů, bezobslužná fakturace, párování plateb z banky a samoobslužné vratky pro zákazníky. Jako navazující blueprint nabízíme chytrou expedici a wave picking.",
    caseStudy: {
      kicker: "V PROVOZU & BLUEPRINT · E-COMMERCE & LOGISTIKA",
      title: "Systém pro e-shop: Katalogová AI pipeline, bezobslužná fakturace, párování plateb a portál vratek",
      desc: "Příprava na sezónní špičky: automatické čištění produktových fotek i textů z dodavatelských feedů, bezobslužná fakturace, spolehlivé párování plateb z banky a samoobslužný portál vratek. Navazující blueprint: optimalizace expedice přes Balíkobot.",
      kpi: "DO 3 S / VZOR",
      kpiLabel: "Vyřízení vratky a příprava dokladů pro ERP",
      problem: "Při sezónních špičkách tým nestíhal ruční nahazování stovek položek z dodavatelských ceníků, párování plateb z banky a zdlouhavé vyřizování e-mailů s vratkami a dobropisy.",
      solution: "AI pipeline automatizuje přepis a úpravu katalogu z feedů, páruje platby s účetním ERP a poskytuje zákazníkům samoobslužný portál vratek. Pro balírnu navrhujeme blueprint zrychlené expedice.",
      tags: ["Katalogová pipeline", "E-Commerce platforma", "Párování plateb", "Samoobslužné vratky", "Účetní ERP sync"],
      ctaText: "Přečíst případovou studii e-shopu →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Spustit 2D demo expedice →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D digitální dvojče skladu (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Katalog & Fotky", pre: "Zpracování dodavatelských feedů a fotek do e-shopu → ", bold: "katalog připravený bez ručního klikání" },
      { k: "Fakturace & Platby", pre: "Párování plateb z banky a vystavování dokladů → ", bold: "účetnictví srovnané bez prodlev" },
      { k: "Vratky & Podpora", pre: "Samoobslužný portál vratek a zákaznické dotazy 24/7 → ", bold: "rychlé vyřízení vratek a dobropisů" },
    ],
    pillars: [
      { tag: "Katalog & Produkty", title: "Automatizovaná katalogová pipeline a čištění dat", desc: "AI agent zpracuje dodavatelské feedy, vyčistí produktové fotografie a sjednotí parametry zboží přímo do vašeho e-shopu bez ručního přepisování.", items: ["Zpracování dodavatelských dat a ceníků z XML/CSV feedů", "Automatická úprava a vyčištění produktových fotografií", "Sjednocení parametrů a popisů zboží pro SEO"] },
      { tag: "Fakturace & Platby", title: "Bezobslužná fakturace a párování plateb v ERP", desc: "Automatické párování bankovních pohybů a platebních bran (Stripe, Comgate) s vystavenými fakturami v účetním ERP. Okamžitá identifikace nespárovaných položek.", items: ["Spolehlivé párování plateb k fakturám v ERP (HITL kontrola výjimek)", "Automatické vystavování dokladů a daňových přehledů", "Webhook napojení na e-shopové platformy a bankovní API"] },
      { tag: "Vratky & Expedice", title: "Samoobslužný portál vratek & Blueprint expedice", desc: "Zákazník nahlásí vratku online, systém vystaví vratkový štítek a připraví dobropis ke schválení. Pro balírnu a sklad nabízíme architektonický blueprint chytrého wave pickingu.", items: ["Samoobslužný webový formulář pro rychlé hlášení vratek", "Automatická příprava podkladů pro dobropisy (HITL)", "Architektonický blueprint pro zkrácení pochůzkových tras ve skladu"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti katalogu a procesů", desc: "Zmapujeme, kde v katalogu, fakturaci nebo vratkách vznikají největší manuální zdržení.", pill: "Nezávazně zdarma" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na vybraném procesu", desc: "Katalogový parser, párování plateb nebo portál vratek nasazený na reálná data e-shopu.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Plné napojení na ERP a dopravce", desc: "Kompletní propojení e-shopu, skladu, účetnictví a dopravců s technickou podporou.", pill: "Plná integrace" },
    ],
    deliverables: [
      { title: "Analýza toku objednávek a vratkových procesů", desc: "Zmapování procesů od nákupu po doručení a vyčíslení úspor na rutinní administrativě." },
      { title: "Kalkulace úspor na fakturaci a personálu", desc: "Přesný ROI model založený na počtu vašich měsíčních objednávek a položek v katalogu." },
      { title: "Integrace na e-shop platformu a účetní ERP", desc: "API napojení na e-shopovou platformu, banky i účetní ERP." },
      { title: "Spuštění ostrého pilota v provozu", desc: "Nasazení vybraného modulu s nulovým přerušením běžného prodeje." },
    ],
    faq: [
      { q: "Musíme měnit náš e-shop nebo platformu?", a: "Ne. Naše integrační agenty stavíme přímo nad vaší stávající e-shopovou platformou nebo vlastním e-shopem přes standardní webhooks a API." },
      { q: "Jak se napojujete na dopravce a Balíkobot?", a: "Pro klienty připravujeme integrace přes přímá API dopravců nebo Balíkobot middleware, což umožňuje tisk štítků bez ručního přepisování dat." },
      { q: "Zvládne systém vánoční špičky a Black Friday?", a: "Ano. Architektura je plně bezserverová (serverless) a škáluje automaticky od stovek po desítky tisíc objednávek denně bez zpoždění." },
      { q: "Jak dlouho trvá nasazení do běžícího provozu?", a: "Úvodní posouzení trvá 1–3 dny, funkční pilot na vybraný proces nasazujeme do 14 pracovních dnů s nulovým přerušením provozu." },
    ],
  },
  en: {
    eyebrow: "SECTOR · E-COMMERCE & LOGISTICS",
    title: "E-Commerce & Logistics",
    heroSub:
      "We analyze your order and catalog workflows, deploying assistive AI agents directly over your e-commerce store and accounting ERP — automated product catalog enrichment, zero-touch invoicing, bank payment matching, and self-service customer returns. As an architectural blueprint, we also design intelligent warehouse wave picking.",
    caseStudy: {
      kicker: "LIVE IN PRODUCTION & BLUEPRINT · E-COMMERCE & LOGISTICS",
      title: "Operating System for E-Commerce: Catalog AI Pipeline, Zero-Touch Invoicing, Payment Sync & Returns Portal",
      desc: "Peak season preparation for retail operations: automated catalog ingestion from supplier feeds, studio photo enhancement, zero-touch bank reconciliation, and self-service returns. Architectural blueprint: courier wave picking via Balíkobot.",
      kpi: "< 3 S / RECORD",
      kpiLabel: "Returns intake & credit memo prep for ERP",
      problem: "During seasonal peaks, store teams struggled to keep pace with manual entry of supplier price feeds, manual bank matching, and endless customer emails regarding returns and credit notes.",
      solution: "AI pipeline automates catalog data extraction from supplier feeds, reconciles bank payments with ERP, and delivers an intuitive self-service portal for returns. For warehouses, we design high-velocity dispatch blueprints.",
      tags: ["Catalog Pipeline", "E-Commerce Platform", "Payment Reconciliation", "Self-Service Returns", "Accounting ERP Sync"],
      ctaText: "Read E-Commerce Case Study →",
      ctaUrl: "/case-studies/ecommerce?lang=en",
      demoText: "Launch 2D Dispatch Cockpit →",
      demoUrl: "/demo/ecommerce?lang=en",
      demo3dText: "3D Warehouse Twin (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Catalog & Data", pre: "Supplier feed intake and automated product photo cleanup → ", bold: "catalog ready without manual data entry" },
      { k: "Invoicing & Payments", pre: "Automated payment matching from banks and gateways → ", bold: "books balanced without delays" },
      { k: "Returns & Support", pre: "Self-service returns intake and 24/7 delivery support → ", bold: "fast return intake and credit notes" },
    ],
    pillars: [
      { tag: "Catalog & Products", title: "Automated Catalog Pipeline & Data Cleansing", desc: "AI agent ingests supplier feeds (XML/CSV), enhances product photography, and normalizes specifications directly into your e-commerce catalog without manual entry.", items: ["Automated feed ingestion from supplier XML/CSV", "Product photography cleanup and background removal", "SEO-optimized attribute normalization"] },
      { tag: "Invoicing & Payments", title: "Zero-Touch Invoicing & Bank Reconciliation in ERP", desc: "Automated matching of bank statement entries and payment gateways (Stripe, Comgate) against issued invoices in accounting ERP with instant unmapped alerts.", items: ["High-accuracy invoice-to-payment matching (HITL exception handling)", "Automated invoicing and tax reporting drafts", "Native webhooks for e-commerce platforms and banks"] },
      { tag: "Returns & Dispatch", title: "Self-Service Returns Portal & Dispatch Blueprint", desc: "Customers lodge return requests online; the system generates return labels and prepares credit notes for staff sign-off. For the warehouse, we provide an architectural blueprint for wave picking.", items: ["Self-service web form for customer returns and exchanges", "Automated credit memo drafts for staff approval (HITL)", "Architectural blueprint for optimized warehouse pick paths"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Order-to-fulfillment feasibility review", desc: "We map bottlenecks across catalog intake, invoicing, and return workflows.", pill: "Free & Non-binding" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot", desc: "Deploying catalog parsing, payment matching, or return portal directly on live store data.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full ERP, WMS & carrier integration", desc: "End-to-end integration across e-commerce, ERP, and courier logistics.", pill: "Full integration" },
    ],
    deliverables: [
      { title: "Order-to-dispatch process analysis", desc: "Mapping workflows from cart to doorstep with concrete fulfillment metrics." },
      { title: "Labor savings and packaging speed ROI model", desc: "Built directly on your monthly order volume and return rates." },
      { title: "Direct integrations with e-commerce platforms, ERP, and carriers", desc: "Native API sync with store platforms, Balíkobot, and carrier APIs." },
      { title: "Live pilot with zero downtime", desc: "Deployed into your warehouse with zero interruption to ongoing shipments." },
    ],
    faq: [
      { q: "Do we need to switch e-commerce platforms?", a: "No. We integrate directly on top of your existing e-commerce platform or custom store via webhooks and standard APIs." },
      { q: "How do you connect to shipping couriers?", a: "We build direct integrations via carrier APIs or Balíkobot middleware, enabling instant label printing without manual data entry." },
      { q: "Can the system handle holiday peak volumes?", a: "Yes. Our serverless architecture scales elastically from hundreds to tens of thousands of orders per day." },
      { q: "How quickly can this be deployed to a live warehouse?", a: "Preliminary feasibility takes 1–3 days, and the first pilot deploys within 14 business days with zero operational downtime." },
    ],
  },
};

export const sectorPages: Record<string, ByLang<PgDetailContent>> = {
  hospitality: hospitalityContent,
  realestate: realestateContent,
  construction: realestateContent,
  ecommerce: ecommerceContent,
  manufacturing: manufacturingContent,
};

export const offeringPages: Record<string, ByLang<PgDetailContent>> = {
  enterprise: offeringEnterpriseContent,
  training: offeringTrainingContent,
  onprem: offeringOnpremContent,
};
