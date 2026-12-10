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

export interface PgDetailContent {
  eyebrow: string;
  title: string;
  heroSub: string;
  heroCtaLabel?: string;
  heroSubLink?: { label: string; href: string };
  caseStudy?: PgCaseStudy;
  metrics?: PgMetric[];
  strip: PgStripItem[];
  approachEyebrow?: string;
  approachTitle?: string;
  approachSub?: string;
  pillars: PgPillar[];
  formatCtaText?: string;
  formatCtaUrl?: string;
  audience?: {
    eyebrow?: string;
    title?: string;
    fitTitle: string;
    fitItems: string[];
    notFitTitle: string;
    notFitItems: string[];
  };
  processEyebrow?: string;
  processTitle?: string;
  process: PgProcessStep[];
  deliverablesEyebrow?: string;
  deliverablesTitle?: string;
  deliverables: PgDeliverable[];
  speaker?: {
    eyebrow: string;
    title: string;
    bio: string;
  };
  pricing?: {
    eyebrow: string;
    title: string;
    items: { label: string; price: string }[];
    note: string;
    openSession?: {
      title: string;
      details: string;
      ctaText: string;
      ctaUrl: string;
    };
  };
  faqEyebrow?: string;
  faqTitle?: string;
  faq: PgFaqItem[];
  closingTitle?: string;
  closingSub?: string;
  closingCtaLabel?: string;
}

type ByLang<T> = Record<Lang, T>;

;

export const manufacturingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Obor · Strojírenství a výroba",
    title: "Strojírenství & Výroba",
    heroSub:
      "Zmapujeme, jak dnes technologové zpracovávají poptávky, výkresy a kusovníky (BOM), a nasadíme AI přímo do toho provozu s napojením na váš stávající ERP software. Po předání pilotu můžete pokračovat v rozvoji nebo sjednat servisní podporu (SLA).",
    caseStudy: {
      kicker: "Koncept, ne pilot · Strojírenství",
      title: "Poptávky z výkresů: vytěžování, předkalkulace a návrh nabídky ke kontrole",
      desc: "Koncepční návrh pro zakázkovou strojírenskou výrobu: ukázka, jak by v praxi mohlo fungovat automatické čtení a vytěžování výkresů, návrh normohodin a schvalovací panel pro technologa. Nejedná se o nasazený pilot ani referenční zakázku, ale o technologický koncept jak by řešení mohlo vypadat.",
      kpi: "NÁVRH DO 20 MIN",
      kpiLabel: "Cíl konceptu: návrh kalkulace běžného dílu ke kontrole technologem",
      problem: "Technologové a kalkulanti tráví hodiny ručním odečítáním tolerancí, kót a materiálů z PDF výkresů do kalkulačních tabulek a podnikového ERP.",
      solution: "Multimodální pipeline čte PDF výkresy a CAD specifikace, sestaví položkový kusovník zakázky (BOM), ověří skladovou dostupnost polotovarů v ERP a připraví kalkulační návrh pro jedno-klikové schválení technologem.",
      tags: ["CAD/PDF Vytěžování", "Integrace podnikového ERP", "Předkalkulace normohodin", "Schválení člověkem"],
      ctaText: "Prozkoumat ukázku pro strojírenství →",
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
      { tag: "Poptávky & BOM", title: "Automatické vytěžování poptávek a kusovníků", desc: "AI parser přečte technické výkresy v PDF a poptávky z e-mailu, vytáhne počty kusů, materiály a rozměry a připraví strukturovaná data pro technologa rovnou do ERP.", items: ["Extrakce kusovníků (BOM) z PDF a e-mailů", "Automatické založení poptávky do ERP", "Příprava podkladů k ocenění"] },
      { tag: "Výroba a ERP", title: "Propojení výroby se skladem a nákupem", desc: "n8n a čistý Python kód automaticky zkontrolují skladovou dostupnost hutního materiálu a upozorní nákupčí na chybějící položky bez ručního dohledávání.", items: ["Napojení na vaše stávající ERP přes API a databázi", "Kontrola skladových zásob v reálném čase", "Automatické avízo nákupu při nové zakázce"] },
      { tag: "Dokumentace & RAG", title: "Privátní AI asistent nad technickou dokumentací", desc: "Lokální RAG nad normami ČSN/ISO, technickými listy a servisní historií strojů. Může běžet v privátním prostředí, aby výrobní know-how zůstalo ve firmě.", items: ["Vyhledávání ve výkresech a technických normách", "Evidence revizí a servisních protokolů", "Běh na vlastním serveru, data neopouštějí firmu"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a scoping výkresů", desc: "Zmapujeme, kde v přípravě výroby reálně mizí čas: v ručním přepisu poptávek, dohledávání norem nebo v chybách v kusovnících.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na reálných datech", desc: "Nasazení parseru poptávek nebo AI asistenta na reálné zakázky. Technolog dostane funkční nástroj přímo do svého workflow.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Napojení na ERP a zaškolení týmu", desc: "Plná integrace s vaším stávajícím ERP systémem, předání dokumentace a zaškolení technologů i nákupčích.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu zpracování poptávek a výkresů", desc: "Zmapované, kde dnes vznikají prostoje a chyby při ručním přepisu." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Odhad z dat vašich kalkulantů a technologů." },
      { title: "Návrh technického řešení", desc: "Architektura parseru poptávek a kusovníků napojeného na váš ERP." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení u vybraných kalkulantů pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Proč na čtení technických výkresů nestačí běžné ChatGPT nebo komerční OCR?", a: "Výrobní výkres není běžný dokument. Obsahuje geometrické tolerance, drsnosti povrchu (Ra), ISO lícování a otočené kóty. Běžné modely pletou textové popisky a halucinují čísla. Proto kombinujeme specializované OCR s asistivním rozhraním: vytěžená data z výkresu i předkalkulaci normohodin předvyplní do schvalovacího panelu, kde technolog hodnoty na jeden klik zkontroluje nebo upraví. Do ERP ani do výroby tak neprojde žádná nekontrolovaná hodnota." },
      { q: "Musíme mít vlastní IT oddělení?", a: "Ne. Většina strojírenských firem interní IT programátory nemá. Stavíme nástroje tak, aby je snadno ovládal technolog, kalkulant nebo vedoucí výroby." },
      { q: "Co když používáme starší nebo specifický ERP systém?", a: "To je naprosto standardní. Napojujeme se na váš stávající systém přes standardní API, SQL databázi nebo importní rozhraní, nemusíte nic měnit ani migrovat." },
      { q: "Jak je chráněno naše výrobní know-how a výkresy?", a: "Výkresy a výrobní postupy podléhají přísnému NDA. Data nikdy neslouží k trénování externích modelů. V závislosti na vašich bezpečnostních směrnicích běží vytěžování přes šifrovaná enterprise API s dohodnutým nulovým ukládáním (Zero Data Retention) nebo plně on-premise na vašem vlastním železe bez přístupu k internetu." },
      { q: "Nahradí AI našeho technologa?", a: "Rozhodně ne. AI technologovi jen ušetří mechanické přepisování rozměrů a položek do tabulky. Stanovení postupu, řezných podmínek a finální ceny zůstává plně v rukou odborníka." },
    ],
  },
  en: {
    eyebrow: "Sector · Machining and manufacturing",
    title: "Machining & Manufacturing",
    heroSub:
      "We map how your engineers actually process RFQs, drawings, and BOMs today, then deploy AI directly into that workflow, wired into your enterprise ERP. After the pilot handover you can continue development or agree an optional support contract (SLA).",
    caseStudy: {
      kicker: "Design proposal, not a pilot · Manufacturing",
      title: "Automated RFQ Intake: Drawing Extraction, AI Estimation & Quote Drafts for Review",
      desc: "Conceptual proposal for custom CNC machining: a demonstration of how blueprint extraction, cycle time estimation, and technologist review could operate in practice. This is an architectural proposal of how it could work, not a deployed pilot.",
      kpi: "DRAFT IN 20 MIN",
      kpiLabel: "Concept target: cost draft of a typical part for engineer review",
      problem: "Engineers and estimators spend hours manually extracting dimensions, tolerances, and materials from unstructured PDF blueprints into ERP spreadsheets.",
      solution: "Multimodal AI pipeline parses CAD/PDF blueprints into structured BOMs, verifies raw stock in enterprise ERP, and prepares cost calculation drafts for one-click technologist review.",
      tags: ["CAD/PDF Parsing", "Enterprise ERP Integration", "Machining Estimation", "Human-in-the-Loop"],
      ctaText: "Explore Machining Showcase →",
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
      { tag: "Documentation & RAG", title: "Private AI Assistant over Technical Docs", desc: "Private on-premise RAG over ISO/DIN standards, technical sheets, and machine maintenance history. Can run privately to keep your manufacturing IP in-house.", items: ["Instant semantic search across drawings & standards", "Full revision & maintenance log tracking", "Runs on your own server, data stays in the company"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review & drawing intake scoping", desc: "Not a generic 'digitalization' report. We map where your engineers actually lose time: manual data entry, searching standards, or BOM errors.", pill: "Part of the pilot" },
      { phase: "PHASE 02", time: "14 business days", title: "Live pilot on your actual files", desc: "Not a meeting-room demo. The RFQ parser or documentation assistant deployed on live orders. Your engineers get a working tool directly in their workflow.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Full ERP integration & training", desc: "Connecting the pipeline to your live ERP/MES, handing over complete documentation, and training your team.", pill: "Full support" },
    ],
    deliverables: [
      { title: "An analysis of your RFQ and drawing intake", desc: "Mapping where delays and errors happen in today's manual data entry." },
      { title: "An evaluation and hours-saved estimate", desc: "A concrete number from your estimators' and engineers' own data." },
      { title: "A technical solution proposal", desc: "Architecture for an RFQ/BOM parser wired into your ERP." },
      { title: "Development kickoff on the approved plan", desc: "Pilot deployment with select estimators follows the proposal's timeline." },
    ],
    faq: [
      { q: "Why can't generic ChatGPT or standard OCR read technical blueprints?", a: "An engineering drawing is not ordinary text. It contains geometric tolerances, surface finishes (Ra), ISO fits, and rotated dimension callouts. Off-the-shelf AI models easily confuse rotated labels and hallucinate figures. Our pipeline combines domain OCR with a strict Human-in-the-Loop workflow: extracted drawing data and estimated cycle times are pre-filled into an approval cockpit where your technologist verifies or edits every figure with one click. No unverified numbers ever reach your ERP or production." },
      { q: "Do we need our own internal IT team?", a: "No. Most manufacturing firms have no internal software team. We build tools meant for process engineers, estimators, and plant managers." },
      { q: "What if we use a legacy or custom ERP system?", a: "That is completely standard. We integrate with your existing setup via APIs, database views, or file exports, no migrations required." },
      { q: "How is our manufacturing IP and CAD data protected?", a: "Drawings and processes fall under an NDA and are never used to train public models. Depending on your security policy, extraction runs either through encrypted enterprise APIs with agreed zero data retention, or fully on-premise on your own hardware with no internet access." },
      { q: "Does this replace our quoting engineer?", a: "No. It simply removes tedious manual copy-pasting of dimensions and quantities, freeing your engineer to focus on machining strategy and accurate pricing." },
    ],
  },
};

export const offeringEnterpriseContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Nabídka · Automatizace na míru",
    title: "Automatizace a aplikace na míru vašemu provozu",
    heroSub:
      "Propojíme systémy, které už máte, a doplníme jen to, co chybí. Nic nevyhazujeme a nic neměníme naráz: postupujeme po částech, aby provoz běžel dál. Každý výstup před odesláním schvaluje váš člověk.",
    metrics: [
      { val: "14 dní", lbl: "Pilot na jednom procesu", sub: "Analýza, plán a první funkční část na vašich datech" },
      { val: "25 000 Kč", lbl: "Cena pilotu", sub: "Když pokračujete, celou částku odečteme z implementace" },
      { val: "Po částech", lbl: "Provoz běží dál", sub: "Nové části zapínáme postupně, ne všechno najednou" },
    ],
    strip: [
      { k: "Vaše systémy", pre: "Účetnictví, rezervace, e-shop, katastr → ", bold: "propojené, ne vyměněné" },
      { k: "Schvaluje člověk", pre: "Návrh připraví systém → ", bold: "odešle ho váš člověk" },
      { k: "Patří vám", pre: "Po zaplacení → ", bold: "systém je vaše vlastnictví" },
    ],
    caseStudy: {
      kicker: "Spuštěno · výsledky po sezóně",
      title: "E-shop: popisy a fotky produktů, párování plateb a vratky",
      desc: "Popisy a fotky produktů z ceníků dodavatelů ke schválení, platby z banky spárované s objednávkami a vratky, které si zákazník zadá sám. Jako další krok připravujeme expedici a štítky dopravců.",
      kpi: "BEZ PŘEPISOVÁNÍ",
      kpiLabel: "Katalog, platby a vratky bez ručního přepisování",
      problem: "Data od dodavatelů se ručně přepisovala do e-shopu, fotky se dlouho upravovaly a platby se párovaly ručně.",
      solution: "Jeden systém pro katalog, platby a vratky. Vše před zveřejněním nebo odesláním schvaluje člověk.",
      tags: ["Popisy a fotky", "Párování plateb", "Vratky online", "Schvaluje člověk"],
      ctaText: "Detail řešení →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Vyzkoušet ukázku →",
      demoUrl: "/demo/ecommerce",
    },
    pillars: [
      { tag: "Propojení", title: "Propojíme to, co už máte", desc: "Účetnictví, rezervační systém, e-shop, banku nebo katastr spojíme tak, aby se data nepřepisovala ručně.", items: ["Žádná výměna systémů, na které jste zvyklí", "Data tečou mezi systémy sama", "Chyby a výjimky dostane člověk na jednom místě"] },
      { tag: "Aplikace", title: "Doplníme jen to, co chybí", desc: "Když žádný hotový program neumí to, co potřebujete, postavíme malou aplikaci přesně pro váš provoz.", items: ["Formulář pro zákazníky, přehled pro vedení, mobil pro partu", "Jednoduché ovládání bez školení", "Rozšiřujeme postupně podle toho, co se osvědčí"] },
      { tag: "Bez rizika", title: "Po částech, aby provoz běžel", desc: "Starý systém nevypínáme. Nová část nejdřív běží vedle staré, a teprve když funguje, přepneme.", items: ["Nová část běží nejdřív souběžně se starou", "Zálohy a návod, co dělat, když něco nejede", "Podpora po předání podle domluvy"] },
    ],
    process: [
      { phase: "KROK 01", time: "20 minut", title: "Konzultace", desc: "Řeknete nám, kde vás provoz nejvíc zdržuje. Řekneme na rovinu, jestli a jak to jde vyřešit.", pill: "Nezávazně" },
      { phase: "KROK 02", time: "14 dní", title: "Pilot na jednom procesu", desc: "Analýza provozu, plán a první funkční část na vašich datech. Na konci víte, kolik to ušetří.", pill: "25 000 Kč" },
      { phase: "KROK 03", time: "Podle rozsahu", title: "Postupné rozšíření a podpora", desc: "Přidáváme další části v pořadí, které dává smysl. Po předání se o systém staráme podle domluvy.", pill: "Pilot odečteme" },
    ],
    deliverables: [
      { title: "Seznam míst, kde ztrácíte nejvíc času", desc: "Seřazený podle toho, co se vyplatí řešit první." },
      { title: "Funkční první část na vašich datech", desc: "Ne prezentace, ale věc, kterou váš tým začne používat." },
      { title: "Plán dalšího postupu s cenou", desc: "Víte, co bude následovat a kolik to bude stát." },
      { title: "Návod pro váš tým", desc: "Jak se systémem pracovat a co dělat, když něco nejede." },
    ],
    faq: [
      { q: "Musíme vyměnit systémy, které používáme?", a: "Ne. Napojíme se na to, co už máte: účetnictví, rezervační systém, e-shop nebo tabulky. Doplníme jen to, co chybí." },
      { q: "Náš systém je starý a ten, kdo ho dělal, už ve firmě není. Vadí to?", a: "Ne, to je běžné. Na začátku zjistíme, jak systém funguje, a napojíme se na něj tak, aby se nic nerozbilo." },
      { q: "Co když se něco pokazí?", a: "Nové části zapínáme postupně a nejdřív běží vedle starého postupu. Každý výstup navíc před odesláním schvaluje váš člověk." },
      { q: "Komu systém patří?", a: "Vám. Po zaplacení je systém vaše vlastnictví, neplatíte měsíční pronájem za každého zaměstnance." },
    ],
  },
  en: {
    eyebrow: "Service · Tailored automation",
    title: "Automation and apps built around your operation",
    heroSub:
      "We connect the systems you already have and add only what is missing. Nothing is thrown away and nothing changes overnight: we go step by step so the business keeps running. A person on your team approves every output before it goes out.",
    metrics: [
      { val: "14 days", lbl: "Pilot on one process", sub: "Analysis, a plan and a first working part on your data" },
      { val: "25,000 CZK", lbl: "Pilot price", sub: "If you continue, the full amount is credited" },
      { val: "Step by step", lbl: "The business keeps running", sub: "New parts are switched on gradually" },
    ],
    strip: [
      { k: "Your systems", pre: "Accounting, bookings, store, land registry → ", bold: "connected, not replaced" },
      { k: "A person approves", pre: "The system drafts → ", bold: "your person sends" },
      { k: "Yours to keep", pre: "Once paid → ", bold: "the system is yours" },
    ],
    caseStudy: {
      kicker: "Launched · results after the season",
      title: "Online store: product copy and photos, payment matching and returns",
      desc: "Product copy and photos from supplier lists for approval, bank payments matched to orders, and returns customers file themselves. As the next step we are preparing dispatch and carrier labels.",
      kpi: "NO RETYPING",
      kpiLabel: "Catalogue, payments and returns without retyping",
      problem: "Supplier data was retyped into the store by hand, photos took long to edit and payments were matched manually.",
      solution: "One system for the catalogue, payments and returns. A person approves everything before it is published or sent.",
      tags: ["Copy and photos", "Payment matching", "Online returns", "Human approval"],
      ctaText: "Case study →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Try the demo →",
      demoUrl: "/demo/ecommerce",
    },
    pillars: [
      { tag: "Connections", title: "We connect what you already have", desc: "Accounting, booking system, online store, bank or land registry, joined so nothing is retyped by hand.", items: ["No replacing the systems you are used to", "Data flows between systems on its own", "Errors and exceptions land with a person in one place"] },
      { tag: "Apps", title: "We add only what is missing", desc: "When no off-the-shelf tool does what you need, we build a small app for exactly your operation.", items: ["A customer form, an overview for management, a phone app for the crew", "Simple to use without training", "Extended step by step as things prove themselves"] },
      { tag: "Low risk", title: "Step by step, so the business keeps running", desc: "We do not switch the old system off. The new part runs alongside the old one first and we switch only once it works.", items: ["New parts run in parallel first", "Backups and a guide for when something stops", "Support after handover as agreed"] },
    ],
    process: [
      { phase: "STEP 01", time: "20 minutes", title: "Consultation", desc: "You tell us where operations slow you down most. We tell you plainly whether and how it can be solved.", pill: "No commitment" },
      { phase: "STEP 02", time: "14 days", title: "Pilot on one process", desc: "An operations analysis, a plan and a first working part on your data. At the end you know what it saves.", pill: "25,000 CZK" },
      { phase: "STEP 03", time: "By scope", title: "Gradual extension and support", desc: "We add further parts in the order that makes sense and look after the system after handover as agreed.", pill: "Pilot credited" },
    ],
    deliverables: [
      { title: "A list of where you lose the most time", desc: "Ordered by what pays off first." },
      { title: "A first working part on your data", desc: "Not a presentation but something your team starts using." },
      { title: "A plan for the next steps with a price", desc: "You know what comes next and what it costs." },
      { title: "A guide for your team", desc: "How to work with the system and what to do when something stops." },
    ],
    faq: [
      { q: "Do we have to replace the systems we use?", a: "No. We connect to what you already have: accounting, bookings, the store or spreadsheets. We add only what is missing." },
      { q: "Our system is old and whoever built it has left. Is that a problem?", a: "No, that is common. We first find out how the system behaves and connect to it without breaking anything." },
      { q: "What if something goes wrong?", a: "New parts are switched on gradually and run alongside the old process first. And a person approves every output before it goes out." },
      { q: "Who owns the system?", a: "You do. Once paid it is yours; there is no monthly fee per employee." },
    ],
  },
};

export const offeringTrainingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Workshopy a přednášky",
    title: "Workshop, po kterém váš tým ví, co s AI dělat zítra ráno",
    heroSub:
      "Přijedeme k vám, projdeme s vámi skutečné procesy a na vašich datech postavíme první jednoduchý nástroj. Žádné obecné povídání o ChatGPT: odcházíte s tím, co šlo vyzkoušet, a s jasným seznamem, kde se automatizace u vás vyplatí.",
    heroCtaLabel: "Domluvit workshop",
    strip: [
      { k: "data", pre: "Pracujeme s vašimi e-maily, tabulkami a dokumenty, ne s ukázkovými příklady.", bold: "Na vašich datech" },
      { k: "who", pre: "Workshop vede ten, kdo pak systémy i staví. Žádní externí lektoři.", bold: "Vede ho inženýr" },
      { k: "nda", pre: "Před předáním jakýchkoli podkladů podepíšeme oboustrannou NDA.", bold: "NDA předem" },
    ],
    caseStudy: {
      kicker: "Ukázkový scénář · hotel",
      title: "Půl dne s recepcí: od dotazů hostů k první automatické odpovědi",
      desc: "Takhle může workshop vypadat v hotelu. Vezmeme 30–50 skutečných dotazů hostů z posledních měsíců, roztřídíme je s recepčními a postavíme jednoduchého asistenta, který na nejčastější z nich připraví odpověď ke schválení.",
      kpi: "½ dne",
      kpiLabel: "Cíl: první funkční nástroj",
      problem: "Recepce odpovídá na stejné otázky pořád dokola, v několika jazycích a mezi check-iny. Kolik času to zabere právě u vás, spočítáme na workshopu z vašich e-mailů.",
      solution: "Cíl: návrh odpovědi do pár vteřin, který recepční jen zkontroluje a odešle. Přesnost vyzkoušíme přímo na vašem vzorku a vy víte, jestli má smysl jít dál.",
      tags: ["Ukázkový scénář", "Vaše data", "NDA předem"],
      ctaText: "Domluvit workshop pro váš tým",
      ctaUrl: "#audit",
    },
    approachEyebrow: "Formáty",
    approachTitle: "Tři formáty podle toho, kdo bude v místnosti",
    approachSub: "Obsah skládáme podle vašeho oboru a lidí. Formát doporučíme na úvodním hovoru.",
    pillars: [
      {
        tag: "60–90 minut",
        title: "Přednáška pro vedení",
        desc: "Pro majitele a vedení, kteří se potřebují rozhodnout, jestli a kam do AI investovat.",
        items: [
          "Kde AI ve vašem oboru dává smysl a kde zatím ne",
          "Co stojí provoz: cloud vs. vlastní server",
          "Data, bezpečnost a AI Act srozumitelně",
          "Seznam příležitostí seřazený podle přínosu",
        ],
      },
      {
        tag: "Půl dne",
        title: "Praktický workshop",
        desc: "Vedení a lidé z provozu u jednoho stolu. Vybereme jeden proces a postavíme první nástroj nad vašimi daty.",
        items: [
          "Mapa toho, kde vám dnes mizí čas",
          "Jeden funkční nástroj na vašich datech",
          "Vyzkoušení na 30–50 skutečných případech",
          "Doporučení, co stavět dál a v jakém pořadí",
        ],
      },
      {
        tag: "Celý den",
        title: "Trénink týmu",
        desc: "Pro skupiny 6–10 lidí, kteří budou s nástroji pracovat každý den.",
        items: [
          "Cvičení na skutečné agendě vašeho týmu",
          "Návody a šablony pro vaše systémy",
          "Pravidla, co do AI nástrojů posílat a co ne",
          "Měsíc na dotazy po workshopu",
        ],
      },
    ],
    processEyebrow: "Průběh",
    processTitle: "Jak workshop proběhne",
    process: [
      { phase: "1", time: "20 minut", title: "Úvodní hovor", desc: "Řekneme si, kdo bude v místnosti a co vás nejvíc brzdí. Vybereme formát a podepíšeme NDA.", pill: "Před workshopem" },
      { phase: "2", time: "Pár dní předem", title: "Příprava podkladů", desc: "Pošlete nám vzorek dat: e-maily, tabulky, dokumenty. Anonymizovat je pomůžeme.", pill: "" },
      { phase: "3", time: "Půl dne až den", title: "Workshop u vás", desc: "Krátký úvod, pak praktická práce v malých skupinách. Na konci máte první nástroj vyzkoušený na vašich datech.", pill: "U vás ve firmě" },
      { phase: "4", time: "Do týdne", title: "Shrnutí a doporučení", desc: "Pošleme vám přehled příležitostí, výsledky testu a návrh, co dál. Jestli budete pokračovat, je jen na vás.", pill: "" },
    ],
    deliverablesEyebrow: "Co si odnesete",
    deliverablesTitle: "Co vám po workshopu zůstane",
    deliverables: [
      { title: "Mapa příležitostí", desc: "Procesy, kde se automatizace vyplatí, seřazené podle přínosu a náročnosti." },
      { title: "První funkční nástroj", desc: "Postavený a vyzkoušený na vašich datech během workshopu." },
      { title: "Návody pro tým", desc: "Šablony a postupy pro práci s AI ve vašich systémech." },
      { title: "Doporučení dalšího kroku", desc: "Co by řešil 14denní pilot, pokud se rozhodnete pokračovat." },
    ],
    faq: [
      { q: "Kolik workshop stojí?", a: "Cena záleží na formátu a počtu lidí. Řekneme vám ji na úvodním hovoru, předem a bez skrytých položek." },
      { q: "Můžeme před workshopem podepsat NDA?", a: "Ano. Oboustrannou NDA podepisujeme ještě před tím, než nám pošlete jakékoli podklady." },
      { q: "Kde workshop probíhá?", a: "Standardně přijedeme k vám do firmy kdekoli v ČR a na Slovensku. Pro týmy na dálku jde i online." },
      { q: "Musíme už mít nějaký AI nástroj?", a: "Ne. Stačí vaše běžná data: e-maily, tabulky, dokumenty. Nástroje přivezeme my." },
      { q: "Co když nechceme data posílat do cloudu?", a: "Ukážeme i variantu s modelem běžícím na vašem vlastním serveru, kdy data neopustí firmu." },
    ],
    closingTitle: "Chcete workshop pro svůj tým?",
    closingSub: "Za 20 minut zjistíme, který formát se k vám hodí a co bychom na vašich datech postavili.",
    closingCtaLabel: "Domluvit 20 minut",
  },
  en: {
    eyebrow: "Workshops and talks",
    title: "A workshop after which your team knows what to do with AI tomorrow morning",
    heroSub:
      "We come to you, walk through your real processes and build a first simple tool on your own data. No generic ChatGPT talk: you leave with something you have tried and a clear list of where automation pays off for you.",
    heroCtaLabel: "Book a workshop",
    strip: [
      { k: "data", pre: "We work with your emails, spreadsheets and documents, not sample cases.", bold: "On your data" },
      { k: "who", pre: "The workshop is led by the person who then builds the systems. No outside trainers.", bold: "Led by an engineer" },
      { k: "nda", pre: "We sign a mutual NDA before you share any material.", bold: "NDA first" },
    ],
    caseStudy: {
      kicker: "Example scenario · hotel",
      title: "Half a day with the front desk: from guest questions to a first automatic reply",
      desc: "This is what a workshop can look like at a hotel. We take 30–50 real guest questions from recent months, sort them with the receptionists and build a simple assistant that drafts a reply to the most common ones for approval.",
      kpi: "½ day",
      kpiLabel: "Goal: a first working tool",
      problem: "The front desk answers the same questions over and over, in several languages and between check-ins. How much time it takes you we calculate in the workshop from your own emails.",
      solution: "Goal: a draft reply within seconds that the receptionist only checks and sends. We test accuracy on your own sample, and you know whether it is worth going further.",
      tags: ["Example scenario", "Your data", "NDA first"],
      ctaText: "Book a workshop for your team",
      ctaUrl: "#audit",
    },
    approachEyebrow: "Formats",
    approachTitle: "Three formats, depending on who is in the room",
    approachSub: "We put the content together for your sector and your people. We recommend a format on the intro call.",
    pillars: [
      {
        tag: "60–90 minutes",
        title: "Talk for leadership",
        desc: "For owners and leadership deciding whether, and where, to invest in AI.",
        items: [
          "Where AI makes sense in your sector and where it doesn't yet",
          "What running it costs: cloud vs. your own server",
          "Data, security and the AI Act in plain words",
          "A list of opportunities ranked by benefit",
        ],
      },
      {
        tag: "Half a day",
        title: "Hands-on workshop",
        desc: "Leadership and operations at one table. We pick one process and build a first tool on your data.",
        items: [
          "A map of where your time goes today",
          "One working tool on your data",
          "Tested on 30–50 real cases",
          "A recommendation of what to build next, in order",
        ],
      },
      {
        tag: "Full day",
        title: "Team training",
        desc: "For groups of 6–10 people who will use the tools every day.",
        items: [
          "Exercises on your team's real workload",
          "Guides and templates for your systems",
          "Rules on what to put into AI tools and what not",
          "A month of follow-up questions",
        ],
      },
    ],
    processEyebrow: "How it runs",
    processTitle: "How the workshop goes",
    process: [
      { phase: "1", time: "20 minutes", title: "Intro call", desc: "We talk about who will be in the room and what slows you down most. We choose a format and sign an NDA.", pill: "Before the workshop" },
      { phase: "2", time: "A few days before", title: "Preparing material", desc: "You send us a data sample: emails, spreadsheets, documents. We help anonymise it.", pill: "" },
      { phase: "3", time: "Half a day to a day", title: "Workshop at your place", desc: "A short intro, then hands-on work in small groups. At the end you have a first tool tested on your data.", pill: "At your company" },
      { phase: "4", time: "Within a week", title: "Summary and recommendation", desc: "We send you the opportunity list, test results and a proposal for next steps. Whether you continue is up to you.", pill: "" },
    ],
    deliverablesEyebrow: "What you take away",
    deliverablesTitle: "What stays with you after the workshop",
    deliverables: [
      { title: "Opportunity map", desc: "Processes where automation pays off, ranked by benefit and effort." },
      { title: "A first working tool", desc: "Built and tested on your data during the workshop." },
      { title: "Guides for the team", desc: "Templates and procedures for working with AI in your systems." },
      { title: "Next-step recommendation", desc: "What a 14-day pilot would cover, if you decide to continue." },
    ],
    faq: [
      { q: "How much does a workshop cost?", a: "It depends on the format and the number of people. We tell you on the intro call, upfront and with no hidden items." },
      { q: "Can we sign an NDA before the workshop?", a: "Yes. We sign a mutual NDA before you send us any material." },
      { q: "Where does the workshop take place?", a: "Usually we come to your company anywhere in Czechia and Slovakia. Remote teams can do it online." },
      { q: "Do we need an AI tool already?", a: "No. Your everyday data is enough: emails, spreadsheets, documents. We bring the tools." },
      { q: "What if we don't want data in the cloud?", a: "We also show a setup with a model running on your own server, where data never leaves the company." },
    ],
    closingTitle: "Want a workshop for your team?",
    closingSub: "In 20 minutes we find out which format fits you and what we would build on your data.",
    closingCtaLabel: "Book 20 minutes",
  },
};

export const offeringOnpremContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Nabídka · AI na vlastním serveru",
    title: "AI na vlastním serveru",
    heroSub:
      "Když vaše data nesmí opustit budovu, postavíme AI na serveru přímo u vás nebo v českém datacentru. Data nejdou do žádného cizího cloudu a nikdo na nich netrénuje své modely.",
    metrics: [
      { val: "U vás", lbl: "Data neopustí budovu", sub: "Server stojí u vás nebo v českém datacentru" },
      { val: "od 120 000 Kč", lbl: "Vlastní server jednorázově", sub: "Nebo pronájem od 12 000 Kč měsíčně" },
      { val: "0 Kč", lbl: "Poplatky za používání", sub: "Neplatíte za každý dotaz cizí firmě" },
    ],
    strip: [
      { k: "Ve vaší síti", pre: "AI běží na vašem serveru → ", bold: "i bez internetu" },
      { k: "Citlivá data", pre: "Smlouvy, výkresy, údaje klientů → ", bold: "zůstávají u vás" },
      { k: "Záznam všeho", pre: "Každý dotaz se zapíše → ", bold: "víte, kdo co hledal" },
    ],
    pillars: [
      { tag: "Server", title: "Server u vás nebo v českém datacentru", desc: "Server stojí ve vaší serverovně nebo v pronajatém racku v ČR. Velikost navrhneme podle toho, kolik lidí ho bude používat.", items: ["Návrh serveru podle počtu uživatelů", "Nákup, nebo pronájem, podle toho, co vyjde levněji", "Víte přesně, kde vaše data leží"] },
      { tag: "Modely", title: "Otevřené modely, žádná závislost na jedné firmě", desc: "Používáme volně dostupné modely, které umí česky a čtou i smlouvy a výkresy. Model jde kdykoli vyměnit bez přepisování aplikací.", items: ["Česky mluvící modely", "Čtení smluv, faktur a výkresů", "Žádné měsíční poplatky za každý dotaz"] },
      { tag: "Bezpečnost", title: "I úplně bez internetu", desc: "Když je potřeba, server běží úplně odpojený od internetu. Data se nikdy nepoužijí k trénování cizích modelů.", items: ["Provoz bez připojení k internetu", "Záznam každého dotazu pro kontrolu", "Nastavení podle vašich bezpečnostních pravidel"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení: co potřebujete a kolik to bude stát", desc: "Zjistíme, jak citlivá data máte, kolik lidí bude AI používat a jaké servery už máte. Spočítáme nákup oproti pronájmu.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Zprovoznění serveru a první test", desc: "Zprovozníme server a vyzkoušíme AI na vašich skutečných dokumentech. Uvidíte, jak rychle a přesně odpovídá.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Běžný provoz, zálohy a předání", desc: "Napojíme server na vaši síť a dokumenty, nastavíme zálohy a předáme návod vašemu IT.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Návrh serveru a výpočet: nákup, nebo pronájem", desc: "Kolik bude stát server, elektřina a provoz oproti placení cizí službě." },
      { title: "Hotový server s AI ve vaší síti", desc: "Připravený k používání, s modely, které umí česky." },
      { title: "AI, která zná vaše dokumenty", desc: "Odpovídá z vašich smluv, směrnic a podkladů, bez připojení k internetu." },
      { title: "Bezpečnostní dokumentace", desc: "Písemně doložíte, že data neopouští vaši firmu." },
    ],
    faq: [
      { q: "Kolik reálně stojí pořízení vlastního serveru na AI?", a: "Základní server pro hledání ve firemních dokumentech začíná od cca 120 000 Kč jednorázově, případně v pronajatém privátním racku od 12 000 Kč měsíčně. Výkonnější server pro větší modely vychází na 350 000 až 550 000 Kč. Při velkém používání může vyjít vlastní server levněji než placení cloudové služby. Spočítáme to podle vašich objemů." },
      { q: "Musíme mít v budově vybudované vlastní datacentrum?", a: "Ne. Server může stát v dobře větrané běžné serverovně přímo u vás, nebo ho umístíme do dedikovaného privátního racku v certifikovaném českém datacentru (např. TTC Praha), ke kterému budete mít přístup přes šifrovanou VPN." },
      { q: "Je AI na vlastním serveru stejně dobrá jako ta v cloudu?", a: "Na konkrétních firemních úlohách, jako je čtení smluv, výkresů nebo hledání ve vašich dokumentech, je přesnost srovnatelná. Rozdíl je v tom, že data zůstávají u vás. Přesnost si ověříte v testu na vlastních dokumentech." },
      { q: "Můžeme později přejít na AI v cloudu?", a: "Ano. Systém je postavený tak, že přepnutí na cloudovou službu je otázka jednoho nastavení, ne nového vývoje." },
    ],
  },
  en: {
    eyebrow: "Service · On-premise AI",
    title: "AI on your own server",
    heroSub:
      "When your data must not leave the building, we run AI on a server at your premises or in a Czech data centre. Data goes to no outside cloud and nobody trains their models on it.",
    metrics: [
      { val: "On site", lbl: "Data stays in the building", sub: "The server sits at your premises or in a Czech data centre" },
      { val: "from €4,800", lbl: "Your own server, one-off", sub: "Or a lease from €500 a month" },
      { val: "€0", lbl: "Usage fees", sub: "No paying an outside company per query" },
    ],
    strip: [
      { k: "In your network", pre: "AI runs on your server → ", bold: "even offline" },
      { k: "Sensitive data", pre: "Contracts, drawings, client details → ", bold: "stay with you" },
      { k: "Everything logged", pre: "Every query is recorded → ", bold: "you know who searched what" },
    ],
    pillars: [
      { tag: "Dedicated HW", title: "Dedicated hardware inside your own server room", desc: "Physical server on-site or inside a private dedicated rack, zero multi-tenant public cloud infrastructure, zero internet dependency.", items: ["Hardware architecture sizing (1–4× NVIDIA GPUs, 48–192 GB VRAM)", "Engineered to match your concurrent request throughput", "100% physical sovereignty over where data is stored and computed"] },
      { tag: "Open Models", title: "Open models with no vendor lock-in", desc: "Open-weight models (Llama, DeepSeek, Qwen) and specialized OCR models optimized for local execution, with freedom to swap models without rewriting applications.", items: ["Optimized quantization enabling high-speed local inference", "Deployment choice: 100% air-gapped mode or hybrid architecture", "Zero recurring per-token subscription fees to third-party providers"] },
      { tag: "Air-Gapped", title: "Air-gapped security aligned with enterprise data governance", desc: "Processing can run entirely within your protected enterprise network. Data is never ingested to train external commercial models.", items: ["Air-gapped deployment mode with zero internet connectivity", "Cryptographically signed audit logs for every model interaction", "Architecture aligned with internal corporate security standards"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review, hardware sizing, and TCO model", desc: "We audit data classifications, concurrent user load, and existing hardware. We present a clear purchase vs. lease TCO comparison.", pill: "Part of the pilot" },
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
      { q: "How expensive is running a dedicated on-premise AI server?", a: "An entry-level server for document RAG (1× GPU with 24GB VRAM) starts around €4,800 one-time, or €500/month for a leased private rack. A dual-GPU cluster running larger models ranges from €14,000 to €22,000. At high volume, owning hardware can be cheaper than cloud token bills. We calculate it from your volumes." },
      { q: "Do we need our own climate-controlled data centre facility?", a: "No. The server can operate inside a standard ventilated office server room, or inside a private dedicated rack at an ISO-certified EU data centre (e.g. in Frankfurt or Prague) accessed via encrypted private VPN." },
      { q: "Can an open-source model match the performance of commercial APIs?", a: "Yes. On domain-specific enterprise tasks (reading blueprints, internal policy retrieval, custom classification), modern open-weight models achieve high accuracy comparable to commercial APIs, while giving you direct operational control over data and models." },
      { q: "Can we switch between local models and commercial APIs in the future?", a: "Yes. Our architecture exposes a standardized OpenAI-compatible API interface. Switching between your local cluster and external cloud APIs requires changing a single environment variable." },
    ],
  },
};

export const hospitalityContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Obor · Hotelnictví a gastro",
    title: "Hotelnictví & Gastro",
    heroSub:
      "Zmapujeme provoz recepce, obchodu, kuchyně i skladu a napojíme asistivní AI přímo na vaše hotelové systémy (PMS HotelTime, Previo, Mews) a gastro pokladny: od návrhu odpovědi hostovi za 3 sekundy přes nabídky na svatby a firemní akce až po dodací listy z fotky z mobilu.",
    caseStudy: {
      kicker: "Případová studie · v provozu (butikový hotel, cca 30 pokojů)",
      title: "Celý provoz resortu v jednom systému: recepce, restaurace, wellness, směny i sklad",
      desc: "Odpověď hostovi v jeho jazyce za 3 sekundy s termínem ověřeným v PMS, první verze nabídky na svatbu či firemní akci a příjemka do skladu z fotky dodacího listu. Odesílá a schvaluje váš personál.",
      kpi: "3 SEKUNDY",
      kpiLabel: "Návrh odpovědi z PMS v jazyce hosta za 3 sekundy, recepce odesílá jedním klikem",
      problem: "V menším resortu dělá recepce všechno: odpovídá hostům v několika jazycích, kontroluje volné pokoje a skládá nabídky na svatby a firemní akce. Každá nabídka znamená ručně dohledat sál, pokoje i menu a poptávka zodpovězená až druhý den často odchází jinam.",
      solution: "Asistivní AI napojená na PMS ověří termín a volné pokoje a do 3 sekund připraví odpověď v jazyce hosta. U poptávky na akci rovnou poskládá první verzi nabídky ze sálu, pokojů a menu a kuchař vytěžuje dodací listy fotkou z mobilu. Odesílá vždy člověk.",
      tags: ["Odpověď hostovi za 3 s", "Upsell restaurace a wellness", "Směny a sklad s predikcí", "Obsluha stolů"],
      ctaText: "Prozkoumat ukázku pro hotel & gastro →",
      ctaUrl: "/case-studies/resort",
      demoText: "Spustit demo resortu →",
      demoUrl: "/demo/resort",
    },
    strip: [
      { k: "Odpovědi hostům", pre: "Návrh odpovědi v 5 jazycích (CS, EN, DE, PL, IT) do 3 sekund ověřený v PMS → ", bold: "recepce jen schválí jedním klikem" },
      { k: "Svatby a akce", pre: "Poptávka na svatbu nebo firemní akci → ", bold: "první verze nabídky se sálem, pokoji a menu" },
      { k: "Sklad & Restaurace", pre: "Co chybí, kdy co dojde a které stoly vydělávají → ", bold: "predikce a přehled obsluhy z pokladny" },
    ],
    pillars: [
      { tag: "Recepce & Akce", title: "Odpovědi hostům a nabídky na akce", desc: "Asistivní AI ověří termín a volné pokoje v PMS a do 3 sekund připraví odpověď v jazyce hosta. U svatby nebo firemní akce poskládá první nabídku ze sálu, pokojů a menu.", items: ["Odpověď v 5 jazycích do 3 s", "Nabídka na akci hned po poptávce", "Odesílá recepce"] },
      { tag: "Upsell", title: "Automatická nabídka restaurace a wellness", desc: "Podle rezervace a historie hosta systém sám nabídne stůl, degustaci nebo volný termín ve wellness, před příjezdem i během pobytu.", items: ["Jen volné termíny a stoly", "Ve správnou chvíli pobytu", "Rezervace zpět do PMS"] },
      { tag: "Směny", title: "Plánování směn podle obsazenosti", desc: "Z obsazenosti pokojů, rezervací stolů a akcí systém navrhne obsazení recepce, kuchyně, placu i úklidu. Vedoucí rozpis jen potvrdí.", items: ["Podle obsazenosti a akcí", "Všechna oddělení v jednom rozpisu", "Méně prostojů i přetížení"] },
      { tag: "Sklad & Predikce", title: "Co je koupené, co chybí a kdy co dojde", desc: "Kuchař vyfotí dodací list a příjemka čeká ve skladu. Systém porovná nákupy s prodejem z pokladny a podle obsazenosti předpoví, kdy která surovina dojde.", items: ["Příjemka z fotky dodacího listu", "Přehled toho, co chybí", "Predikce, kdy co dojde"] },
      { tag: "Restaurace", title: "Analýza obsluhy stolů", desc: "Z pokladny systém vyčte, které stoly jsou nejvíc obsazené, jak dlouho se čeká na objednávku a účet a jak rychle se stůl znovu obsadí.", items: ["Obsazenost jednotlivých stolů", "Rychlost obsluhy", "Obrátka stolů podle času"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a procesů v hotelu / gastru", desc: "Zmapujeme toky hostů, rezervací, směn a skladového hospodářství s odhadem úspor.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilot přímo v provozu", desc: "Návrhy odpovědí hostům nebo vytěžování dodáků přímo na recepci a v kuchyni.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Plná integrace s PMS/POS a podpora", desc: "Napojení na stávající rezervační systém a zaškolení recepčních, manažerů i obsluhy.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Procesní audit vašeho provozu", desc: "Zmapování toku hostů, rezervací, směn a dodáků s odhadem úspor." },
      { title: "Odhad úspory času", desc: "Orientační model z vašeho objemu pošty, poptávek a dodacích listů." },
      { title: "Integrace na vaše stávající PMS & POS systémy", desc: "Napojení AI agentů na hotelové PMS (HotelTime, Previo, Mews) a pokladní POS systémy." },
      { title: "Spuštění ostrého pilota v provozu", desc: "Nasazení přímo s personálem na recepci a v kuchyni." },
    ],
    faq: [
      { q: "Proč pro hotel či restauraci nenasadit hotového chatbota z no-code platforem?", a: "Hotový chatbot může hostovi snadno potvrdit neexistující pokoj, slevu nebo parkování zdarma. Náš asistent vychází z reálných dat v PMS a pravidel hotelu a personálu předkládá návrhy odpovědí ke schválení jedním klikem. Bez schválení personálem hostovi nic neodejde, takže komunikace zůstává 100% pod kontrolou hotelu." },
      { q: "Zvládne systém i poptávky na svatby a firemní akce?", a: "Ano. Z poptávky vyčte počet lidí, termín a přání, ověří volný sál a pokoje a připraví první verzi nabídky s menu a cenou. Finální cenu a odeslání vždy potvrzuje člověk." },
      { q: "Musíme kvůli AI měnit náš stávající rezervační systém nebo pokladnu?", a: "V žádném případě. Stavíme AI agenty jako most nad vašimi stávajícími hotelovými systémy (HotelTime, Previo, Mews) a pokladnami přes API." },
      { q: "Jak funguje vytěžování dodacích listů v gastru?", a: "Personál vyfotí papírový dodací list mobilem. AI přečte položky, ceny i DPH a během 5 vteřin připraví příjemku v pokladním skladu ke kontrole." },
      { q: "Jak je zabezpečena komunikace a osobní údaje hostů dle GDPR?", a: "Data hostů zpracováváme v souladu s GDPR a nepoužívají se k trénování veřejných modelů. Nulové ukládání (Zero Data Retention) u cloudových modelů nastavujeme podle dohody, případně lze běžet on-premise." },
    ],
  },
  en: {
    eyebrow: "Sector · Hotels and restaurants",
    title: "Hotels & Restaurants",
    heroSub:
      "We map front-desk, dining floor, kitchen, and inventory workflows, then connect assistive AI directly to your PMS (HotelTime, Previo, Mews) and POS: from a guest reply draft in 3 seconds through wedding and corporate event proposals to delivery notes from a phone photo.",
    caseStudy: {
      kicker: "Case study · live (boutique hotel, about 30 rooms)",
      title: "The Whole Hotel in One System: Front Desk, Events, Restaurant, Stock and Shifts",
      desc: "A reply in the guest's language within 3 seconds with dates verified in the PMS, a first proposal for a wedding or corporate event, and stock receipts from phone photos. Your staff always review and approve.",
      kpi: "3 SECONDS",
      kpiLabel: "PMS guest reply drafted in their language in 3 seconds, front desk sends with one click",
      problem: "In a smaller hotel the front desk does everything: answers guests in several languages, checks free rooms and builds proposals for weddings and corporate events. Each proposal means finding a hall, rooms and a menu by hand, and an inquiry answered the next day often goes elsewhere.",
      solution: "Assistive AI connected to the PMS checks dates and free rooms and drafts a reply in the guest's language within 3 seconds. For an event inquiry it assembles a first proposal from hall, rooms and menu, and the chef captures delivery notes with a phone photo. A person always sends.",
      tags: ["Guest reply in 3 s", "Restaurant & spa upsell", "Shifts and stock prediction", "Table service"],
      ctaText: "Explore Hotel & Gastro Showcase →",
      ctaUrl: "/case-studies/resort?lang=en",
      demoText: "Explore the Hotel Preview →",
      demoUrl: "/demo/resort?lang=en",
    },
    strip: [
      { k: "Guest Replies", pre: "Native-language reply draft in 5 languages (EN, CS, DE, PL, IT) in 3 seconds verified in PMS → ", bold: "staff approves in one click" },
      { k: "Weddings & Events", pre: "A wedding or corporate event inquiry → ", bold: "a first proposal with hall, rooms and menu" },
      { k: "Stock & Restaurant", pre: "What is missing, what runs out when and which tables earn most → ", bold: "prediction and service overview from the POS" },
    ],
    pillars: [
      { tag: "Front Desk & Events", title: "Guest Replies and Event Proposals", desc: "Assistive AI checks dates and free rooms in the PMS and drafts a reply in the guest's language within 3 seconds. For a wedding or corporate event it assembles a first proposal from hall, rooms and menu.", items: ["Reply in 5 languages within 3 s", "Event proposal right after the inquiry", "The front desk sends it"] },
      { tag: "Upsell", title: "Automatic Restaurant and Spa Offers", desc: "Based on the booking and guest history the system offers a table, a tasting or a free spa slot by itself, before arrival and during the stay.", items: ["Only free slots and tables", "At the right moment of the stay", "Booking written back to the PMS"] },
      { tag: "Shifts", title: "Shift Planning from Occupancy", desc: "From room occupancy, table bookings and events the system suggests staffing for the front desk, kitchen, floor and housekeeping. The manager only confirms.", items: ["Based on occupancy and events", "All departments in one roster", "Fewer idle hours and overloads"] },
      { tag: "Stock & Prediction", title: "What Was Bought, What Is Missing and When It Runs Out", desc: "The chef photographs a delivery note and the receipt is waiting in stock. The system compares purchases with POS sales and predicts from occupancy when each ingredient runs out.", items: ["Receipt from a delivery-note photo", "Overview of what is missing", "Prediction of what runs out when"] },
      { tag: "Restaurant", title: "Table Service Analytics", desc: "From the POS the system reads which tables are busiest, how long guests wait for ordering and the bill, and how quickly a table is seated again.", items: ["Occupancy of each table", "Service speed", "Table turnover by time of day"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Hospitality feasibility review & process scoping", desc: "We map guest, reservation, shift, and inventory flows with concrete time and cost savings.", pill: "Part of the pilot" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot", desc: "Deploying guest reply drafts or delivery OCR directly at the front desk and kitchen.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full PMS/POS integration & training", desc: "Full connection to your PMS/POS with staff training and ongoing technical support.", pill: "Full support" },
    ],
    deliverables: [
      { title: "Operational process audit", desc: "Mapping guest flows, reservations, shifts, and stock intake with concrete metrics." },
      { title: "Time-saving estimate", desc: "A rough model from your volume of mail, inquiries and delivery notes." },
      { title: "Direct PMS & POS system integrations", desc: "Integrating AI agents with hotel PMS (HotelTime, Previo, Mews) and POS systems." },
      { title: "Live pilot in operations", desc: "Deployed directly alongside front-desk and restaurant staff." },
    ],
    faq: [
      { q: "Why not simply deploy an off-the-shelf chatbot from a no-code platform?", a: "An off-the-shelf chatbot can easily promise guests discounts or confirm rooms that are not available. Our assistant works from your live PMS data and hotel rules, presenting reply drafts for one-click staff approval. Nothing reaches a guest without approval, keeping communication 100% under your control." },
      { q: "Can the system handle wedding and corporate event inquiries?", a: "Yes. It reads headcount, date and wishes from the inquiry, checks a free hall and rooms and drafts a first proposal with menu and price. A person always confirms the final price and sends it." },
      { q: "Do we need to replace our current PMS or POS?", a: "Not at all. We build AI agents as a bridge directly on top of your existing hotel PMS and POS systems via standard APIs." },
      { q: "How does delivery note OCR work in practice?", a: "Staff simply snaps a photo of the paper delivery note on a phone. The OCR model extracts all line items and updates inventory within 5 seconds." },
      { q: "Is guest data compliant with GDPR?", a: "We process guest data in line with GDPR and it is never used to train public models. Zero data retention for cloud models is set up as agreed, or the system can run on-premise." },
    ],
  },
};

export const realestateContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Obor · Reality, development a stavby",
    title: "Reality, Development & Stavby",
    heroSub:
      "Od sledování katastru ČÚZK a prvního prověření parcel přes vytěžování výkazů výměr (RTS, KROS) a mobilní stavební deník až po rychlejší odpovědi zájemcům a správu smluv. Akvizice, stavbyvedoucí, kalkulanti i vedení pracují nad jedním systémem.",
    caseStudy: {
      kicker: "Případová studie · spouštíme u developera",
      title: "Od inzerátu po stavbu: katastr, záplavy, terén a stavby ve 3D v jednom systému",
      desc: "Systém pro investice a stavby, který běží v provozu u developera: najde příležitosti, ke každé ukáže katastr, záplavové území a terén, připraví inženýrské posouzení pro akviziční tým a rozpracované stavby ukáže ve 3D.",
      kpi: "RIZIKA PŘED KOUPÍ",
      kpiLabel: "Cíl: katastr, záplavy a terén v jednom přehledu, rozhoduje člověk",
      problem: "Katastr, insolvence, záplavové mapy a terén se dohledávají ručně v různých zdrojích a podstatná rizika se často ukážou až po koupi. Stav rozpracovaných staveb zná vedení jen z telefonátů a fotek v chatu.",
      solution: "Systém prověří nabídky a ISIR, stáhne list vlastnictví z ČÚZK a provede geo-prověrku technologií PhasQ. Z podkladů automaticky sestaví technické posouzení parcely a akviziční list pro finální rozhodnutí vašeho týmu. Rozpracované stavby vidí vedení ve 3D z fotek z mobilu.",
      tags: ["Katastr nemovitostí (ČÚZK)", "Geo-prověrka PhasQ", "Výkazy výměr RTS / KROS", "Stavba ve 3D z fotek"],
      ctaText: "Prohlédnout ukázku pro stavby & reality →",
      ctaUrl: "/case-studies/developer",
      demoText: "Spustit katastrální screening & 3D stavbu →",
      demoUrl: "/obory/realitni-makleri-stavebnictvi",
    },
    strip: [
      { k: "Akvizice & Katastr", pre: "Katastr, záplavové území a břemena nemovitosti v jednom přehledu → ", bold: "rizika dřív, než koupíte" },
      { k: "Výkazy výměr & Rozpočty", pre: "Extrakce položek a kontrola rozpočtů z PDF a Excelu (RTS, KROS) → ", bold: "kalkulace bez ručního přepisování" },
      { k: "Stavby ve 3D", pre: "Fotky z mobilu od lidí na stavbě se složí do 3D modelu → ", bold: "stav staveniště bez cesty na místo" },
    ],
    pillars: [
      { tag: "Akvizice a katastr", title: "První prověření parcel a vyhledávání příležitostí", desc: "Kontinuální monitoring ČÚZK, insolvencí a dražeb. Automatické generování akvizičního listu s rozpadem vlastnických podílů, břemen, parcelních hranic a cenových map.", items: ["Stažení LV a geometrických plánů z ČÚZK", "Záplavové území, reliéf a sklon terénu přes technologii PhasQ (partnerská firma)", "Inženýrské vyhodnocení vhodnosti ke stavbě a akviziční list pro váš tým"] },
      { tag: "Rozpočty a stavba", title: "Výkazy výměr, kontrola subdodavatelů a mobilní deník", desc: "AI parser srovná výkazy výměr a nabídky subdodavatelů (RTS, KROS, Excel), odhalí chybějící položky a stavbyvedoucí diktuje deník hlasem přímo na staveništi.", items: ["Automatická extrakce položek rozpočtu z PDF a Excelu", "Porovnání nabídkových cen subdodavatelů a odchylek", "Hlasový stavební deník a 3D model z fotek z mobilu či dronu"] },
      { tag: "Poptávky a prodej", title: "AI agent pro zpracování poptávek zájemců", desc: "RAG nad kartami projektů, ceníky a dostupností jednotek. Připraví odpovědi na běžné dotazy a makléřům předává poptávky s doplněnými údaji.", items: ["Odpovědi na dispozice, standardy a ceny", "Kvalifikace poptávky před předáním makléři", "Automatická synchronizace s firemním CRM"] },
      { tag: "Dokumentace a právo", title: "AI agent nad projektovou a smluvní dokumentací", desc: "Sémantické vyhledávání ve smlouvách o dílo, stavebních povoleních a kolaudačních rozhodnutích. Právní i technický tým rychleji najde potřebné klauzule.", items: ["Vyhledávání ve smlouvách a stavebních povoleních", "Technické listy jednotek a subdodávek na jednom místě", "Historie verzí, dodatků a schvalovacích protokolů"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti akvizic a stavebních procesů", desc: "Zmapujeme, kde vznikají prodlevy v kalkulacích, kde se ztrácí zájemci a kde stavební dokumentace žije jen v e-mailech.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení naostro na reálném projektu", desc: "Jeden modul (katastrální screening, rozpočtový parser nebo hlasový deník) nasazený do ostrého provozu pro váš tým.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Celofiremní integrace a napojení ERP", desc: "Rozšíření napříč projekty a stavbami. Veškerý kód, databáze i dokumentace přechází po zaplacení milníků do vašeho výhradního vlastnictví.", pill: "100% vlastnictví kódu" },
    ],
    deliverables: [
      { title: "Analýza vašeho provozu a toku dat", desc: "Detailní mapa procesů mezi akvizicí, kalkulacemi, stavbou a prodejem s identifikací úzkých hrdel." },
      { title: "Kalkulace úspory hodin a marže", desc: "Odhad úspory kalkulantů a zrychlení akvizic z vašich čísel." },
      { title: "Architektura technického řešení", desc: "Návrh napojení na ČÚZK, rozpočtový software (RTS/KROS) a vaše CRM s domluveným způsobem ochrany dat." },
      { title: "Start vývoje a dodávka pilotu", desc: "Spuštění vývoje podle schváleného harmonogramu s prvním použitelným výstupem do 14 pracovních dnů." },
    ],
    faq: [
      { q: "Proč na analýzu parcel nestačí běžné webové scrapování nebo obecné mapové nástroje?", a: "Katastr nemovitostí (ČÚZK) a územní plánování nejsou jednoduché tabulky, jde o komplexní vektorové polygony, ochranná pásma, věcná břemena a prostorové regulativy. Dlouhodobě se věnujeme geoinformatice a dálkovému průzkumu Země (DPZ). Stavíme specializované nástroje pro prostorová data napojené na WFS/WMS a RÚIAN, které zkombinují geometrii parcely s cenovými mapami a územním plánem bez ručního klikání." },
      { q: "Zvládnou nástroj ovládat stavbyvedoucí v terénu i makléři?", a: "Ano. Rozhraní navrhujeme pro mobilní telefony. Stačí namluvit hlasovou poznámku, nahrát fotku z telefonu nebo zadat parcelní číslo." },
      { q: "Na jaké rozpočtové a CRM programy se umíte napojit?", a: "Umíme se napojit na standardní rozpočtové formáty a exporty (RTS, KROS, Aspe i vlastní Excel matice). CRM a realitní systémy, například Realman, Salesforce nebo Pipedrive, napojujeme přes REST API a webhooky, pokud je systém nabízí. Konkrétní možnosti prověříme na konzultaci." },
      { q: "Jak chráníte citlivé akviziční plány a ceny nemovitostí?", a: "Nepoužíváme klientská data k trénování žádných veřejných modelů. Podle citlivosti běží systém ve vaší izolované infrastruktuře, nebo přes enterprise API s dohodnutým nulovým ukládáním (Zero Retention)." },
      { q: "Jak rychle můžeme systém nasadit na běžící projekt?", a: "Po 20minutové konzultaci nasadíme pilot za 25 000 Kč: analýzu potřeb i první funkční modul zvládneme do 14 pracovních dnů. Když pokračujete, celou částku odečteme z implementace." },
    ],
  },
  en: {
    eyebrow: "Sector · Real estate, development and construction",
    title: "Real Estate, Development & Construction",
    heroSub:
      "From cadastral scouting and parcel due diligence via CUZK to automated bill-of-quantities parsing (RTS, KROS), voice-driven site daily logs, instant buyer inquiry routing, and lease management. We unite acquisitions, quantity surveyors, site managers, and executive leadership into a single high-velocity data flow.",
    caseStudy: {
      kicker: "Case study · launching at a developer",
      title: "From Listing to Building Site: Cadastre, Flood Risk, Terrain and Sites in 3D in One System",
      desc: "A solution showcase for real estate and construction: it finds opportunities, shows the cadastre, flood zone and terrain of each, compiles an engineering assessment for the acquisition team, and shows ongoing builds in 3D.",
      kpi: "RISKS BEFORE PURCHASE",
      kpiLabel: "Target: cadastre, flood risk and terrain in one overview; a person decides",
      problem: "The cadastre, insolvencies, flood maps and terrain are checked by hand across different sources, and important risks often show up only after the purchase. Management knows ongoing builds only from phone calls and chat photos.",
      solution: "The system screens listings and ISIR, pulls the title deed from ČÚZK, and runs a geo-check with PhasQ technology. It compiles an engineering assessment and acquisition memo for your team's decision. Sites the developer owns are shown in 3D from phone photos.",
      tags: ["Czech Land Registry (CUZK)", "PhasQ geo-check", "Bill of Quantities (RTS/KROS)", "3D site digital twin"],
      ctaText: "See the developer solution →",
      ctaUrl: "/case-studies/developer?lang=en",
      demoText: "Launch Cadastral Due-Diligence & 3D Site Demo →",
      demoUrl: "/obory/realitni-makleri-stavebnictvi?lang=en",
    },
    strip: [
      { k: "Acquisitions & Cadastre", pre: "Cadastre, flood zone and terrain of a property in one overview → ", bold: "risks before you buy" },
      { k: "Bill of Quantities", pre: "Automated extraction and cross-checking of contractor estimates (RTS, KROS) → ", bold: "budgets without manual retyping" },
      { k: "Sites in 3D", pre: "Phone photos from the site are assembled into a 3D model → ", bold: "site status without a site visit" },
    ],
    pillars: [
      { tag: "Acquisitions & Land", title: "Cadastral Due-Diligence and Parcel Scouting", desc: "Automated monitoring of public auctions, insolvencies, and land registry records. Instant generation of acquisition memos with owner breakdowns, zoning constraints, and spatial price trends.", items: ["Automated Land Registry (CUZK) extract & GIS polygon retrieval", "Flood zone, terrain relief and slope via PhasQ technology (partner company)", "Engineering suitability assessment and acquisition memo for your team"] },
      { tag: "Estimates & Jobsite", title: "Bill of Quantities, Sub-Contractor Audits & Mobile Logs", desc: "AI parser cross-checks sub-contractor estimates (RTS, KROS, Excel), flags omissions and budget deviations, and site managers dictate logs by voice directly on site.", items: ["Itemized extraction from PDF and Excel budget sheets", "Side-by-side comparison of contractor bids and variance detection", "Hands-free voice site log with 3D model from ordinary phone photos or drones"] },
      { tag: "Inquiries & Sales", title: "AI Inbound Qualifier for Buyer Inquiries", desc: "RAG over project spec books, unit price sheets, and real-time inventory. Prepares answers to common questions and hands brokers inquiries with the details filled in.", items: ["Instant answers on layout, standards, and finishing options", "Lead qualification before broker handoff", "Two-way synchronization with existing CRM systems"] },
      { tag: "Legal & Engineering", title: "Semantic Search Across Permits & Contracts", desc: "Instant RAG querying over building permits, contractor master agreements, and technical data sheets. Legal and project teams retrieve clauses without delaying site engineers.", items: ["Semantic retrieval across permits, contracts, and addenda", "Unified repository of unit technical spec sheets", "Comprehensive version history and change audit trails"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Preliminary feasibility review & workflow scoping", desc: "We map where inquiries drop, where estimating bottlenecks arise, and where documentation lives only in personal mailboxes.", pill: "Part of the pilot" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot on a real project", desc: "One high-impact module (cadastral screening, estimate parser, or mobile site log) deployed into production for your team.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Scope-dependent", title: "Company-wide rollout & ERP integration", desc: "Expansion across ongoing projects. All code, databases, and architectural docs transfer 100% to your proprietary property upon milestone payment.", pill: "100% code ownership" },
    ],
    deliverables: [
      { title: "Operational workflow & data flow audit", desc: "Deep-dive mapping of handoffs between acquisitions, estimating, jobsite management, and sales." },
      { title: "Hours-saved and efficiency modeling", desc: "An estimate of time saved per estimating cycle from your numbers." },
      { title: "Technical architecture & security spec", desc: "Blueprint for connecting CUZK, estimating formats (RTS/KROS), and your CRM with the agreed data-protection setup." },
      { title: "Development kickoff & pilot deployment", desc: "Kickoff on agreed milestones with the first live operational module delivered within 14 business days." },
    ],
    faq: [
      { q: "Why isn't generic web scraping or standard mapping enough for land due diligence?", a: "The national land registry (CUZK) and municipal zoning plans are not simple spreadsheets. They are complex spatial polygons, utility easements, and regulatory overlays. We bring deep engineering expertise in geoinformatics and satellite remote sensing. We engineer spatial pipelines connected directly to WFS/WMS and RUIAN, intersecting parcel geometry with zoning and valuation data." },
      { q: "Can site foremen and sales brokers easily use the software?", a: "Yes. The UI is built specifically for mobile phones in high-pressure environments. Voice dictation, phone camera uploads, and 1-tap parcel searches." },
      { q: "Which estimating systems and CRMs can you integrate with?", a: "We can integrate with standard estimating exports and formats (RTS, KROS, Aspe, or custom Excel sheets). CRM and property platforms such as Realman, Salesforce, or Pipedrive connect via REST APIs and webhooks where available. We check the specifics during the consultation." },
      { q: "How are confidential land deals and pricing models secured?", a: "Your business secrets are never used to train external AI models. Depending on sensitivity, the system runs in your isolated environment or through enterprise APIs with agreed zero retention." },
      { q: "How fast can we roll out a pilot to an active construction site?", a: "After a 20-minute consultation we run a 25,000 CZK pilot: the needs analysis and the first working module within 14 business days. If you continue, the full amount is credited to the implementation." },
    ],
  },
};

export const ecommerceContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "Obor · E-commerce a logistika",
    title: "E-commerce & Logistika",
    heroSub:
      "Zmapujeme vaše objednávkové a skladové toky a nasadíme AI agenty přímo nad váš e-shop a účetní ERP: automatizovaná správa produktového katalogu z feedů, příprava faktur, párování plateb z banky a samoobslužné vratky pro zákazníky. Jako navazující krok můžeme navrhnout chytrou expedici a wave picking.",
    caseStudy: {
      kicker: "Spuštěno · výsledky po sezóně",
      title: "Systém pro e-shop: zpracování katalogu, fakturace, párování plateb a portál vratek",
      desc: "Příprava na sezónní špičky: čištění produktových fotek i textů z dodavatelských feedů, příprava faktur, párování plateb z banky a samoobslužný portál vratek. Navazující návrh: optimalizace expedice přes Balíkobot.",
      kpi: "VRATKA KE SCHVÁLENÍ",
      kpiLabel: "Cíl: vratka zkontrolovaná a dobropis připravený ke schválení",
      problem: "Při sezónních špičkách týmy nestíhají ruční nahazování stovek položek z dodavatelských ceníků, párování plateb z banky a zdlouhavé vyřizování e-mailů s vratkami a dobropisy.",
      solution: "AI automatizuje přepis a úpravu katalogu z feedů, páruje platby s účetním ERP a poskytuje zákazníkům samoobslužný portál vratek. Pro balírnu můžeme navrhnout zrychlení expedice.",
      tags: ["Zpracování katalogu", "E-Commerce platforma", "Párování plateb", "Samoobslužné vratky", "Účetní ERP sync"],
      ctaText: "Prozkoumat ukázku pro e-shop →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Spustit 2D demo expedice →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D digitální dvojče skladu (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Katalog & Fotky", pre: "Zpracování dodavatelských feedů a fotek do e-shopu → ", bold: "katalog připravený bez ručního klikání" },
      { k: "Fakturace & Platby", pre: "Párování plateb z banky a vystavování dokladů → ", bold: "méně ručního párování" },
      { k: "Vratky & Podpora", pre: "Samoobslužný portál vratek a zákaznické dotazy → ", bold: "rychlé vyřízení vratek a dobropisů" },
    ],
    pillars: [
      { tag: "Katalog & Produkty", title: "Automatizovaná katalogová pipeline a čištění dat", desc: "AI agent zpracuje dodavatelské feedy, vyčistí produktové fotografie a sjednotí parametry zboží přímo do vašeho e-shopu bez ručního přepisování.", items: ["Zpracování dodavatelských dat a ceníků z XML/CSV feedů", "Automatická úprava a vyčištění produktových fotografií", "Sjednocení parametrů a popisů zboží pro SEO"] },
      { tag: "Fakturace & Platby", title: "Fakturace a párování plateb v ERP", desc: "Automatické párování bankovních pohybů a platebních bran (Stripe, Comgate) s vystavenými fakturami v účetním ERP. Nespárované položky jsou hned vidět.", items: ["Párování plateb k fakturám v ERP, výjimky kontroluje člověk", "Automatické vystavování dokladů a daňových přehledů", "Webhook napojení na e-shopové platformy a bankovní API"] },
      { tag: "Vratky & Expedice", title: "Samoobslužný portál vratek a návrh expedice", desc: "Zákazník nahlásí vratku online, systém vystaví vratkový štítek a připraví dobropis ke schválení. Pro balírnu a sklad můžeme navrhnout chytrý wave picking.", items: ["Samoobslužný webový formulář pro rychlé hlášení vratek", "Automatická příprava podkladů pro dobropisy", "Návrh zkrácení pochůzkových tras ve skladu"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti katalogu a procesů", desc: "Zmapujeme, kde v katalogu, fakturaci nebo vratkách vznikají největší manuální zdržení.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na vybraném procesu", desc: "Katalogový parser, párování plateb nebo portál vratek nasazený na reálná data e-shopu.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Plné napojení na ERP a dopravce", desc: "Kompletní propojení e-shopu, skladu, účetnictví a dopravců s technickou podporou.", pill: "Plná integrace" },
    ],
    deliverables: [
      { title: "Analýza toku objednávek a vratkových procesů", desc: "Zmapování procesů od nákupu po doručení a odhad úspor na rutinní administrativě." },
      { title: "Odhad úspory času na fakturaci a vratkách", desc: "Orientační model z počtu vašich objednávek a položek v katalogu." },
      { title: "Integrace na e-shop platformu a účetní ERP", desc: "API napojení na e-shopovou platformu, banky i účetní ERP." },
      { title: "Spuštění ostrého pilota v provozu", desc: "Nasazení vybraného modulu bez zásahu do běžného prodeje." },
    ],
    faq: [
      { q: "Musíme měnit náš e-shop nebo platformu?", a: "Ne. Naše integrační agenty stavíme přímo nad vaší stávající e-shopovou platformou nebo vlastním e-shopem přes standardní webhooks a API." },
      { q: "Jak se napojujete na dopravce a Balíkobot?", a: "Pro klienty připravujeme integrace přes přímá API dopravců nebo Balíkobot middleware, což umožňuje tisk štítků bez ručního přepisování dat." },
      { q: "Zvládne systém vánoční špičky a Black Friday?", a: "Na špičky architekturu dimenzujeme podle vašich objemů a zátěž otestujeme ještě před sezónou." },
      { q: "Jak dlouho trvá nasazení do běžícího provozu?", a: "Po 20minutové konzultaci nasadíme pilot za 25 000 Kč: analýzu potřeb i funkční automatizaci vybraného procesu do 14 pracovních dnů, bez zásahu do běžného provozu. Když pokračujete, celou částku odečteme z implementace." },
    ],
  },
  en: {
    eyebrow: "Sector · E-commerce and logistics",
    title: "E-Commerce & Logistics",
    heroSub:
      "We analyze your order and catalog workflows, deploying assistive AI agents directly over your e-commerce store and accounting ERP: automated product catalog enrichment, zero-touch invoicing, bank payment matching, and self-service customer returns. As an architectural blueprint, we also design intelligent warehouse wave picking.",
    caseStudy: {
      kicker: "Live · waiting for post-season data",
      title: "Operating System for E-Commerce: Catalog AI Pipeline, Zero-Touch Invoicing, Payment Sync & Returns Portal",
      desc: "Peak season preparation for retail operations: automated catalog ingestion from supplier feeds, studio photo enhancement, zero-touch bank reconciliation, and self-service returns. Architectural blueprint: courier wave picking via Balíkobot.",
      kpi: "RETURN FOR APPROVAL",
      kpiLabel: "Target: return checked and credit note ready for approval",
      problem: "During seasonal peaks, store teams struggle to keep pace with manual entry of supplier price feeds, manual bank matching, and endless customer emails regarding returns and credit notes.",
      solution: "AI pipeline automates catalog data extraction from supplier feeds, reconciles bank payments with ERP, and delivers an intuitive self-service portal for returns. For warehouses, we design high-velocity dispatch blueprints.",
      tags: ["Catalog Pipeline", "E-Commerce Platform", "Payment Reconciliation", "Self-Service Returns", "Accounting ERP Sync"],
      ctaText: "Explore E-Commerce Showcase →",
      ctaUrl: "/case-studies/ecommerce?lang=en",
      demoText: "Launch 2D Dispatch Cockpit →",
      demoUrl: "/demo/ecommerce?lang=en",
      demo3dText: "3D Warehouse Twin (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    strip: [
      { k: "Catalog & Data", pre: "Supplier feed intake and automated product photo cleanup → ", bold: "catalog ready without manual data entry" },
      { k: "Invoicing & Payments", pre: "Automated payment matching from banks and gateways → ", bold: "less manual matching" },
      { k: "Returns & Support", pre: "Self-service returns intake and 24/7 delivery support → ", bold: "fast return intake and credit notes" },
    ],
    pillars: [
      { tag: "Catalog & Products", title: "Automated Catalog Pipeline & Data Cleansing", desc: "AI agent ingests supplier feeds (XML/CSV), enhances product photography, and normalizes specifications directly into your e-commerce catalog without manual entry.", items: ["Automated feed ingestion from supplier XML/CSV", "Product photography cleanup and background removal", "SEO-optimized attribute normalization"] },
      { tag: "Invoicing & Payments", title: "Invoicing & Bank Reconciliation in ERP", desc: "Automated matching of bank statement entries and payment gateways (Stripe, Comgate) against issued invoices in accounting ERP with instant unmapped alerts.", items: ["High-accuracy invoice-to-payment matching (HITL exception handling)", "Automated invoicing and tax reporting drafts", "Native webhooks for e-commerce platforms and banks"] },
      { tag: "Returns & Dispatch", title: "Self-Service Returns Portal & Dispatch Blueprint", desc: "Customers lodge return requests online; the system generates return labels and prepares credit notes for staff sign-off. For the warehouse, we provide an architectural blueprint for wave picking.", items: ["Self-service web form for customer returns and exchanges", "Automated credit memo drafts for staff approval (HITL)", "Architectural blueprint for optimized warehouse pick paths"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Order-to-fulfillment feasibility review", desc: "We map bottlenecks across catalog intake, invoicing, and return workflows.", pill: "Part of the pilot" },
      { phase: "PHASE 02", time: "14 business days", title: "Live operational pilot", desc: "Deploying catalog parsing, payment matching, or return portal directly on live store data.", pill: "Working pilot" },
      { phase: "PHASE 03", time: "Ongoing", title: "Full ERP, WMS & carrier integration", desc: "End-to-end integration across e-commerce, ERP, and courier logistics.", pill: "Full integration" },
    ],
    deliverables: [
      { title: "Order-to-dispatch process analysis", desc: "Mapping workflows from cart to doorstep with concrete fulfillment metrics." },
      { title: "Time-saving estimate for invoicing and returns", desc: "A rough model from your order volume and return rates." },
      { title: "Direct integrations with e-commerce platforms, ERP, and carriers", desc: "Native API sync with store platforms, Balíkobot, and carrier APIs." },
      { title: "Live pilot with zero downtime", desc: "Deployed into your warehouse with zero interruption to ongoing shipments." },
    ],
    faq: [
      { q: "Do we need to switch e-commerce platforms?", a: "No. We integrate directly on top of your existing e-commerce platform or custom store via webhooks and standard APIs." },
      { q: "How do you connect to shipping couriers?", a: "We build direct integrations via carrier APIs or Balíkobot middleware, enabling instant label printing without manual data entry." },
      { q: "Can the system handle holiday peak volumes?", a: "We size the architecture for your volumes and load-test it before the season." },
      { q: "How quickly can this be deployed to a live warehouse?", a: "After a 20-minute consultation we run a 25,000 CZK pilot: the needs analysis and the first automation within 14 business days, with no operational downtime. If you continue, the full amount is credited to the implementation." },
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
