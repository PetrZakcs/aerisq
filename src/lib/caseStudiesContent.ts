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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · STROJÍRENSTVÍ & VÝROBA",
      title: "Akviziční poptávkový kanál: Vytěžování výkresů, AI předkalkulace a nabídky do 15 minut",
      subhead: "Zakázková strojírenská výroba: automatické čtení kót z PDF výkresů, návrh normohodin, schvalovací panel pro technologa a návazné kapacitní plánování CNC strojů.",
      kpi: "3 DNY → 20 MIN",
      kpiLabel: "Kalkulace výkresu do závazné nabídky",
      payback: "Návratnost investice: do 2.4 měsíce",
      status: "Produkční architektura",
      techStack: ["Python", "CAD / PDF Parser", "Helios / SAP REST API", "Linear Programming CNC", "Zero Data Retention"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Technologové a kalkulanti trávili hodiny mechanickým přepisováním rozměrů, jakostí ocelí a tolerancí z papírových či PDF výkresů do kalkulačních tabulek. Tvorba nabídky trvala v průměru 3 dny, což vedlo ke ztrátě zakázek ve prospěch rychlejší konkurence.",
      problemPoints: [
        "Až 60 minut ručního přepisování kótování a kusovníků na jedinou poptávku",
        "Riziko přehlédnutí přísných tolerancí (H7, Ra 0.8) a následné ztrátovosti zakázky",
        "Kapacitní plánování na CNC strojích probíhalo odhadem na tabuli, s častými prostoji",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Multimodální pipeline načte technický výkres v PDF nebo CAD formátu, vytěží geometrii, porovná ji s historickými zakázkami v ERP a připraví kalkulaci normohodin k rychlému schválení technologem.",
      solutionPoints: [
        "AI extrakce geometrických prvků, materiálu, tolerancí a povrchové úpravy za 12 sekund",
        "Predikce přípravného času (t_bc) i strojního času kusu (t_as) z historie zakázek v ERP",
        "Schvalovací panel Human-in-the-Loop: technolog výpočet zkontroluje a jedním klikem odešle nabídku",
        "Kapacitní rozvrh směn a zakázek na CNC podle dostupnosti polotovarů na skladě",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Příjem a vytěžení výkresu",
          desc: "Automatické čtení PDF/CAD výkresu z e-mailu. Extrakce tolerancí, drsností, materiálu a rozměrů do strukturovaného JSON kusovníku.",
          tag: "MULTIMODAL OCR",
        },
        {
          step: "KROK 02",
          title: "Srovnání s historií v ERP",
          desc: "Sémantické vyhledání geometricky podobných dílů v historii Helios / SAP. Odvození optimálních řezných podmínek a normohodin.",
          tag: "HISTORICAL RAG",
        },
        {
          step: "KROK 03",
          title: "Schválení technologem (HITL)",
          desc: "Technolog v přehledném rozhraní vidí navržené časy soustružení a frézování, upraví marži a jedním klikem vygeneruje formální PDF nabídku.",
          tag: "APPROVAL UI",
        },
        {
          step: "KROK 04",
          title: "Zařazení do CNC fronty",
          desc: "Po schválení zákazníkem se zakázka automaticky propíše do ERP a algoritmus naplánuje pořadí na konkrétních strojích podle směn.",
          tag: "CAPACITY ENGINE",
        },
      ],
      impactMetrics: [
        { value: "-85 %", label: "Zkrácení času na kalkulaci", sub: "Z 3 dnů na 20 minut" },
        { value: "0 chyb", label: "V přepisu hutního materiálu", sub: "Přímé párování s ERP skladem" },
        { value: "+22 %", label: "Vyšší konverze poptávek", sub: "Díky reakci do 1 hodiny" },
        { value: "< 450 ms", label: "Latence odezvy pipeline", sub: "100% privátní infrastruktura" },
      ],
      demo2dTitle: "Spustit 2D kalkulační cockpit →",
      demo2dUrl: "/demo/strojirenstvi",
      demo3dTitle: "3D digitální dvojče dílny (WebGL) →",
      demo3dUrl: "/demo/strojirenstvi-3d.html",
    },
    en: {
      slug: "strojirenstvi",
      sectorKey: "manufacturing",
      sectorLabel: "Mechanical & Manufacturing",
      sectorHref: "/industries/manufacturing",
      kicker: "SOLUTION BLUEPRINT · MANUFACTURING & MACHINING",
      title: "Automated RFQ Intake: Engineering Drawing Extraction, AI Estimation & Quotes in 15 Minutes",
      subhead: "Custom CNC machining: automated technical drawing parsing, machine cycle time estimation, technologist approval dashboard, and CNC machine scheduling.",
      kpi: "3 DAYS → 20 MIN",
      kpiLabel: "Drawing costed into an executive quote",
      payback: "Payback period: within 2.4 months",
      status: "Production Architecture",
      techStack: ["Python", "CAD / PDF Parser", "Helios / SAP REST API", "Linear Programming CNC", "Zero Data Retention"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Engineers and estimators spent hours manually transcribing dimensions, steel grades, and tight tolerances from blueprints into spreadsheets. Generating a quote took an average of 3 days, often losing orders to faster competitors.",
      problemPoints: [
        "Up to 60 minutes of tedious manual transcription per drawing",
        "Risk of missing critical tolerances (H7, Ra 0.8) causing unprofitable production runs",
        "Machine shop capacity scheduling was guesswork on whiteboards with frequent idle time",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "A multimodal AI pipeline ingests technical blueprints in PDF or CAD format, extracts geometry, cross-references historical ERP jobs, and prepares labor estimates for instant engineer sign-off.",
      solutionPoints: [
        "AI extracts geometry, material, tolerances, and surface finish in 12 seconds",
        "Setup (t_bc) and cycle (t_as) times predicted from historical machining records",
        "Human-in-the-Loop dashboard: engineer verifies estimates and releases formal quote with 1 click",
        "Automated CNC job queue and shift roster based on raw stock availability",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Blueprint Intake & Extraction",
          desc: "Automated parsing of PDF/CAD files from email. Tolerances, surface finish, materials and dimensions extracted into a structured BOM.",
          tag: "MULTIMODAL OCR",
        },
        {
          step: "STEP 02",
          title: "Historical ERP Reconciliation",
          desc: "Semantic matching against geometrically similar past jobs in ERP (SAP / Helios) to infer proven feeds, speeds and machining hours.",
          tag: "HISTORICAL RAG",
        },
        {
          step: "STEP 03",
          title: "Technologist Sign-off (HITL)",
          desc: "Engineer reviews proposed turning and milling times in a focused view, adjusts margins, and dispatches a formal PDF quote with one click.",
          tag: "APPROVAL UI",
        },
        {
          step: "STEP 04",
          title: "CNC Capacity Scheduling",
          desc: "Once confirmed, the job logs into ERP and the scheduler sequences machine queues based on tool readiness and shift attendance.",
          tag: "CAPACITY ENGINE",
        },
      ],
      impactMetrics: [
        { value: "-85%", label: "Quoting turnaround cut", sub: "From 3 days to 20 minutes" },
        { value: "0 errors", label: "In material grade mapping", sub: "Direct ERP inventory sync" },
        { value: "+22%", label: "Higher quote conversion", sub: "Driven by sub-1-hour response times" },
        { value: "< 450 ms", label: "Pipeline retrieval latency", sub: "100% private infrastructure" },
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
      kicker: "UKÁZKOVÉ ŘEŠENÍ · E-COMMERCE & SKLAD",
      title: "Systém pro e-shop: Katalogová AI pipeline, expedice přes Balíkobot, bezobslužná fakturace a podpora",
      subhead: "Pro e-shopy s tisíci objednávkami: blesková expedice přes Balíkobot (DPD/Zásilkovna/GLS), wave picking ve skladu, automatické dobropisy a vyhodnocení vratek do 3 s.",
      kpi: "1.2 S TISK / -45 %",
      kpiLabel: "Zkrácení pochůzkových tras a bleskový tisk štítků",
      payback: "0 ručních přepisů do ERP · Návratnost do 30 dní",
      status: "Produkční architektura",
      techStack: ["Shoptet / Shopify Webhooks", "Balíkobot API", "Zebra ZPL Station", "Stormware Pohoda Sync", "Serverless Python"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Během sezónních špiček (Black Friday, Vánoce) balírna nestíhala kompletovat balíky. Skladníci nachodili kilometry navíc kvůli chaotickému řazení objednávek a zákaznická podpora trávila hodiny manuálním dohledáváním vratek a přepisováním faktur.",
      problemPoints: [
        "Skladník nachodil denně přes 14 km kvůli neoptimalizovanému vychystávání po jednom kuse",
        "Překlepy v adresách a PSČ způsobovaly nedoručitelnost balíků a sankce od dopravců",
        "Vratka trvala operátorovi podpory 15 minut (dohledání faktury, dobropis, převod v bance)",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "AI vrstva propojená s e-shopem, Balíkobotem a účetním ERP: okamžitá validace adres po nákupu, seskupení do optimálních tras wave pickingu a samoobslužný vratkový portál s computer vision.",
      solutionPoints: [
        "Validace a oprava adres v košíku vůči registrům do 1 sekundy bez zásahu člověka",
        "Inteligentní wave picking shlukuje balíky do nejkratší trasy pro Zebra terminály",
        "Přímý tisk štítků Zásilkovna, DPD a GLS do 1.2 s bez klikání na počítači",
        "Computer vision zkontroluje fotku poškozeného balíku a automaticky vystaví dobropis v Pohodě",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Validace po nákupu",
          desc: "Webhook ze Shoptetu/Shopify spustí kontrolu adresy, telefonu a platby. Překlepy v PSČ se opraví dřív, než objednávka doputuje do skladu.",
          tag: "ADDRESS CLEANSING",
        },
        {
          step: "KROK 02",
          title: "Skladový Wave Picking",
          desc: "Algoritmus seskupí 40 objednávek podle pozic regálů do jediné logické trasy. Skladník projde sklad jen jednou.",
          tag: "ROUTE OPTIMIZER",
        },
        {
          step: "KROK 03",
          title: "Bleskový tisk štítků",
          desc: "Pípnutí čárového kódu na váze okamžitě vyžádá ZPL instrukci přes Balíkobot a vytiskne štítek na tiskárně Zebra do 1.2 s.",
          tag: "BALÍKOBOT BRIDGE",
        },
        {
          step: "KROK 04",
          title: "Samoobslužné vratky",
          desc: "Zákazník nahraje fotku reklamace přes webový formulář. Vision model ověří poškození a systém vystaví dobropis a svozový kód.",
          tag: "VISION RETURN",
        },
      ],
      impactMetrics: [
        { value: "-45 %", label: "Méně nachozených kilometrů", sub: "Díky seskupování objednávek" },
        { value: "1.2 s", label: "Doba tisku přepravního štítku", sub: "Přes přímé Balíkobot API" },
        { value: "70 %", label: "Vratek odbavených bez lidí", sub: "Samoobslužný portál a dobropis" },
        { value: "0 chyb", label: "V adresních štítcích dopravců", sub: "Validace vůči registrům" },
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
      sectorHref: "/industries/ecommerce",
      kicker: "SOLUTION BLUEPRINT · E-COMMERCE & FULFILLMENT",
      title: "Operating System for E-Commerce: Catalog AI Pipeline, Balíkobot Courier Bridge & Zero-Touch Invoicing",
      subhead: "Peak season fulfillment: automated courier dispatch via Balíkobot (DPD/Packeta/GLS), warehouse wave picking, automated credit notes, and 3-second return classification.",
      kpi: "1.2S PRINT / -45%",
      kpiLabel: "Reduction in warehouse walking distance & instant label print",
      payback: "0 manual re-entries into ERP · Payback within 30 days",
      status: "Production Architecture",
      techStack: ["Shoptet / Shopify Webhooks", "Balíkobot API", "Zebra ZPL Station", "Stormware Pohoda Sync", "Serverless Python"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "During peak seasons (Black Friday, holidays), warehouse picking slowed to a crawl. Staff walked redundant paths between aisles and customer support spent hours manually validating damaged parcels and processing refund credit notes.",
      problemPoints: [
        "Pickers walked over 14 km daily due to unoptimized single-order order batching",
        "Typos in postal codes and phone numbers caused returned parcels and carrier surcharges",
        "Routine return handling took 15 minutes per customer across support and bookkeeping",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "An AI automation layer wired into store platforms, courier middleware (Balíkobot), and ERP: real-time checkout address cleansing, warehouse wave picking, and self-service computer vision return processing.",
      solutionPoints: [
        "Instant sub-second address validation and typo correction right after checkout",
        "Wave picking clusters 40 orders into the shortest single path for handheld scanners",
        "Direct 1.2s shipping label printing on Zebra stations without manual clicks",
        "Computer vision evaluates customer damage photos and issues instant credit notes in accounting",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Post-Checkout Verification",
          desc: "Webhooks from Shoptet/Shopify trigger instant postal code, address and phone checks before orders hit warehouse queues.",
          tag: "ADDRESS CLEANSING",
        },
        {
          step: "STEP 02",
          title: "Warehouse Wave Picking",
          desc: "Orders are algorithmically clustered by shelf coordinates into optimal picking paths, cutting walking distance nearly in half.",
          tag: "ROUTE OPTIMIZER",
        },
        {
          step: "STEP 03",
          title: "Instant Zebra Label Print",
          desc: "Scanning parcel barcode on packing scales immediately streams ZPL commands through Balíkobot, printing labels in 1.2s.",
          tag: "BALÍKOBOT BRIDGE",
        },
        {
          step: "STEP 04",
          title: "Self-Service Returns",
          desc: "Customer uploads photo of damaged goods. Vision agent inspects serials and damage, booking reverse pickup and credit note.",
          tag: "VISION RETURN",
        },
      ],
      impactMetrics: [
        { value: "-45%", label: "Warehouse walking distance cut", sub: "Via wave picking route clustering" },
        { value: "1.2s", label: "Label printing speed", sub: "Direct courier API streaming" },
        { value: "70%", label: "Routine returns fully automated", sub: "Self-service portal & instant credit" },
        { value: "0 errors", label: "In carrier shipping labels", sub: "Automated postal registry checks" },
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
      kicker: "PRODUKČNÍ NASAZENÍ · HOTEL & KLÁŠTER ŽELIV",
      title: "Asistivní AI provoz resortu: Recepce, vícejazyčná pošta, F&B i pivovar",
      subhead: "AI concierge pro hotelovou poštu s kontrolou personálu (HITL), automatická příjemka z fotky dodacího listu do pokladny a koordinace hotelu, restaurace a klášterního pivovaru.",
      kpi: "-4 HOD / DEN",
      kpiLabel: "Úspora času recepce a personálu",
      payback: "Návratnost investice: 2.1 měsíce",
      status: "Ostrý provoz na datech klienta",
      clientName: "Hotel & Klášter Želiv",
      clientType: "Historický resort · Hotel, Klášterní pivovar, Restaurace & Wellness",
      testimonial: {
        quote: "Největší přínos pro nás byla okamžitá úleva na recepci a v kuchyni. Hosté ze zahraničí dostávají přesné odpovědi v němčině i angličtině během minut a personál nemusí po večerech ručně přepisovat stohy papírových dodacích listů do skladu.",
        author: "Vedení provozu",
        role: "Hotel & Klášter Želiv",
      },
      techStack: ["HotelTime / Mews / Previo PMS", "Dotykačka / Storyous POS", "Multilingual RAG", "Mobile Vision OCR"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Recepce trávila 4+ hodin denně přepisem rezervací a cizojazyčných e-mailů z Bookingu. V restauraci vázla komunikace s kuchyní (ztracené lístky, neznalost stavu surovin) a papírové dodáky zeleniny a masa se přepisovaly po večerech do pokladního skladu.",
      problemPoints: [
        "4+ hodiny denně strávené odpovídáním na rutinní dotazy v němčině, angličtině a polštině",
        "Ruční přepisování papírových dodacích listů do skladu po zavírací době",
        "Plánování směn personálu a nákupu surovin probíhalo odhadem s vysokými odpisy",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Multimodální 24/7 AI concierge ve 30+ jazycích napojený na PMS odbavuje dotazy a dynamicky prodává volné wellness kapacity. Kuchař vyfotí dodací list mobilem a příjemka se do 4 sekund zapíše do pokladního systému.",
      solutionPoints: [
        "24/7 vícejazyčný concierge s eskalací citlivých požadavků na personál (Human-in-the-Loop)",
        "Okamžité vytěžení papírového dodáku z fotky mobilním telefonem přímo do Dotykačky/Storyous",
        "Prediktivní rozpis směn pro kuchyň i úklid podle potvrzené obsazenosti a předpovědi počasí",
        "Chytrý upselling wellness balíčků a degustací před příjezdem hosta",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "24/7 Hotelová pošta",
          desc: "Příchozí dotazy z Bookingu, e-mailu i WhatsAppu jsou analyzovány RAG agentem. Rutinní dotazy zodpoví do 30 vteřin, nestandardní předá recepci.",
          tag: "AI CONCIERGE",
        },
        {
          step: "KROK 02",
          title: "Mobilní OCR dodáků",
          desc: "Personál kuchyně vyfotí papírový dodací list mobilem. Model vytěží suroviny, jednotkové ceny a DPH a zapíše příjemku do pokladního skladu.",
          tag: "RECEIPT VISION",
        },
        {
          step: "KROK 03",
          title: "Prediktivní směny",
          desc: "Model spočítá očekávanou obrátku stolů a obsazenost pokojů podle kalendáře a počasí. Sestaví optimální rozpis směn pro personál.",
          tag: "ROSTER ENGINE",
        },
        {
          step: "KROK 04",
          title: "Upselling a F&B sync",
          desc: "Před příjezdem systém hostům nabízí volné wellness procedury a stoly v restauraci, čímž maximalizuje průměrnou útratu na pokoj.",
          tag: "ANCILLARY BOOST",
        },
      ],
      impactMetrics: [
        { value: "-4 hod / den", label: "Úspora času recepce", sub: "Na rutinních e-mailech" },
        { value: "4 sekundy", label: "Zaevidování dodacího listu", sub: "Z fotky přímo do pokladny" },
        { value: "+17 %", label: "Nárůst doplňkových tržeb", sub: "Z wellness a degustací" },
        { value: "-25 %", label: "Méně potravinových odpisů", sub: "Díky predikci obratu" },
      ],
      demo2dTitle: "Spustit demo resortu →",
      demo2dUrl: "/demo/resort",
    },
    en: {
      slug: "resort",
      sectorKey: "hospitality",
      sectorLabel: "Hotels & Restaurants",
      sectorHref: "/industries/hospitality",
      kicker: "LIVE PRODUCTION · HOTEL & MONASTERY ŽELIV",
      title: "Assistive AI Operations for Resort: Front Desk, Multilingual Inbox, F&B & Brewery",
      subhead: "AI guest communication copilot with staff review (HITL), mobile delivery note OCR into POS inventory, and operations sync across hotel, dining, and craft monastery brewery.",
      kpi: "-4 HRS / DAY",
      kpiLabel: "Front-desk and administrative labor saved",
      payback: "Payback period: 2.1 months",
      status: "Live on Client Data",
      clientName: "Hotel & Monastery Želiv",
      clientType: "Historic Resort · Hotel, Monastery Craft Brewery, Restaurant & Wellness",
      testimonial: {
        quote: "The biggest relief was immediate operational offload at the front desk and kitchen. International guests get answers in German and English within minutes, and our staff no longer spends late nights retyping paper delivery notes into stock inventory.",
        author: "Operations Management",
        role: "Hotel & Monastery Želiv",
      },
      techStack: ["HotelTime / Mews / Previo PMS", "Dotykačka / Storyous POS", "Multilingual RAG", "Mobile Vision OCR"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "Front-desk staff spent 4+ hours daily answering repetitive booking queries in multiple languages. In the restaurant, kitchen staff manually copied paper delivery notes into stock systems at night, and shift rosters were scheduled by guesswork.",
      problemPoints: [
        "4+ hours daily spent on routine inquiry emails in German, English, and Polish",
        "Kitchen and restaurant staff manually re-entering paper invoices into POS inventory",
        "Staff shifts and ingredient purchasing planned on gut feeling, causing high food waste",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "A 24/7 multimodal AI concierge in 30+ languages integrated with PMS, paired with mobile camera delivery-note OCR that syncs stock receipts into POS in 4 seconds.",
      solutionPoints: [
        "24/7 multilingual concierge with human-in-the-loop escalation for exceptions",
        "Mobile OCR parses photographed paper delivery notes straight into POS inventory",
        "Predictive shift rostering based on confirmed occupancy and weather forecasts",
        "Automated ancillary upselling for wellness slots and craft brewery tastings",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "24/7 Guest Communication",
          desc: "Inbound messages from Booking, email, and WhatsApp are processed via RAG. Routine questions answered in 30s; special requests routed to staff.",
          tag: "AI CONCIERGE",
        },
        {
          step: "STEP 02",
          title: "Mobile Delivery Note OCR",
          desc: "Kitchen staff snaps a phone photo of paper invoices. AI extracts SKUs, quantities, and prices, logging stock into POS within 4 seconds.",
          tag: "RECEIPT VISION",
        },
        {
          step: "STEP 03",
          title: "Predictive Shift Rostering",
          desc: "Forecasts guest footfall and table turns from confirmed reservations and local weather, balancing kitchen and housekeeping rosters.",
          tag: "ROSTER ENGINE",
        },
        {
          step: "STEP 04",
          title: "Ancillary Upselling Sync",
          desc: "Pre-arrival messages proactively offer vacant spa and dining slots, maximizing revenue per available guest.",
          tag: "ANCILLARY BOOST",
        },
      ],
      impactMetrics: [
        { value: "-4 hrs / day", label: "Front-desk time saved", sub: "On repetitive inbox queries" },
        { value: "4 seconds", label: "To log delivery note into POS", sub: "Straight from phone camera" },
        { value: "+17%", label: "Ancillary revenue increase", sub: "From wellness and dining slots" },
        { value: "-25%", label: "Lower food spoilage waste", sub: "Via predictive kitchen prep" },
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
      kicker: "V PROVOZU OD 10/2026 · REALITY & DEVELOPMENT",
      title: "Jeden systém pro developera: Akvizice, stavby a nájmy",
      subhead: "Nasazený systém pro investičního developera: monitoring trhu a výpočet marže, prověření katastru nemovitostí do 3 minut, evidence stavebních nákladů a správa nájmů.",
      kpi: "1 TÝDEN → 3 MIN",
      kpiLabel: "Due-diligence katastru a prověření příležitostí",
      payback: "První závazná nabídka před konkurencí",
      status: "V ostrém provozu u klienta",
      techStack: ["ČÚZK WSGP API", "Insolvenční rejstřík ISIR", "Realman CRM Bridge", "Python Market Crawler", "Cenové mapy"],
      problemTitle: "Problém v běžném provozu",
      problemDesc: "Developer potřeboval průběžně sledovat trh v Praze a severních Čechách a najít nemovitosti podle investičních kritérií. Dříve na to najímal nákladný externí scouting tým a ruční prověřování v katastru trvalo týden, což znamenalo ztrátu atraktivních příležitostí.",
      problemPoints: [
        "Týden zdlouhavého zjišťování vlastnické struktury, podílů a věcných břemen v katastru",
        "Riziko přehlédnutí zástavních práv a exekucí v insolvenčním rejstříku",
        "Vedení nemělo přehled o čerpání rozpočtů na stavbách a komunikaci s nájemníky na jednom místě",
      ],
      solutionTitle: "Řešení a architektura s AerisQ",
      solutionDesc: "Asistivní systém nepřetržitě monitoruje realitní inzerci, dražby a insolvence, napojuje se na katastr nemovitostí (ČÚZK) a okamžitě generuje akviziční report s rozpadem vlastníků, břemen a cenových map lokality.",
      solutionPoints: [
        "Automatické stažení listu vlastnictví (LV) z ČÚZK a rozpad všech spoluvlastníků do 3 minut",
        "Okamžitá kontrola insolvenčního rejstříku (ISIR) a exekucí pro vyloučení právních vad",
        "Automatický model čistého provozního výnosu (NOI) a odhad nákladů rekonstrukce",
        "Centrální přehled rozestavěnosti projektů a klientských požadavků nájemníků",
      ],
      architectureTitle: "Jak systém funguje krok za krokem",
      architectureSteps: [
        {
          step: "KROK 01",
          title: "Sledování trhu a aukcí",
          desc: "Crawler 24/7 sleduje realitní inzerci, dražební portály a insolvenční rejstřík. Filtruje příležitosti odpovídající investičním kritériím.",
          tag: "MARKET SCANNER",
        },
        {
          step: "KROK 02",
          title: "Prověrka Katastru (ČÚZK)",
          desc: "Přes WSGP API systém stáhne list vlastnictví, prověří věcná břemena, zástavní práva a územní plán stavebního úřadu.",
          tag: "ČÚZK DILIGENCE",
        },
        {
          step: "KROK 03",
          title: "Výnosový a cenový model",
          desc: "Srovnání s cenovými mapami v okolí a propočet čistého ročního výnosu (NOI Yield). Návrh maximální bezpečné akviziční ceny.",
          tag: "YIELD CALCULATOR",
        },
        {
          step: "KROK 04",
          title: "Akviziční memo pro vedení",
          desc: "Vygenerování investičního listu a odeslání do Realman CRM a Slacku. Vedení má podklad k nabídce do 3 minut od nalezení.",
          tag: "CRM DISPATCH",
        },
      ],
      impactMetrics: [
        { value: "1 týden → 3 min", label: "Zkrácení prověrky nemovitosti", sub: "Kompletní katastr a břemena" },
        { value: "100 %", label: "Zachycených veřejných dražeb", sub: "V zájmových lokalitách" },
        { value: "0 skrytých vad", label: "V právním auditu", sub: "Automatická vazba na ISIR" },
        { value: "1 klik", label: "Generování investičního listu", sub: "Připraveno pro banku a partnery" },
      ],
      demo2dTitle: "Spustit demo akvizic →",
      demo2dUrl: "/demo/developer",
    },
    en: {
      slug: "developer",
      sectorKey: "realestate",
      sectorLabel: "Real Estate & Development",
      sectorHref: "/industries/realestate",
      kicker: "LIVE SINCE 10/2026 · REAL ESTATE & DEVELOPMENT",
      title: "Single System for a Developer: Acquisitions, Construction & Leasing",
      subhead: "Production system for a real estate developer: continuous market screening, 3-minute Land Registry due diligence, construction cost tracking, and tenant management.",
      kpi: "1 WEEK → 3 MIN",
      kpiLabel: "Cadastral due diligence and deal screening",
      payback: "First binding offer ahead of competitors",
      status: "Live in Client Production",
      techStack: ["Czech Land Registry (ČÚZK WSGP API)", "Insolvency Registry (ISIR)", "Realman CRM Bridge", "Python Market Crawler", "Price Maps"],
      problemTitle: "The Operational Bottleneck",
      problemDesc: "The developer needed to continuously track acquisition targets across regions. Previously, manual scouting and title-deed checks in the Land Registry took up to a week per deal, causing attractive opportunities to be lost to competitors.",
      problemPoints: [
        "A full week spent manually tracing ownership trees, shares, and easements in the Land Registry",
        "High risk of overlooking liens, enforcements, and insolvency claims",
        "Leadership lacked unified visibility over budget burn across multiple active construction sites",
      ],
      solutionTitle: "The Solution with AerisQ",
      solutionDesc: "An automated intelligence engine that continuously monitors listings, auctions, and insolvencies, connecting directly to the Land Registry (ČÚZK) to produce instant due-diligence dossiers with ownership trees and price comps.",
      solutionPoints: [
        "Automated Land Registry (LV) extraction and co-owner structure mapped in under 3 minutes",
        "Instant cross-checking with insolvency registers (ISIR) and foreclosures to rule out legal defects",
        "Automatic net operating income (NOI) calculation and renovation capex budgeting",
        "Unified cross-project dashboard for construction milestones and tenant requests",
      ],
      architectureTitle: "Step-by-Step System Flow",
      architectureSteps: [
        {
          step: "STEP 01",
          title: "Market & Auction Crawling",
          desc: "24/7 crawler scans real estate listings, public auctions, and insolvency dockets, filtering targets that match financial thresholds.",
          tag: "MARKET SCANNER",
        },
        {
          step: "STEP 02",
          title: "Land Registry (ČÚZK) Diligence",
          desc: "Direct API sync pulls title deeds, easements, mortgages, and municipal zoning codes directly from the national registry.",
          tag: "ČÚZK DILIGENCE",
        },
        {
          step: "STEP 03",
          title: "Yield & Valuation Engine",
          desc: "Local transaction price comp benchmarking and automated Net Operating Income (NOI) yield modeling to suggest maximum bid prices.",
          tag: "YIELD CALCULATOR",
        },
        {
          step: "STEP 04",
          title: "Executive Memo Dispatch",
          desc: "Instant dossier compiled and routed into Realman CRM and Slack alerts. Partners receive complete investment briefs in 3 minutes.",
          tag: "CRM DISPATCH",
        },
      ],
      impactMetrics: [
        { value: "1 week → 3 min", label: "Due diligence turnaround cut", sub: "Complete cadastre and liens" },
        { value: "100%", label: "Public auctions captured", sub: "Across target investment zones" },
        { value: "0 legal defects", label: "Overlooked in reviews", sub: "Automated ISIR registry sync" },
        { value: "1 click", label: "To generate investment memos", sub: "Ready for banks and equity partners" },
      ],
      demo2dTitle: "Launch Deal Due-Diligence Preview →",
      demo2dUrl: "/demo/developer?lang=en",
    },
  },
};

