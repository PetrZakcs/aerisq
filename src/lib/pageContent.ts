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
    eyebrow: "ODVĚTVÍ · STROJÍRENSTVÍ & VÝROBA",
    title: "Strojírenství & Výroba",
    heroSub:
      "Zmapujeme, jak dnes technologové zpracovávají poptávky, výkresy a kusovníky (BOM), a nasadíme AI přímo do toho provozu s napojením na váš stávající ERP software. Po předání pilotu můžete pokračovat v rozvoji nebo sjednat servisní podporu (SLA).",
    caseStudy: {
      kicker: "KONCEPTUÁLNÍ NÁVRH (NENÍ PILOT) · STROJÍRENSTVÍ",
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
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti a scoping výkresů", desc: "Zmapujeme, kde v přípravě výroby reálně mizí čas — v ručním přepisu poptávek, dohledávání norem nebo v chybách v kusovnících.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení na reálných datech", desc: "Nasazení parseru poptávek nebo AI asistenta na reálné zakázky — technolog dostane funkční nástroj přímo do svého workflow.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Napojení na ERP a zaškolení týmu", desc: "Plná integrace s vaším stávajícím ERP systémem, předání dokumentace a zaškolení technologů i nákupčích.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Analýzu zpracování poptávek a výkresů", desc: "Zmapované, kde dnes vznikají prostoje a chyby při ručním přepisu." },
      { title: "Vyhodnocení a odhad úspory hodin", desc: "Odhad z dat vašich kalkulantů a technologů." },
      { title: "Návrh technického řešení", desc: "Architektura parseru poptávek a kusovníků napojeného na váš ERP." },
      { title: "Start vývoje podle schváleného návrhu", desc: "Pilotní nasazení u vybraných kalkulantů pak jde podle harmonogramu z návrhu." },
    ],
    faq: [
      { q: "Proč na čtení technických výkresů nestačí běžné ChatGPT nebo komerční OCR?", a: "Výrobní výkres není běžný dokument — obsahuje geometrické tolerance, drsnosti povrchu (Ra), ISO lícování a otočené kóty. Běžné modely pletou textové popisky a halucinují čísla. Proto kombinujeme specializované OCR s asistivním rozhraním: vytěžená data z výkresu i předkalkulaci normohodin předvyplní do schvalovacího panelu, kde technolog hodnoty na jeden klik zkontroluje nebo upraví. Do ERP ani do výroby tak neprojde žádná nekontrolovaná hodnota." },
      { q: "Musíme mít vlastní IT oddělení?", a: "Ne. Většina strojírenských firem interní IT programátory nemá — stavíme nástroje tak, aby je snadno ovládal technolog, kalkulant nebo vedoucí výroby." },
      { q: "Co když používáme starší nebo specifický ERP systém?", a: "To je naprosto standardní. Napojujeme se na váš stávající systém přes standardní API, SQL databázi nebo importní rozhraní — nemusíte nic měnit ani migrovat." },
      { q: "Jak je chráněno naše výrobní know-how a výkresy?", a: "Výkresy a výrobní postupy podléhají přísnému NDA. Data nikdy neslouží k trénování externích modelů. V závislosti na vašich bezpečnostních směrnicích běží vytěžování přes šifrovaná enterprise API s dohodnutým nulovým ukládáním (Zero Data Retention) nebo plně on-premise na vašem vlastním železe bez přístupu k internetu." },
      { q: "Nahradí AI našeho technologa?", a: "Rozhodně ne. AI technologovi jen ušetří mechanické přepisování rozměrů a položek do tabulky. Stanovení postupu, řezných podmínek a finální ceny zůstává plně v rukou odborníka." },
    ],
  },
  en: {
    eyebrow: "SECTOR · MACHINING & MANUFACTURING",
    title: "Machining & Manufacturing",
    heroSub:
      "We map how your engineers actually process RFQs, drawings, and BOMs today, then deploy AI directly into that workflow, wired into your enterprise ERP. After the pilot handover you can continue development or agree an optional support contract (SLA).",
    caseStudy: {
      kicker: "DESIGN PROPOSAL (NOT A PILOT) · MANUFACTURING",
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
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review & drawing intake scoping", desc: "Not a generic 'digitalization' report. We map where your engineers actually lose time — manual data entry, searching standards, or BOM errors.", pill: "Part of the pilot" },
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
      { q: "Do we need our own internal IT team?", a: "No. Most manufacturing firms have no internal software team. We build tools meant for process engineers, estimators, and plant managers." },
      { q: "What if we use a legacy or custom ERP system?", a: "That is completely standard. We integrate with your existing setup via APIs, database views, or file exports — no migrations required." },
      { q: "How is our manufacturing IP and CAD data protected?", a: "Drawings and processes fall under an NDA and are never used to train public models. Depending on your security policy, extraction runs either through encrypted enterprise APIs with agreed zero data retention, or fully on-premise on your own hardware with no internet access." },
      { q: "Does this replace our quoting engineer?", a: "No. It simply removes tedious manual copy-pasting of dimensions and quantities, freeing your engineer to focus on machining strategy and accurate pricing." },
    ],
  },
};

export const offeringEnterpriseContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Modernizace technického dluhu, orchestrace komplexních API a infrastruktura škálovatelná do cloudu i privátních serverů. Pracujeme přímo uvnitř vašeho stávajícího stacku, se zabezpečenou architekturou a volitelnou servisní smlouvou (SLA) po předání.",
    metrics: [
      { val: "Dle smlouvy", lbl: "Reakční doba v SLA", sub: "Sjednáme ji podle toho, jak kritický je váš systém" },
      { val: "Podle rozsahu", lbl: "Na 1 refaktorovaný modul", sub: "Odhad dostanete po posouzení, postupujeme po částech za provozu" },
      { val: "Vyšší výkon", lbl: "Optimalizace propustnosti API", sub: "Optimalizace databázových indexů, cachování Redis a asynchronních front" },
      { val: "Bezpečně", lbl: "Plynulý přechod", sub: "Postupné přepínání provozu, aby se riziko výpadku co nejvíc snížilo" },
    ],
    strip: [
      { k: "Dostupnost & SLA", pre: "Produkční stabilita a monitoring → ", bold: "Reakční doba podle smlouvy" },
      { k: "Propustnost systému", pre: "Zpracování dávek a webhooků → ", bold: "Dimenzováno na vaši zátěž" },
      { k: "Optimalizace cloudu", pre: "Efektivnější instance a dotazy → ", bold: "Možná úspora provozních nákladů" },
    ],
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & RETAIL",
      title: "Systém pro e-shop: Katalogová AI pipeline, fakturace a expedice",
      desc: "Ukázka: automatické zalistování z feedů, úprava fotek, fakturace s bankovním API a vratkový portál. Navazující návrh: skladový wave picking a expedice přes Balíkobot.",
      kpi: "ASISTIVNÍ PROVOZ",
      kpiLabel: "Cíl: úspora času operátorů na expedici a katalogu",
      problem: "Dodavatelská data se ručně přepisují do e-shopu, fotky se dlouho upravují, faktury i platby se dohledávají ručně a na skladě vázne expedice.",
      solution: "Automatizační pipeline pro katalog, fakturaci a samoobslužné vratky, doplněná o navazující návrh pro přímé napojení na Balíkobot a dopravce (DPD, Zásilkovna, GLS).",
      tags: ["Katalogová AI Pipeline", "Fakturační & Bankovní Sync", "Portál Vratek", "Blueprint Balíkobot", "Human-in-the-Loop"],
      ctaText: "Prozkoumat ukázku →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Spustit interaktivní ukázku →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D digitální dvojče skladu →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    pillars: [
      { tag: "Tech Dluh", title: "Inkrementální refaktoring technického dluhu", desc: "Postupná migrace starších modulů bez riskantního přepisování od nuly.", items: ["Izolace kritických byznys domén pomocí strangler patternu", "Pokrytí integračními testy před každou úpravou", "Snížení paměťových nároků a eliminace pomalých dotazů v SQL"] },
      { tag: "API Orchestrace", title: "Orchestrace komplexních API a toků dat", desc: "Propojení interních i externích systémů (ERP, WMS, bankovní brány) s vysokou propustností a automatickou retry logikou.", items: ["Zpracování chyb a idempotence u všech transakcí", "Dead-letter queues pro záchranu selhaných webhooků", "Distribuované trasování a sledování latence integračních bodů"] },
      { tag: "Infrastruktura", title: "Cloudová a on-premise infrastruktura s auto-scalingem", desc: "Infrastruktura dimenzovaná na dynamickou zátěž s automatickým škálováním a efektivním využitím zdrojů.", items: ["Automatické škálování podle reálného vytížení CPU a paměti", "Zabezpečená síťová architektura a šifrování mezi službami", "Integrovaný dohled a reakční doba sjednaná v SLA"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti, stávajícího stacku a rizik", desc: "Zmapujeme technický dluh, bezpečnostní zranitelnosti a databázová úzká hrdla. Předložíme prioritizovaný plán s milníky a návrhem SLA.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "Podle rozsahu", title: "Postupný refaktoring nejvíce kritického modulu", desc: "Inkrementální nasazení optimalizované komponenty za provozu s canary přepínáním provozu a srovnáním latence v reálném čase.", pill: "Postupný refaktoring" },
      { phase: "FÁZE 03", time: "Průběžně", title: "Dlouhodobá správa, monitoring a SLA", desc: "Nastavení spolehlivého dohledu, metriky P95 a P99 latence, postupné předávání znalostí internímu technickému týmu.", pill: "Volitelné SLA" },
    ],
    deliverables: [
      { title: "Prioritizovaný audit technického dluhu a rizik", desc: "Konkrétní soupis úzkých hrdel s odhadem pracnosti a dopadem na stabilitu." },
      { title: "Refaktorovaný produkční modul s vysokou dostupností", desc: "Optimalizovaný kód s automatickými testy a postupným nasazením." },
      { title: "Observability stack (Prometheus, Grafana, OpenTelemetry)", desc: "Detailní metriky latence, chybovosti a propustnosti v reálném čase." },
      { title: "Technická dokumentace, runbooky a postupy obnovy", desc: "Podrobné postupy řešení incidentů a disaster recovery plány." },
    ],
    faq: [
      { q: "Náš systém je starý a původní autoři ve firmě nejsou — vadí to?", a: "Ne, to je u starších systémů běžná výchozí situace. Součástí úvodního posouzení je reverse-engineering chování kódu na základě databázových schémat, systémových logů a integračních bodů." },
      { q: "Jak snižujete riziko, že refaktoring rozbije běžící produkci?", a: "Používáme strangler fig pattern a blue/green deploymenty. Každá nová komponenta je nejprve testována stínovým provozem (shadow traffic) se srovnáváním výstupů 1:1, a teprve poté se na ni postupně přepíná reálný provoz (canary 5 % → 25 % → 100 %)." },
      { q: "Jaké SLA nabízíte u kritických systémů?", a: "Servisní podmínky a reakční doby sjednáváme v samostatné smlouvě o podpoře podle toho, jak je váš systém kritický. Součástí může být průběžný monitoring a pravidelné bezpečnostní aktualizace." },
      { q: "Pomůžete nám i se snížením cloudových nákladů na AWS/Azure?", a: "Ano. Optimalizací neefektivních SQL dotazů, odstraněním zbytečně naddimenzovaných instancí a přechodem na efektivnější kontejnerový běh lze snížit měsíční fakturu za cloud. Kolik, ukáže až posouzení." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ENTERPRISE SOFTWARE",
    title: "Enterprise Software",
    heroSub:
      "Legacy tech-debt refactoring, complex API orchestration, and resilient infrastructure. We work directly inside your existing stack, with secured architecture and an optional support agreement (SLA) after handover.",
    metrics: [
      { val: "By contract", lbl: "SLA Response Time", sub: "Agreed according to how critical your system is" },
      { val: "Scope-based", lbl: "Per Refactored Module", sub: "You get an estimate after the review; we work in parts while you keep running" },
      { val: "High Perf", lbl: "API Throughput Tuning", sub: "Database index tuning, Redis caching, and asynchronous event queues" },
      { val: "Resilient", lbl: "Smooth Migration", sub: "Gradual traffic shifting to minimize the risk of downtime" },
    ],
    strip: [
      { k: "Uptime & SLA", pre: "Production stability and monitoring → ", bold: "Response time by contract" },
      { k: "System Throughput", pre: "Batch and webhook processing → ", bold: "Sized for your load" },
      { k: "Cloud Optimization", pre: "Right-sizing instances and queries → ", bold: "Possible cloud cost savings" },
    ],
    caseStudy: {
      kicker: "SOLUTION SHOWCASE · E-COMMERCE & RETAIL",
      title: "E-Commerce Operations: Catalog AI Pipeline, Invoicing & Dispatch Blueprint",
      desc: "Showcase: automated catalog ingestion from supplier feeds, photo retouching, ERP invoicing, and self-service returns. Follow-on design: courier dispatch via Balíkobot and wave picking.",
      kpi: "ASSISTIVE OPS",
      kpiLabel: "Target: operations time saved on catalog onboarding and dispatch",
      problem: "Supplier data is keyed into the e-shop by hand, photos take hours to clip out, and invoicing requires manual payment matching.",
      solution: "Automation for catalog, invoicing, and returns with human verification, paired with a follow-on design for warehouse wave picking and Balíkobot carrier printing.",
      tags: ["Catalog AI Pipeline", "Invoicing & Bank Sync", "Return Portal", "Balíkobot Blueprint", "Human-in-the-Loop"],
      ctaText: "Explore Showcase →",
      ctaUrl: "/case-studies/ecommerce",
      demoText: "Launch Interactive Demo →",
      demoUrl: "/demo/ecommerce",
      demo3dText: "3D Warehouse Twin →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    pillars: [
      { tag: "Tech Debt", title: "Incremental legacy tech-debt refactoring", desc: "Modular migration of legacy monoliths without risky big-bang rewrites.", items: ["Domain isolation using the strangler fig architectural pattern", "Integration test coverage before touching critical code", "Memory footprint reduction and elimination of slow database queries"] },
      { tag: "API Orchestration", title: "Complex API orchestration & resilient data pipelines", desc: "Connecting enterprise systems (ERP, WMS, payment gateways) with high concurrency and built-in retry logic.", items: ["Idempotent handlers and transactional outbox pattern", "Dead-letter queues rescuing dropped webhooks", "Distributed tracing pinpointing latency spikes"] },
      { tag: "Infrastructure", title: "Cloud & on-premise infrastructure with auto-scaling", desc: "Infrastructure engineered for dynamic loads with auto-scaling on demand while reducing idle cloud costs.", items: ["Horizontal pod auto-scaling based on CPU, RAM, and queue depth", "Secured network architecture and encryption between services", "Integrated observability and alerting with response times agreed in the SLA"] },
    ],
    process: [
      { phase: "PHASE 01", time: "1–3 business days", title: "Feasibility review, stack audit, and bottleneck profiling", desc: "We map tech debt, security vulnerabilities, and database locks. We deliver a prioritized roadmap with milestones and an SLA proposal.", pill: "Part of the pilot" },
      { phase: "PHASE 02", time: "Scope-based", title: "Incremental refactoring of highest-risk module", desc: "Live deployment of the modernized component using canary releases (5% → 25% → 100%) and real-time latency verification.", pill: "Incremental Refactor" },
      { phase: "PHASE 03", time: "Ongoing", title: "Continuous monitoring, SLA support, and internal handover", desc: "Setting up observability dashboards, P95/P99 latency tracking, and training your internal technical personnel.", pill: "Optional SLA" },
    ],
    deliverables: [
      { title: "Prioritized tech-debt and security vulnerability audit", desc: "Actionable inventory of bottlenecks with exact effort estimates and stability impact." },
      { title: "Refactored high-availability production module", desc: "Optimized codebase with an automated test suite and gradual deployment." },
      { title: "Full observability stack (Prometheus, Grafana, OpenTelemetry)", desc: "Real-time visibility into latency, error rates, database connections, and throughput." },
      { title: "Runbooks, architecture specifications, and disaster recovery plans", desc: "Clear step-by-step procedures ensuring team autonomy in incident management." },
    ],
    faq: [
      { q: "Our system is very old and the original developers are gone — is that a problem?", a: "No, that is the standard reality in legacy organizations. Our preliminary feasibility audit uses reverse-engineering from database schemas, server logs, and API interfaces to reconstruct exact behavior." },
      { q: "How do you reduce the risk of refactoring breaking live operations?", a: "We employ the strangler fig pattern and blue/green deployments. New services run in shadow mode first, validating 1:1 parity with legacy outputs before receiving any live user traffic." },
      { q: "What SLA do you offer for critical systems?", a: "Support terms and response times are agreed in a dedicated support contract, based on how critical your system is. It can include monitoring and regular maintenance." },
      { q: "Can you help reduce our monthly cloud bill on AWS or Azure?", a: "Yes. By optimizing inefficient queries, eliminating oversized virtual machines, and adopting containerized orchestration, monthly cloud costs can come down. The review shows by how much." },
    ],
  },
};

export const offeringTrainingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "EXEKUTIVNÍ VZDĚLÁVÁNÍ · STRATEGIE, BEZPEČNOST & PRAKTICKÉ WORKSHOPY",
    title: "AI strategie & praktické workshopy pro vedení firem bez marketingové vaty",
    heroSub:
      "Jak oddělit reálnou návratnost od vyhozených peněz za obecné ChatGPT kurzy. Během půldenního workshopu srozumitelně rozebereme tvrdou ekonomiku AI, bezpečnost firemních dat a přímo na místě společně postavíme funkční prototyp nad vašimi reálnými daty. 100 % ceny workshopu se v plné výši odečítá z následné implementace.",
    metrics: [
      { val: "4 hodiny", lbl: "K funkčnímu prototypu", sub: "Přímo na workshopu postavíme funkční nástroj nad vašimi tabulkami či výkresy" },
      { val: "100 %", lbl: "Záruka kreditu na vývoj", sub: "Celá cena workshopu se v plné výši odečte z navazujícího 14denního pilotu" },
      { val: "Lokálně", lbl: "Privátní běh modelů", sub: "Ukázka lokálních open modelů (Llama / DeepSeek), kdy data neodcházejí na internet" },
      { val: "Inženýři", lbl: "Praktici, ne teoretici", sub: "Přednáší inženýři, kteří AI systémy denně staví a integrují do podnikového ERP" },
    ],
    strip: [
      { k: "Žádné obecné kurzy", pre: "Žádné generické povídání o ChatGPT → ", bold: "práce s vašimi tabulkami, výkresy a ERP daty" },
      { k: "100% záruka kreditu", pre: "Cena workshopu se celá odečítá → ", bold: "z následného 14denního pilotu a implementace" },
      { k: "NDA předem", pre: "Podpis mlčenlivosti předem → ", bold: "smluvní ochrana vašeho obchodního know-how" },
    ],
    caseStudy: {
      kicker: "UKÁZKOVÝ SCÉNÁŘ WORKSHOPU · VÝROBNÍ A STROJÍRENSKÁ FIRMA",
      title: "Co můžeme postavit za 4 hodiny: od PDF výkresů k prvnímu prototypu AI kalkulátoru",
      desc: "Takhle může vypadat workshop s vedením a technology výrobní firmy: vezmeme 30–50 vašich poptávek z minulých měsíců a přímo na místě nastavíme model, který z výkresů vytáhne geometrii, toleranční třídy i materiál a připraví podklad pro kalkulaci v ERP.",
      kpi: "4 hodiny",
      kpiLabel: "CÍL: OD ZADÁNÍ K PRVNÍMU PROTOTYPU",
      problem: "Typická situace: technolog ručně přepisuje rozměry a tolerance z každého výkresu do Excelu a zákazník na nabídku čeká několik dní. Kolik času to stojí právě vás, spočítáme na workshopu z vašich poptávek.",
      solution: "Cíl workshopu: funkční prototyp, který z PDF výkresu připraví strukturovaná data pro kalkulační modul ERP. Přesnost ověříme přímo na vašem vzorku a výsledek je podklad pro rozhodnutí o 14denním pilotu.",
      tags: [
        "Praktičtí AI inženýři",
        "Lokální modely (Llama / DeepSeek)",
        "100% kredit na pilot",
        "Podpis NDA předem",
      ],
      ctaText: "Domluvit termín workshopu pro vaši firmu →",
      ctaUrl: "#audit",
    },
    pillars: [
      {
        tag: "Formát 01 · 60–90 minut",
        title: "Exekutivní Keynote pro Board & C-Level Management",
        desc: "Strategická přednáška pro představenstva, valné hromady a offsite porady vedení. Žádné teoretické definice, ale tvrdá data o ekonomice AI a praktická rozhodovací matice pro investice.",
        items: [
          "Ekonomika AI: Náklady na cloudové API vs. vlastní GPU cluster v privátním racku",
          "Kde AI v českém průmyslu a službách prokazatelně šetří miliony a kde firmy pálí rozpočty",
          "Bezpečnost, regulace AI Act a prevence úniku obchodního tajemství do cloudu",
          "Strategická prioritizační mapa: Do čeho investovat teď a co naopak ignorovat",
        ],
      },
      {
        tag: "Formát 02 · Půlden (4–5 h)",
        title: "Interaktivní Discovery & Prototyping Workshop",
        desc: "Nejžádanější formát. Intenzivní půldenní sprint s vedením a klíčovými lidmi z provozu (obchod, dispečink, technologie). Zmapujeme úzká hrdla a přímo na místě postavíme funkční prototyp nad vašimi daty.",
        items: [
          "Audit a bodové ocenění procesů s nejvyšším potenciálem okamžité úspory",
          "Živá stavba 1 funkčního AI prototypu přímo nad vašimi tabulkami, smlouvami či výkresy",
          "Ověření přesnosti na reálném vzorku 30–50 historických případů",
          "100 % ceny workshopu se v plné výši odečítá z následného vývoje a 14denního pilotu",
        ],
      },
      {
        tag: "Formát 03 · Půlden",
        title: "Bezpečnost firemních dat, lokální GPU modely & AI Governance",
        desc: "Technický a právní workshop pro IT ředitele, bezpečnostní manažery a compliance. Ukazujeme, jak provozovat otevřené modely (Llama, DeepSeek) uvnitř vlastní sítě bez odchozího internetu.",
        items: [
          "Architektura air-gapped nasazení: Hardware, propustnost a lokální embeddingy",
          "Zero Data Retention: jak nastavit poskytovatele, aby vaše data neukládali",
          "Praktický soulad s GDPR, firemními bezpečnostními audity a novým evropským AI Actem",
          "Kalkulace TCO: Nákup serveru vs. privátní cloudový hosting v certifikovaném DC v ČR",
        ],
      },
      {
        tag: "Formát 04 · Celý den + 30 dní",
        title: "Role-based trénink týmů, interní playbooky & AI šampioni",
        desc: "Praktická výuka pro provozní týmy, obchodníky, technology a backoffice v malých skupinách (6–10 lidí). Naučíme lidi nástroje efektivně používat v denní rutině s 30denní podporou.",
        items: [
          "Praktická cvičení přímo na konkrétních týdenních agendách vašeho týmu",
          "Vytvoření interních firemních playbooků a prověřených promptovacích knihoven",
          "Vyškolení interních AI šampionů, kteří ponesou adopci dál ve firmě",
          "30 dní prioritní expertní podpory s týdenními konzultačními cally",
        ],
      },
    ],
    process: [
      { phase: "FÁZE 01", time: "Den 1–2", title: "Úvodní sladění a příprava anonymizovaných vzorků", desc: "Krátký 20minutový hovor s vedením k vyjasnění strategických cílů a oboustranný podpis NDA. Vybereme konkrétní proces a připravíme anonymizovaná data pro workshop.", pill: "Příprava na míru" },
      { phase: "FÁZE 02", time: "Půlden / Den", title: "Živá realizace přednášky a stavba prototypu", desc: "Inspirativní exekutivní blok následovaný intenzivní hands-on prací v malých skupinách. Přímo na místě stavíme první funkční řešení.", pill: "Živá realizace" },
      { phase: "FÁZE 03", time: "30 kalendářních dnů", title: "Vyhodnocení, předání playbooků a kredit na vývoj", desc: "Předání kompletní dokumentace a playbooků. 100 % ceny workshopu vám odečteme jako kredit, pokud se rozhodnete pokračovat do 14denního pilotu.", pill: "100% kredit" },
    ],
    deliverables: [
      { title: "Exekutivní prezentace a strategická mapa příležitostí", desc: "Kompletní podklady pro představenstvo včetně vyčíslené prioritizační matice návratnosti." },
      { title: "Živý funkční prototyp otestovaný na vašich reálných datech", desc: "První hotový AI nástroj postavený během workshopu pro okamžité ověření proveditelnosti." },
      { title: "Interní firemní playbooky a prověřené promptovací knihovny", desc: "Katalog praktických návodů a šablon ušitých přesně na míru vašemu ERP a interním systémům." },
      { title: "100% záruka kreditu na následnou implementaci", desc: "Fakturovaná částka za workshop se v plné výši započte jako sleva z ceny následného vývoje." },
    ],
    faq: [
      { q: "Jak přesně funguje záruka 100% kreditu na následný vývoj?", a: "Zcela transparentně: 100 % částky zaplacené za úvodní workshop se v plné výši odečte z faktury za následný 14denní pilot nebo ostré nasazení systému. Pokud se rozhodnete ve spolupráci pokračovat, máte workshop plně započtený v ceně realizace." },
      { q: "Můžeme před workshopem podepsat dohodu o mlčenlivosti (NDA)?", a: "Ano, to je u nás naprostý standard. Ještě před předáním jakýchkoliv podkladů nebo vzorků dat podepisujeme oboustrannou smlouvu o mlčenlivosti (NDA), která chrání vaše obchodní tajemství i know-how." },
      { q: "Kde se přednáška či workshop koná?", a: "Standardně přijedeme přímo k vám do firmy, zasedací místnosti nebo na místo vašeho firemního offsite výjezdu kdekoli v ČR i na Slovensku. Pro týmy pracující remote můžeme workshop realizovat i plně online přes šifrovaný videohovor." },
      { q: "Musíme mít předem nasazený nějaký AI software?", a: "Vůbec ne. Workshop je navržen tak, abychom zmapovali vaše stávající procesy a ukázali vám možnosti i na čistých datech (Excel tabulky, PDF výkresy, smlouvy, emaily). Všechny potřebné nástroje a modely přivezeme my." },
    ],
  },
  en: {
    eyebrow: "EXECUTIVE EDUCATION · STRATEGY, SECURITY & PRACTICAL WORKSHOPS",
    title: "Executive AI Keynotes & Hands-on Discovery Workshops for Leadership Teams",
    heroSub:
      "Separating tangible operational ROI from expensive marketing noise and generic ChatGPT courses. During a half-day session, we unpack unit economics, enterprise data security, and build a working functional prototype live on your actual business files. 100% of the workshop fee is credited toward subsequent production engineering.",
    metrics: [
      { val: "4 Hours", lbl: "To a working prototype", sub: "Build a functional AI prototype on your spreadsheets or blueprints during the session" },
      { val: "100%", lbl: "Implementation Credit", sub: "The full workshop fee is credited toward subsequent production engineering" },
      { val: "Local", lbl: "Private model runtime", sub: "Demonstration of open local models (Llama / DeepSeek) with no data sent to the internet" },
      { val: "Engineers", lbl: "Practitioners, not theorists", sub: "Delivered by engineers who build and integrate production AI systems into ERP daily" },
    ],
    strip: [
      { k: "Zero generic theory", pre: "No generic ChatGPT lectures → ", bold: "working with your spreadsheets, CAD drawings, and ERP data" },
      { k: "100% credit guarantee", pre: "Full workshop fee credited → ", bold: "toward your subsequent 14-day production pilot" },
      { k: "Pre-signed NDA", pre: "Bilateral NDA prior to session → ", bold: "contractual protection for your trade secrets and data" },
    ],
    caseStudy: {
      kicker: "EXAMPLE WORKSHOP SCENARIO · MANUFACTURING & MACHINING",
      title: "What we can build in 4 hours: from PDF drawings to a first AI estimator prototype",
      desc: "This is what a workshop with the leadership and engineers of a manufacturing firm can look like: we take 30–50 of your past RFQs and, live on-site, configure a model that extracts geometry, tolerance classes and materials from drawings into inputs for ERP quoting.",
      kpi: "4 Hours",
      kpiLabel: "TARGET: FROM BRIEF TO FIRST PROTOTYPE",
      problem: "A typical situation: an engineer retypes dimensions and tolerances from every drawing into a spreadsheet and the customer waits days for a quote. How much time this costs you we calculate in the workshop from your own RFQs.",
      solution: "Workshop goal: a working prototype that turns a PDF drawing into structured data for the ERP quoting module. We check accuracy on your own sample, and the result is the basis for deciding on a 14-day pilot.",
      tags: [
        "Production AI Engineers",
        "Local Open Models (Llama / DeepSeek)",
        "100% Pilot Credit",
        "Bilateral NDA",
      ],
      ctaText: "Book a workshop session for your company →",
      ctaUrl: "#audit",
    },
    pillars: [
      {
        tag: "Format 01 · 60–90 min",
        title: "Executive AI Keynote for Board & Leadership Teams",
        desc: "A strategic briefing tailored for company boards, shareholder assemblies, and executive retreats. Unpacking real AI unit economics, infrastructure capex, and actionable capital allocation matrices.",
        items: [
          "AI Unit Economics: Cloud token pricing vs. dedicated private GPU clusters in your own rack",
          "Where AI delivers measurable operational margins vs. where companies burn budget",
          "Data privacy, the European AI Act, and preventing proprietary IP leakage into public models",
          "Strategic prioritization roadmap: What to implement immediately and what to dismiss",
        ],
      },
      {
        tag: "Format 02 · Half-Day (4–5 h)",
        title: "Interactive Discovery & Prototyping Workshop",
        desc: "Our most requested format. An intensive half-day sprint with executive leadership and operational managers. We map high-friction bottlenecks and build a working AI agent live on your proprietary business files.",
        items: [
          "Deep-dive audit and prioritization of high-payback internal workflows",
          "Live construction of a working AI prototype on your actual spreadsheets, contracts, or CAD files",
          "Accuracy validation benchmark across 30–50 historical production samples",
          "100% of the workshop fee is credited in full against subsequent production engineering",
        ],
      },
      {
        tag: "Format 03 · Half-Day",
        title: "Data Sovereignty, On-Premise GPU Models & AI Governance",
        desc: "Technical and compliance briefing for CTOs, IT directors, and security officers. Demonstrating how to host open-weight models (Llama, DeepSeek) inside your LAN perimeter with zero cloud egress.",
        items: [
          "Air-gapped deployment architecture: Hardware sizing, token throughput, and private embeddings",
          "Zero Data Retention: configuring providers so they do not store your data",
          "GDPR, European AI Act, and enterprise compliance alignment",
          "TCO modeling: Capex hardware purchase vs. private colocation in certified datacenters",
        ],
      },
      {
        tag: "Format 04 · Full Day + 30 Days",
        title: "Role-Based Team Coaching, Playbooks & Internal Champions",
        desc: "Hands-on training for operational teams, estimators, technicians, and backoffice in small cohorts (6–10 people). Empowering staff to leverage AI in recurring weekly routines with 30 days of supervision.",
        items: [
          "Practical coaching focused directly on your team's recurring weekly tasks",
          "Creation of customized internal prompt books and standard operating procedures",
          "Upskilling designated internal AI champions to maintain adoption velocity",
          "30 days of priority engineering escalation with weekly review sessions",
        ],
      },
    ],
    process: [
      { phase: "PHASE 01", time: "Days 1–2", title: "Alignment call, NDA & data sample preparation", desc: "A brief 20-minute alignment call with leadership, bilateral NDA signing, topic selection, and preparing anonymized business datasets for the hands-on sessions.", pill: "Custom Alignment" },
      { phase: "PHASE 02", time: "Half-Day / Day", title: "Live keynote delivery & hands-on prototype sprint", desc: "Executive keynote followed by small-cohort interactive prototyping directly on company files. Building the first working tool on-site.", pill: "Live Delivery" },
      { phase: "PHASE 03", time: "30 Calendar Days", title: "Documentation handover & 100% implementation credit", desc: "Delivery of company playbooks and documentation. 100% of the workshop fee is credited toward your subsequent 14-day production pilot.", pill: "100% Credit" },
    ],
    deliverables: [
      { title: "Executive presentation and strategic AI roadmap", desc: "Board-ready presentation deck complete with prioritized opportunities and quantified ROI models." },
      { title: "Working functional prototype validated on your data", desc: "First working AI tool constructed during the session to definitively test feasibility." },
      { title: "Custom company playbooks and prompt libraries", desc: "Step-by-step operating procedures and prompt templates tailored to your internal software." },
      { title: "100% implementation credit guarantee", desc: "Full invoice credit applied toward subsequent custom engineering and pilot deployment." },
    ],
    faq: [
      { q: "How does the 100% credit guarantee work?", a: "Completely transparently: 100% of the workshop fee is credited in full against the invoice for subsequent custom engineering and 14-day pilot deployment. When proceeding with engineering, the workshop is effectively zero-cost." },
      { q: "Can we sign a mutual NDA before the session?", a: "Yes, that is standard practice. Before reviewing any files or datasets, we execute a bilateral non-disclosure agreement protecting your commercial data and proprietary trade secrets." },
      { q: "Where does the keynote or workshop take place?", a: "We travel directly to your company headquarters, boardroom, or offsite venue anywhere across the Czech Republic and Slovakia. For remote teams, we also conduct sessions online via encrypted video call." },
      { q: "Do we need an AI tool already deployed?", a: "Not at all. The workshop is designed to map your existing operational workflows and demonstrate capabilities on your raw data (spreadsheets, contracts, CAD files, emails). We provide all necessary infrastructure." },
    ],
  },
};

export const offeringOnpremContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "NABÍDKA · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "AI asistenti a modely nasazení přímo na vašem hardwaru nebo v privátním racku, pro citlivá data a patenty, které nesmí opustit budovu. Žádná data ve veřejném cloudu a architektura navržená pro přísné požadavky na bezpečnost.",
    metrics: [
      { val: "LAN", lbl: "Běh uvnitř vaší sítě", sub: "Bez závislosti na veřejném internetu; rychlost změříme na vašem hardwaru" },
      { val: "0 B", lbl: "Únik dat v air-gapped režimu", sub: "Data nikdy neopouštějí vaši serverovnu nebo privátní datacentrum" },
      { val: "Na míru", lbl: "Propustnost serveru", sub: "Hardware dimenzujeme podle počtu souběžných dotazů" },
      { val: "100 %", lbl: "Izolace dat & privátní log", sub: "Úplný lokální auditní záznam každého volání pro interní prověrky" },
    ],
    strip: [
      { k: "Lokální běh", pre: "Modely běží v podnikové síti → ", bold: "bez veřejného internetu" },
      { k: "Svrchovanost dat", pre: "Citlivá data a výkresy v air-gapped režimu → ", bold: "0 bajtů mimo budovu" },
      { k: "Bezpečnost & kontrola", pre: "Plný dohled nad infrastrukturou → ", bold: "100% lokální kontrola" },
    ],
    pillars: [
      { tag: "Dedikovaný HW", title: "Dedikovaný hardware přímo ve vaší serverovně", desc: "Vlastní server u vás v budově nebo v pronajatém privátním racku v ČR/EU — žádné sdílené cloudové prostředí a žádná závislost na externím internetu.", items: ["Návrh hardwarové konfigurace (1–4× NVIDIA GPU, 48–192 GB VRAM)", "Dimenzování podle reálného počtu současných požadavků", "100% fyzická kontrola nad tím, kde se data ukládají a zpracovávají"] },
      { tag: "Open Modely", title: "Otevřené modely bez závislosti na dodavateli", desc: "Otevřené modely (Llama, DeepSeek, Qwen) a specializované OCR modely laděné pro češtinu a technické výkresy — svoboda vyměnit model bez přepisování aplikací.", items: ["Nasazení otevřených modelů s kvantizací pro maximální efektivitu", "Možnost volby: 100% air-gapped režim nebo hybridní architektura", "Nulové měsíční poplatky za tokeny třetím stranám"] },
      { tag: "Air-Gapped", title: "Air-gapped bezpečnost v souladu s požadavky na ochranu dat", desc: "Zpracování může probíhat výhradně uvnitř vaší podnikové sítě — data se nikdy nepoužijí k trénování modelů třetích stran a máte nad nimi plnou kontrolu.", items: ["Režim bez připojení k vnějšímu internetu (air-gapped)", "Kryptograficky podepsaný auditní log každého AI požadavku", "Architektura navržená s ohledem na interní bezpečnostní politiky"] },
    ],
    process: [
      { phase: "FÁZE 01", time: "1–3 pracovní dny", title: "Posouzení proveditelnosti, hardwarových nároků a compliance", desc: "Zmapujeme citlivost dat, zátěž a stávající serverovou infrastrukturu. Navrhneme optimální GPU sizing a srovnání nákladů na nákup vs. pronájem.", pill: "Součást pilotu" },
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Instalace clusteru a nasazení testovacího modelu", desc: "Fyzické nebo vzdálené zprovoznění serveru, instalace vLLM inference enginu a otestování na reálných firemních datech s měřením latence.", pill: "Funkční pilot" },
      { phase: "FÁZE 03", time: "Dle rozsahu", title: "Plný ostrý provoz, monitoring a předání", desc: "Napojení na firemní sítě, konfigurace lokální vektorové databáze Qdrant, nastavení zálohování a předání kompletní dokumentace.", pill: "Plná podpora" },
    ],
    deliverables: [
      { title: "Hardwarová specifikace a TCO kalkulace (nákup vs. pronájem)", desc: "Přesný propočet nákladů na elektřinu, hardware a amortizaci oproti platbám za cloudové tokeny." },
      { title: "Nakonfigurovaný server pro AI ve vaší síti", desc: "vLLM stack s otevřenými modely (Llama / DeepSeek) a optimalizovanou propustností." },
      { title: "Lokální vektorová databáze Qdrant s privátními embeddingy", desc: "Kompletní RAG infrastruktura běžící bez nutnosti internetového připojení." },
      { title: "Bezpečnostní zpráva a technická dokumentace izolace dat", desc: "Dokumentace prokazující, že žádná data neopouští vymezený podnikový perimetr." },
    ],
    faq: [
      { q: "Kolik reálně stojí pořízení vlastního serveru na AI?", a: "Základní server pro firemní RAG a menší modely (1× GPU s 24GB VRAM) začíná od cca 120 000 Kč jednorázově, případně v pronajatém privátním racku od 12 000 Kč měsíčně. Špičkový cluster se 2× GPU pro větší modely vychází na 350 000 až 550 000 Kč. Při vysoké zátěži může vyjít vlastní hardware levněji než platby za cloudové tokeny. Spočítáme to podle vašich objemů." },
      { q: "Musíme mít v budově vybudované vlastní datacentrum?", a: "Ne. Server může stát v dobře větrané běžné serverovně přímo u vás, nebo ho umístíme do dedikovaného privátního racku v certifikovaném českém datacentru (např. TTC Praha), ke kterému budete mít přístup přes šifrovanou VPN." },
      { q: "Dosahuje otevřený lokální model srovnatelné kvality jako komerční modely?", a: "Moderní otevřené open-weight modely (např. Llama nebo DeepSeek) dosahují na specifických firemních úlohách (čtení smluv, extrakce z výkresů, interní RAG rešerše) vysoké přesnosti srovnatelné s komerčními API — s tou výhodou, že veškeré výpočty i data zůstávají pod vaší plnou kontrolou v privátním perimetru." },
      { q: "Můžeme v budoucnu systém přepnout na komerční API, pokud budeme chtít?", a: "Ano. Architektura používá standardizované rozhraní kompatibilní s OpenAI API formátem. Přepnutí mezi lokálním modelem a externím API je otázkou změny jedné konfigurační proměnné." },
    ],
  },
  en: {
    eyebrow: "SERVICE · ON-PREMISE AI",
    title: "On-Premise AI",
    heroSub:
      "AI assistants and models deployed on your own hardware or a private rack, for sensitive IP and data that must not leave the building. No public cloud calls, and an architecture designed for strict data requirements.",
    metrics: [
      { val: "LAN", lbl: "Runs Inside Your Network", sub: "No dependency on the public internet; speed is measured on your hardware" },
      { val: "0 B", lbl: "Data Egress in Air-Gapped Mode", sub: "Data never leaves your server room or private certified rack" },
      { val: "Tailored", lbl: "Server Throughput", sub: "Hardware sized for your concurrent queries" },
      { val: "100%", lbl: "Data Isolation & Local Logs", sub: "Verifiable local audit logging meeting strict internal compliance scrutiny" },
    ],
    strip: [
      { k: "Local Operation", pre: "Models run inside your network → ", bold: "no public internet" },
      { k: "Data Sovereignty", pre: "Sensitive files in air-gapped mode → ", bold: "0 bytes outside building" },
      { k: "Data Governance", pre: "Full operational control over infrastructure → ", bold: "100% Local Control" },
    ],
    pillars: [
      { tag: "Dedicated HW", title: "Dedicated hardware inside your own server room", desc: "Physical server on-site or inside a private dedicated rack — zero multi-tenant public cloud infrastructure, zero internet dependency.", items: ["Hardware architecture sizing (1–4× NVIDIA GPUs, 48–192 GB VRAM)", "Engineered to match your concurrent request throughput", "100% physical sovereignty over where data is stored and computed"] },
      { tag: "Open Models", title: "Open models with no vendor lock-in", desc: "Open-weight models (Llama, DeepSeek, Qwen) and specialized OCR models optimized for local execution — freedom to swap models without rewriting applications.", items: ["Optimized quantization enabling high-speed local inference", "Deployment choice: 100% air-gapped mode or hybrid architecture", "Zero recurring per-token subscription fees to third-party providers"] },
      { tag: "Air-Gapped", title: "Air-gapped security aligned with enterprise data governance", desc: "Processing can run entirely within your protected enterprise network — data is never ingested to train external commercial models.", items: ["Air-gapped deployment mode with zero internet connectivity", "Cryptographically signed audit logs for every model interaction", "Architecture aligned with internal corporate security standards"] },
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
      { q: "Can an open-source model match the performance of commercial APIs?", a: "Yes. On domain-specific enterprise tasks (reading blueprints, internal policy retrieval, custom classification), modern open-weight models achieve high accuracy comparable to commercial APIs — while giving you direct operational control over data and models." },
      { q: "Can we switch between local models and commercial APIs in the future?", a: "Yes. Our architecture exposes a standardized OpenAI-compatible API interface. Switching between your local cluster and external cloud APIs requires changing a single environment variable." },
    ],
  },
};

export const hospitalityContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · HOTELNICTVÍ & GASTRO",
    title: "Hotelnictví & Gastro",
    heroSub:
      "Zmapujeme provoz recepce, obchodu, kuchyně i skladu a napojíme asistivní AI přímo na vaše hotelové systémy (PMS HotelTime, Previo, Mews) a gastro pokladny: od návrhu odpovědi hostovi za 3 sekundy přes nabídky na svatby a firemní akce až po dodací listy z fotky z mobilu.",
    caseStudy: {
      kicker: "PŘÍPADOVÁ STUDIE · PŘIPRAVENO K PILOTU (30 POKOJŮ)",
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
      { phase: "FÁZE 02", time: "14 pracovních dnů", title: "Pilotní nasazení v ostrém provozu", desc: "Návrhy odpovědí hostům nebo vytěžování dodáků přímo na recepci a v kuchyni.", pill: "Funkční pilot" },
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
    eyebrow: "SECTOR · HOTELS & RESTAURANTS",
    title: "Hotels & Restaurants",
    heroSub:
      "We map front-desk, dining floor, kitchen, and inventory workflows, then connect assistive AI directly to your PMS (HotelTime, Previo, Mews) and POS: from a guest reply draft in 3 seconds through wedding and corporate event proposals to delivery notes from a phone photo.",
    caseStudy: {
      kicker: "CASE STUDY · READY FOR PILOT (30 ROOMS)",
      title: "The Whole Resort in One System: Front Desk, Restaurant, Spa, Shifts and Stock",
      desc: "A reply in the guest's language within 3 seconds with dates verified in the PMS, a first proposal for a wedding or corporate event, and stock receipts from phone photos. Your staff always review and approve.",
      kpi: "3 SECONDS",
      kpiLabel: "PMS guest reply drafted in their language in 3 seconds, front desk sends with one click",
      problem: "In a smaller resort the front desk does everything: answers guests in several languages, checks free rooms and builds proposals for weddings and corporate events. Each proposal means finding a hall, rooms and a menu by hand, and an inquiry answered the next day often goes elsewhere.",
      solution: "Assistive AI connected to the PMS checks dates and free rooms and drafts a reply in the guest's language within 3 seconds. For an event inquiry it assembles a first proposal from hall, rooms and menu, and the chef captures delivery notes with a phone photo. A person always sends.",
      tags: ["Guest reply in 3 s", "Restaurant & spa upsell", "Shifts and stock prediction", "Table service"],
      ctaText: "Explore Hotel & Gastro Showcase →",
      ctaUrl: "/case-studies/resort?lang=en",
      demoText: "Explore Live Resort Preview →",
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
    eyebrow: "ODVĚTVÍ · REALITY, DEVELOPMENT & STAVBY",
    title: "Reality, Development & Stavby",
    heroSub:
      "Od sledování katastru ČÚZK a prvního prověření parcel přes vytěžování výkazů výměr (RTS, KROS) a mobilní stavební deník až po rychlejší odpovědi zájemcům a správu smluv. Akvizice, stavbyvedoucí, kalkulanti i vedení pracují nad jedním systémem.",
    caseStudy: {
      kicker: "PŘÍPADOVÁ STUDIE · V PROVOZU U DEVELOPERA",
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
      { q: "Proč na analýzu parcel nestačí běžné webové scrapování nebo obecné mapové nástroje?", a: "Katastr nemovitostí (ČÚZK) a územní plánování nejsou jednoduché tabulky — jde o komplexní vektorové polygony, ochranná pásma, věcná břemena a prostorové regulativy. Dlouhodobě se věnujeme geoinformatice a dálkovému průzkumu Země (DPZ). Stavíme specializované nástroje pro prostorová data napojené na WFS/WMS a RÚIAN, které zkombinují geometrii parcely s cenovými mapami a územním plánem bez ručního klikání." },
      { q: "Zvládnou nástroj ovládat stavbyvedoucí v terénu i makléři?", a: "Ano. Rozhraní navrhujeme pro mobilní telefony — stačí namluvit hlasovou poznámku, nahrát fotku z telefonu nebo zadat parcelní číslo." },
      { q: "Na jaké rozpočtové a CRM programy se umíte napojit?", a: "Umíme se napojit na standardní rozpočtové formáty a exporty (RTS, KROS, Aspe i vlastní Excel matice). CRM a realitní systémy, například Realman, Salesforce nebo Pipedrive, napojujeme přes REST API a webhooky, pokud je systém nabízí. Konkrétní možnosti prověříme na konzultaci." },
      { q: "Jak chráníte citlivé akviziční plány a ceny nemovitostí?", a: "Nepoužíváme klientská data k trénování žádných veřejných modelů. Podle citlivosti běží systém ve vaší izolované infrastruktuře, nebo přes enterprise API s dohodnutým nulovým ukládáním (Zero Retention)." },
      { q: "Jak rychle můžeme systém nasadit na běžící projekt?", a: "Po 20minutové konzultaci nasadíme pilot za 25 000 Kč: analýzu potřeb i první funkční modul zvládneme do 14 pracovních dnů. Když pokračujete, celou částku odečteme z implementace." },
    ],
  },
  en: {
    eyebrow: "SECTOR · REAL ESTATE, DEVELOPMENT & CONSTRUCTION",
    title: "Real Estate, Development & Construction",
    heroSub:
      "From cadastral scouting and parcel due diligence via CUZK to automated bill-of-quantities parsing (RTS, KROS), voice-driven site daily logs, instant buyer inquiry routing, and lease management. We unite acquisitions, quantity surveyors, site managers, and executive leadership into a single high-velocity data flow.",
    caseStudy: {
      kicker: "CASE STUDY · LIVE AT A DEVELOPER",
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
      { q: "Why isn't generic web scraping or standard mapping enough for land due diligence?", a: "The national land registry (CUZK) and municipal zoning plans are not simple spreadsheets — they are complex spatial polygons, utility easements, and regulatory overlays. We bring deep engineering expertise in geoinformatics and satellite remote sensing. We engineer spatial pipelines connected directly to WFS/WMS and RUIAN, intersecting parcel geometry with zoning and valuation data." },
      { q: "Can site foremen and sales brokers easily use the software?", a: "Yes. The UI is built specifically for mobile phones in high-pressure environments — voice dictation, phone camera uploads, and 1-tap parcel searches." },
      { q: "Which estimating systems and CRMs can you integrate with?", a: "We can integrate with standard estimating exports and formats (RTS, KROS, Aspe, or custom Excel sheets). CRM and property platforms such as Realman, Salesforce, or Pipedrive connect via REST APIs and webhooks where available. We check the specifics during the consultation." },
      { q: "How are confidential land deals and pricing models secured?", a: "Your business secrets are never used to train external AI models. Depending on sensitivity, the system runs in your isolated environment or through enterprise APIs with agreed zero retention." },
      { q: "How fast can we roll out a pilot to an active construction site?", a: "After a 20-minute consultation we run a 25,000 CZK pilot: the needs analysis and the first working module within 14 business days. If you continue, the full amount is credited to the implementation." },
    ],
  },
};

export const ecommerceContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · E-COMMERCE & LOGISTIKA",
    title: "E-commerce & Logistika",
    heroSub:
      "Zmapujeme vaše objednávkové a skladové toky a nasadíme AI agenty přímo nad váš e-shop a účetní ERP — automatizovaná správa produktového katalogu z feedů, příprava faktur, párování plateb z banky a samoobslužné vratky pro zákazníky. Jako navazující krok můžeme navrhnout chytrou expedici a wave picking.",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & LOGISTIKA",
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
    eyebrow: "SECTOR · E-COMMERCE & LOGISTICS",
    title: "E-Commerce & Logistics",
    heroSub:
      "We analyze your order and catalog workflows, deploying assistive AI agents directly over your e-commerce store and accounting ERP — automated product catalog enrichment, zero-touch invoicing, bank payment matching, and self-service customer returns. As an architectural blueprint, we also design intelligent warehouse wave picking.",
    caseStudy: {
      kicker: "SOLUTION SHOWCASE · E-COMMERCE & LOGISTICS",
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
