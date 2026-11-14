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
  /** Deployed at a client in live operation or measuring data on fresh projects. */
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
  /** An interactive showcase after the architecture: the 3D site viewer, guest inbox, or surface dispatch hub. */
  showcase?: { kind: "site3d" | "inbox" | "dispatch"; eyebrow: string; title: string; sub: string };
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
      kicker: "KONCEPTUÁLNÍ NÁVRH ŘEŠENÍ · STROJÍRENSTVÍ (NENÍ PILOT)",
      title: "Vytěžování výkresů a předkalkulace zakázek: návrh nabídky ke kontrole technologem",
      subhead: "Koncepční návrh možného řešení pro strojírenskou výrobu: ukázka, jak by v praxi mohlo fungovat automatické vytěžování výkresů v PDF/CAD a odhad pracnosti se schválením technologem. Upozornění: Jedná se pouze o koncepční návrh možného fungování, nejedná se o nasazený pilot.",
      kpi: "NÁVRH DO 20 MIN",
      kpiLabel: "Cíl konceptu: kalkulace běžného dílu ke kontrole technologem",
      payback: "Koncepční návrh možného řešení",
      status: "Koncepční návrh – ukázka jak by to mohlo vypadat (není pilot)",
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
      kicker: "CONCEPTUAL DESIGN PROPOSAL · MANUFACTURING (NOT A PILOT)",
      title: "Automated Drawing Extraction & Job Estimation: Quote Drafts for Engineer Review",
      subhead: "Conceptual design proposal for custom CNC machining: a demonstration of how technical drawing parsing (PDF/CAD) and labor estimation could operate for engineer review. Notice: This is an architectural design proposal of how it could work, not a deployed pilot.",
      kpi: "DRAFT IN 20 MIN",
      kpiLabel: "Concept target: cost draft of a typical part for engineer review",
      payback: "Architectural design proposal",
      status: "Design proposal – conceptual showcase (not a pilot)",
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
      status: "V provozu, ale data měříme – jde o čerstvé projekty",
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
      status: "In operation · Measuring data on fresh deployments",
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
      sectorLabel: "Hotelnictví & Gastro",
      sectorHref: "/obory/hotelnictvi-restaurace",
      kicker: "PŘÍPADOVÁ STUDIE · RESORT S 29 POKOJI",
      title: "Celý provoz resortu v jednom systému: recepce, restaurace, wellness, směny i sklad",
      subhead: "Resort s 29 pokoji a 72 lůžky, restaurací, wellness a sály pro akce do 150 lidí. Jeden systém nad PMS a pokladnou: odpovědi hostům, nabídky na akce, upsell restaurace a wellness, plán směn, sklad s predikcí, co dojde, a přehled obsluhy stolů. Odesílá a schvaluje vždy personál.",
      kpi: "3 SEKUNDY",
      kpiLabel: "Cíl: návrh odpovědi hostovi v jeho jazyce za 3 sekundy, recepce jen schválí",
      payback: "Návratnost spočítáme z dat vašeho provozu v pilotu",
      status: "V provozu v resortu s 29 pokoji",
      live: true,
      techStack: ["Hotelové PMS API (HotelTime, Previo, Mews)", "Gastro & Pokladní POS", "Multilingual RAG (20+ jazyků)", "Mobile Vision OCR (dodací listy)", "Roster & Capacity Engine"],
      problemTitle: "Problém: Malý tým na recepci a spousta různorodých poptávek",
      problemDesc: "V menším resortu se všechno točí kolem pár lidí. Recepce odpovídá hostům a skládá nabídky na akce, kuchyň objednává od oka, směny se plánují v tabulce a nikdo přesně neví, které stoly v restauraci vydělávají a kde obsluha nestíhá. Data přitom leží v PMS a pokladně, jen je nikdo nedává dohromady.",
      problemPoints: [
        "Recepce ručně odpovídá hostům a skládá nabídky na svatby a firemní akce",
        "Restaurace a wellness se hostům nabízí až na místě, pokud vůbec",
        "Směny se plánují odhadem, ne podle obsazenosti a akcí",
        "Suroviny docházejí nečekaně nebo se objednávají zbytečně dvakrát",
        "Chybí přehled, které stoly jsou nejvytíženější a jak rychle se obsluhuje",
      ],
      solutionTitle: "Řešení s AerisQ: asistivní AI napojená na PMS a pokladnu",
      solutionDesc: "Asistivní AI napojená na PMS a pokladnu spojí data, která resort už má. Připraví odpovědi a nabídky, sama nabídne restauraci a wellness ve správnou chvíli, navrhne směny podle obsazenosti, hlídá sklad a předpoví, co kdy dojde, a ukáže, jak se v restauraci obsluhuje. Rozhoduje a odesílá vždy člověk.",
      solutionPoints: [
        "Návrh odpovědi hostovi do 3 s a první verze nabídky na akci",
        "Automatický upsell restaurace a wellness před příjezdem i během pobytu",
        "Návrh směn podle obsazenosti pokojů, restaurace a akcí",
        "Sklad: co je koupené, co chybí a kdy co dojde",
        "Analýza obsluhy stolů: obsazenost, rychlost obsluhy a obrátka",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "MODUL 01",
          title: "Odpovědi hostům a nabídky na akce",
          desc: "Dotazy z Bookingu, e-mailu i WhatsAppu se sejdou na jednom místě. Asistivní AI ověří termín a volné pokoje v PMS, do 3 sekund připraví odpověď v jazyce hosta a u svatby nebo firemní akce poskládá první nabídku ze sálu, pokojů a menu.",
          tag: "RECEPCE",
          checks: ["Odpověď v jazyce hosta do 3 s", "Nabídka na akci ze sálu, pokojů a menu", "Odesílá recepce"],
        },
        {
          step: "MODUL 02",
          title: "Automatický upsell restaurace a wellness",
          desc: "Podle rezervace a historie hosta systém sám nabídne stůl v restauraci, degustaci nebo volný termín ve wellness. Před příjezdem i během pobytu, ve správnou chvíli a jen to, co je opravdu volné.",
          tag: "UPSELL",
          checks: ["Nabídka před příjezdem i během pobytu", "Jen volné termíny a stoly", "Rezervace se zapíše zpět do PMS"],
        },
        {
          step: "MODUL 03",
          title: "Plánování směn",
          desc: "Z obsazenosti pokojů, rezervací stolů a plánovaných akcí systém navrhne, kolik lidí je potřeba na recepci, v kuchyni, na place i na úklidu. Vedoucí rozpis jen upraví a potvrdí.",
          tag: "SMĚNY",
          checks: ["Podle obsazenosti a akcí", "Recepce, kuchyň, plac i úklid", "Rozpis potvrzuje vedoucí"],
        },
        {
          step: "MODUL 04",
          title: "Sklad: co je koupené a co kdy dojde",
          desc: "Kuchař vyfotí dodací list a příjemka čeká ve skladu. Systém porovná nákupy s prodejem z pokladny, ukáže, co chybí, a podle obsazenosti a plánovaných akcí předpoví, kdy která surovina dojde.",
          tag: "SKLAD & PREDIKCE",
          checks: ["Příjemka z fotky dodacího listu", "Co je koupené a co chybí", "Predikce, kdy co dojde"],
        },
        {
          step: "MODUL 05",
          title: "Analýza obsluhy stolů",
          desc: "Z pokladny systém vyčte, které stoly jsou nejvíc obsazené, jak dlouho host čeká na objednávku a na účet a jak rychle se stůl znovu obsadí. Vedení vidí, kde obsluha nestíhá a kde se dají přidat místa.",
          tag: "RESTAURACE",
          checks: ["Obsazenost jednotlivých stolů", "Rychlost obsluhy a čekání na účet", "Obrátka stolů podle času"],
        },
      ],
      architectureNote: "Systém integrujeme do vašeho stávajícího PMS (HotelTime, Previo, Mews) a gastro pokladny. Kterou část má smysl spustit u vás jako první, posoudíme na 30minutové konzultaci a ověříme v pilotu na vašem provozu.",
      showcase: {
        kind: "inbox",
        eyebrow: "PROVOZ RESORTU V PRAXI",
        title: "Interaktivní náhled: Celkový operační systém hotelu a resortu",
        sub: "Přepínejte mezi recepcí, kuchyní a plánováním provozu: vyzkoušejte odbavení zpráv hostů, vytěžení papírového dodacího listu z mobilu do skladu i rozpis směn podle obsazenosti.",
      },
      beforeAfter: {
        title: "Co se pro resort mění",
        sub: "Kolik času a peněz to ušetří právě vám, změříme v pilotu na vašem provozu.",
        rows: [
          { area: "Recepce", before: "Odpovědi a nabídky na akce se píšou ručně, často až druhý den", after: "Návrh odpovědi do 3 s a první nabídka na akci hned po poptávce" },
          { area: "Restaurace a wellness", before: "Host se o volných termínech dozví až na místě", after: "Automatická nabídka před příjezdem i během pobytu" },
          { area: "Směny", before: "Rozpis v tabulce podle odhadu", after: "Návrh směn podle obsazenosti a akcí, vedoucí jen potvrdí" },
          { area: "Sklad", before: "Suroviny dojdou nečekaně, dodáky se přepisují po zavíračce", after: "Příjemka z fotky a předpověď, kdy co dojde" },
          { area: "Obsluha stolů", before: "Nikdo neví, které stoly vydělávají a kde se čeká", after: "Přehled obsazenosti stolů, rychlosti obsluhy a obrátky" },
        ],
      },
      impactMetrics: [
        { value: "3 s", label: "Návrh odpovědi hostovi", sub: "Cíl: ve 20+ jazycích, ověřený v PMS, ke schválení jedním klikem" },
        { value: "5 modulů", label: "Jeden systém pro celý resort", sub: "Recepce, upsell, směny, sklad a restaurace nad PMS a pokladnou" },
        { value: "29 pokojů", label: "Velikost resortu", sub: "72 lůžek, restaurace, wellness a sály pro akce do 150 lidí" },
        { value: "Predikce", label: "Kdy co dojde ve skladu", sub: "Cíl: podle obsazenosti, akcí a prodeje z pokladny" },
      ],
      demo2dTitle: "Spustit demo resortu →",
      demo2dUrl: "/demo/resort",
    },
    en: {
      slug: "resort",
      sectorKey: "hospitality",
      sectorLabel: "Hotels & Restaurants",
      sectorHref: "/industries/hospitality-restaurants",
      kicker: "CASE STUDY · 29-ROOM RESORT",
      title: "The Whole Resort in One System: Front Desk, Restaurant, Spa, Shifts and Stock",
      subhead: "A resort with 29 rooms and 72 beds, a restaurant, spa and halls for events of up to 150 people. One system on top of the PMS and POS: guest replies, event proposals, restaurant and spa upsell, shift planning, stock with run-out prediction, and an overview of table service. Staff always send and approve.",
      kpi: "3 SECONDS",
      kpiLabel: "Target: guest reply drafted in their language in 3 seconds, front desk approves in one click",
      payback: "Payback calculated from your own data in the pilot",
      status: "Live at a 29-room resort",
      live: true,
      techStack: ["Hotel PMS API (HotelTime, Previo, Mews)", "Dining & Retail POS", "Multilingual RAG (20+ languages)", "Mobile Vision OCR (delivery notes)", "Roster & Capacity Engine"],
      problemTitle: "The Problem: A Small Front Desk and Many Different Requests",
      problemDesc: "In a smaller resort everything rests on a few people. The front desk answers guests and builds event proposals, the kitchen orders by feel, shifts are planned in a spreadsheet, and nobody knows exactly which restaurant tables earn the most or where service falls behind. The data sits in the PMS and POS, nobody just puts it together.",
      problemPoints: [
        "The front desk answers guests and builds wedding and event proposals by hand",
        "Restaurant and spa are offered only on arrival, if at all",
        "Shifts are planned by guesswork, not by occupancy and events",
        "Ingredients run out unexpectedly or get ordered twice",
        "No overview of the busiest tables or how fast guests are served",
      ],
      solutionTitle: "The Solution with AerisQ: Assistive AI Connected to the PMS and POS",
      solutionDesc: "Assistive AI connected to the PMS and POS joins the data the resort already has. It drafts replies and proposals, offers the restaurant and spa at the right moment, suggests shifts from occupancy, watches stock and predicts what runs out when, and shows how the restaurant is served. A person always decides and sends.",
      solutionPoints: [
        "A guest reply draft within 3 s and a first event proposal",
        "Automatic restaurant and spa upsell before arrival and during the stay",
        "Shift suggestions from room, restaurant and event occupancy",
        "Stock: what was bought, what is missing and when it runs out",
        "Table service analytics: occupancy, service speed and turnover",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "MODULE 01",
          title: "Guest Replies and Event Proposals",
          desc: "Messages from Booking, email and WhatsApp land in one place. Assistive AI checks dates and free rooms in the PMS, drafts a reply in the guest's language within 3 seconds, and for a wedding or corporate event assembles a first proposal from hall, rooms and menu.",
          tag: "FRONT DESK",
          checks: ["Reply in the guest's language within 3 s", "Event proposal from hall, rooms and menu", "The front desk sends it"],
        },
        {
          step: "MODULE 02",
          title: "Automatic Restaurant and Spa Upsell",
          desc: "Based on the booking and guest history the system offers a restaurant table, a tasting or a free spa slot by itself. Before arrival and during the stay, at the right moment, and only what is actually free.",
          tag: "UPSELL",
          checks: ["Offers before arrival and during the stay", "Only free slots and tables", "Booking written back to the PMS"],
        },
        {
          step: "MODULE 03",
          title: "Shift Planning",
          desc: "From room occupancy, table bookings and planned events the system suggests how many people are needed at the front desk, in the kitchen, on the floor and in housekeeping. The manager only adjusts and confirms.",
          tag: "SHIFTS",
          checks: ["Based on occupancy and events", "Front desk, kitchen, floor and housekeeping", "The manager confirms the roster"],
        },
        {
          step: "MODULE 04",
          title: "Stock: What Was Bought and What Runs Out When",
          desc: "The chef photographs a delivery note and the stock receipt is waiting. The system compares purchases with POS sales, shows what is missing and predicts from occupancy and planned events when each ingredient runs out.",
          tag: "STOCK & PREDICTION",
          checks: ["Stock receipt from a delivery-note photo", "What was bought and what is missing", "Prediction of what runs out when"],
        },
        {
          step: "MODULE 05",
          title: "Table Service Analytics",
          desc: "From the POS the system reads which tables are busiest, how long guests wait for ordering and for the bill, and how quickly a table is seated again. Management sees where service falls behind and where seats can be added.",
          tag: "RESTAURANT",
          checks: ["Occupancy of each table", "Service speed and waiting for the bill", "Table turnover by time of day"],
        },
      ],
      architectureNote: "We integrate directly with your existing PMS (HotelTime, Previo, Mews) and POS. We assess which module to deploy first during the 30-minute consultation and verify it in a pilot on your live operations.",
      showcase: {
        kind: "inbox",
        eyebrow: "RESORT OPERATIONS IN PRACTICE",
        title: "Interactive Preview: Full Resort Operations Suite",
        sub: "Switch across front desk, kitchen, and operational planning: test guest message handling, mobile camera delivery note OCR to inventory, and occupancy-driven shift schedules.",
      },
      beforeAfter: {
        title: "What Changes for the Resort",
        sub: "How much time and money it saves you we measure in the pilot on your operation.",
        rows: [
          { area: "Front desk", before: "Replies and event proposals written by hand, often the next day", after: "Reply draft in 3 s and a first event proposal right after the inquiry" },
          { area: "Restaurant and spa", before: "Guests learn about free slots only on arrival", after: "Automatic offers before arrival and during the stay" },
          { area: "Shifts", before: "Roster in a spreadsheet by guesswork", after: "Shift suggestions from occupancy and events, the manager confirms" },
          { area: "Stock", before: "Ingredients run out unexpectedly, notes retyped after closing", after: "Receipt from a photo and a prediction of what runs out when" },
          { area: "Table service", before: "Nobody knows which tables earn the most or where guests wait", after: "Overview of table occupancy, service speed and turnover" },
        ],
      },
      impactMetrics: [
        { value: "3 s", label: "Guest reply draft", sub: "Target: in 20+ languages, checked in the PMS, approved in one click" },
        { value: "5 modules", label: "One system for the whole resort", sub: "Front desk, upsell, shifts, stock and restaurant on top of the PMS and POS" },
        { value: "29 rooms", label: "Resort size", sub: "72 beds, restaurant, spa and halls for events of up to 150 people" },
        { value: "Prediction", label: "What runs out in stock and when", sub: "Target: from occupancy, events and POS sales" },
      ],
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
      kicker: "PŘÍPADOVÁ STUDIE · V PROVOZU U DEVELOPERA",
      title: "Od inzerátu po stavbu: jeden systém pro investice a stavby",
      subhead: "Systém pro investice a stavby, který běží v provozu u developera: najde příležitosti a u každé ukáže katastr, záplavové území a terén. Systém podle stavebně-inženýrských norem připraví technické posouzení parcely a akviziční list pro vaše vedení, a rozpracované stavby ukazuje ve 3D z běžných fotek z mobilu.",
      kpi: "RIZIKA PŘED KOUPÍ",
      kpiLabel: "Cíl: katastr, záplavy a terén v jednom přehledu, rozhoduje člověk",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "V provozu u developera, čísla z prvního období teprve měříme",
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
      solutionDesc: "Systém sleduje trh a insolvence a ke každé zajímavé nemovitosti připraví přehled z katastru a geo-prověrku z technologie PhasQ, kterou sami vyvíjíme. Z podkladů automaticky vygeneruje technické posouzení a akviziční list pro rozhodnutí vašeho investičního týmu. Stavby, které developer už má, sleduje ve 3D.",
      solutionPoints: [
        "Přehled z katastru: vlastníci, podíly, věcná břemena a zástavy, kontrola ISIR",
        "Geo-prověrka přes PhasQ: záplavové území, reliéf a sklon terénu v jednom semaforu",
        "Technické posouzení vhodnosti ke stavbě či rekonstrukci a akviziční list pro investiční tým",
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
          title: "Inženýrské posouzení a akviziční list",
          desc: "Systém podle stavebně-inženýrských norem vyhodnotí data z katastru i terénu a sestaví akviziční list s výnosovým modelem pro finální rozhodnutí vašeho týmu.",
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
      architectureNote: "Moduly integrujeme přímo do vašeho stávajícího softwarového stacku (CRM, ISIR, ČÚZK WSDP a stavební deník). Který proces nasadit v pilotu jako první, vyhodnotíme na úvodní 30minutové technické konzultaci.",
      showcase: {
        kind: "site3d",
        eyebrow: "STAVBY VE 3D",
        title: "Stavba ve 3D z fotek z mobilu",
        sub: "Developer klikne na projekt a vidí jeho aktuální stav. Z důvodu ochrany know-how zobrazujeme zástupné 3D skeny třetích stran, modely konkrétního klienta nezveřejňujeme.",
      },
      beforeAfter: {
        title: "Co se pro developera mění",
        sub: "Porovnání původního ručního postupu a automatizovaného workflow v reálném developerském provozu.",
        rows: [
          { area: "Prověrka nabídky", before: "Katastr, ISIR, záplavové mapy a terén ručně v různých zdrojích", after: "Jeden přehled ke každé nabídce ještě před prohlídkou" },
          { area: "Rizika lokality", before: "Záplavy nebo nevhodný terén se často ukážou až po koupi", after: "Semafor z PhasQ u každé nabídky, rozhoduje člověk" },
          { area: "Rozhodnutí o koupi", before: "Podle zkušenosti a toho, co je vidět v inzerátu", after: "S kompletním inženýrským posouzením a výnosovým modelem" },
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
      kicker: "CASE STUDY · LIVE AT A DEVELOPER",
      title: "From Listing to Building Site: One System for Real Estate & Construction",
      subhead: "Showcase system for real estate and construction: it finds opportunities and shows the cadastre, flood zone, and terrain for each. The system applies civil engineering rules to compile a technical parcel evaluation and acquisition memo for your investment team, and tracks ongoing builds in 3D from mobile photos.",
      kpi: "RISKS BEFORE PURCHASE",
      kpiLabel: "Target: cadastre, flood risk and terrain in one overview; a person decides",
      payback: "Calculated from your data in the pilot",
      status: "Live at a developer, first-period numbers still being measured",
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
      solutionDesc: "The system tracks the market and insolvencies and prepares a cadastre overview and a geo-check from PhasQ, a technology we develop ourselves, for every interesting property. It automatically compiles an engineering assessment and acquisition memo for your investment team. Sites the developer already owns are tracked in 3D.",
      solutionPoints: [
        "Cadastre overview: owners, shares, easements and liens, plus an ISIR check",
        "PhasQ geo-check: flood zone, terrain relief and slope in one traffic light",
        "Technical suitability assessment for construction or renovation and acquisition memo for the investment team",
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
          title: "Engineering Due-Diligence & Memo",
          desc: "The system applies civil engineering logic to evaluate cadastral and terrain data, generating a structured acquisition memo with yield modeling for your team's final decision.",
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
      architectureNote: "We integrate directly with your existing software stack (CRM, ISIR, Land Registry and site logs). We assess which workflow to prioritize during the initial 30-minute consultation.",
      showcase: {
        kind: "site3d",
        eyebrow: "SITES IN 3D",
        title: "The Site in 3D from Phone Photos",
        sub: "The developer clicks a project and sees its current state. To protect commercial privacy, we show third-party 3D photogrammetry scans; we do not publish proprietary client models.",
      },
      beforeAfter: {
        title: "What Changes for the Developer",
        sub: "Comparing manual due-diligence and site tracking with automated intelligence in real-world operations.",
        rows: [
          { area: "Checking a listing", before: "Cadastre, ISIR, flood maps and terrain by hand across different sources", after: "One overview for every listing before the site visit" },
          { area: "Location risks", before: "A flood zone or unsuitable terrain often shows up after the purchase", after: "A PhasQ traffic light for every listing; a person decides" },
          { area: "Purchase decision", before: "Based on experience and what the listing shows", after: "With an engineering due-diligence memo and yield model" },
          { area: "Site status", before: "Phone calls and photos sent around in a chat", after: "A 3D model one click away on the project map" },
        ],
      },
      // The before/after rows replace the target cards until there are measured numbers
      impactMetrics: [],
      demo2dTitle: "Launch Deal Due-Diligence Preview →",
      demo2dUrl: "/demo/developer?lang=en",
    },
  },
  "renovace-povrchu": {
    cs: {
      slug: "renovace-povrchu",
      sectorKey: "realestate",
      sectorLabel: "Renovace povrchů & Terénní služby",
      sectorHref: "/obory/reality-development",
      kicker: "PŘÍPADOVÁ STUDIE Z PROVOZU · RENOVACE POVRCHŮ & PŮJČOVNA MECHANIZACE",
      title: "Dispečink renovací, automatické měření ploch z katastru a správa půjčovny lešení",
      subhead:
        "Komplexní operační admin panel pro celorepublikovou firmu: automatický scoring poptávek, 3D výpočet skutečné výměry střech a dlažeb ze znalosti GIS a LiDAR dat ČÚZK (sklon, zakřivení, okapové přesahy), plánování tras montážních part s ubytováním, automatická zálohová fakturace a správa zápůjček lešení i strojů.",
      kpi: "PLOCHA & CENA DO 10 S",
      kpiLabel: "Cíl: okamžitý 3D výpočet výměry z GIS & LiDARu a týdenní plán tras po celé ČR",
      payback: "Návratnost do 2 měsíců díky úspoře přejezdů a okamžité reakci na poptávky",
      status: "Nasadili jsme v ostrém provozu",
      live: true,
      clientType: "Celorepubliková firma pro renovace povrchů a půjčovna mechanizace",
      techStack: [
        "Python",
        "Katastr nemovitostí (ČÚZK & RÚIAN)",
        "Výškový model DMR 5G (LiDAR ČÚZK)",
        "GIS 3D geometrie & sklon střech",
        "Multimodální Vision LLM (klasifikace krytiny)",
        "Google Reviews & Firmy.cz API",
        "Optimalizace tras a ubytování",
        "Automatizovaná fakturace",
        "Automatizovaný follow-up & péče o zákazníka",
        "PostgreSQL",
      ],
      problemTitle: "Problém v běžném provozu",
      problemDesc:
        "Klient provádí specializované renovace střech, fasád a dlažeb po celé ČR a provozuje půjčovnu strojů a lešení. Před nasazením systému trávili obchodníci 5–10 minut na každou poptávku ručním klikáním a odměřováním v mapách. Běžné mapy navíc znají pouze plochý 2D půdorys, který ignoruje sklon střechy, okapové přesahy i členitost terénu, takže odhady plochy byly o 20–40 % podstřelené. Dispečink skládal výjezdy part ručně v tabulkách, což vedlo ke křížení tras a drahým noclehům.",
      problemPoints: [
        "Ruční měření v 2D mapách dávalo jen plochý půdorys bez sklonu, což podstřelovalo skutečnou plochu střechy o 20–40 % a vedlo k chybám v ceně materiálu",
        "Neefektivní plánování výjezdů po ČR vedlo ke stovkám zbytečně najetých kilometrů a chaosu v ubytování part",
        "Míchání střech s dlažbou v jedné partě, zapomenuté doplatky a nepřehledná evidence pronajatého lešení a strojů",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc:
        "Vytvořili jsme centrální operační panel, který řídí zakázku od prvního kliku na webu až po konečné vyúčtování. Systém spojuje znalost GIS, parcelní polygony ČÚZK a laserový výškový model (LiDAR DMR 5G) s multimodálním modelem: automaticky dopočítává reálný sklon střešních rovin, okapové přesahy a typ krytiny, optimalizuje týdenní trasy montážních part s ubytováním a hlídá zápůjčky techniky.",
      solutionPoints: [
        "3D kalkulace do 10 sekund (GIS + LiDAR DMR 5G + Vision): běžné mapy znají jen 2D půdorys. Náš GIS engine propojuje parcelní polygon ČÚZK s laserovým výškovým modelem terénu (DMR 5G) a multimodálním viděním: automaticky dopočítává reálný sklon střešních rovin, okapové přesahy, zakřivení terénu i typ krytiny bez manuálního měření",
        "Okamžitý podklad pro obchodníka: obchodník ihned vidí lokalitu, přesnou 3D výměru v m² i cenu a volá zákazníkovi s hotovou nabídkou",
        "Týdenní plánovač tras & ubytování: rozvržení zakázek s rezervou, eliminací prázdných přejezdů, specializací part a návrhem noclehů",
        "Automatická dvoufázová fakturace: zálohová faktura po podpisu smlouvy, hlídání splatnosti a doplatek po předání díla",
        "Půjčovna strojů, lešení & follow-up: evidence kaucí a svozů, filtrace recenzí z Google a automatický follow-up po dokončení",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Příjem poptávky & 3D GIS kalkulace",
          desc: "Poptávka vstoupí do panelu. Systém geokóduje adresu, z ČÚZK načte parcelní polygon a z výškového modelu (LiDAR DMR 5G) přesně spočítá sklon střechy, okapové přesahy a skutečnou 3D plochu. Vision model ověří typ krytiny.",
          tag: "3D GIS & LIDAR CALC",
          checks: ["Vytěžení poptávky a geokódování", "Polygon ČÚZK & LiDAR DMR 5G", "Výpočet 3D plochy, sklonu a přesahů", "Rozpoznání typu krytiny a orientační cena"],
          status: "V ostrém provozu",
        },
        {
          step: "KROK 02",
          title: "Potvrzení zakázky & zálohová faktura",
          desc: "Obchodník obratem kontaktuje klienta s přesnými parametry. Po potvrzení systém automaticky vygeneruje zálohovou fakturu a hlídá její úhradu.",
          tag: "STAGED BILLING",
          checks: ["Generování smlouvy", "Vystavení zálohové faktury", "Hlídání data splatnosti", "Párování platby"],
          status: "V ostrém provozu",
        },
        {
          step: "KROK 03",
          title: "Týdenní dispečink tras & ubytování",
          desc: "Optimalizační modul rozplánuje výjezdy part po ČR na celý týden. Shlukuje stejné typy prací, eliminuje prázdné přejezdy a doporučí nejlepší ubytování.",
          tag: "ROUTE & LODGING DISPATCH",
          checks: ["Shlukování part (střechy vs. dlažby)", "Optimalizace trasy výjezdu", "Doporučení ubytování", "Časové rezervy prací"],
          status: "V ostrém provozu",
        },
        {
          step: "KROK 04",
          title: "Půjčovna strojů, doplatková fakturace & automatický follow-up",
          desc: "Systém alokuje stroje či lešení a plánuje svoz. Po předání vystaví doplatkovou fakturu a po stanovené době spustí follow-up se sběrem recenzí a nabídkou impregnace.",
          tag: "EQUIPMENT & FOLLOW-UP",
          checks: ["Sledování strojů a lešení", "Hlášení závad a kaucí", "Konečná faktura zakázky", "Automatický follow-up a recenze"],
          status: "V ostrém provozu",
        },
      ],
      architectureNote:
        "Komplexní systém je plně nasazen v ostrém každodenním provozu. Obchodníci, dispečink i technici v terénu pracují v jednotném rozhraní.",
      showcase: {
        kind: "dispatch",
        eyebrow: "DISPEČINK V PRAXI",
        title: "Interaktivní náhled: Katastrální kalkulátor a dispečerský kokpit",
        sub: "Vyberte poptávku a podívejte se, jak systém z katastru ČÚZK a výškového modelu LiDAR DMR 5G spočítá reálnou 3D výměru se sklonem, navrhne cenu a naplánuje trasu partě.",
      },
      beforeAfter: {
        title: "Srovnání: Před zavedením vs. V ostrém provozu s AerisQ",
        sub: "Reálné provozní změny zaznamenané po nasazení centrálního operačního panelu.",
        rows: [
          {
            area: "Oceňování poptávek",
            before: "5–10 minut v Mapy.cz: jen plochý 2D půdorys, který neznal sklon a podstřeloval plochu o 20–40 %",
            after: "Do 10 sekund z GIS & LiDARu: přesná 3D plocha se sklonem rovin, přesahy a zakřivením",
          },
          {
            area: "Reakční doba obchodníka",
            before: "Obvolávání poptávek se zpožděním hodin až dnů po ručním nacenění",
            after: "Okamžitý hovor se zákazníkem s hotovou výměrou a orientační cenou",
          },
          {
            area: "Plánování tras po ČR",
            before: "Ruční skládání tras v tabulkách, křížení výjezdů a drahé přejezdy",
            after: "Týdenní optimalizovaný plán tras bez zbytečných kilometrů a vracení se",
          },
          {
            area: "Specializace montážních part",
            before: "Jedna parta střídala střechy s dlažbou a neustále přebalovala techniku",
            after: "1 parta jezdí celý týden specializovaně střechy, 2. parta dlažby a fasády",
          },
          {
            area: "Fakturace a cashflow",
            before: "Ruční vystavování faktur, zapomenuté doplatky a zpožděné platby",
            after: "Automatická záloha při podpisu, hlídání splatnosti a doplatek při předání",
          },
          {
            area: "Půjčovna techniky & follow-up",
            before: "Papírové záznamy, nejasnosti v kaucích a zákazníci po předání zapomenuti",
            after: "Přehled kaucí, plán svozů, recenze na Google a automatický follow-up péče",
          },
        ],
      },
      impactMetrics: [
        { value: "Do 10 s", label: "Výpočet výměry z katastru", sub: "Konec ručního klikání v Mapy.cz" },
        { value: "35 %", label: "Úspora kilometrů na přejezdech", sub: "Optimalizace tras a shlukování part" },
        { value: "100 %", label: "Automatizovaná zálohová fakturace", sub: "Okamžité vystavení záloh i doplatků" },
        { value: "V provozu", label: "Kompletní dispečink & půjčovna", sub: "Denní nástroj pro obchod, montáže i mechanizaci" },
      ],
    },
    en: {
      slug: "renovace-povrchu",
      sectorKey: "realestate",
      sectorLabel: "Surface Restoration & Field Services",
      sectorHref: "/industries/real-estate-development",
      kicker: "LIVE PRODUCTION CASE STUDY · SURFACE RESTORATION & MACHINERY RENTAL",
      title: "Field Operations Dispatch, Automated Cadastral Area Calculation & Machinery Rental Hub",
      subhead:
        "Central operational command panel for a nationwide contractor: automated lead qualification, true 3D surface area calculation leveraging GIS and LiDAR elevation data (pitch, overhangs, terrain curvature), weekly crew route dispatch with lodging, automated staged billing, and equipment rental tracking.",
      kpi: "AREA & PRICE IN 10 S",
      kpiLabel: "Target: true 3D surface area from GIS & LiDAR and nationwide route planning",
      payback: "Payback within 2 months via eliminated empty transit and instant quoting",
      status: "Live in production",
      live: true,
      clientType: "Nationwide surface restoration and heavy machinery rental enterprise",
      techStack: [
        "Python",
        "Czech Cadastre (ČÚZK & RÚIAN API)",
        "LiDAR Elevation Model (DMR 5G)",
        "GIS 3D Geometry & Roof Slope Engine",
        "Multimodal Vision LLM (Roof Material Analysis)",
        "Google Reviews & Firmy.cz API",
        "Route & Lodging Optimization",
        "Automated Staged Billing",
        "Automated Post-Job Follow-up",
        "PostgreSQL",
      ],
      problemTitle: "The Operational Bottleneck",
      problemDesc:
        "The client provides specialized roof, facade, and paving restoration nationwide while operating an equipment rental division. Previously, estimators spent 5–10 minutes per inbound lead manually clicking and measuring parcels in map portals. Standard 2D maps only offer flat horizontal footprints, completely ignoring pitch angles, overhangs, and terrain slope—underestimating surface areas by 20–40%. Dispatchers coordinated nationwide crews using spreadsheets, resulting in crisscrossing routes and expensive lodging.",
      problemPoints: [
        "Manual measuring in 2D map tools gave only flat footprints without pitch, underestimating true roof surface area by 20–40% and causing material quoting errors",
        "Inefficient nationwide dispatch led to hundreds of wasted transit kilometers and chaotic travel lodging",
        "Mixed work types assigned to single crews, missed completion invoices, and scattered equipment rental logs",
      ],
      solutionTitle: "Solution & Architecture by AerisQ",
      solutionDesc:
        "We built an end-to-end operational admin panel that automates the contract lifecycle from the first click on the web to final reconciliation. The system couples deep GIS domain expertise, ČÚZK cadastral polygons, and LiDAR laser elevation models (DMR 5G) with multimodal vision models: automatically computing true pitch angle, overhangs, terrain curvature, and roofing material without manual map clicking.",
      solutionPoints: [
        "True 3D Calculation in 10 Seconds (GIS + LiDAR DMR 5G + Vision): standard maps offer only flat 2D footprints. Our GIS engine couples ČÚZK cadastre polygons with airborne laser scanning elevation data (LiDAR DMR 5G) and multimodal vision: automatically computing pitch angle, overhangs, terrain curvature, and roof material without manual clicking",
        "Sales Rep Cockpit: estimators receive location, verified 3D m², and pricing in real time to call the lead within 2 minutes",
        "Nationwide Route & Lodging Dispatch: weekly job sequence optimization with buffers, crew specialization, and lodging recommendations",
        "Automated Staged Billing: deposit invoice upon contract signing, payment reconciliation, and final completion invoice",
        "Equipment Rental & Follow-up: machinery and scaffolding tracking, directory review sync, and scheduled customer follow-up",
      ],
      architectureTitle: "How the System Operates Step by Step",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Inquiry Ingestion & 3D GIS Calculation",
          desc: "New leads enter the hub. The system geocodes the address, retrieves the cadastral polygon, and leverages LiDAR elevation models (DMR 5G) to compute exact roof slope, overhangs, and 3D surface area. Vision models identify roofing material.",
          tag: "3D GIS & LIDAR CALC",
          checks: ["Lead ingestion & geocoding", "Cadastral polygon & LiDAR DMR 5G", "True 3D area, pitch & overhang calculation", "Roof material classification & instant quote"],
          status: "Live in production",
        },
        {
          step: "STEP 02",
          title: "Deal Confirmation & Deposit Invoicing",
          desc: "The sales rep contacts the lead with exact parameters. Upon confirmation, the system automatically generates an upfront deposit invoice and monitors bank reconciliation.",
          tag: "STAGED BILLING",
          checks: ["Contract generation", "Deposit invoice generation", "Due date tracking", "Payment matching"],
          status: "Live in production",
        },
        {
          step: "STEP 03",
          title: "Weekly Dispatch, Routes & Lodging",
          desc: "The optimization engine schedules nationwide crew jobs for the entire week. It clusters matching job types, eliminates redundant transit, adds time buffers, and recommends ideal accommodations.",
          tag: "ROUTE & LODGING DISPATCH",
          checks: ["Crew clustering (roofs vs. paving)", "Route sequence optimization", "Lodging recommendations", "Job time buffers"],
          status: "Live in production",
        },
        {
          step: "STEP 04",
          title: "Machinery Rental, Final Invoicing & Automated Follow-up",
          desc: "The system allocates heavy pressure washers or scaffolding and schedules equipment retrieval. Upon project handover, it triggers the final completion invoice and initiates automated post-job customer follow-up.",
          tag: "EQUIPMENT & FOLLOW-UP",
          checks: ["Machinery and scaffolding tracking", "Equipment retrieval dispatch", "Final balance invoice", "Automated customer follow-up & review request"],
          status: "Live in production",
        },
      ],
      architectureNote:
        "The end-to-end operational hub is deployed in daily production. Estimators, dispatchers, and field technicians operate within a unified interface.",
      showcase: {
        kind: "dispatch",
        eyebrow: "OPERATIONS IN PRACTICE",
        title: "Interactive Preview: Cadastral Calculator & Crew Dispatch Cockpit",
        sub: "Select an inquiry to see how the system pulls land registry polygons and LiDAR DMR 5G elevation data to calculate true 3D surface area with pitch, suggests pricing, routes the crew, and drafts deposit billing.",
      },
      beforeAfter: {
        title: "Comparison: Before vs. Live Production with AerisQ",
        sub: "Measurable operational changes recorded following the launch of the central operations hub.",
        rows: [
          {
            area: "Lead Quoting",
            before: "5–10 minutes in map portals: flat 2D footprints ignoring roof pitch, underestimating area by 20–40%",
            after: "Within 10 seconds via GIS & LiDAR: true 3D surface area with pitch, overhangs, and curvature",
          },
          {
            area: "Sales Response Time",
            before: "Delayed callbacks hours or days later following manual calculations",
            after: "Immediate callback with verified square meters and preliminary pricing",
          },
          {
            area: "Nationwide Route Planning",
            before: "Manual spreadsheet scheduling, crisscrossing routes, and expensive transit",
            after: "Weekly optimized route plan with zero backtracking and reduced mileage",
          },
          {
            area: "Crew Specialization",
            before: "Crews alternated between roofs and paving, constantly repacking gear",
            after: "Dedicated roof crews vs. specialized paving and facade crews",
          },
          {
            area: "Billing & Cashflow",
            before: "Manual billing, missed completion invoices, and delayed payments",
            after: "Automated deposit invoice on signature, payment tracking, and completion invoice",
          },
          {
            area: "Equipment & Customer Care",
            before: "Paper notebooks, uncertainty over deposits, and clients forgotten post-job",
            after: "Complete equipment tracking, automated Google reviews, and post-job follow-up",
          },
        ],
      },
      impactMetrics: [
        { value: "Under 10 s", label: "Cadastral area calculation", sub: "Replaced manual map clicking" },
        { value: "35%", label: "Transit mileage reduction", sub: "Optimized routing and crew clustering" },
        { value: "100%", label: "Automated staged billing", sub: "Immediate deposit and completion invoices" },
        { value: "Live", label: "Full operations & rental hub", sub: "Daily tool for sales, field crews, and dispatch" },
      ],
    },
  },
};

