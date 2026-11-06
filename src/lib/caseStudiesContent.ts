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
      title: "Asistivní AI provoz resortu: Recepce, vícejazyčná pošta a mobilní OCR dodáků",
      subhead: "Ukázka pro resort: AI asistent pro hotelovou poštu s kontrolou personálu, automatická příjemka z fotky dodacího listu do pokladny a koordinace hotelu, restaurace a wellness.",
      kpi: "NÁVRH DO 30 S",
      kpiLabel: "Cíl: odpověď hostovi připravená ke schválení recepcí",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Ukázka na fiktivních datech",
      techStack: ["Hotelové PMS API", "Gastro & Pokladní POS", "Multilingual RAG", "Mobile Vision OCR"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Recepce může trávit hodiny přepisem rezervací a cizojazyčných e-mailů z Bookingu. V restauraci často vázne komunikace s kuchyní (ztracené lístky, neznalost stavu surovin) a papírové dodáky zeleniny a masa se po večerech přepisují do pokladního skladu.",
      problemPoints: [
        "Hodiny strávené odpovídáním na rutinní dotazy v němčině, angličtině a polštině",
        "Ruční přepisování papírových dodacích listů do skladu po zavírací době",
        "Plánování směn a nákupu surovin často probíhá odhadem, s vysokými odpisy",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "AI asistent ve 20+ jazycích napojený na PMS připravuje koncepty odpovědí ke schválení personálem a usnadňuje rezervace wellness. Kuchař vyfotí dodací list mobilem a příjemka se během několika sekund připraví v pokladním skladu.",
      solutionPoints: [
        "Příprava vícejazyčných odpovědí i v noci; odesílá je až personál po schválení",
        "Vytěžení papírového dodáku z fotky mobilním telefonem přímo do pokladního a skladového systému",
        "Přehled o očekávané obsazenosti pro kuchyň i úklid podle potvrzených rezervací",
        "Chytrá nabídka wellness balíčků a degustací před příjezdem hosta",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Hotelová pošta",
          desc: "Příchozí dotazy z Bookingu, e-mailu i WhatsAppu analyzuje RAG agent. Do 30 sekund připraví personálu recepce koncept odpovědi ve 20+ jazycích ke schválení jedním klikem.",
          tag: "ODPOVĚDI HOSTŮM",
        },
        {
          step: "KROK 02",
          title: "Dodací listy z fotky",
          desc: "Personál kuchyně vyfotí papírový dodací list mobilem. Model vytěží suroviny, jednotkové ceny a DPH a zapíše příjemku do pokladního skladu.",
          tag: "RECEIPT VISION",
        },
        {
          step: "KROK 03",
          title: "Plánování směn",
          desc: "Přehled o očekávané obsazenosti pokojů podle kalendáře usnadňuje sestavení optimálního rozpisu směn pro personál.",
          tag: "ROSTER ENGINE",
        },
        {
          step: "KROK 04",
          title: "Doplňkové služby & Gastro",
          desc: "Před příjezdem systém hostům nabízí volné wellness procedury a stoly v restauraci, čímž zvyšuje komfort i využití kapacit.",
          tag: "ANCILLARY BOOST",
        },
      ],
      impactMetrics: [
        { value: "< 30 s", label: "Doba přípravy odpovědi", sub: "Návrh zprávy ke schválení personálem" },
        { value: "Sekundy", label: "Příprava příjemky", sub: "Z fotky dodacího listu" },
        { value: "Změříme", label: "Úspora času recepce", sub: "Na vašem provozu v pilotu" },
        { value: "20+ jazyků", label: "Vícejazyčná komunikace", sub: "Odbavení zahraničních hostů" },
      ],
      demo2dTitle: "Spustit demo resortu →",
      demo2dUrl: "/demo/resort",
    },
    en: {
      slug: "resort",
      sectorKey: "hospitality",
      sectorLabel: "Hotels & Restaurants",
      sectorHref: "/industries/hospitality-restaurants",
      kicker: "SOLUTION SHOWCASE · HOTEL & RESORT",
      title: "Assistive AI Operations for Resort: Front Desk, Multilingual Inbox & Mobile Delivery OCR",
      subhead: "Showcase for a resort: AI guest communication copilot with staff review (HITL), mobile delivery note OCR into POS inventory, and operations sync across hotel, dining, and wellness.",
      kpi: "DRAFT IN 30 S",
      kpiLabel: "Target: guest reply ready for front-desk approval",
      payback: "Calculated from your data in the pilot",
      status: "Showcase on fictional data",
      techStack: ["Hotel PMS API", "Dining & Retail POS", "Multilingual RAG", "Mobile Vision OCR"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Front-desk staff can spend hours answering repetitive booking queries in multiple languages. In the restaurant, kitchen staff copy paper delivery notes into stock systems at night, and shift rosters are often scheduled by guesswork.",
      problemPoints: [
        "Hours spent on routine inquiry emails in German, English, and Polish",
        "Kitchen and restaurant staff manually re-entering paper invoices into POS inventory",
        "Staff shifts and ingredient purchasing often planned on gut feeling",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "An assistive AI concierge in 20+ languages integrated with PMS prepares replies for staff approval (Human-in-the-Loop), paired with mobile camera delivery-note OCR that prepares stock receipts in POS within seconds.",
      solutionPoints: [
        "24/7 multilingual reply drafting; staff send them after approval (Human-in-the-Loop)",
        "Mobile OCR parses photographed paper delivery notes straight into POS inventory",
        "Expected occupancy overview based on confirmed reservations",
        "Smart offers of wellness packages and tastings before guest arrival",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Guest Communication",
          desc: "Inbound messages from Booking, email, and WhatsApp are processed via RAG. Draft replies prepared for 1-click staff review in < 30s (Human-in-the-Loop).",
          tag: "AI CONCIERGE",
        },
        {
          step: "STEP 02",
          title: "Mobile Delivery Note OCR",
          desc: "Kitchen staff snaps a phone photo of paper invoices. AI extracts SKUs, quantities, and prices, preparing the stock receipt in POS within seconds.",
          tag: "RECEIPT VISION",
        },
        {
          step: "STEP 03",
          title: "Shift Scheduling",
          desc: "Forecasts guest footfall and room occupancy from confirmed reservations, balancing kitchen and housekeeping rosters.",
          tag: "ROSTER ENGINE",
        },
        {
          step: "STEP 04",
          title: "Ancillary Upselling Sync",
          desc: "Pre-arrival messages proactively offer vacant spa and dining slots, making better use of available capacity.",
          tag: "ANCILLARY BOOST",
        },
      ],
      impactMetrics: [
        { value: "< 30 s", label: "Response preparation time", sub: "Drafted for staff sign-off" },
        { value: "Seconds", label: "Stock receipt preparation", sub: "From a delivery note photo" },
        { value: "Measured", label: "Front-desk time saved", sub: "On your operation in the pilot" },
        { value: "20+ languages", label: "Multilingual communication", sub: "Native guest interaction" },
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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · REALITY & DEVELOPMENT",
      title: "Jeden systém pro developera: Screening trhu, výnosové modely a investiční reporty",
      subhead: "Ukázkový systém pro investičního developera: monitoring trhu a insolvencí (ISIR), první přehled z katastru nemovitostí (ČÚZK) během několika minut, výnosové modely a aplikace pro sledování rekonstrukcí.",
      kpi: "PŘEHLED V MINUTÁCH",
      kpiLabel: "Cíl: první přehled o parcele, právní posouzení dělá člověk",
      payback: "Spočítáme z vašich dat v pilotu",
      status: "Ukázka na fiktivních datech",
      techStack: ["Dálkový přístup ČÚZK (WSDP)", "Insolvenční rejstřík ISIR", "Realman CRM Bridge", "Python Market Crawler", "Cenové mapy"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Developeři potřebují průběžně sledovat trh a vyhledávat nemovitosti podle investičních kritérií. Ruční dohledávání napříč katastrem, ISIR a cenovými mapami zabere hodiny a při více nabídkách se to rychle nasčítá, takže příležitosti mizí.",
      problemPoints: [
        "Hodiny zjišťování vlastnické struktury, podílů a věcných břemen napříč zdroji",
        "Riziko přehlédnutí zástavních práv a probíhajících insolvenčních řízení v ISIR",
        "Vedení potřebuje centralizovat podklady k akvizicím a sledování rozpočtů rekonstrukcí na jednom místě",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Asistivní systém nepřetržitě monitoruje realitní inzerci, dražby a insolvence (ISIR), napojuje se na katastr nemovitostí (ČÚZK) a připravuje podklad pro akvizici s rozpadem vlastníků, břemen a cenových map lokality.",
      solutionPoints: [
        "Automatické stažení listu vlastnictví (LV) z ČÚZK a přehled spoluvlastníků",
        "Průběžná kontrola insolvenčního rejstříku (ISIR) k identifikaci právních rizik a řízení",
        "Automatický model čistého provozního výnosu (NOI) a odhad nákladů",
        "Aplikace pro evidenci rozpočtů rekonstrukcí připravená k plnění daty z projektů",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Sledování trhu a ISIR",
          desc: "Crawler nepřetržitě sleduje realitní inzerci, dražební portály a insolvenční rejstřík (ISIR). Filtruje příležitosti odpovídající investičním kritériím.",
          tag: "MARKET SCANNER",
        },
        {
          step: "KROK 02",
          title: "Prověrka Katastru (ČÚZK)",
          desc: "Přes dálkový přístup ČÚZK (WSDP) systém stáhne list vlastnictví, prověří věcná břemena a zástavní práva; územní plán napojuje přes mapové WMS/WFS služby měst.",
          tag: "ČÚZK DILIGENCE",
        },
        {
          step: "KROK 03",
          title: "Výnosový a cenový model",
          desc: "Srovnání s cenovými mapami v okolí a propočet čistého ročního výnosu (NOI Yield). Podklad pro stanovení nabídkové ceny.",
          tag: "YIELD CALCULATOR",
        },
        {
          step: "KROK 04",
          title: "Akviziční memo pro vedení",
          desc: "Vygenerování investičního listu a odeslání do Realman CRM a Slacku. Vedení má podklad k posouzení bez ručního skládání.",
          tag: "CRM DISPATCH",
        },
      ],
      impactMetrics: [
        { value: "Do několika minut", label: "První přehled o parcele", sub: "Katastr a věcná břemena; právní posouzení dělá člověk" },
        { value: "24/7", label: "Monitoring trhu a ISIR", sub: "Upozornění na nové příležitosti" },
        { value: "1 klik", label: "Generování investičního listu", sub: "Podklad k další úpravě a posouzení" },
        { value: "ČÚZK WSDP", label: "Zdroj dat z katastru", sub: "Oficiální data; výstup kontroluje člověk" },
      ],
      demo2dTitle: "Spustit demo akvizic →",
      demo2dUrl: "/demo/developer",
    },
    en: {
      slug: "developer",
      sectorKey: "realestate",
      sectorLabel: "Real Estate & Development",
      sectorHref: "/industries/real-estate-development",
      kicker: "SOLUTION SHOWCASE · REAL ESTATE & DEVELOPMENT",
      title: "Real Estate Operations: Market Screening, Yield Models & Deal Dossiers",
      subhead: "Showcase system for a real estate developer: continuous market and insolvency (ISIR) screening, a first Land Registry overview within minutes, yield models, and a renovation tracking app.",
      kpi: "OVERVIEW IN MINUTES",
      kpiLabel: "Target: first plot overview, a person does the legal review",
      payback: "Calculated from your data in the pilot",
      status: "Showcase on fictional data",
      techStack: ["Czech Land Registry (ČÚZK WSDP)", "Insolvency Registry (ISIR)", "Realman CRM Bridge", "Python Market Crawler", "Price Maps"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Developers need to continuously track acquisition targets across regions. Manually gathering data across the Land Registry, ISIR, and price maps takes hours and adds up across deals, so opportunities are lost to competitors.",
      problemPoints: [
        "Hours spent tracing ownership, shares, and easements across sources",
        "High risk of overlooking liens, mortgage claims, and insolvency dockets in ISIR",
        "Leadership needs centralized visibility over acquisition memos and renovation project budgets",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "An intelligence engine that monitors listings, auctions, and insolvencies (ISIR), connecting directly to the Land Registry (ČÚZK) to prepare a first acquisition overview with ownership and price comps.",
      solutionPoints: [
        "Automated Land Registry (LV) extraction and a co-owner overview",
        "Ongoing screening of insolvency registers (ISIR) to highlight legal filings",
        "Automatic net operating income (NOI) calculation and capex modeling",
        "Renovation tracking app ready for project data",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Market & Insolvency Crawling",
          desc: "24/7 crawler scans real estate listings, public auctions, and insolvency dockets, filtering targets that match financial thresholds.",
          tag: "MARKET SCANNER",
        },
        {
          step: "STEP 02",
          title: "Land Registry (ČÚZK) Diligence",
          desc: "Direct API sync pulls title deeds, easements, and liens via CUZK remote access (WSDP), cross-referencing zoning overlays via municipal spatial GIS services.",
          tag: "ČÚZK DILIGENCE",
        },
        {
          step: "STEP 03",
          title: "Yield & Valuation Engine",
          desc: "Local transaction price comp benchmarking and automated Net Operating Income (NOI) yield modeling as input for setting a bid.",
          tag: "YIELD CALCULATOR",
        },
        {
          step: "STEP 04",
          title: "Executive Memo Dispatch",
          desc: "Brief compiled and routed into Realman CRM and Slack alerts. Partners receive a brief to review without manual assembly.",
          tag: "CRM DISPATCH",
        },
      ],
      impactMetrics: [
        { value: "Within minutes", label: "First plot overview", sub: "Cadastre and liens; a person does the legal review" },
        { value: "24/7", label: "Market & ISIR monitoring", sub: "Real-time deal notification" },
        { value: "1 click", label: "To generate investment memos", sub: "A draft to review and refine" },
        { value: "ČÚZK WSDP", label: "Land Registry data source", sub: "Official data; a person reviews the output" },
      ],
      demo2dTitle: "Launch Deal Due-Diligence Preview →",
      demo2dUrl: "/demo/developer?lang=en",
    },
  },
};

