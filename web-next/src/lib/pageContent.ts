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
  ctaText: string;
  ctaUrl: string;
  demoText?: string;
  demoUrl?: string;
  demo3dText?: string;
  demo3dUrl?: string;
}
export interface PgDetailContent {
  eyebrow: string;
  title: string;
  heroSub: string;
  caseStudy?: PgCaseStudy;
  strip: PgStripItem[];
  pillars: PgPillar[];
  process: PgProcessStep[];
  deliverables: PgDeliverable[];
  faq: PgFaqItem[];
}

type ByLang<T> = Record<Lang, T>;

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
      ctaText: "Přečíst případovou studii developera →",
      ctaUrl: "/case-studies/developer",
      demoText: "Živá ukázka (Demo)",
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
      { phase: "FÁZE 01", time: "2–6 týdnů (dle velikosti)", title: "Audit toku rozpočtů a dokumentace", desc: "Ne obecný report o „digitalizaci\". Zmapujeme, kde na stavbách a v přípravě reálně vznikají prostoje — v kalkulacích, zápisech do deníku nebo v nejasných vícepracích.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–4 týdny", title: "Pilotní nasazení na vybrané stavbě", desc: "Ne demo na schůzce. Nasazení hlasového deníku nebo parseru rozpočtů na konkrétní projekt — stavbyvedoucí testuje nástroj přímo v terénu.", pill: "Funkční pilot" },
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
      ctaText: "Read Developer Case Study →",
      ctaUrl: "/case-studies/developer?lang=en",
      demoText: "Live Demo →",
      demoUrl: "/demo/developer",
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
      { phase: "PHASE 01", time: "2–6 weeks (depending on size)", title: "Estimating & field workflow audit", desc: "Not a generic 'digitalization' report. We identify where time is actually lost — manual BOQ entry, site log backlog, or delayed change order approvals.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–4 weeks", title: "Active project pilot", desc: "Not a meeting-room demo. The voice site log or BOQ parser deployed on a live project — field engineers test the tool on site.", pill: "Working pilot" },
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
      "Zmapujeme, jak dnes technologové zpracovávají poptávky, výkresy a kusovníky (BOM), a nasadíme AI přímo do toho provozu s napojením na váš ERP (Helios, Abra, SAP). Podporu neukončujeme dřív, než nový způsob práce nahradí ruční přepisování a chyby v objednávkách materiálu.",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · HLEDÁME PILOTNÍHO KLIENTA",
      title: "Akviziční poptávkový kanál: Vytěžování výkresů, AI předkalkulace a nabídky do 15 minut",
      desc: "Ukázkové řešení pro zakázkovou strojírenskou výrobu: automatické čtení výkresů, návrh normohodin na soustruhu a CNC frézce, schvalovací panel pro technologa a odeslání nabídky zákazníkovi bez prostojů. Navazující krok: kapacitní plánování CNC strojů.",
      ctaText: "Přečíst případovou studii strojírenství →",
      ctaUrl: "/case-studies/strojirenstvi",
      demoText: "Živá ukázka (Demo)",
      demoUrl: "/demo/strojirenstvi",
    },
    strip: [
      { k: "Poptávky a výkresy", pre: "Ruční přepis kusovníků a rozměrů do ERP → ", bold: "30–60 minut na poptávku" },
      { k: "Objednávky materiálu", pre: "Překlepy v kódech hutního materiálu → ", bold: "zbytečné ztráty a zdržení" },
      { k: "Výrobní dokumentace", pre: "Hledání norem, revizí a servisních záznamů → ", bold: "prostoje ve výrobě" },
    ],
    pillars: [
      { tag: "Poptávky & BOM", title: "Automatické vytěžování poptávek a kusovníků", desc: "AI parser přečte technické výkresy v PDF a poptávky z e-mailu, vytáhne počty kusů, materiály a rozměry a připraví strukturovaná data pro technologa rovnou do ERP.", items: ["Extrakce kusovníků (BOM) z PDF a e-mailů", "Automatické založení poptávky do ERP", "Příprava podkladů k okamžitému ocenění"] },
      { tag: "Výroba a ERP", title: "Propojení výroby se skladem a nákupem", desc: "n8n a čistý Python kód automaticky zkontrolují skladovou dostupnost hutního materiálu a upozorní nákupčí na chybějící položky bez ručního dohledávání.", items: ["Napojení na Helios, Abra, SAP, K2 přes API", "Kontrola skladových zásob v reálném čase", "Automatické avízo nákupu při nové zakázce"] },
      { tag: "Dokumentace & RAG", title: "Privátní AI asistent nad technickou dokumentací", desc: "Lokální RAG nad normami ČSN/ISO, technickými listy a servisní historií strojů. Běží 100% v privátním prostředí bez rizika úniku výrobního know-how.", items: ["Vyhledávání ve výkresech a technických normách", "Evidence revizí a servisních protokolů", "100% on-premise bezpečnost (žádný únik dat)"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–6 týdnů (dle velikosti)", title: "Audit toku poptávek, výkresů a ERP", desc: "Ne obecný report o „digitalizaci\". Zmapujeme, kde v přípravě výroby reálně mizí čas — v ručním přepisu poptávek, dohledávání norem nebo v chybách v kusovnících.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–4 týdny", title: "Pilotní nasazení na reálných datech", desc: "Ne demo na schůzce. Nasazení parseru poptávek nebo AI asistenta na reálné zakázky — technolog dostane funkční nástroj přímo do svého workflow.", pill: "Funkční PoC" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Napojení na ERP a zaškolení týmu", desc: "Ne jednorázová dodávka. Plná integrace s vaším stávajícím ERP/MES systémem, předání dokumentace a zaškolení technologů i nákupčích.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu zpracování poptávek a výkresů", desc: "Zmapované, kde dnes vznikají prostoje a chyby při ručním přepisu." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Konkrétní číslo z dat vašich kalkulantů a technologů." },
      { title: "Návrh technického řešení", desc: "Architektura parseru poptávek a kusovníků napojeného na váš ERP." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení u vybraných kalkulantů pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Musíme mít vlastní IT oddělení?", a: "Ne. Většina strojírenských firem interní IT programátory nemá — stavíme nástroje tak, aby je snadno ovládal technolog, kalkulant nebo vedoucí výroby." },
      { q: "Co když používáme starší ERP systém (Helios Orange, Abra, K2)?", a: "To je naprosto standardní. Napojujeme se na váš stávající systém přes API, databázi nebo importní rozhraní — nemusíte nic měnit ani migrovat." },
      { q: "Jak je chráněno naše výrobní know-how a výkresy?", a: "Výkresy a výrobní postupy podléhají přísnému NDA a režimu Zero Data Retention. Data nikdy neslouží k trénování externích modelů. V závislosti na vašich bezpečnostních směrnicích běží vytěžování v privátním cloudu v EU nebo 100% On-Premise na vašem vlastním železe bez přístupu k internetu." },
      { q: "Nahradí AI našeho technologa?", a: "Rozhodně ne. AI technologovi pouze ušetří 30 minut mechanického přepisování rozměrů a položek do tabulky. Stanovení postupu, řezných podmínek a finální ceny zůstává plně v rukou odborníka." },
    ],
  },
  en: {
    eyebrow: "SECTOR · MECHANICAL & MANUFACTURING",
    title: "Mechanical & Manufacturing",
    heroSub:
      "We map how your engineers actually process RFQs, drawings, and BOMs today, then deploy AI directly into that workflow, wired into your ERP (SAP, Helios). Our support doesn't end until the new way of working replaces manual data entry and ordering errors for good.",
    caseStudy: {
      kicker: "SOLUTION BLUEPRINT · LOOKING FOR A PILOT CLIENT",
      title: "Automated RFQ Intake: Engineering Drawing Extraction, AI Estimation & Quotes in 15 Minutes",
      desc: "A solution blueprint for custom CNC machining: automated technical drawing parsing, machine cycle time estimation, technologist approval dashboard, and instant PDF quote dispatch. Next step: capacity planning.",
      ctaText: "Read Machining Case Study →",
      ctaUrl: "/case-studies/strojirenstvi?lang=en",
      demoText: "Live Demo →",
      demoUrl: "/demo/strojirenstvi",
    },
    strip: [
      { k: "RFQs & Drawings", pre: "Manual typing of BOMs and dimensions into ERP → ", bold: "30–60 min per RFQ" },
      { k: "Material Orders", pre: "Typos in part codes and specifications → ", bold: "costly delays & scrap" },
      { k: "Technical Docs", pre: "Searching for standards, revisions & service logs → ", bold: "production downtime" },
    ],
    pillars: [
      { tag: "RFQs & BOM", title: "Automated RFQ & Bill of Materials Extraction", desc: "AI parser extracts line items, dimensions, and material grades from PDF drawings and emails, feeding structured data directly into your ERP for quoting.", items: ["BOM extraction from drawings & emails", "Automatic RFQ logging in ERP", "Instant prep for engineer quoting"] },
      { tag: "Production & ERP", title: "Connecting Production to Inventory & Purchasing", desc: "Custom Python pipelines check real-time raw material stock for incoming orders and alert purchasing without manual cross-checking.", items: ["API integration with SAP, Helios, etc.", "Real-time raw material inventory sync", "Instant purchase alerts on missing stock"] },
      { tag: "Documentation & RAG", title: "Private AI Assistant over Technical Docs", desc: "Private on-premise RAG over ISO/DIN standards, technical sheets, and machine maintenance history. 100% private to safeguard your manufacturing IP.", items: ["Instant semantic search across drawings & standards", "Full revision & maintenance log tracking", "100% on-premise security (no data leaks)"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–6 weeks (depending on size)", title: "Audit of RFQ, drawings and ERP flow", desc: "Not a generic 'digitalization' report. We map where your engineers actually lose time — manual data entry, searching standards, or BOM errors.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–4 weeks", title: "Live pilot on your actual files", desc: "Not a meeting-room demo. The RFQ parser or documentation assistant deployed on live orders — your engineers get a working tool on day one.", pill: "Working PoC" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Full ERP integration & training", desc: "Not a one-off delivery. Connecting the pipeline to your live ERP/MES, handing over complete documentation, and training your team.", pill: "Full handover" },
    ],
    deliverables: [
      { title: "An analysis of your RFQ and drawing intake", desc: "Mapping where delays and errors happen in today's manual data entry." },
      { title: "An evaluation and hours-saved estimate", desc: "A concrete number from your estimators' and engineers' own data." },
      { title: "A technical solution proposal", desc: "Architecture for an RFQ/BOM parser wired into your ERP." },
      { title: "Development kickoff on the approved plan", desc: "Pilot deployment with select estimators follows the proposal's timeline." },
    ],
    faq: [
      { q: "Do we need our own internal IT team?", a: "No. Most manufacturing firms we partner with have no internal software team. We build tools meant for process engineers, estimators, and plant managers." },
      { q: "What if we use a legacy ERP (Helios, SAP, K2)?", a: "That is completely standard. We integrate with your existing setup via APIs, database views, or file exports — no migrations required." },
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
      "Vlastní RAG pipeline nad vašimi daty, autonomní agenti pro firemní procesy a bezpečné nasazení lokálních LLM (např. Llama 3) na vaší vlastní infrastruktuře. Odpovědi jsou striktně ukotvené ve vašich ověřených dokumentech — žádné halucinace, žádná data odcházející do trénování veřejných modelů.",
    strip: [
      { k: "RAG vyhledávání", pre: "Sémantická rešerše ve smlouvách a datech → ", bold: "< 450 ms odezva" },
      { k: "Bezpečnost dat", pre: "Lokální LLM (Llama 3) / privátní cloud → ", bold: "100% on-premise" },
      { k: "Přesnost odpovědí", pre: "Striktní omezení na interní dokumenty → ", bold: "0 % halucinací" },
    ],
    pillars: [
      { tag: "RAG", title: "Vlastní RAG pipeline nad vašimi daty", desc: "Vektorové vyhledávání nad interní dokumentací, ceníky nebo smlouvami — agent odpovídá jen z toho, co skutečně máte, ne z internetu.", items: ["Napojení na vaše dokumenty a databáze", "Citace zdroje u každé odpovědi", "Aktualizace bez přetrénování modelu"] },
      { tag: "Agenti", title: "Autonomní agenti pro firemní procesy", desc: "Automatizace opakovaných úkolů — zpracování poptávek, třídění příchozí pošty, reporting — bez zásahu člověka do rutiny.", items: ["Zpracování příchozích poptávek a ticketů", "Automatický reporting a shrnutí", "Eskalace k člověku, když si agent není jistý"] },
      { tag: "Lokální nasazení", title: "Bezpečné nasazení lokálních LLM", desc: "Modely jako Llama 3 nasazené na vaší vlastní infrastruktuře nebo v izolovaném cloudu, když citlivost dat neumožňuje veřejné API.", items: ["Nasazení on-premise nebo v soukromém cloudu", "Žádná data neopouští vaši infrastrukturu", "Výkon laděný na vaše konkrétní úlohy"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–6 týdnů (dle velikosti)", title: "Audit dat a procesů vhodných pro AI", desc: "Ne obecný report o „digitalizaci\". Zmapujeme, kde máte strukturovaná data a opakující se rozhodnutí, na kterých se AI agent reálně vyplatí nasadit.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–6 týdnů", title: "Pilotní nasazení jednoho agenta naostro", desc: "Ne demo na schůzce. Jeden RAG agent nebo automatizace nasazená na reálný provoz — nástroj, který tým použije hned v pondělí.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Podle rozsahu", title: "Škálování a předání týmu", desc: "Ne konec spolupráce. Rozšíření na další procesy, dokumentace a předání tak, aby to firma dál provozovala i bez nás.", pill: "Dokumentace v ceně" },
    ],
    deliverables: [
      { title: "Analýzu dat a procesů vhodných pro AI", desc: "Zmapované, kde máte strukturovaná data a opakující se rozhodnutí." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Konkrétní číslo z vašich dat, ne generický ROI slajd." },
      { title: "Návrh technického řešení", desc: "Architektura RAG agenta nad vaší konkrétní kategorií dat a dokumentů." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení naostro pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Musíme mít data už připravená a strukturovaná?", a: "Ne. Část auditu je právě zjistit, v jakém jsou dnes stavu, a navrhnout, co dá smysl zpracovat jako první — nečekáme, až budete mít dokonalý datový sklad." },
      { q: "Kam se naše data reálně posílají?", a: "Podle citlivosti buď k modelu přes zabezpečené API bez ukládání (OpenAI/Anthropic enterprise režim), nebo lokálně na vaší infrastruktuře — vy určujete, co je přijatelné." },
      { q: "Jak dlouho trvá, než uvidíme první výsledek?", a: "Audit 2–6 týdnů podle rozsahu, první funkční pilot na reálném provozu podobně. Pokud pilot v prvních týdnech nefunguje, řekneme vám to na rovinu." },
      { q: "Potřebujeme vlastní AI/ML tým?", a: "Ne — proto nás najímáte. Po předání ale váš tým rozumí tomu, jak agent funguje a jak ho rozšiřovat, ne jen jak ho zapnout." },
    ],
  },
  en: {
    eyebrow: "SERVICE · AI INTEGRATION & ADOPTION",
    title: "AI Integration",
    heroSub:
      "Custom RAG pipelines over your own data, autonomous agents for internal business processes, and secure deployment of local LLMs (e.g. Llama 3) on your own infrastructure. Responses are strictly grounded in your verified documents — no hallucination by design, no data leaving to train public models.",
    strip: [
      { k: "RAG Search", pre: "Semantic retrieval across contracts & data → ", bold: "< 450 ms latency" },
      { k: "Data Privacy", pre: "Local LLM (Llama 3) / private cloud → ", bold: "100% on-premise" },
      { k: "Response Accuracy", pre: "Strict constraint to verified internal docs → ", bold: "0% hallucinations" },
    ],
    pillars: [
      { tag: "RAG", title: "Custom RAG pipeline over your own data", desc: "Vector search over internal documentation, price lists, or contracts — the agent only answers from what you actually have, not the open internet.", items: ["Integration with your documents and databases", "Source citation on every answer", "Updates without retraining the model"] },
      { tag: "Agents", title: "Autonomous agents for business processes", desc: "Automating repetitive work — inquiry handling, inbox triage, reporting — without a human in the routine loop.", items: ["Handling incoming inquiries and tickets", "Automatic reporting and summaries", "Escalation to a human when the agent is unsure"] },
      { tag: "Local deployment", title: "Secure deployment of local LLMs", desc: "Models like Llama 3 deployed on your own infrastructure or an isolated cloud, when data sensitivity rules out public APIs.", items: ["On-premise or private cloud deployment", "No data ever leaves your infrastructure", "Performance tuned to your specific tasks"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–6 weeks (depending on size)", title: "Audit of data and AI-suitable processes", desc: "Not a generic 'digitalization' report. We map where you have structured data and repeatable decisions where an AI agent is actually worth deploying.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–6 weeks", title: "One agent, deployed for real", desc: "Not a meeting-room demo. One RAG agent or automation deployed on real operations — a tool the team actually uses on Monday.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Scaling and handover", desc: "Not the end of the relationship. Extending to further processes, documentation, and handover so your team can run it without us.", pill: "Docs included" },
    ],
    deliverables: [
      { title: "An analysis of your data and AI-suitable processes", desc: "Mapping where you have structured data and repeatable decisions." },
      { title: "An evaluation and hours-saved estimate", desc: "A concrete number from your own data, not a generic ROI slide." },
      { title: "A technical solution proposal", desc: "Architecture for a RAG agent over your specific data category and documents." },
      { title: "Development kickoff on the approved plan", desc: "Live pilot deployment follows the proposal's timeline, not a guess." },
    ],
    faq: [
      { q: "Does our data need to be structured and ready already?", a: "No. Part of the audit is figuring out what state it's actually in and what makes sense to tackle first — we don't wait for a perfect data warehouse." },
      { q: "Where does our data actually go?", a: "Depending on sensitivity, either to a model via a secure, no-retention API (OpenAI/Anthropic enterprise mode), or locally on your own infrastructure — you decide what is acceptable." },
      { q: "How long until we see a first result?", a: "Audit takes 2–6 weeks depending on scope, a working pilot similarly. If a pilot isn't working in the first weeks, we'll tell you directly." },
      { q: "Do we need our own AI/ML team?", a: "No — that's why you're hiring us. After handover, though, your team understands how the agent works and how to extend it, not just how to switch it on." },
    ],
  },
};

export const offeringMvpContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · RYCHLÉ PROTOTYPOVÁNÍ",
    title: "Rychlé prototypování",
    heroSub:
      "Když transformace potřebuje nový interní nástroj, ne jen napojení na existující systémy, postavíme ho rychle — na stacku Next.js, TypeScript, Python a Supabase. První funkční verze v provozu do 14 dnů, s dvoutýdenními deployment review, a podporu neukončujeme dřív, než ji tým reálně používá.",
    strip: [
      { k: "První prototyp", pre: "Od zahájení vývoje → ", bold: "funkční verze do 14 dnů" },
      { k: "Stack & Architektura", pre: "Next.js, TypeScript, Python, Supabase → ", bold: "produkčně připravené" },
      { k: "Sprintové review", pre: "Deployment review na živém stagingu → ", bold: "každé 2 týdny" },
    ],
    pillars: [
      { tag: "Prototyp", title: "Rychlé prototypování na moderním stacku", desc: "Next.js, TypeScript, Python a Supabase — stack, který zvládne reálnou provozní zátěž a rychle se škáluje, jakmile nástroj začne sloužit celému týmu.", items: ["Funkční prototyp do 14 dnů", "Autentizace, databáze a platby hned od začátku", "Nasazení na Vercel od prvního dne"] },
      { tag: "Produkční kvalita", title: "Architektura postavená na provoz, ne na demo", desc: "Kód psaný tak, aby obstál v každodenním provozu vašeho týmu — ne rychlokvaška, kterou za měsíc přepisujete od nuly.", items: ["Čistá struktura projektu a testy", "Bezpečnostní základy (auth, RLS, env proměnné)", "Dokumentace architektury pro váš tým"] },
      { tag: "Iterace", title: "Dvoutýdenní deployment review", desc: "Pravidelné nasazení na živý staging, ne měsíce ticha a pak jedno velké odhalení — vidíte progres a můžete měnit směr za pochodu.", items: ["Nasazení na staging každé dva týdny", "Prioritizace podle zpětné vazby uživatelů", "Rychlá změna směru bez zahození práce"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–4 dny", title: "Scoping a architektura", desc: "Definujeme jádro nástroje — co MUSÍ fungovat pro první nasazení do provozu, a co počká na verzi 2.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "14 dní", title: "První funkční prototyp", desc: "Klikatelný, skutečně fungující prototyp nasazený na staging — ne wireframe, ne Figma, produkční kód.", pill: "Funkční prototyp" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Iterace podle zpětné vazby", desc: "Dvoutýdenní cykly nasazení, dokud nástroj nesedí do provozu — s předáním kódu a dokumentace vašemu týmu, a podporu neukončujeme dřív, než ho tým reálně používá.", pill: "Dokumentace v ceně" },
    ],
    deliverables: [
      { title: "Funkční prototyp nasazený na Vercel", desc: "Klikatelný a použitelný, ne jen prezentace." },
      { title: "Základ autentizace, databáze a plateb", desc: "To, co potřebujete hned, ne až po měsících." },
      { title: "Architektura připravená na předání", desc: "Dokumentace, kterou předáte svému týmu bez rozpaků." },
      { title: "Kompletní předání zdrojového kódu", desc: "Žádný vendor lock-in — kód je od začátku váš." },
    ],
    faq: [
      { q: "Nemáme ještě žádný kód, vadí to?", a: "Ne, naopak — začínáme scopingem od nuly a stavíme architekturu tak, aby od prvního řádku kódu počítala se škálováním." },
      { q: "Jak rychle to uvidí náš tým reálně v provozu?", a: "První klikatelná verze do 14 dnů od zahájení. Co bude v ní hotové, se odvíjí od scopingu — domluvíme si prioritně to, co potřebujete nasadit nejdřív." },
      { q: "Co když se zadání po cestě změní?", a: "Počítáme s tím — proto dvoutýdenní review cykly místo jednoho velkého odevzdání za tři měsíce. Směr měníte bez zahození předchozí práce." },
      { q: "Zůstává nám kód, nebo jsme závislí na vás?", a: "Kód je od prvního commitu váš, v repozitáři, který vlastníte vy. Po předání ho může provozovat váš tým nebo kdokoliv jiný." },
    ],
  },
  en: {
    eyebrow: "SERVICE · RAPID PROTOTYPING",
    title: "Rapid Prototyping",
    heroSub:
      "When a transformation needs a new internal tool, not just integration into what already exists, we build it fast — on Next.js, TypeScript, Python, and Supabase. First working version live within 14 days, with bi-weekly deployment reviews, and our support doesn't end until your team is actually using it.",
    strip: [
      { k: "First Prototype", pre: "From kickoff to deployment → ", bold: "working version in 14 days" },
      { k: "Stack & Architecture", pre: "Next.js, TypeScript, Python, Supabase → ", bold: "production-ready" },
      { k: "Sprint Review", pre: "Live staging deployment review → ", bold: "every 2 weeks" },
    ],
    pillars: [
      { tag: "Prototype", title: "Rapid prototyping on a modern stack", desc: "Next.js, TypeScript, Python, and Supabase — a stack built to handle real operational load and scale fast once the tool serves the whole team.", items: ["Working prototype within 14 days", "Auth, database, and payments from day one", "Deployed on Vercel from day one"] },
      { tag: "Production-Grade", title: "Architecture built for daily operation, not a demo", desc: "Code written to survive daily use by your team — not a quick hack you rewrite from scratch a month later.", items: ["Clean project structure and tests", "Security fundamentals (auth, RLS, env vars)", "Architecture documentation for your team"] },
      { tag: "Iteration", title: "Bi-weekly deployment reviews", desc: "Regular deploys to live staging, not months of silence followed by one big reveal — you see progress and can change direction along the way.", items: ["Staging deployment every two weeks", "Prioritization based on user feedback", "Fast pivots without throwing work away"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–4 days", title: "Scoping and architecture", desc: "We define the tool's core — what MUST work for the first real deployment, and what waits for v2.", pill: "No commitment" },
      { phase: "PHASE 02", time: "14 days", title: "First working prototype", desc: "A clickable, genuinely working prototype deployed to staging — not a wireframe, not a Figma file, production code.", pill: "Working prototype" },
      { phase: "PHASE 03", time: "Ongoing", title: "Iteration based on feedback", desc: "Bi-weekly deployment cycles until it fits your operation, with full code and documentation handed to your team — and our support doesn't end until they're actually using it.", pill: "Docs included" },
    ],
    deliverables: [
      { title: "A working prototype deployed on Vercel", desc: "Clickable and usable, not just a slide deck." },
      { title: "Auth, database, and payments foundation", desc: "What you need right away, not months down the line." },
      { title: "Architecture ready to hand over", desc: "Documentation you can hand to your team without hesitation." },
      { title: "Full source code handover", desc: "No vendor lock-in — the code is yours from the start." },
    ],
    faq: [
      { q: "We don't have any code yet, is that a problem?", a: "No, quite the opposite — we start from a scoping session and build the architecture to expect scale from the first line of code." },
      { q: "How fast will our team see this live?", a: "A first clickable prototype within 14 days of kickoff. What exactly is ready depends on scoping — we prioritize what you need deployed first." },
      { q: "What if the scope changes along the way?", a: "We plan for that — that's why we run two-week review cycles instead of one big handoff after three months. You can change direction without throwing away prior work." },
      { q: "Do we keep the code, or are we locked into you?", a: "The code is yours from the first commit, in a repository you own. After handover, your team or anyone else can run it." },
    ],
  },
};

export const offeringEnterpriseContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Refaktoring technického dluhu, orchestrace komplexních API a infrastruktura škálovatelná do cloudu. Pracujeme přímo uvnitř vašeho stávajícího stacku a podporu neukončujeme dřív, než provoz běží spolehlivě sám — se zero-trust architekturou a průběžným monitoringem.",
    strip: [
      { k: "Dostupnost & SLA", pre: "Produkční architektura a monitoring → ", bold: "99.99 % uptime SLA" },
      { k: "Refaktoring dluhu", pre: "Inkrementální eliminace úzkých hrdel → ", bold: "4–8 týdnů na modul" },
      { k: "Bezpečnost", pre: "Zero-trust přístup a auditní logy → ", bold: "100% GDPR & ISO ready" },
    ],
    pillars: [
      { tag: "Tech dluh", title: "Refaktoring technického dluhu", desc: "Postupný, bezpečný refaktoring legacy systémů bez nutnosti přepisovat vše od nuly a riskovat měsíce výpadků.", items: ["Postupná migrace bez velkého třesku", "Testy pokrývající kritické cesty před refaktoringem", "Dokumentace toho, co se změnilo a proč"] },
      { tag: "Integrace", title: "Orchestrace komplexních API", desc: "Propojení desítek interních i externích systémů do jednoho spolehlivého toku dat, s jasnou odpovědností za chyby.", items: ["Napojení legacy i moderních API", "Zpracování chyb a retry logika", "Monitoring toku dat napříč systémy"] },
      { tag: "Infrastruktura", title: "Cloudová infrastruktura škálovatelná podle zátěže", desc: "Infrastruktura, která roste s provozem, ne infrastruktura navržená na maximální zátěž, kterou platíte celý rok.", items: ["Auto-scaling podle reálné zátěže", "Zero-trust přístupová architektura", "Průběžný monitoring a alerting"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–6 týdnů (dle velikosti)", title: "Audit stávajícího stacku a rizik", desc: "Ne obecný report o „digitalizaci\". Zmapujeme technický dluh, bezpečnostní rizika a místa, kde systém nejvíc bolí — s konkrétní prioritizací.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "4–8 týdnů", title: "Postupný refaktoring nebo integrace", desc: "Ne provoz naslepo. Řešíme nejvyšší riziko první, s testy a monitoringem před i po každé změně.", pill: "Měřitelný pokrok" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Podporu předáváme, až to běží samo", desc: "Na rozdíl od jednorázové zakázky podporujeme provoz, dokud spolehlivě neběží bez nás — a pak předáváme dokumentaci a znalosti.", pill: "Dokumentace v ceně" },
    ],
    deliverables: [
      { title: "Prioritizovaný audit rizik a technického dluhu", desc: "Konkrétní seznam, ne obecné doporučení „modernizujte\"." },
      { title: "Refaktoring nebo integrace jedné kritické oblasti", desc: "Řešeno naostro, s testy, ne teoretický plán." },
      { title: "Monitoring a alerting nastavený na míru", desc: "Víte o problému dřív, než ho nahlásí zákazník." },
      { title: "Technická dokumentace a předání", desc: "Váš tým rozumí tomu, co se změnilo a proč." },
    ],
    faq: [
      { q: "Náš systém je starý a nikdo pořádně neví, jak funguje — vadí to?", a: "Ne, je to běžný výchozí bod. Audit zahrnuje i zmapování toho, co systém dělá dnes, ne jen co by měl dělat podle staré dokumentace." },
      { q: "Jak zajistíte, že refaktoring nerozbije produkci?", a: "Postupnými kroky s testy pokrývajícími kritické cesty před každou změnou, a monitoringem, který upozorní na regresi dřív, než ji zaznamenají uživatelé." },
      { q: "Jak dlouho u nás reálně zůstanete?", a: "Podle rozsahu — u větších systémů to jsou měsíce, ne týdny. Rozsah a ukončovací kritéria definujeme předem, ne otevřený závazek bez konce." },
      { q: "Řešíte i compliance a bezpečnostní audity?", a: "Zero-trust architektura a monitoring jsou součástí základu, který stavíme. Pro specifické certifikace (ISO, SOC2) spolupracujeme s vaším compliance týmem, ne že bychom je nahrazovali." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Legacy tech-debt refactoring, complex API orchestration, and cloud-scale infrastructure. We work directly inside your existing stack, and our support doesn't end until the operation runs reliably on its own — with zero-trust architecture and continuous monitoring.",
    strip: [
      { k: "Uptime & SLA", pre: "Production architecture & monitoring → ", bold: "99.99% uptime SLA" },
      { k: "Tech Debt Refactor", pre: "Incremental bottleneck migration → ", bold: "4–8 weeks per module" },
      { k: "Security Baseline", pre: "Zero-trust architecture & audit logs → ", bold: "100% GDPR & ISO ready" },
    ],
    pillars: [
      { tag: "Tech debt", title: "Legacy tech-debt refactoring", desc: "Gradual, safe refactoring of legacy systems without rewriting everything from scratch and risking months of downtime.", items: ["Incremental migration, no big-bang rewrite", "Tests covering critical paths before refactoring", "Documentation of what changed and why"] },
      { tag: "Integration", title: "Complex API orchestration", desc: "Connecting dozens of internal and external systems into one reliable data flow, with clear ownership of failures.", items: ["Integrating legacy and modern APIs alike", "Error handling and retry logic", "Monitoring data flow across systems"] },
      { tag: "Infrastructure", title: "Cloud infrastructure that scales with load", desc: "Infrastructure that grows with your operations, not infrastructure sized for peak load you pay for year-round.", items: ["Auto-scaling based on real load", "Zero-trust access architecture", "Continuous monitoring and alerting"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–6 weeks (depending on size)", title: "Audit of the current stack and risk", desc: "Not a generic 'digitalization' report. We map technical debt, security risk, and where the system actually hurts — with concrete prioritization.", pill: "No commitment" },
      { phase: "PHASE 02", time: "4–8 weeks", title: "Incremental refactoring or integration", desc: "Not operations running blind. We tackle the highest risk first, with tests and monitoring before and after each change.", pill: "Measurable progress" },
      { phase: "PHASE 03", time: "Ongoing", title: "We hand off once it runs on its own", desc: "Unlike a one-off engagement, we support operations until they run reliably without us — then hand over documentation and knowledge.", pill: "Docs included" },
    ],
    deliverables: [
      { title: "A prioritized risk and tech-debt audit", desc: "A concrete list, not a generic 'modernize' recommendation." },
      { title: "Refactoring or integration of one critical area", desc: "Handled for real, with tests, not a theoretical plan." },
      { title: "Monitoring and alerting tuned to your stack", desc: "You know about a problem before a customer reports it." },
      { title: "Technical documentation and handover", desc: "Your team understands what changed and why." },
    ],
    faq: [
      { q: "Our system is old and nobody really knows how it works — is that a problem?", a: "No, that's a common starting point. The audit includes mapping what the system actually does today, not just what old documentation says it should do." },
      { q: "How do you make sure refactoring doesn't break production?", a: "Through incremental steps with tests covering critical paths before each change, and monitoring that flags regressions before users do." },
      { q: "How long do you actually stay engaged?", a: "Depends on scope — for larger systems that's months, not weeks. We define scope and exit criteria upfront, not an open-ended commitment." },
      { q: "Do you handle compliance and security audits too?", a: "Zero-trust architecture and monitoring are part of the baseline we build. For specific certifications (ISO, SOC2) we work alongside your compliance team, not in place of it." },
    ],
  },
};

export const offeringTrainingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · TRÉNINK TÝMU",
    title: "Trénink a předání týmu",
    heroSub:
      "Nasazujeme AI agenty a nástroje přímo do vašeho provozu — ale bez zaškoleného týmu skončí za měsíc nepoužívané. Naučíme lidi, kteří s nimi budou pracovat každý den: jak promptovat, kdy AI výstupu nevěřit a jak nástroj rozšiřovat sami. Po předání zůstáváme dostupní na konzultace a úpravy, jen v menším rozsahu.",
    strip: [
      { k: "Délka workshopů", pre: "Cílené hands-on bloky dle konkrétních rolí → ", bold: "1–2 týdny tréninku" },
      { k: "Tréninková data", pre: "Promptování a edge-casy na vašich datech → ", bold: "100% praktické use-casy" },
      { k: "Podpora po startu", pre: "Dohled a konzultace po nasazení do provozu → ", bold: "30 dní follow-up" },
    ],
    pillars: [
      { tag: "Hands-on", title: "Trénink na reálných datech a nástrojích", desc: "Váš tým se učí na nástroji, který skutečně používá — ne na obecném demu — takže znalost je hned useable v pondělí ráno.", items: ["Cvičení na vašich reálných datech", "Konkrétní use-case, ne obecná teorie", "Materiály zůstávají týmu i po tréninku"] },
      { tag: "Podle role", title: "Workshopy šité na konkrétní role", desc: "Obchodník potřebuje jiné dovednosti než analytik. Trénink stavíme podle toho, kdo nástroj skutečně používá, ne jako univerzální prezentaci pro všechny.", items: ["Samostatné bloky podle role a týmu", "Praktické scénáře z vašeho provozu", "Otázky a odpovědi na míru dané práci"] },
      { tag: "Soběstačnost", title: "Předání a dlouhodobá soběstačnost", desc: "Cílem je, aby tým uměl nástroj provozovat, ladit a rozšiřovat sám — ne aby byl trvale závislý na naší podpoře.", items: ["Dokumentace a interní návody", "Jasně definovaný handover", "Volitelný follow-up po měsíci provozu"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–3 dny", title: "Mapování rolí a potřeb týmu", desc: "Zjistíme, kdo bude nástroj používat denně a co konkrétně potřebuje umět — ne obecný sylabus pro všechny.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "1–2 týdny", title: "Hands-on trénink na reálném nástroji", desc: "Praktické bloky přímo na vašich datech a scénářích, ne prezentace o „budoucnosti AI\".", pill: "Praktický trénink" },
      { phase: "FÁZE 03", time: "Volitelně", title: "Follow-up po měsíci provozu", desc: "Krátké setkání po měsíci reálného používání — co funguje, co ne, a co dotrénovat.", pill: "Dokumentace v ceně" },
    ],
    deliverables: [
      { title: "Tým, který umí nástroj používat samostatně", desc: "Ne jen sledovat prezentaci, ale reálně pracovat." },
      { title: "Interní dokumentace a návody", desc: "Zůstávají ve firmě i po skončení spolupráce." },
      { title: "Konkrétní scénáře pro každou roli", desc: "Ne univerzální materiál, ale to, co váš tým skutečně dělá." },
      { title: "Jasně definovaný handover", desc: "Víte přesně, na koho se obrátit a s čím." },
    ],
    faq: [
      { q: "Kdo se tréninku účastní?", a: "Lidé, kteří budou nástroj reálně používat denně — ne celá firma naráz. Menší, cílené skupiny fungují lépe než hromadný webinář." },
      { q: "Musíme mít AI nástroj už nasazený?", a: "Ideálně ano, trénink navazuje na konkrétní nasazení. Pokud ještě nemáte, doporučíme kombinaci s naší nabídkou AI integrace." },
      { q: "Jak dlouho trénink trvá?", a: "Podle rozsahu týmu a rolí, typicky 1–2 týdny hands-on bloků. Není to jednorázová hodinová prezentace." },
      { q: "Co když po tréninku narazíme na problém?", a: "Proto nabízíme volitelný follow-up po měsíci reálného provozu — řešíme, co se v praxi ukázalo jako nejasné." },
    ],
  },
  en: {
    eyebrow: "SERVICE · TEAM TRAINING & WORKSHOPS",
    title: "Team Training & Handover",
    heroSub:
      "We deploy AI agents and tools directly into your operations — but without a trained team, they sit unused within a month. We teach the people who will actually use them daily: how to prompt effectively, when not to trust an AI output, and how to extend the tool on their own. After handover we stay available for consultations and changes, just at a smaller scale.",
    strip: [
      { k: "Workshop duration", pre: "Targeted hands-on blocks tailored to specific roles → ", bold: "1–2 weeks of training" },
      { k: "Training data", pre: "Prompting and edge-cases directly on your data → ", bold: "100% practical use-cases" },
      { k: "Post-launch support", pre: "Supervision and consulting after production deployment → ", bold: "30-day follow-up" },
    ],
    pillars: [
      { tag: "Hands-on", title: "Training on real data and active tools", desc: "Your team learns on the actual tools they use daily — not on a generic demo — so knowledge is immediately applicable on Monday morning.", items: ["Exercises directly on your company data", "Specific real-world use-cases, zero fluff", "All materials remain with your team"] },
      { tag: "Role-based", title: "Workshops tailored to specific roles", desc: "Sales reps need different skills than analysts. We structure training around who actually uses the tool, not a generic one-size-fits-all presentation.", items: ["Dedicated tracks by role and department", "Practical daily workflow scenarios", "Targeted Q&A tailored to specific jobs"] },
      { tag: "Self-sufficiency", title: "Knowledge transfer and long-term autonomy", desc: "The goal is for your team to operate, tune, and expand tools independently — without ongoing reliance on external agencies.", items: ["Internal documentation and cheat-sheets", "Clearly structured handover sessions", "Optional follow-up after 30 days of production use"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–3 days", title: "Role and workflow mapping", desc: "We identify who will use the tool daily and what they need to master — no generic syllabus.", pill: "No commitment" },
      { phase: "PHASE 02", time: "1–2 weeks", title: "Hands-on training on your active tool", desc: "Practical interactive blocks directly on your workflows, not slides about \"the future of AI\".", pill: "Practical training" },
      { phase: "PHASE 03", time: "Optional", title: "30-day production follow-up", desc: "A targeted check-in after real-world use — what works smoothly, where edge-cases appeared, and what to refine.", pill: "Docs included" },
    ],
    deliverables: [
      { title: "A team confident in using the tool autonomously", desc: "Not just passive viewers, but active daily practitioners." },
      { title: "Custom internal documentation and playbooks", desc: "Permanently retained by your team after the engagement." },
      { title: "Concrete role-specific workflows and prompts", desc: "Tailored specifically to your business operations." },
      { title: "Structured handover and support line", desc: "Clear guidelines on best practices and escalation." },
    ],
    faq: [
      { q: "Who should attend the training?", a: "Team members who will actively use the tool every day — not the entire company at once. Smaller, focused cohorts deliver far better results than mass webinars." },
      { q: "Do we need the AI tool already deployed?", a: "Ideally yes, training builds upon an active system. If not yet implemented, we recommend combining training with our AI integration engagement." },
      { q: "How long does the training take?", a: "Depending on team size and roles, typically 1–2 weeks of hands-on interactive sessions. It is not an arbitrary one-hour keynote." },
      { q: "What if questions arise after the training?", a: "That is why we provide an optional 30-day follow-up review after live usage — answering practical edge-cases that emerge in production." },
    ],
  },
};

export const offeringOnpremContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "Stejní AI agenti a modely nasazení přímo na vašem hardwaru nebo ve vašem privátním cloudu — pro data, která nemohou opustit budovu. Žádná cesta do veřejného cloudu, žádná závislost na jednom modelovém dodavateli.",
    strip: [
      { k: "Nasazení", pre: "Server na míru u vás nebo v datacentru → ", bold: "plná kontrola nad daty" },
      { k: "Modely", pre: "Otevřené modely i komerční API dle potřeby → ", bold: "bez vendor lock-inu" },
      { k: "Bezpečnost", pre: "Žádná data neopouští vaši infrastrukturu → ", bold: "auditní log každého požadavku" },
    ],
    pillars: [
      { tag: "Infrastruktura", title: "Server dedikovaný jen vaší AI", desc: "Vlastní hardware u vás nebo v datacentru podle vaší volby — žádné sdílené prostředí, žádný veřejný cloud v cestě.", items: ["Nasazení on-premise nebo v privátním datacentru", "Sizing podle reálné zátěže vašich agentů", "Plná kontrola nad tím, kde data fyzicky leží"] },
      { tag: "Modely", title: "Otevřené modely tam, kde musí zůstat u vás", desc: "Kde citlivost dat vyžaduje, aby model běžel jen na vašem hardwaru, nasadíme otevřený model. Kde to dává smysl, doplníme komerční API pro nejnáročnější úlohy — vy rozhodujete, co kam patří, ne my.", items: ["Nasazení otevřených modelů na vašem hardwaru", "Volitelné napojení na komerční API pro necitlivé úlohy", "Změna modelu bez přepisování celého systému"] },
      { tag: "Bezpečnost & Compliance", title: "Data, která nikdy neopustí budovu", desc: "Pro provozy s citlivými daty — zpracování probíhá výhradně ve vaší infrastruktuře, ne u externího poskytovatele.", items: ["Žádná data odcházející k trénování veřejných modelů", "Auditní log každého požadavku", "Splňuje požadavky na lokální zpracování dat"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–6 týdnů (dle velikosti)", title: "Audit dat, hardwaru a compliance požadavků", desc: "Ne obecný report o „digitalizaci\". Zmapujeme, jaká data musí zůstat uvnitř, jaký hardware už máte a co bude potřeba doplnit.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–4 týdny", title: "Nasazení modelu na testovací zátěž", desc: "Ne demo na schůzce. Model nasazený na váš skutečný hardware a testovaný na reálných datech z vašeho provozu.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Plný provoz a předání", desc: "Ne jednorázová dodávka. Monitoring, škálování podle zátěže a předání dokumentace vašemu týmu.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu dat a compliance požadavků", desc: "Zmapované, která data musí zůstat uvnitř a proč." },
      { title: "Vyhodnocení hardwaru a doporučení", desc: "Konkrétní doporučení, co dokoupit nebo pronajmout, ne obecný seznam." },
      { title: "Návrh technického řešení", desc: "Architektura nasazení modelu na váš hardware nebo privátní cloud." },
      { title: "Start nasazení podle schváleného návrhu", desc: "Testovací pilot pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Jak drahý je vlastní server na AI?", a: "Záleží na zátěži, velikosti modelu a na tom, jestli jde o pronajatý privátní server nebo vlastní hardware — rozptyl je velký. Přesné číslo dáme až po auditu vaší zátěže, ne odhadem předem." },
      { q: "Musíme mít vlastní datacentrum?", a: "Ne. Server může běžet u vás v serverovně, nebo v pronajatém privátním prostoru v ČR/EU — hlavní je, že data neopouští smluvně vymezené prostředí, ne že to fyzicky vlastníte." },
      { q: "Je open-source model horší než ChatGPT?", a: "Na obecné úlohy ano, bývá slabší. Na úzce definovanou úlohu nad vašimi daty (RAG, klasifikace, extrakce) je rozdíl často minimální — a získáte plnou kontrolu nad daty." },
      { q: "Můžeme později přejít na komerční API, když se rozhodneme?", a: "Ano, architektura je navržená tak, aby výměna modelu nevyžadovala přepis celého systému." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "The same AI agents and models deployed on your own hardware or private cloud — for data that can't leave the building. No round-trip to a public cloud, no lock-in to a single model vendor.",
    strip: [
      { k: "Deployment", pre: "Dedicated hardware on-site or in a data centre → ", bold: "full data control" },
      { k: "Models", pre: "Open-source models or commercial APIs as needed → ", bold: "no vendor lock-in" },
      { k: "Security", pre: "No data ever leaves your infrastructure → ", bold: "audit log of every request" },
    ],
    pillars: [
      { tag: "Infrastructure", title: "A server dedicated to your AI", desc: "Your own hardware on-site or in a data centre of your choice — no shared environment, no public cloud in the loop.", items: ["On-premise or private data centre deployment", "Sized to your agents' actual load", "Full control over where your data physically lives"] },
      { tag: "Models", title: "Open-source models where they need to stay with you", desc: "Where data sensitivity requires the model to run only on your own hardware, we deploy an open-source model. Where it makes sense, we add a commercial API for the most demanding tasks — you decide what goes where, not us.", items: ["Open-source models deployed on your own hardware", "Optional commercial API integration for non-sensitive tasks", "Swapping models without rewriting the whole system"] },
      { tag: "Security & Compliance", title: "Data that never leaves the building", desc: "For operations with sensitive data — processing happens exclusively inside your own infrastructure, never at an external provider.", items: ["No data ever used to train public models", "Audit log of every request", "Meets local data-processing requirements"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–6 weeks (depending on size)", title: "Audit of data, hardware, and compliance needs", desc: "Not a generic 'digitalization' report. We map what data must stay inside, what hardware you already have, and what needs adding.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–4 weeks", title: "Model deployed under test load", desc: "Not a meeting-room demo. A model deployed on your actual hardware and tested on real data from your operation.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Full operation and handover", desc: "Not a one-off delivery. Monitoring, scaling with load, and documentation handed over to your team.", pill: "Full support" },
    ],
    deliverables: [
      { title: "An analysis of your data and compliance needs", desc: "Mapping what data must stay inside, and why." },
      { title: "A hardware evaluation and recommendation", desc: "A concrete recommendation on what to buy or lease, not a generic checklist." },
      { title: "A technical solution proposal", desc: "Architecture for deploying the model on your hardware or private cloud." },
      { title: "Deployment kickoff on the approved plan", desc: "The test pilot follows the proposal's timeline." },
    ],
    faq: [
      { q: "How expensive is running our own AI server?", a: "It depends on load, model size, and whether it's a leased private server or your own hardware — the range is wide. We give you an exact number after auditing your actual load, not a guess upfront." },
      { q: "Do we need our own data centre?", a: "No. The server can run in your own server room, or in a leased private space in the EU — what matters is that data never leaves a contractually defined environment, not that you physically own the box." },
      { q: "Is an open-source model worse than ChatGPT?", a: "For general tasks, usually yes. For a narrowly defined task over your own data (RAG, classification, extraction), the gap is often minimal — and you get full control over your data." },
      { q: "Can we move to a commercial API later if we change our minds?", a: "Yes, the architecture is designed so swapping the model doesn't require rewriting the whole system." },
    ],
  },
};

export const hospitalityContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · HOTELNICTVÍ & RESTAURACE",
    title: "Hotelnictví & Restaurace",
    heroSub:
      "Zmapujeme provoz recepce, housekeepingu, kuchyně i obsluhy a nasadíme AI agenty přímo do vašich systémů (Mews, Previo, Storyous, Dotykačka) — od 24/7 vícejazyčného concierge a automatického plánování směn po vytěžování dodacích listů do skladu a predikci zaplněnosti stolů.",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · RESORT & GASTRO",
      title: "Autonomní provoz resortu: Recepce, hotelová pošta, F&B i pivovar",
      desc: "AI agent na hotelovou poštu s kontrolou recepce (HITL), automatická příjemka z fotky dodacího listu a propojení napříč hotelem, restaurací a vlastním pivovarem.",
      ctaText: "Přečíst případovou studii resortu →",
      ctaUrl: "/case-studies/resort",
      demoText: "Prohlédnout živou ukázku resortu →",
      demoUrl: "/demo/resort",
    },
    strip: [
      { k: "24/7 AI Concierge", pre: "Odpovědi hostům ve 30+ jazycích do 30 vteřin → ", bold: "nulové zpoždění na recepci" },
      { k: "Sklad & Dodací listy", pre: "Vytěžení papírového dodáku z fotky mobilem → ", bold: "příjemka v pokladně za 4 s" },
      { k: "Rozpisy směn & Gastro", pre: "Plánování směn dle obsazenosti a počasí → ", bold: "-25 % zbytečných odpisů" },
    ],
    pillars: [
      { tag: "Recepce & Komunikace", title: "24/7 vícejazyčný concierge a hotelová pošta", desc: "AI agent odbavuje rutinní dotazy z Bookingu, e-mailu i WhatsAppu ve 30+ jazycích. Zná přesná pravidla hotelu a citlivé rezervace předává recepci ke schválení.", items: ["Okamžité odpovědi na parkování, check-in a služby", "Chytrý upselling wellness a degustací před příjezdem", "Předání personálu v režimu Human-in-the-Loop"] },
      { tag: "Sklad & Dodací listy", title: "Okamžité vytěžení dodáků z fotky do pokladny", desc: "Kuchař nebo provozní vyfotí papírový dodací list mobilem. AI automaticky vytěží suroviny, jednotkové ceny a DPH a zapíše příjemku do skladového modulu.", items: ["Multimodální OCR přímo z mobilního telefonu", "Spárování položek se skladovým ceníkem", "Napojení na Dotykačku, Storyous, Vento, Previo"] },
      { tag: "Směny & Predikce", title: "Optimalizace personálních směn a obslužnosti", desc: "Model predikuje obsazenost na základě potvrzených rezervací a počasí. Navrhuje optimální směny pro obsluhu, kuchyň i housekeeping.", items: ["Rozpis směn bez přetížení a zbytečných prostojů", "Sledování obrátky stolů v reálném čase", "Minimalizace potravinových ztrát a odpisů"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–4 týdny", title: "Procesní audit hotelu a restaurace", desc: "Zmapujeme toky hostů, rezervací, směn a skladového hospodářství s konkrétním vyčíslením úspor.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–3 týdny", title: "Pilotní nasazení v ostrém provozu", desc: "Nasazení 24/7 concierge nebo vytěžování dodáků přímo na recepci a v kuchyni.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Plná integrace s PMS/POS a podpora", desc: "Napojení na stávající rezervační systém a zaškolení recepčních, manažerů i obsluhy.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Procesní audit vašeho provozu", desc: "Zmapování toku hostů, rezervací, směn a dodáků s vyčíslením konkrétních úspor." },
      { title: "Kalkulace úspory personálu a nárůstu tržeb", desc: "Přesný model ROI založený na vašich reálných číslech a obsazenosti." },
      { title: "Integrace na vaše stávající PMS & POS systémy", desc: "Napojení AI agentů na Mews, Previo, HotelTime, Dotykačku či Storyous." },
      { title: "Spuštění ostrého pilota s garancí adopce", desc: "Nasazení přímo s personálem na recepci, v kuchyni i provozu." },
    ],
    faq: [
      { q: "Musíme kvůli AI měnit náš stávající rezervační systém nebo pokladnu?", a: "V žádném případě. Stavíme AI agenty jako most nad vašimi stávajícími systémy (Mews, Previo, HotelTime, Storyous, Dotykačka) přes API." },
      { q: "Jak funguje vytěžování dodacích listů v gastru?", a: "Personál vyfotí papírový dodací list mobilem. Multimodální OCR agent zkontroluje položky a během 4 vteřin zapíše příjemku do pokladního skladu." },
      { q: "Jak je zabezpečena komunikace a osobní údaje hostů dle GDPR?", a: "Veškerá data hostů jsou zpracována v souladu s GDPR, neběží ve veřejných trénovacích modelech a infrastruktura je v zabezpečeném EU cloudu." },
      { q: "Jak AI pomáhá s tržbami?", a: "AI concierge před příjezdem automaticky nabízí volné kapacity wellness, masáží a degustací, což v průměru přináší 15–18 % dodatečných tržeb." },
    ],
  },
  en: {
    eyebrow: "SECTOR · HOTELS & RESTAURANTS",
    title: "Hotels & Restaurants",
    heroSub:
      "We map front-desk, housekeeping, and kitchen workflows, then deploy AI directly into your systems (Mews, Previo, Storyous, Dotykačka) — from a 24/7 multilingual guest concierge and automated shift scheduling to mobile delivery-note OCR into inventory and table-turn prediction.",
    caseStudy: {
      kicker: "SOLUTION BLUEPRINT · RESORT & HOSPITALITY",
      title: "Autonomous Resort Operations: Front Desk, Guest Inbox, F&B & Brewery",
      desc: "AI guest email assistant with human-in-the-loop reception approval, mobile delivery note OCR into inventory, and unified management across hotel, dining, and craft brewery.",
      ctaText: "Read Resort Case Study →",
      ctaUrl: "/case-studies/resort?lang=en",
      demoText: "Explore Live Resort Preview →",
      demoUrl: "/demo/resort",
    },
    strip: [
      { k: "24/7 AI Concierge", pre: "Guest answers in 30+ languages in under 30 seconds → ", bold: "zero front-desk lag" },
      { k: "Inventory & OCR", pre: "Paper delivery note photographed via mobile → ", bold: "logged into POS in 4s" },
      { k: "Shift Scheduling", pre: "Predictive rosters based on occupancy & weather → ", bold: "25% lower food waste" },
    ],
    pillars: [
      { tag: "Front Desk & Comms", title: "24/7 Multilingual Guest Concierge & Inbox", desc: "AI handles routine inquiries from Booking, email, and WhatsApp in 30+ languages. Strict human-in-the-loop review for exceptions.", items: ["Instant responses on parking, check-in & amenities", "Smart ancillary upselling for spa and dining", "Human-in-the-loop escalation to hotel staff"] },
      { tag: "Inventory & OCR", title: "Instant Delivery Note Extraction to Inventory", desc: "Kitchen staff snaps a photo of a paper delivery note. AI reconciles items, unit prices, and VAT, writing the intake receipt directly into POS.", items: ["Multimodal OCR straight from mobile cameras", "Automatic SKU and inventory mapping", "Direct API sync with Mews, Previo, Storyous"] },
      { tag: "Scheduling & F&B", title: "Predictive Staff Scheduling & Food Waste Cut", desc: "Forecasts guest footfall from confirmed reservations and local weather, suggesting optimized shifts for front desk and kitchen.", items: ["Optimized shift rosters avoiding overstaffing", "Real-time table turn rate monitoring", "25% food waste and spoilage reduction"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–4 weeks", title: "Hotel & restaurant operational audit", desc: "We map guest, reservation, shift, and inventory flows with concrete time and cost savings.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–3 weeks", title: "Live operational pilot", desc: "Deploying the 24/7 concierge or delivery OCR directly at the front desk and kitchen.", pill: "Live pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full PMS/POS integration & training", desc: "Full connection to your PMS/POS with staff training and ongoing technical support.", pill: "Full support" },
    ],
    deliverables: [
      { title: "Operational process audit", desc: "Mapping guest flows, reservations, shifts, and stock intake with concrete metrics." },
      { title: "Labor savings and revenue upside ROI model", desc: "Accurate ROI model built on your real room count, occupancy, and wages." },
      { title: "Direct PMS & POS system integrations", desc: "Integrating AI agents with Mews, Previo, HotelTime, and point-of-sale systems." },
      { title: "Live pilot with guaranteed staff adoption", desc: "Deployed directly alongside front-desk and restaurant staff." },
    ],
    faq: [
      { q: "Do we need to replace our current PMS or POS?", a: "Not at all. We build AI agents as a bridge directly on top of your existing Mews, Previo, or POS systems via standard APIs." },
      { q: "How does delivery note OCR work in practice?", a: "Staff simply snaps a photo of the paper delivery note on a phone. The OCR model extracts all line items and updates inventory within seconds." },
      { q: "Is guest data compliant with GDPR?", a: "Yes, fully GDPR-compliant with zero training on public models, hosted in private EU cloud infrastructure." },
      { q: "How does AI increase revenues?", a: "The AI concierge proactively offers available spa, massage, and dinner slots prior to guest arrival, typically generating a 15–18% ancillary boost." },
    ],
  },
};

export const realestateContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · REALITY & DEVELOPMENT",
    title: "Reality & Development",
    heroSub:
      "Zmapujeme, jak dnes probíhá předávání práce mezi prodejem, projektem a právem, a nasadíme AI agenty přímo do tohoto toku — okamžité odbavení poptávek zájemců, přehled rozestavěnosti napříč projekty a vyhledávání ve smluvní a technické dokumentaci.",
    caseStudy: {
      kicker: "V PROVOZU OD 10/2026 · REALITY & INVESTIČNÍ DEVELOPMENT",
      title: "Jeden systém pro developera: Akvizice, stavby a nájmy",
      desc: "Nasazený systém pro developera: hledá nemovitosti a počítá marži, hlídá náklady staveb a obsluhuje nájemníky.",
      ctaText: "Přečíst případovou studii developera →",
      ctaUrl: "/case-studies/developer",
      demoText: "Živá ukázka (Demo)",
      demoUrl: "/demo/developer",
    },
    strip: [
      { k: "Poptávky & Ceníky", pre: "Odpověď na dostupnost a cenu jednotky do minuty → ", bold: "makléř řeší jen vážné zájemce" },
      { k: "Přehled staveb", pre: "Centrální dashboard rozestavěnosti a milníků → ", bold: "report pro investory na 1 klik" },
      { k: "Právní RAG", pre: "Vyhledávání ve smlouvách a stavebních povoleních → ", bold: "konec zdlouhavých prověrek" },
    ],
    pillars: [
      { tag: "Poptávky a prodej", title: "AI agent na zpracování poptávek zájemců", desc: "RAG nad prezentacemi projektů, ceníky a dostupností jednotek. Odpoví zájemci okamžitě a prodejce dostane jen ty, kteří reálně chtějí koupit.", items: ["Okamžitá odpověď na dostupnost a cenu", "Kvalifikace poptávky před předáním makléři", "Napojení na CRM, které už používáte"] },
      { tag: "Přehled projektů", title: "Dashboard rozestavěnosti napříč projekty", desc: "Vedení vidí stav všech projektů, prodaných jednotek a milníků výstavby na jednom místě — místo skládání reportů z e-mailů před poradou.", items: ["Stav výstavby a prodeje v reálném čase", "Milníky a termíny na jednom přehledu", "Report pro investory jedním klikem"] },
      { tag: "Dokumentace a právo", title: "AI agent nad projektovou a právní dokumentací", desc: "RAG nad smlouvami, stavebním povolením a technickou dokumentací jednotek — právní i prodejní tým najde odpověď bez zdržování projektového manažera.", items: ["Vyhledávání ve smlouvách a povoleních", "Technické listy jednotek na jednom místě", "Historie změn a dodatků"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–6 týdnů", title: "Audit toku poptávka → prodej → dokumentace", desc: "Zmapujeme, kde se ztrácí zájemci, kde vedení nemá přehled a kde dokumentace žije jen v hlavě jednoho člověka.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–4 týdny", title: "Pilotní nasazení jedné věci naostro", desc: "Jeden AI agent nebo dashboard nasazený na reálný provoz — nástroj, který prodejní tým použije hned v pondělí.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Rozšíření a integrace do firmy", desc: "Další procesy přidáváme až podle výsledků pilota. Kód, dokumentace i data zůstávají u vás.", pill: "Dokumentace v ceně" },
    ],
    deliverables: [
      { title: "Analýza vašeho provozu", desc: "Zmapované procesy mezi prodejem, projektem a právem — kde vznikají zpoždění." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Konkrétní číslo z vašich dat, ne generický ROI slajd." },
      { title: "Návrh technického řešení", desc: "Architektura a plán nasazení agenta na váš skutečný projekt a ceník." },
      { title: "Start vývoje podle schváleného návrhu", desc: "První funkční pilot pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Musíme mít vlastní IT oddělení?", a: "Ne. Většina developerských firem žádné interní IT nemá — stavíme nástroje tak, aby je provozoval obchodní nebo projektový tým." },
      { q: "Co když už máme CRM nebo prodejní systém?", a: "Napojujeme se na existující systém přes jeho API nebo export — nenahrazujeme ho, doplňujeme chybějící automatizaci." },
      { q: "Jak dlouho trvá, než uvidíme první výsledek?", a: "Audit 2–4 týdny podle rozsahu, první funkční pilot na reálném provozu do 14 dnů od schválení." },
      { q: "Co se stane s citlivými smlouvami a údaji zájemců?", a: "Zůstávají ve vaší infrastruktuře nebo v izolovaném cloudovém prostředí — nepoužíváme je k trénování žádných veřejných modelů." },
    ],
  },
  en: {
    eyebrow: "SECTOR · REAL ESTATE & DEVELOPMENT",
    title: "Real Estate & Development",
    heroSub:
      "We map how sales, project management, and legal teams hand off work today, then deploy AI directly into that workflow — buyer inquiry qualification, cross-project construction status tracking, and semantic search across project legal documents.",
    caseStudy: {
      kicker: "LIVE SINCE 10/2026 · REAL ESTATE & DEVELOPMENT",
      title: "Single System for a Developer: Acquisitions, Construction & Leasing",
      desc: "Production system for a real estate developer: screens acquisitions, tracks build costs, and manages tenant requests.",
      ctaText: "Read Developer Case Study →",
      ctaUrl: "/case-studies/developer?lang=en",
      demoText: "Live Demo →",
      demoUrl: "/demo/developer",
    },
    strip: [
      { k: "Inquiries & Pricing", pre: "Instant answers on price and availability in under a minute → ", bold: "sales only talks to qualified buyers" },
      { k: "Project Dashboards", pre: "Cross-project milestones and sales velocity in real time → ", bold: "one-click investor reports" },
      { k: "Legal RAG", pre: "Semantic search across lease agreements and building permits → ", bold: "instant due diligence" },
    ],
    pillars: [
      { tag: "Inquiries & Sales", title: "AI Agent for Buyer Inquiry Handling", desc: "RAG over project brochures, price lists, and availability. Answers prospect questions instantly, routing qualified buyers to sales brokers.", items: ["Instant answers on price and layout", "Lead qualification before broker handoff", "Integration with your existing CRM"] },
      { tag: "Portfolio View", title: "Cross-Project Construction Dashboard", desc: "Leadership sees construction progress, sold units, and key project milestones in one unified view instead of digging through emails.", items: ["Real-time construction and sales status", "Milestones and deadlines in one view", "One-click investor reporting"] },
      { tag: "Docs & Legal", title: "AI Assistant over Project & Legal Documentation", desc: "RAG across contracts, building permits, and technical specs — legal and sales teams get answers without calling the project manager.", items: ["Search across contracts and permits", "Unit technical sheets in one place", "Revision and amendment history"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–6 weeks", title: "Audit of inquiry → sales → legal flow", desc: "We map where leads drop off, where leadership lacks visibility, and where knowledge lives in one person's head.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–4 weeks", title: "Live operational pilot", desc: "One AI agent or dashboard deployed on real operations — a tool your sales team uses on day one.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Expansion & full rollout", desc: "We add further workflows strictly based on pilot results. Code, documentation, and data stay yours.", pill: "Docs included" },
    ],
    deliverables: [
      { title: "Operational workflow analysis", desc: "Handoffs between sales, projects, and legal mapped — where delays occur." },
      { title: "Hours-saved and efficiency estimate", desc: "Concrete metrics based on your actual deal flow and project count." },
      { title: "Technical solution proposal", desc: "Architecture for an AI agent on your real project inventory and pricing." },
      { title: "Development kickoff on approved plan", desc: "First working pilot deployed according to the agreed milestones." },
    ],
    faq: [
      { q: "Do we need an internal IT team?", a: "No. Most real estate developers have no dedicated software team. We build tools meant for sales directors, brokers, and project managers." },
      { q: "What if we already have a CRM (Realman, Salesforce)?", a: "We integrate directly with your existing CRM via API or automated webhooks — no need to replace established tools." },
      { q: "How long until we see first results?", a: "Audit takes 2–4 weeks, and the first working pilot on real operational data runs within 14 days of approval." },
      { q: "Is sensitive contract data secure?", a: "All contracts and buyer data remain in your private cloud or on-premise infrastructure, strictly isolated from public model training." },
    ],
  },
};

export const ecommerceContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · E-COMMERCE & LOGISTIKA",
    title: "E-commerce & Logistika",
    heroSub:
      "Zmapujeme tok objednávky od košíku po expedici a nasadíme AI agenty přímo nad váš e-shop (Shoptet, Shopify, WooCommerce) a ERP — automatická validace adres, bezobslužný odpis ze skladu, wave picking v balírně a automatizované vratky.",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · NA SMYŠLENÝCH DATECH",
      title: "Systém pro e-shop: Katalogová AI pipeline, expedice přes Balíkobot, bezobslužná fakturace a podpora",
      desc: "Příprava na Black Friday a Vánoce: blesková expedice přes Balíkobot (DPD/Zásilkovna/GLS), studiové čištění fotek i texty z feedu, automatické faktury a párování plateb přes API a AI vyhodnocení hovorů do 3 s.",
      ctaText: "Přečíst případovou studii e-shopu →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Živá ukázka (Demo)",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D Simulátor skladu →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Validace košíku", pre: "Kontrola adresy a telefonu vůči registrům do 1 s → ", bold: "0 chyb na štítcích dopravců" },
      { k: "Sklad & Expedice", pre: "Wave picking a přímý tisk štítků na Zebra terminály → ", bold: "-45 % nachozených tras" },
      { k: "Vratky & Podpora", pre: "AI zpracování vratek a zákaznické dotazy 24/7 → ", bold: "70 % vratek bez zásahu operátora" },
    ],
    pillars: [
      { tag: "Objednávky & Košík", title: "Blesková validace a oprava objednávek po nákupu", desc: "AI agent ihned po nákupu zvaliduje adresu a telefon vůči registru dopravců. Opraví překlepy a spáruje platbu ze Stripe/Comgate do ERP bez lidského zásahu.", items: ["Okamžitá oprava překlepů v adresách zákazníků", "Automatické párování plateb k fakturám", "Webhook integrace pro Shoptet i Shopify"] },
      { tag: "Sklad & Wave Picking", title: "Chytrý wave picking a přímý tisk štítků", desc: "AI seskupí objednávky do optimální pochůzkové trasy pro skladníky, vygeneruje ZPL instrukce přímo pro tiskárny Zebra a ověří váhu balíku.", items: ["Zkrácení pochůzkových tras skladníků o 45 %", "Přímý tisk štítků Zásilkovna, DPD, GLS do 1.2 s", "Ověření čárových kódů laserovými skenery"] },
      { tag: "Vratky & Podpora", title: "Automatizace vratek a 24/7 zákaznický servis", desc: "Zákazník nahlásí vratku přes webový formulář. AI vystaví vratkový štítek, spáruje vrácené zboží se skladem a připraví dobropis.", items: ["Samoobslužný portál pro vrácení zboží", "70 % vratek vyřízených zcela automaticky", "Okamžité odpovědi na stav doručení zásilky"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "2–4 týdny", title: "Audit toku objednávky a úzkých hrdel skladu", desc: "Zmapujeme, kde v expedici, přepisu dat nebo vratkách vznikají největší manuální zdržení.", pill: "Bez závazku" },
      { phase: "FÁZE 02", time: "2–3 týdny", title: "Pilotní nasazení na vybraném procesu", desc: "Validace adres v košíku nebo optimalizace wave pickingu nasazená na reálný provoz e-shopu.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Plné napojení na ERP a dopravce", desc: "Kompletní propojení e-shopu, skladu, účetnictví a dopravců s technickou podporou.", pill: "Plná integrace" },
    ],
    deliverables: [
      { title: "Analýza toku objednávek a vratkových procesů", desc: "Zmapování procesů od nákupu po doručení a vyčíslení úspor na expedici." },
      { title: "Kalkulace úspor na balení a personálu", desc: "Přesný ROI model založený na počtu vašich měsíčních zásilek a vratkovosti." },
      { title: "Integrace na Shoptet, Shopify, ERP a dopravce", desc: "API napojení na e-shop platformu, Balíkobot, Zásilkovnu i účetní ERP." },
      { title: "Spuštění ostrého pilota s garancí adopce", desc: "Nasazení přímo do balírny a skladu bez výpadku běžící expedice." },
    ],
    faq: [
      { q: "Musíme měnit náš e-shop nebo platformu?", a: "Ne. Naše integrační agenty stavíme přímo nad Shoptetem, Shopify, WooCommerce nebo vlastním e-shopem přes standardní webhooks a API." },
      { q: "Jak se napojujete na dopravce (Zásilkovna, DPD, Balíkobot)?", a: "Využíváme přímá API dopravců nebo integraci přes Balíkobot, takže štítky se tisknou vteřinu po zabalení bez ručního přepisování." },
      { q: "Zvládne systém vánoční špičky a Black Friday?", a: "Ano. Architektura je plně bezserverová (serverless) a škáluje automaticky od stovek po desítky tisíc objednávek denně bez zpoždění." },
      { q: "Jak dlouho trvá nasazení do běžícího skladu?", a: "Úvodní audit trvá 2–4 týdny, první pilot na expedici nasazujeme do 14 dnů s nulovým přerušením provozu." },
    ],
  },
  en: {
    eyebrow: "SECTOR · E-COMMERCE & LOGISTICS",
    title: "E-Commerce & Logistics",
    heroSub:
      "We map the entire order journey from checkout to courier dispatch, deploying AI agents directly over your store (Shoptet, Shopify, WooCommerce) and ERP — automated address cleansing, zero-touch inventory deduction, warehouse wave picking, and automated returns.",
    caseStudy: {
      kicker: "SOLUTION BLUEPRINT · FICTIONAL DATA",
      title: "Operating System for E-Commerce: Catalog AI Pipeline, Balíkobot Courier Bridge & Zero-Touch Invoicing",
      desc: "Peak season preparation for Black Friday & Q4: automated courier dispatch via Balíkobot (DPD/Packeta/GLS), studio photo cleanup, zero-touch invoice and payment automation via API, and 3-second call debriefs.",
      ctaText: "Read E-Commerce Case Study →",
      ctaUrl: "/case-studies/ecommerce?lang=en",
      demoText: "Interactive Demo →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D Warehouse Simulator →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Address Cleansing", pre: "Instant address verification against postal registries → ", bold: "0 carrier label delivery errors" },
      { k: "Wave Picking", pre: "Optimized warehouse pick paths and instant Zebra ZPL print → ", bold: "-45% walking distance" },
      { k: "Automated Returns", pre: "Self-service return labels and 24/7 tracking support → ", bold: "70% returns automated" },
    ],
    pillars: [
      { tag: "Checkout & Orders", title: "Real-time Order Cleansing and Payment Reconciliation", desc: "AI instantly validates recipient addresses, phone numbers, and postal codes right after checkout, reconciling Stripe/gateway payments directly into ERP.", items: ["Automatic typo fixing in delivery addresses", "Real-time payment-to-invoice matching", "Native webhooks for Shoptet and Shopify"] },
      { tag: "Warehouse & Picking", title: "Intelligent Wave Picking & Instant Zebra Label Print", desc: "AI clusters orders into optimal pick paths, streams ZPL print instructions to Zebra station printers, and verifies parcel weight on scale.", items: ["45% reduction in warehouse walking routes", "Instant 1.2s shipping label printing", "Barcode verification via handheld scanners"] },
      { tag: "Returns & Support", title: "Automated Returns Portal & 24/7 Support", desc: "Customers lodge return requests via self-service portal. AI issues return labels, reconciles incoming packages with warehouse inventory, and issues credits.", items: ["Self-service customer return portal", "70% of routine returns fully automated", "Instant 24/7 parcel delivery tracking answers"] },
    ],
    process: [
      { phase: "PHASE 01", time: "2–4 weeks", title: "Order-to-fulfillment process audit", desc: "We map bottlenecks across order intake, warehouse packing, and return workflows.", pill: "No commitment" },
      { phase: "PHASE 02", time: "2–3 weeks", title: "Live operational pilot", desc: "Deploying automated address cleansing or wave picking directly on live store traffic.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full ERP, WMS & carrier integration", desc: "End-to-end integration across e-commerce, ERP, and courier logistics.", pill: "Full integration" },
    ],
    deliverables: [
      { title: "Order-to-dispatch process analysis", desc: "Mapping workflows from cart to doorstep with concrete fulfillment metrics." },
      { title: "Labor savings and packaging speed ROI model", desc: "Built directly on your monthly order volume and return rates." },
      { title: "Direct integrations with Shoptet, Shopify, ERP and carriers", desc: "Native API sync with store platforms, Balíkobot, and carrier APIs." },
      { title: "Live pilot with zero downtime", desc: "Deployed into your warehouse with zero interruption to ongoing shipments." },
    ],
    faq: [
      { q: "Do we need to switch e-commerce platforms?", a: "No. We integrate directly on top of Shoptet, Shopify, WooCommerce, or custom platforms via webhooks and standard APIs." },
      { q: "How do you connect to shipping couriers?", a: "Through direct courier APIs or Balíkobot middleware, printing labels instantly upon packing." },
      { q: "Can the system handle holiday peak volumes?", a: "Yes. Our serverless architecture scales elastically from hundreds to tens of thousands of orders per day." },
      { q: "How quickly can this be deployed to a live warehouse?", a: "Audit takes 2–4 weeks, and the first pilot deploys within 14 days with zero operational downtime." },
    ],
  },
};

export const sectorPages: Record<string, ByLang<PgDetailContent>> = {
  hospitality: hospitalityContent,
  realestate: realestateContent,
  construction: constructionContent,
  ecommerce: ecommerceContent,
  manufacturing: manufacturingContent,
};

export const offeringPages: Record<string, ByLang<PgDetailContent>> = {
  ai: offeringAiContent,
  mvp: offeringMvpContent,
  enterprise: offeringEnterpriseContent,
  training: offeringTrainingContent,
  onprem: offeringOnpremContent,
};
