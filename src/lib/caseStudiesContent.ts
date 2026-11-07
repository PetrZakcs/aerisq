import type { Lang } from "@/lib/i18n";

export interface CaseStudyMetric {
  value: string;
  label: string;
  sub?: string;
}

export interface CaseStudyArchitectureStep {
  step: string;
  title: string;
  desc: string;
  tag: string;
  /** What the step looks at, without saying how. */
  checks?: string[];
  status?: string;
}

export interface CaseStudyBeforeAfter {
  title: string;
  sub?: string;
  rows: { area: string; before: string; after: string }[];
}

export interface CaseStudyDetail {
  slug: string;
  sectorKey: string;
  sectorLabel: string;
  sectorHref: string;
  kicker: string;
  title: string;
  subhead: string;
  kpi: string;
  kpiLabel: string;
  payback: string;
  status: string;
  /** Runs at a real client; everything else is a showcase on fictional data. */
  live?: boolean;
  techStack: string[];
  clientName?: string;
  clientType?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  problemTitle: string;
  problemDesc: string;
  problemPoints: string[];
  solutionTitle: string;
  solutionDesc: string;
  solutionPoints: string[];
  architectureTitle: string;
  architectureSteps: CaseStudyArchitectureStep[];
  architectureNote?: string;
  /** An interactive showcase after the architecture: the 3D site viewer or the guest inbox. */
  showcase?: { kind: "site3d" | "inbox"; eyebrow: string; title: string; sub: string };
  beforeAfter?: CaseStudyBeforeAfter;
  impactMetrics: CaseStudyMetric[];
  demo2dTitle?: string;
  demo2dUrl?: string;
  demo3dTitle?: string;
  demo3dUrl?: string;
}

type ByLang<T> = Record<Lang, T>;

export const caseStudyDetails: Record<string, ByLang<CaseStudyDetail>> = {
  strojirenstvi: {
    cs: {
      slug: "strojirenstvi",
      sectorKey: "manufacturing",
      sectorLabel: "Strojírenství & Výroba",
      sectorHref: "/obory/strojirenstvi-vyroba",
      kicker: "UKÁZKOVÉ ŘEŠENÍ · STROJÍRENSTVÍ & ZAKÁZKOVÁ VÝROBA",
      title: "Vytěžování výkresů a předkalkulace zakázek: návrh nabídky ke kontrole technologem",
      subhead: "Ukázka pro zakázkovou strojírenskou výrobu: automatické vytěžování výkresů v PDF/CAD, odhad cen a pracnosti z minulých zakázek se schválením technologem. Navazující modul: kapacitní plánování CNC.",
      kpi: "NÁVRH DO 20 MIN",
      kpiLabel: "Cíl: návrh kalkulace běžného dílu ke kontrole technologem",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Ukázka na fiktivních datech",
      techStack: ["Python", "Multimodální Vision OCR", "ERP REST & SQL API", "Vektorové vyhledávání v zakázkách", "Zero Data Retention"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Technologové a kalkulanti často tráví dny ručním odměřováním kót z technických výkresů v PDF, dohledáváním v minulých zakázkách v ERP a naceňováním pracnosti do tabulek. S čekáním ve frontě může nabídka trvat i dny a zakázka mezitím odchází k rychlejší konkurenci.",
      problemPoints: [
        "Třeba i hodina ručního přepisování kót, materiálů a dohledávání historie na jedinou poptávku",
        "Riziko nepřesného odhadu strojních časů a následné ztrátovosti zakázky",
        "Kapacitní plánování na CNC strojích často probíhá odhadem na tabuli, s prostoji",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "AI přečte technické výkresy (PDF i CAD), vytěží rozměry, materiál i tolerance a srovná je s historií zakázek v ERP. Navrhne technologické časy, ověří skladovou dostupnost hutního materiálu a připraví nabídku ke schválení technologem.",
      solutionPoints: [
        "Automatické vytěžení rohového razítka, materiálu, tolerancí a kót z technických výkresů (PDF/CAD)",
        "Sémantické vyhledání geometricky a technologicky podobných dílů v historii ERP",
        "Predikce přípravného času (t_bc) i strojního času kusu (t_as) z historie vašich zakázek",
        "Schvalovací panel: technolog výpočet zkontroluje a jedním klikem odešle nabídku",
        "Možné rozšíření: návazné kapacitní plánování směn na CNC podle dostupnosti materiálu",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Příjem a vytěžení výkresu",
          desc: "Automatické načtení výkresu (PDF/CAD), OCR čtení rohového razítka, materiálu, tolerancí a klíčových rozměrů.",
          tag: "DRAWING OCR",
        },
        {
          step: "KROK 02",
          title: "Srovnání s historií v ERP",
          desc: "Sémantické vyhledání podobných dílů v historii realizovaných zakázek v ERP. Odvození osvědčených řezných podmínek a normohodin.",
          tag: "HISTORICAL RAG",
        },
        {
          step: "KROK 03",
          title: "Schválení technologem",
          desc: "Technolog v přehledném rozhraní vidí navržené časy soustružení a frézování, upraví marži a jedním klikem vygeneruje formální PDF nabídku.",
          tag: "APPROVAL UI",
        },
        {
          step: "KROK 04",
          title: "Zařazení do výroby (Plánování CNC)",
          desc: "Po schválení zákazníkem se zakázka propíše do ERP. Navazující plánovací algoritmus rozvrhne frontu práce na CNC strojích.",
          tag: "CAPACITY ENGINE",
        },
      ],
      impactMetrics: [
        { value: "Do 20 min", label: "Návrh kalkulace ke kontrole", sub: "Běžné díly; přesnost změříme na vašich výkresech" },
        { value: "100 %", label: "Kontrola technologem", sub: "Žádná nabídka neodchází bez schválení" },
        { value: "1-klik", label: "Autorizace technologem", sub: "Schválení kalkulace a normohodin v HITL panelu" },
        { value: "Cloud i vlastní server", label: "Kde to může běžet", sub: "Podle citlivosti vašich výkresů" },
      ],
      demo2dTitle: "Spustit 2D kalkulační cockpit →",
      demo2dUrl: "/demo/strojirenstvi",
      demo3dTitle: "3D digitální dvojče dílny (WebGL) →",
      demo3dUrl: "/demo/strojirenstvi-3d.html",
    },
    en: {
      slug: "strojirenstvi",
      sectorKey: "manufacturing",
      sectorLabel: "Machining & Manufacturing",
      sectorHref: "/industries/machining-manufacturing",
      kicker: "SOLUTION SHOWCASE · MANUFACTURING & MACHINING",
      title: "Automated Drawing Extraction & Job Estimation: Quote Drafts for Engineer Review",
      subhead: "Showcase for custom CNC machining: automated technical drawing parsing (PDF/CAD), labor and material estimation from historical jobs with human-in-the-loop technologist approval. Next module: CNC capacity scheduling.",
      kpi: "DRAFT IN 20 MIN",
      kpiLabel: "Target: cost draft of a typical part for engineer review",
      payback: "Calculated from your data in the pilot",
      status: "Showcase on fictional data",
      techStack: ["Python", "Multimodal Vision OCR", "ERP REST & SQL API", "Historical Job Embeddings", "Zero Data Retention"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Engineers and estimators often spend days manually transcribing dimensions from PDF blueprints, looking up past orders in ERP, and keying labor estimates into spreadsheets. With queueing, a quote can take days, losing jobs to faster competitors.",
      problemPoints: [
        "Potentially an hour of manual blueprint transcription and historical lookups per quote",
        "Risk of inaccurate cycle time estimates causing unprofitable production runs",
        "Machine shop capacity scheduling is often guesswork on whiteboards, with idle time",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "Multimodal AI pipeline parses technical drawings (PDF & CAD), extracts dimensions, materials, and tolerances, matches similar parts in historical ERP records, and drafts accurate labor and material estimates. Estimators review and dispatch quotes in 1 click.",
      solutionPoints: [
        "Automated extraction of title blocks, materials, tolerances, and dimensions from drawings (PDF/CAD)",
        "Semantic matching against geometrically and technically similar past jobs",
        "Setup (t_bc) and cycle (t_as) times predicted from your job history",
        "Human-in-the-Loop dashboard: engineer verifies estimates and releases formal quote with 1 click",
        "Architectural blueprint: automated CNC queue and shift scheduling based on material readiness",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Drawing Ingestion & OCR",
          desc: "Automated ingestion of drawings (PDF/CAD), OCR parsing of title blocks, materials, and critical tolerances.",
          tag: "DRAWING OCR",
        },
        {
          step: "STEP 02",
          title: "Historical ERP Reconciliation",
          desc: "Semantic matching against past jobs in ERP to infer proven feeds, speeds and machining hours.",
          tag: "HISTORICAL RAG",
        },
        {
          step: "STEP 03",
          title: "Technologist Sign-off (HITL)",
          desc: "Engineer reviews proposed turning and milling times, adjusts margins, and dispatches a formal PDF quote with one click.",
          tag: "APPROVAL UI",
        },
        {
          step: "STEP 04",
          title: "Production Dispatch (CNC Engine)",
          desc: "Once confirmed, the job logs into ERP and the downstream scheduling engine sequences machine queues.",
          tag: "CAPACITY ENGINE",
        },
      ],
      impactMetrics: [
        { value: "Within 20 min", label: "Cost draft for review", sub: "Typical parts; accuracy measured on your drawings" },
        { value: "100%", label: "Technologist sign-off (HITL)", sub: "No quote dispatched without review" },
        { value: "1-click", label: "Engineer authorization", sub: "Quote and norm-hours approved in HITL cockpit" },
        { value: "Cloud or own server", label: "Where it can run", sub: "Depending on how sensitive your drawings are" },
      ],
      demo2dTitle: "Launch 2D Quoting Cockpit →",
      demo2dUrl: "/demo/strojirenstvi?lang=en",
      demo3dTitle: "3D Machine Shop Twin (WebGL) →",
      demo3dUrl: "/demo/strojirenstvi-3d.html",
    },
  },

  ecommerce: {
    cs: {
      slug: "ecommerce",
      sectorKey: "ecommerce",
      sectorLabel: "E-commerce & Logistika",
      sectorHref: "/obory/ecommerce-logistika",
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & LOGISTIKA",
      title: "AI provoz e-shopu: Zpracování katalogu, fakturace v ERP a samoobslužné vratky",
      subhead: "Ukázka pro e-shop: generování produktových popisů a fotografií s lidským schválením, fakturace a kanál vratek. Navazující návrh: wave picking na skladě a expedice přes Balíkobot.",
      kpi: "VRATKA KE SCHVÁLENÍ",
      kpiLabel: "Cíl: vratka zkontrolovaná a dobropis připravený ke schválení",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Ukázka na fiktivních datech",
      techStack: ["Katalogová Vision AI", "Fakturační & Bankovní API", "Samoobslužný portál vratek", "Balíkobot API", "Schvalování člověkem"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Správa rozsáhlého e-shopového katalogu často znamená desítky hodin ruční práce na úpravě fotek a psaní popisků. Účtárna ručně páruje faktury a zákaznická podpora tráví hodiny dohledáváním vratek a komunikací s dopravci.",
      problemPoints: [
        "Desítky hodin manuálního psaní produktových textů a úprav fotek pro stovky novinek",
        "Časově náročné ruční párování plateb a vystavování dobropisů v účetním ERP",
        "Vyřízení vratky může operátorovi podpory zabrat 15 minut (dohledání faktury, dobropis, kontrola zboží)",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "AI připravuje produktové texty a fotky ke schválení, páruje platby a připravuje faktury v ERP a samoobslužný vratkový portál přijímá žádosti zákazníků. Navazující návrh řeší skladový wave picking a Balíkobot.",
      solutionPoints: [
        "Automatická tvorba popisků a začištění fotografií s kontrolou člověkem před publikací",
        "Párování plateb z bankovních výpisů a příprava faktur v účetním systému; výjimky řeší člověk",
        "Samoobslužný vratkový kanál: zákazník zadá vratku online a systém připraví dobropis",
        "Možné rozšíření: skladový wave picking a přímý tisk štítků na Zebra terminály",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Zpracování katalogu",
          desc: "Zpracování produktových dat z dodavatelských feedů. AI připraví české texty a optimalizuje fotografie, které copywriter schválí jedním klikem.",
          tag: "CATALOG PIPELINE",
        },
        {
          step: "KROK 02",
          title: "Fakturace a párování plateb",
          desc: "Automatické párování bankovních plateb vůči objednávkám v ERP. Příprava faktury bez ručního přepisování.",
          tag: "ACCOUNTING SYNC",
        },
        {
          step: "KROK 03",
          title: "Samoobslužné vratky a podpora",
          desc: "Zákazník zadá číslo objednávky a důvod vratky přes webový formulář. Systém vygeneruje kód pro dopravce a připraví dobropis.",
          tag: "RETURN PORTAL",
        },
        {
          step: "KROK 04",
          title: "Wave picking a expedice (návrh)",
          desc: "Návrh pro optimalizaci tras skladníků a tisk štítků Zásilkovna, DPD a GLS přes Balíkobot.",
          tag: "LOGISTICS BLUEPRINT",
        },
      ],
      impactMetrics: [
        { value: "100 %", label: "Schválení člověkem", sub: "Kontrola popisků a fotek před publikací" },
        { value: "Bez přepisování", label: "Příjem vratky v portálu", sub: "Zákazník zadá, systém připraví dobropis ke schválení" },
        { value: "Výjimky řeší člověk", label: "Párování plateb v ERP", sub: "Automatické párování k fakturám" },
        { value: "Návrh", label: "Štítky přes Balíkobot", sub: "Navazující krok, zatím jen návrh" },
      ],
      demo2dTitle: "Spustit 2D demo expedice →",
      demo2dUrl: "/demo/ecommerce",
      demo3dTitle: "3D digitální dvojče skladu (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
    en: {
      slug: "ecommerce",
      sectorKey: "ecommerce",
      sectorLabel: "E-Commerce & Logistics",
      sectorHref: "/industries/ecommerce-logistics",
      kicker: "SOLUTION SHOWCASE · E-COMMERCE & LOGISTICS",
      title: "E-Commerce Operations: Catalog AI Pipeline, Invoicing & Self-Service Returns",
      subhead: "Showcase for an online store: product description and photo generation with human-in-the-loop review, automated ERP invoicing, and self-service returns. Follow-on design: warehouse wave picking and Balíkobot dispatch.",
      kpi: "RETURN FOR APPROVAL",
      kpiLabel: "Target: return checked and credit note ready for approval",
      payback: "Calculated from your data in the pilot",
      status: "Showcase on fictional data",
      techStack: ["Catalog Vision AI", "Invoicing & Bank API", "Self-Service Returns Portal", "Balíkobot API", "HITL Review"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Managing a large e-commerce catalog often demands dozens of hours editing photos and writing descriptions. Accounting matches bank payments by hand, and customer support spends hours looking up returns and coordinating carriers.",
      problemPoints: [
        "Dozens of hours spent manually drafting product copy and resizing photos for hundreds of new SKUs",
        "Tedious manual matching of bank transfers and issuing credit notes in the ERP",
        "Routine return handling can take 15 minutes per customer across support and bookkeeping",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "An AI pipeline generates product copy and photos for human approval (HITL), automatically reconciles payments and invoices in ERP, and powers a self-service return portal. A follow-on design covers warehouse wave picking and carrier dispatch.",
      solutionPoints: [
        "Automated copy generation and studio photo retouching with human verification before publish",
        "Payment reconciliation from bank statements and invoice prep in ERP; a person handles exceptions",
        "Self-service return channel: customers initiate returns online with automated credit notes",
        "Architectural blueprint: warehouse wave picking and instant label printing for Zebra handhelds",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Catalog AI Pipeline",
          desc: "Ingestion of supplier catalog data. AI generates localized copy and enhanced product imagery, reviewed by a copywriter in 1 click.",
          tag: "CATALOG PIPELINE",
        },
        {
          step: "STEP 02",
          title: "Invoicing & Bank Sync",
          desc: "Bank transfer webhooks automatically reconcile with customer orders in ERP, issuing invoices and dispatch receipts instantly.",
          tag: "ACCOUNTING SYNC",
        },
        {
          step: "STEP 03",
          title: "Self-Service Returns & Support",
          desc: "Customers lodge returns via self-service portal. The system generates courier return codes and drafts accounting credit notes.",
          tag: "RETURN PORTAL",
        },
        {
          step: "STEP 04",
          title: "Wave Picking & Dispatch (Blueprint)",
          desc: "Architectural blueprint for route optimization across warehouse aisles and courier label printing via Balíkobot.",
          tag: "LOGISTICS BLUEPRINT",
        },
      ],
      impactMetrics: [
        { value: "100%", label: "Human-in-the-Loop review", sub: "Catalog copy approved before publishing" },
        { value: "No retyping", label: "Self-service return intake", sub: "Customer submits, the system drafts the credit note for approval" },
        { value: "People handle exceptions", label: "Payment reconciliation", sub: "Automatic invoice matching in ERP" },
        { value: "Design", label: "Labels via Balíkobot", sub: "Follow-on step, design only so far" },
      ],
      demo2dTitle: "Launch 2D Dispatch Cockpit →",
      demo2dUrl: "/demo/ecommerce?lang=en",
      demo3dTitle: "3D Warehouse Twin (WebGL) →",
      demo3dUrl: "/demo/ecommerce-3d.html",
    },
  },

  resort: {
    cs: {
      slug: "resort",
      sectorKey: "hospitality",
      sectorLabel: "Hotelnictví & Restaurace",
      sectorHref: "/obory/hotelnictvi-restaurace",
      kicker: "UKÁZKOVÉ ŘEŠENÍ · HOTEL & RESORT",
      title: "Recepce, kuchyň a wellness v jednom systému: resort bez nočního přepisování",
      subhead: "Ukázka pro hotel nebo resort. Systém připraví odpověď hostovi v jeho jazyce a ověří termín v PMS, z fotky dodacího listu připraví příjemku do skladu a podle rezervací podá podklad pro směny i nákup. Odesílá a rozhoduje vždy váš personál.",
      kpi: "NÁVRH DO 30 S",
      kpiLabel: "Cíl: odpověď hostovi připravená ke schválení recepcí",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Ukázka na fiktivních datech",
      techStack: ["Hotelový PMS", "Pokladna a sklad (POS)", "Booking, e-mail a WhatsApp", "Čtení dokladů z fotky"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Recepce tráví hodiny odpověďmi na stejné dotazy v němčině, angličtině a polštině a v noci zprávy čekají do rána. Kuchař po zavírací době přepisuje papírové dodací listy do skladu a směny i nákup se plánují odhadem.",
      problemPoints: [
        "Rutinní dotazy hostů v několika jazycích a ruční dohledávání v PMS",
        "Papírové dodací listy přepisované do skladu po zavírací době",
        "Směny a nákup surovin podle odhadu, volné termíny wellness propadají",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Systém sbírá zprávy hostů z Bookingu, e-mailu i WhatsAppu, ověří termín a dostupnost v PMS a připraví odpověď v jazyce hosta. Recepční ji jen zkontroluje a odešle. Kuchyň vyfotí dodací list a příjemka čeká ve skladu ke kontrole.",
      solutionPoints: [
        "Návrhy odpovědí v jazyce hosta i v noci; odesílá je až recepce",
        "Příjemka do skladu z fotky dodacího listu, ke kontrole kuchařem",
        "Podklad pro směny a nákup podle potvrzených rezervací",
        "Nabídka volných termínů wellness a stolů před příjezdem hosta",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Zprávy hostů",
          desc: "Dotazy z Bookingu, e-mailu i WhatsAppu skončí v jedné frontě. Systém rozpozná jazyk, termín a požadavek, ověří je v PMS a připraví odpověď ke schválení.",
          tag: "ODPOVĚDI HOSTŮM",
          checks: ["Booking, e-mail a WhatsApp v jedné frontě", "Termín a dostupnost ověřené v PMS", "Reklamace a slevy předá vedoucí recepce"],
        },
        {
          step: "KROK 02",
          title: "Dodací listy z fotky",
          desc: "Kuchař vyfotí papírový dodací list mobilem. Systém přečte položky, množství, ceny a DPH a připraví příjemku v pokladním skladu.",
          tag: "PŘÍJEMKA Z FOTKY",
          checks: ["Fotka dodacího listu z mobilu", "Položky, ceny a DPH", "Příjemka ke kontrole před zápisem"],
        },
        {
          step: "KROK 03",
          title: "Směny a nákup",
          desc: "Podle potvrzených rezervací systém ukáže očekávanou obsazenost hotelu i restaurace. Vedoucí z toho sestaví směny a objednávku surovin.",
          tag: "PLÁN PROVOZU",
          checks: ["Obsazenost podle potvrzených rezervací", "Podklad pro rozpis směn", "Odhad nákupu surovin"],
        },
        {
          step: "KROK 04",
          title: "Wellness a restaurace",
          desc: "Před příjezdem dostane host nabídku volných procedur a stolů. Co si vybere, se zapíše zpět do rezervace.",
          tag: "DOPLŇKOVÉ SLUŽBY",
          checks: ["Volné termíny wellness a stolů", "Nabídka před příjezdem hosta", "Rezervace zpět do PMS"],
        },
      ],
      architectureNote: "Ukázka běží na fiktivních datech. Kterou část má smysl spustit u vás jako první, posoudíme na konzultaci a ověříme v pilotu na vašem provozu.",
      showcase: {
        kind: "inbox",
        eyebrow: "RECEPCE V PRAXI",
        title: "Jak vypadá ranní fronta zpráv na recepci",
        sub: "Vyberte zprávu a podívejte se, co systém rozpoznal, co ověřil v PMS a jakou odpověď připravil. Hosté, rezervace i odpovědi jsou fiktivní.",
      },
      beforeAfter: {
        title: "Co se pro hotel mění",
        sub: "Popisujeme změnu postupu. Kolik času to ušetří právě vám, změříme v pilotu.",
        rows: [
          { area: "Dotazy hostů", before: "Recepce píše odpovědi ručně a noční zprávy čekají do rána", after: "Odpověď v jazyce hosta je připravená, recepce ji jen zkontroluje a odešle" },
          { area: "Dodací listy", before: "Kuchař po zavírací době přepisuje papírové dodáky", after: "Fotka z mobilu a příjemka připravená ke kontrole" },
          { area: "Směny a nákup", before: "Odhad podle zkušenosti", after: "Podklad podle potvrzených rezervací" },
          { area: "Wellness a restaurace", before: "Volné termíny propadnou, host se o nich nedozví", after: "Host dostane nabídku volných termínů před příjezdem" },
        ],
      },
      // The before/after rows replace the target cards until there are measured numbers
      impactMetrics: [],
      demo2dTitle: "Spustit demo resortu →",
      demo2dUrl: "/demo/resort",
    },
    en: {
      slug: "resort",
      sectorKey: "hospitality",
      sectorLabel: "Hotels & Restaurants",
      sectorHref: "/industries/hospitality-restaurants",
      kicker: "SOLUTION SHOWCASE · HOTEL & RESORT",
      title: "Front Desk, Kitchen and Spa in One System: A Resort Without Late-Night Retyping",
      subhead: "A showcase for a hotel or resort. The system drafts a reply in the guest's language and checks the dates in the PMS, turns a delivery-note photo into a stock receipt, and gives a basis for shifts and purchasing from the bookings. Your staff always send and decide.",
      kpi: "DRAFT IN 30 S",
      kpiLabel: "Target: guest reply ready for front-desk approval",
      payback: "Calculated from your data in the pilot",
      status: "Showcase on fictional data",
      techStack: ["Hotel PMS", "POS and stock", "Booking, email and WhatsApp", "Reading documents from photos"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "The front desk spends hours answering the same questions in German, English and Polish, and night messages wait until morning. After closing, the chef retypes paper delivery notes into stock, and shifts and purchasing are planned by guesswork.",
      problemPoints: [
        "Routine guest questions in several languages and manual lookups in the PMS",
        "Paper delivery notes retyped into stock after closing time",
        "Shifts and purchasing by guesswork, free spa slots go unused",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "The system collects guest messages from Booking, email and WhatsApp, checks dates and availability in the PMS, and drafts a reply in the guest's language. The receptionist only reviews and sends it. The kitchen photographs a delivery note and the stock receipt waits for review.",
      solutionPoints: [
        "Reply drafts in the guest's language, even at night; the front desk sends them",
        "A stock receipt from a delivery-note photo, for the chef to review",
        "A basis for shifts and purchasing from confirmed bookings",
        "Free spa and table slots offered before the guest arrives",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Guest Messages",
          desc: "Questions from Booking, email and WhatsApp land in one queue. The system recognises the language, dates and request, checks them in the PMS and drafts a reply for approval.",
          tag: "GUEST REPLIES",
          checks: ["Booking, email and WhatsApp in one queue", "Dates and availability checked in the PMS", "Complaints and discounts go to the front-desk manager"],
        },
        {
          step: "STEP 02",
          title: "Delivery Notes from a Photo",
          desc: "The chef photographs a paper delivery note. The system reads items, quantities, prices and VAT and prepares a receipt in POS stock.",
          tag: "RECEIPT FROM PHOTO",
          checks: ["Delivery-note photo from a phone", "Items, prices and VAT", "Receipt reviewed before it is posted"],
        },
        {
          step: "STEP 03",
          title: "Shifts and Purchasing",
          desc: "From confirmed bookings the system shows expected occupancy of the hotel and restaurant. The manager builds shifts and the ingredient order from it.",
          tag: "OPERATIONS PLAN",
          checks: ["Occupancy from confirmed bookings", "Basis for the shift roster", "Estimate for ingredient purchasing"],
        },
        {
          step: "STEP 04",
          title: "Spa and Restaurant",
          desc: "Before arrival the guest is offered free treatments and tables. What they choose is written back to the booking.",
          tag: "EXTRA SERVICES",
          checks: ["Free spa slots and tables", "Offer before the guest arrives", "Booking written back to the PMS"],
        },
      ],
      architectureNote: "The showcase runs on fictional data. Which part makes sense to start with at your place we assess in the consultation and verify in a pilot on your operation.",
      showcase: {
        kind: "inbox",
        eyebrow: "FRONT DESK IN PRACTICE",
        title: "What the morning message queue looks like",
        sub: "Pick a message and see what the system recognised, what it checked in the PMS and which reply it drafted. Guests, bookings and replies are fictional.",
      },
      beforeAfter: {
        title: "What Changes for the Hotel",
        sub: "We describe the change in the workflow. How much time it saves you we measure in the pilot.",
        rows: [
          { area: "Guest questions", before: "The front desk writes replies by hand and night messages wait until morning", after: "A reply in the guest's language is ready; the front desk reviews and sends it" },
          { area: "Delivery notes", before: "The chef retypes paper delivery notes after closing", after: "A phone photo and a receipt ready for review" },
          { area: "Shifts and purchasing", before: "Guesswork based on experience", after: "A basis from confirmed bookings" },
          { area: "Spa and restaurant", before: "Free slots go unused and guests never hear of them", after: "Guests get an offer of free slots before arrival" },
        ],
      },
      // The before/after rows replace the target cards until there are measured numbers
      impactMetrics: [],
      demo2dTitle: "Explore Live Resort Preview →",
      demo2dUrl: "/demo/resort?lang=en",
    },
  },

  developer: {
    cs: {
      slug: "developer",
      sectorKey: "realestate",
      sectorLabel: "Reality & Development",
      sectorHref: "/obory/reality-development",
      kicker: "SPOUŠTÍME U DEVELOPERA · REALITY & DEVELOPMENT",
      title: "Od inzerátu po stavbu: jeden systém pro developera",
      subhead: "Systém pro investičního developera, který právě spouštíme. Najde příležitosti a u každé ukáže katastr, záplavové území a terén. Naši stavební inženýři posoudí, zda se hodí ke stavbě, rekonstrukci nebo koupi, a rozpracované stavby developer vidí ve 3D z běžných fotek z mobilu.",
      kpi: "RIZIKA PŘED KOUPÍ",
      kpiLabel: "Cíl: katastr, záplavy a terén v jednom přehledu, rozhoduje člověk",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Spuštěno · test na ostrých datech",
      live: true,
      techStack: ["Katastr ČÚZK (WSDP)", "Insolvenční rejstřík ISIR", "PhasQ · geodata a DPZ", "3D model z fotografií", "Napojení na CRM"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Developer potřebuje rychle poznat, které nabídky stojí za prohlídku. Katastr, insolvence, záplavové mapy a terén se dohledávají ručně v různých zdrojích a podstatná rizika se často ukážou až po koupi. U rozpracovaných staveb pak vedení zná skutečný stav jen z telefonátů a fotek v chatu.",
      problemPoints: [
        "Hodiny dohledávání vlastníků, břemen a insolvencí u každé nabídky",
        "Záplavové území ani nevhodný terén se v inzerátu nedočtete",
        "Stav rozpracovaných staveb vedení vidí jen z fotek rozeslaných v chatu",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Systém sleduje trh a insolvence a ke každé zajímavé nemovitosti připraví přehled z katastru a geo-prověrku z technologie PhasQ, kterou sami vyvíjíme. Naši stavební inženýři z podkladu posoudí, zda se nemovitost hodí ke stavbě, rekonstrukci nebo koupi. Stavby, které developer už má, sleduje ve 3D.",
      solutionPoints: [
        "Přehled z katastru: vlastníci, podíly, věcná břemena a zástavy, kontrola ISIR",
        "Geo-prověrka přes PhasQ: záplavové území, reliéf a sklon terénu v jednom semaforu",
        "Posouzení vhodnosti ke stavbě, rekonstrukci nebo koupi od našich stavebních inženýrů",
        "Mapa projektů: klik na lokalitu otevře 3D model aktuálního stavu stavby",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Nabídky, katastr a ISIR",
          desc: "Systém sleduje inzerci, dražby a insolvenční rejstřík a vybere nabídky podle investičních kritérií. Ke každé stáhne z katastru (ČÚZK WSDP) list vlastnictví s břemeny a zástavami.",
          tag: "MARKET & ČÚZK",
          checks: ["Inzerce, dražby a insolvence", "List vlastnictví a spoluvlastníci", "Věcná břemena a zástavy"],
          status: "Spuštěno · test na ostrých datech",
        },
        {
          step: "KROK 02",
          title: "Geo-prověrka přes PhasQ",
          desc: "Naše technologie PhasQ vyhodnotí z geodat a dálkového průzkumu Země, zda nemovitost leží v záplavovém území, jaký má terén reliéf a sklon a co dalšího může stavbu zkomplikovat. Výsledkem je srozumitelný semafor.",
          tag: "PHASQ GEO-CHECK",
          checks: ["Záplavové území", "Reliéf a sklon terénu", "Další rizika lokality"],
          status: "Spuštěno · test na ostrých datech",
        },
        {
          step: "KROK 03",
          title: "Posouzení stavebními inženýry",
          desc: "Naši stavební inženýři z podkladu posoudí, zda se nemovitost hodí ke stavbě, rekonstrukci nebo koupi. Spolu s výnosovým modelem vznikne akviziční list pro vedení.",
          tag: "ENGINEERING REVIEW",
          checks: ["Vhodnost ke stavbě", "Vhodnost k rekonstrukci nebo koupi", "Výnosový model a akviziční list"],
          status: "Spuštěno · test na ostrých datech",
        },
        {
          step: "KROK 04",
          title: "Stav stavby ve 3D",
          desc: "Dělníci nebo stavbyvedoucí nafotí stavbu běžným mobilem. Developer klikne na lokalitu v mapě projektů a vidí 3D model aktuálního stavu, aniž by musel na stavbu.",
          tag: "3D SITE VIEW",
          checks: ["Fotky z mobilu od lidí na stavbě", "Mapa všech projektů", "3D model aktuálního stavu"],
          status: "Spuštěno · test na ostrých datech",
        },
      ],
      architectureNote: "Všechny čtyři moduly jsou spuštěné a testujeme je na ostrých datech klienta. Naměřená čísla doplníme po prvním měřeném období, do té doby uvádíme jen cíle.",
      showcase: {
        kind: "site3d",
        eyebrow: "STAVBY VE 3D",
        title: "Stavba ve 3D z fotek z mobilu",
        sub: "Developer klikne na projekt a vidí jeho aktuální stav. Projekty jsou fiktivní a modely jsou skutečné 3D skeny třetích stran, modely klienta nezveřejňujeme.",
      },
      beforeAfter: {
        title: "Co se pro developera mění",
        sub: "Popisujeme změnu postupu. Čísla doplníme, až je na ostrém provozu změříme.",
        rows: [
          { area: "Prověrka nabídky", before: "Katastr, ISIR, záplavové mapy a terén ručně v různých zdrojích", after: "Jeden přehled ke každé nabídce ještě před prohlídkou" },
          { area: "Rizika lokality", before: "Záplavy nebo nevhodný terén se často ukážou až po koupi", after: "Semafor z PhasQ u každé nabídky, rozhoduje člověk" },
          { area: "Rozhodnutí o koupi", before: "Podle zkušenosti a toho, co je vidět v inzerátu", after: "S posouzením stavebního inženýra a výnosovým modelem" },
          { area: "Stav stavby", before: "Telefonáty a fotky rozeslané v chatu", after: "3D model po kliknutí na lokalitu v mapě projektů" },
        ],
      },
      // The before/after rows replace the target cards until there are measured numbers
      impactMetrics: [],
      demo2dTitle: "Spustit demo akvizic →",
      demo2dUrl: "/demo/developer",
    },
    en: {
      slug: "developer",
      sectorKey: "realestate",
      sectorLabel: "Real Estate & Development",
      sectorHref: "/industries/real-estate-development",
      kicker: "LAUNCHING WITH A DEVELOPER · REAL ESTATE & DEVELOPMENT",
      title: "From Listing to Building Site: One System for a Developer",
      subhead: "A system we are launching with an investment developer. It finds opportunities and shows the cadastre, flood zone and terrain for each one. Our civil engineers assess whether it suits new construction, renovation or purchase, and the developer sees ongoing builds in 3D from ordinary phone photos.",
      kpi: "RISKS BEFORE PURCHASE",
      kpiLabel: "Target: cadastre, flood risk and terrain in one overview; a person decides",
      payback: "Calculated from your data in the pilot",
      status: "Live · testing on real data",
      live: true,
      techStack: ["Czech Land Registry (ČÚZK WSDP)", "Insolvency Registry (ISIR)", "PhasQ · geodata & remote sensing", "3D model from photos", "CRM connection"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "A developer needs to tell quickly which listings are worth a site visit. The cadastre, insolvencies, flood maps and terrain are checked by hand across different sources, and the important risks often show up only after the purchase. On ongoing builds, management knows the real state only from phone calls and photos in a chat.",
      problemPoints: [
        "Hours tracing owners, easements and insolvencies for every listing",
        "No listing tells you about a flood zone or unsuitable terrain",
        "Management sees ongoing builds only through photos sent around in a chat",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "The system tracks the market and insolvencies and prepares a cadastre overview and a geo-check from PhasQ, a technology we develop ourselves, for every interesting property. Our civil engineers use it to assess whether the property suits construction, renovation or purchase. Sites the developer already owns are tracked in 3D.",
      solutionPoints: [
        "Cadastre overview: owners, shares, easements and liens, plus an ISIR check",
        "PhasQ geo-check: flood zone, terrain relief and slope in one traffic light",
        "Suitability for construction, renovation or purchase, assessed by our civil engineers",
        "Project map: one click on a location opens a 3D model of the current site",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Listings, Cadastre & ISIR",
          desc: "The system tracks listings, auctions and the insolvency register and picks offers that match the investment criteria. For each one it pulls the title deed with easements and liens from the Land Registry (ČÚZK WSDP).",
          tag: "MARKET & ČÚZK",
          checks: ["Listings, auctions and insolvencies", "Title deed and co-owners", "Easements and liens"],
          status: "Live · testing on real data",
        },
        {
          step: "STEP 02",
          title: "PhasQ Geo-Check",
          desc: "Our PhasQ technology uses geodata and remote sensing to tell whether the property lies in a flood zone, what relief and slope the terrain has, and what else could complicate a build. The result is a clear traffic light.",
          tag: "PHASQ GEO-CHECK",
          checks: ["Flood zone", "Terrain relief and slope", "Other location risks"],
          status: "Live · testing on real data",
        },
        {
          step: "STEP 03",
          title: "Civil Engineering Review",
          desc: "Our civil engineers use the brief to assess whether the property suits new construction, renovation or purchase. Together with the yield model, it becomes an acquisition memo for management.",
          tag: "ENGINEERING REVIEW",
          checks: ["Suitability for construction", "Suitability for renovation or purchase", "Yield model and acquisition memo"],
          status: "Live · testing on real data",
        },
        {
          step: "STEP 04",
          title: "The Site in 3D",
          desc: "Workers or the site manager take photos with an ordinary phone. The developer clicks the location on the project map and sees a 3D model of the current state without travelling to the site.",
          tag: "3D SITE VIEW",
          checks: ["Phone photos from people on site", "Map of all projects", "3D model of the current state"],
          status: "Live · testing on real data",
        },
      ],
      architectureNote: "All four modules are live and we are testing them on the client's real data. Measured numbers will follow after the first measured period; until then we show targets only.",
      showcase: {
        kind: "site3d",
        eyebrow: "SITES IN 3D",
        title: "The Site in 3D from Phone Photos",
        sub: "The developer clicks a project and sees its current state. The projects are fictional and the models are real third-party 3D scans; we do not publish the client's models.",
      },
      beforeAfter: {
        title: "What Changes for the Developer",
        sub: "We describe the change in the workflow. Numbers follow once we measure them in live operation.",
        rows: [
          { area: "Checking a listing", before: "Cadastre, ISIR, flood maps and terrain by hand across different sources", after: "One overview for every listing before the site visit" },
          { area: "Location risks", before: "A flood zone or unsuitable terrain often shows up after the purchase", after: "A PhasQ traffic light for every listing; a person decides" },
          { area: "Purchase decision", before: "Based on experience and what the listing shows", after: "With a civil engineer's review and a yield model" },
          { area: "Site status", before: "Phone calls and photos sent around in a chat", after: "A 3D model one click away on the project map" },
        ],
      },
      // The before/after rows replace the target cards until there are measured numbers
      impactMetrics: [],
      demo2dTitle: "Launch Deal Due-Diligence Preview →",
      demo2dUrl: "/demo/developer?lang=en",
    },
  },
};

