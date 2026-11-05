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
  caseStudy?: PgCaseStudy;
  metrics?: PgMetric[];
  strip: PgStripItem[];
  pillars: PgPillar[];
  process: PgProcessStep[];
  deliverables: PgDeliverable[];
  faq: PgFaqItem[];
}

type ByLang<T> = Record<Lang, T>;

export const manufacturingContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · STROJÍRENSTVÍ & VÝROBA",
    title: "Strojírenství & Výroba",
    heroSub:
      "Zmapujeme, jak dnes technologové zpracovávají poptávky, výkresy a kusovníky (BOM), a nasadíme AI přímo do toho provozu s napojením na váš stávající ERP software. Po předání pilotu můžete pokračovat v rozvoji nebo sjednat servisní podporu (SLA).",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · STROJÍRENSTVÍ & VÝROBA",
      title: "Akviziční poptávkový kanál: Vytěžování výkresů, AI předkalkulace a nabídky do 20 minut",
      desc: "Ukázka pro zakázkovou strojírenskou výrobu: automatické čtení a vytěžování výkresů, návrh normohodin na soustruhu a CNC frézce, schvalovací panel pro technologa a odeslání nabídky zákazníkovi bez prostojů. Navazující krok: kapacitní plánování CNC strojů.",
      kpi: "3 DNY → 20 MIN",
      kpiLabel: "Cílový stav: kalkulace výkresu do závazné nabídky",
      problem: "Technologové a kalkulanti tráví hodiny ručním odečítáním tolerancí, kót a materiálů z PDF výkresů do kalkulačních tabulek a podnikového ERP.",
      solution: "Multimodální pipeline čte PDF výkresy a CAD specifikace, sestaví položkový kusovník zakázky (BOM), ověří skladovou dostupnost polotovarů v ERP a připraví kalkulační návrh pro jedno-klikové schválení technologem.",
      tags: ["CAD/PDF Vytěžování", "Integrace podnikového ERP", "Předkalkulace normohodin", "Human-in-the-Loop"],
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
      { q: "Jak je chráněno naše výrobní know-how a výkresy?", a: "Výkresy a výrobní postupy podléhají přísnému NDA. Data nikdy neslouží k trénování externích modelů. V závislosti na vašich bezpečnostních směrnicích běží vytěžování přes šifrovaná enterprise API s dohodnutým nulovým ukládáním (Zero Data Retention) nebo plně on-premise na vašem vlastním železe bez přístupu k internetu." },
      { q: "Nahradí AI našeho technologa?", a: "Rozhodně ne. AI technologovi pouze ušetří 30 minut mechanického přepisování rozměrů a položek do tabulky. Stanovení postupu, řezných podmínek a finální ceny zůstává plně v rukou odborníka." },
    ],
  },
  en: {
    eyebrow: "SECTOR · MACHINING & MANUFACTURING",
    title: "Machining & Manufacturing",
    heroSub:
      "We map how your engineers actually process RFQs, drawings, and BOMs today, then deploy AI directly into that workflow, wired into your enterprise ERP. After the pilot handover you can continue development or agree an optional support contract (SLA).",
    caseStudy: {
      kicker: "SOLUTION SHOWCASE · MANUFACTURING & MACHINING",
      title: "Automated RFQ Intake: Engineering Drawing Extraction, AI Estimation & Quotes in 20 Minutes",
      desc: "Showcase for custom CNC machining: automated technical drawing parsing, machine cycle time estimation, technologist approval dashboard, and instant PDF quote dispatch. Next step: capacity planning.",
      kpi: "3 DAYS → 20 MIN",
      kpiLabel: "Target: drawing costed into a binding quote",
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
      { q: "Do we need our own internal IT team?", a: "No. Most manufacturing firms have no internal software team. We build tools meant for process engineers, estimators, and plant managers." },
      { q: "What if we use a legacy or custom ERP system?", a: "That is completely standard. We integrate with your existing setup via APIs, database views, or file exports — no migrations required." },
      { q: "How is our manufacturing IP and CAD data protected?", a: "Drawings and processes fall under an NDA and are never used to train public models. Depending on your security policy, extraction runs either through encrypted enterprise APIs with agreed zero data retention, or fully on-premise on your own hardware with no internet access." },
      { q: "Does this replace our quoting engineer?", a: "No. It simply removes 30 minutes of tedious manual copy-pasting of dimensions and quantities, freeing your engineer to focus on machining strategy and accurate pricing." },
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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & RETAIL",
      title: "Systém pro e-shop: Katalogová AI pipeline, bezobslužná fakturace a expedice",
      desc: "Ukázka: automatické zalistování z feedů, úprava fotek, bezobslužná fakturace s bankovním API a vratkový portál. Navazující návrh: skladový wave picking a expedice přes Balíkobot.",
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
      "Legacy tech-debt refactoring, complex API orchestration, and resilient infrastructure. We work directly inside your existing stack, with secured architecture and an optional support agreement (SLA) after handover.",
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
      { q: "Jak probíhá navazující spolupráce po přednášce?", a: "100 % částky zaplacené za úvodní workshop se v plné výši započítává jako kredit na následný ostrý vývoj a nasazení systému. Pokud se rozhodnete ve vývoji pokračovat, máte workshop de facto zdarma." },
    ],
  },
  en: {
    eyebrow: "SERVICES · EXECUTIVE AI KEYNOTES, WORKSHOPS & TEAM TRAINING",
    title: "Executive AI Keynotes, Strategic Workshops & Team Training",
    heroSub:
      "We deliver practical workshops and technical briefings for leadership and operational teams across manufacturing, logistics, and services. Zero generic ChatGPT hype — we present hard data, transformer mechanics, private deployment architectures, and practical examples. From executive alignment to hands-on discovery sprints and working prototypes built on your data.",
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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · RESORT & GASTRO",
      title: "Asistivní AI provoz: Recepce, plánování směn, analýza obslužnosti a sklad",
      desc: "AI asistent na hotelovou poštu (HITL), automatická příjemka z fotky dodacího listu, analýza rychlosti obsluhy a koordinace kuchyně se skladem surovin.",
      kpi: "-4 HOD / DEN",
      kpiLabel: "Cílový stav: úspora času recepce a personálu",
      problem: "Recepce může trávit i 4+ hodiny denně přepisem rezervací a cizojazyčných e-mailů. V restauraci často vázne komunikace mezi placem a kuchyní (ztracené lístky, neznalost stavu surovin) a papírové dodáky zeleniny a masa se po večerech přepisují do pokladního skladu.",
      solution: "Multimodální AI concierge ve 20+ jazycích napojený na PMS připravuje koncepty odpovědí ke schválení personálem (Human-in-the-Loop). Systém vyhodnocuje obslužnost stolů, pomáhá s plánováním směn podle rezervací a koordinuje kuchyň se skladem — kuchař vyfotí dodací list mobilem a příjemka se do 4 sekund zaeviduje do pokladního skladu.",
      tags: ["Hotelové PMS", "Plánování směn", "Analýza obslužnosti", "Koordinace kuchyně & skladu", "Vytěžování dodáků"],
      ctaText: "Prozkoumat ukázku pro resort →",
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
      { q: "Jak je zabezpečena komunikace a osobní údaje hostů dle GDPR?", a: "Data hostů zpracováváme v souladu s GDPR a nepoužívají se k trénování veřejných modelů. Nulové ukládání (Zero Data Retention) u cloudových modelů nastavujeme podle dohody, případně lze běžet on-premise." },
      { q: "Jak AI pomáhá s doplňkovými službami?", a: "AI asistent před příjezdem hosta automaticky nabízí volné kapacity wellness, masáží a degustací v jeho rodném jazyce a usnadňuje rezervaci bez zátěže recepce." },
    ],
  },
  en: {
    eyebrow: "SECTOR · HOTELS & RESTAURANTS",
    title: "Hotels & Restaurants",
    heroSub:
      "We map front-desk, dining floor, kitchen, and inventory workflows, then deploy an assistive AI layer directly into your PMS and POS — from 24/7 multilingual guest communication and service analytics to predictive shift scheduling, mobile delivery-note OCR, and seamless kitchen-to-inventory coordination.",
    caseStudy: {
      kicker: "SOLUTION SHOWCASE · RESORT & HOSPITALITY",
      title: "Assistive AI Operations: Front Desk, Shift Scheduling, Service Analytics & F&B Stock",
      desc: "AI guest communication assistant (HITL), mobile delivery note OCR, dining service turnaround analytics, and kitchen-to-stock coordination.",
      kpi: "-4 HRS / DAY",
      kpiLabel: "Target: front-desk and administrative time saved",
      problem: "Front-desk staff can spend 4+ hours daily answering repetitive booking queries in different languages, while the kitchen lacks real-time stock sync and paper delivery notes are keyed into POS at night.",
      solution: "Multimodal AI concierge in 20+ languages connects to PMS, preparing response drafts for 1-click staff review (Human-in-the-Loop). The system evaluates floor service speed, optimizes staff shift scheduling based on booking volume, and coordinates kitchen with inventory stock via 4-second mobile delivery OCR.",
      tags: ["Hotel PMS", "Shift Scheduling", "Service Analytics", "Kitchen & Stock Coordination", "Delivery OCR"],
      ctaText: "Explore Resort Showcase →",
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
      { q: "Is guest data compliant with GDPR?", a: "We process guest data in line with GDPR and it is never used to train public models. Zero data retention for cloud models is set up as agreed, or the system can run on-premise." },
      { q: "How does AI support ancillary bookings?", a: "The AI assistant proactively presents available spa, wellness, and dining options in the guest's native language before arrival, enabling direct bookings without front-desk overhead." },
    ],
  },
};

export const realestateContent: ByLang<PgDetailContent> = {
  cs: {
    eyebrow: "ODVĚTVÍ · REALITY, DEVELOPMENT & STAVBY",
    title: "Reality, Development & Stavby",
    heroSub:
      "Od katastrálního monitoringu ČÚZK a due-diligence parcel přes vytěžování stavebních výkazů výměr (RTS, KROS) a mobilní stavební deník až po okamžité odbavení poptávek zájemců a správu smluv. Propojíme akvizice, stavbyvedoucí, kalkulanty i vedení do jednoho funkčního systému.",
    caseStudy: {
      kicker: "UKÁZKOVÉ ŘEŠENÍ · REALITY, INVESTIČNÍ DEVELOPMENT & STAVBY",
      title: "Systém pro reality, development a rekonstrukce: Katastrální screening, investiční modely a rozpočty",
      desc: "Ukázka: scouting parcel v katastru nemovitostí (ČÚZK), automatizované investiční modely výnosnosti a aplikace pro řízení rozpočtů rekonstrukcí s kontrolou nákladů.",
      kpi: "1 TÝDEN → 3 MIN",
      kpiLabel: "Cílový stav: due-diligence katastru a prověření příležitostí",
      problem: "Developeři a investiční management potřebují rychle prověřovat parcely v katastru nemovitostí, modelovat návratnost akvizic a mít přehledné řízení rozpočtů rekonstrukcí bez ručního chaosu v tabulkách.",
      solution: "Systém monitoruje nabídky a veřejné dražby, integruje katastr nemovitostí (ČÚZK), počítá investiční yield modely a poskytuje specializovanou aplikaci pro řízení etap rekonstrukcí a položkových nákladů.",
      tags: ["Katastr nemovitostí (ČÚZK)", "Investiční modely", "Řízení rekonstrukcí", "Evidence rozpočtů"],
      ctaText: "Prozkoumat ukázku pro developery →",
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
      { q: "Jak chráníte citlivé akviziční plány a ceny nemovitostí?", a: "Nepoužíváme klientská data k trénování žádných veřejných modelů. Podle citlivosti běží systém ve vaší izolované infrastruktuře, nebo přes enterprise API s dohodnutým nulovým ukládáním (Zero Retention)." },
      { q: "Jak rychle můžeme systém nasadit na běžící projekt?", a: "Úvodní posouzení proveditelnosti trvá 1–3 dny, funkční pilotní modul nasazujeme do 14 pracovních dnů od schválení specifikace." },
    ],
  },
  en: {
    eyebrow: "SECTOR · REAL ESTATE, DEVELOPMENT & CONSTRUCTION",
    title: "Real Estate, Development & Construction",
    heroSub:
      "From cadastral scouting and parcel due diligence via CUZK to automated bill-of-quantities parsing (RTS, KROS), voice-driven site daily logs, instant buyer inquiry routing, and lease management. We unite acquisitions, quantity surveyors, site managers, and executive leadership into a single high-velocity data flow.",
    caseStudy: {
      kicker: "SOLUTION SHOWCASE · REAL ESTATE, DEVELOPMENT & CONSTRUCTION",
      title: "Platform for Real Estate, Development & Renovations: Cadastral Screening, Investment Models & Budgets",
      desc: "Showcase: parcel scouting via the Czech Land Registry (CUZK), automated investment yield modeling, and an application for renovation budgeting and cost tracking.",
      kpi: "1 WEEK → 3 MIN",
      kpiLabel: "Target: cadastral due diligence and deal screening",
      problem: "Developers and investment teams need fast screening of land parcels in the cadastre, rapid deal yield underwriting, and unified budget tracking for property renovations.",
      solution: "The system monitors listings and public auctions, integrates Czech Land Registry (CUZK) cadastral data, generates investment cash flow models, and provides a web application for renovation stage and cost tracking.",
      tags: ["Czech Land Registry (CUZK)", "Investment Modeling", "Renovation Budgeting", "Jobsite Cost Tracking"],
      ctaText: "Explore Developer Showcase →",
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
      { title: "Technical architecture & security spec", desc: "Blueprint for connecting CUZK, estimating formats (RTS/KROS), and your CRM with the agreed data-protection setup." },
      { title: "Development kickoff & pilot deployment", desc: "Kickoff on agreed milestones with the first live operational module delivered within 14 business days." },
    ],
    faq: [
      { q: "Why isn't generic web scraping or standard mapping enough for land due diligence?", a: "The national land registry (CUZK) and municipal zoning plans are not simple spreadsheets — they are complex spatial polygons, utility easements, and regulatory overlays. We bring deep engineering expertise in geoinformatics and satellite remote sensing. We engineer spatial pipelines connected directly to WFS/WMS and RUIAN, intersecting parcel geometry with zoning laws and valuation models in milliseconds." },
      { q: "Can site foremen and sales brokers easily use the software?", a: "Yes. The UI is built specifically for mobile phones in high-pressure environments — voice dictation, phone camera uploads, and 1-tap parcel searches." },
      { q: "Which estimating systems and CRMs can you integrate with?", a: "We can integrate with standard estimating exports and formats (RTS, KROS, Aspe, or custom Excel sheets). For CRM and property platforms, we can connect to Realman, Salesforce, Pipedrive, or custom internal databases via REST APIs and webhooks." },
      { q: "How are confidential land deals and pricing models secured?", a: "Your business secrets are never used to train external AI models. Depending on sensitivity, the system runs in your isolated environment or through enterprise APIs with agreed zero retention." },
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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & LOGISTIKA",
      title: "Systém pro e-shop: Katalogová AI pipeline, bezobslužná fakturace, párování plateb a portál vratek",
      desc: "Příprava na sezónní špičky: automatické čištění produktových fotek i textů z dodavatelských feedů, bezobslužná fakturace, spolehlivé párování plateb z banky a samoobslužný portál vratek. Navazující blueprint: optimalizace expedice přes Balíkobot.",
      kpi: "DO 3 S / VRATKA",
      kpiLabel: "Cílový stav: příjem vratky a příprava dokladů pro ERP",
      problem: "Při sezónních špičkách týmy nestíhají ruční nahazování stovek položek z dodavatelských ceníků, párování plateb z banky a zdlouhavé vyřizování e-mailů s vratkami a dobropisy.",
      solution: "AI pipeline automatizuje přepis a úpravu katalogu z feedů, páruje platby s účetním ERP a poskytuje zákazníkům samoobslužný portál vratek. Pro balírnu navrhujeme blueprint zrychlené expedice.",
      tags: ["Katalogová pipeline", "E-Commerce platforma", "Párování plateb", "Samoobslužné vratky", "Účetní ERP sync"],
      ctaText: "Prozkoumat ukázku pro e-shop →",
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
      kicker: "SOLUTION SHOWCASE · E-COMMERCE & LOGISTICS",
      title: "Operating System for E-Commerce: Catalog AI Pipeline, Zero-Touch Invoicing, Payment Sync & Returns Portal",
      desc: "Peak season preparation for retail operations: automated catalog ingestion from supplier feeds, studio photo enhancement, zero-touch bank reconciliation, and self-service returns. Architectural blueprint: courier wave picking via Balíkobot.",
      kpi: "UNDER 3 S / RETURN",
      kpiLabel: "Target: returns intake & credit memo prep for ERP",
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
