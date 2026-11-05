import json, re

print("Starting compile of production-grade demo-i18n.js...")

# 1. Base Shared Dictionary
SHARED_EN = {
  # Universal chrome & top bar
  "Veřejná ukázka": "Public Demo",
  "Veřejná interaktivní ukázka": "Public Interactive Demo",
  "smyšlená data · plnou verzi stavíme na míru nad vaším ERP": "mock data · full version custom-built on top of your ERP",
  "smyšlená data · plnou verzi stavíme nad vaším e-shopem": "mock data · full version custom-built on top of your e-shop",
  "smyšlená data · plnou verzi ukážeme na online hovoru": "mock data · full version presented on an online call",
  "smyšlená data · plnou verzi stavíme nad vaším provozem": "mock data · full version custom-built on top of your operations",
  "Simulace na smyšlených datech · plnou verzi stavíme nad vašimi výkresy a ERP": "Simulation on mock data · full version custom-built on top of your drawings and ERP",
  "Simulace na smyšlených datech · plnou verzi stavíme nad vaším e-shopem a skladem": "Simulation on mock data · full version custom-built on top of your e-shop and warehouse",
  "Simulace běží přímo ve vašem prohlížeči.": "Simulation runs directly in your browser.",
  "Načítám 3D sklad…": "Loading 3D warehouse…",
  "Načítám 3D strojírnu…": "Loading 3D machine shop…",
  "Táhněte pro posun · pravé tlačítko otáčí · kolečko přibližuje · klikněte na robota, stanici, zásilku nebo vůz": "Drag to pan · Right click to rotate · Scroll to zoom · Click on robots, workstations, parcels or vans",
  "Táhněte pro posun · pravé tlačítko otáčí · kolečko přibližuje · klikněte na výkres, stroj, AGV nebo technologa": "Drag to pan · Right click to rotate · Scroll to zoom · Click on drawing, machine, AGV or technologist",
  "OmniFlow MFG 3D — simulace zakázkové strojírny · AerisQ": "OmniFlow MFG 3D — Custom Machining Shop Simulation · AerisQ",
  "OmniFlow 3D — simulace fulfillment skladu · AerisQ": "OmniFlow 3D — Fulfillment Warehouse Simulation · AerisQ",
  "Přečíst případovou studii": "Read Case Study",
  "Zpět na případovou studii": "Back to Case Study",
  "← Zpět na případovou studii": "← Back to Case Study",
  "Zpět na": "Back to",
  "případovou studii": "case study",
  "Případová studie": "Case Study",
  "Web AerisQ": "AerisQ Website",
  "Zpět na aerisq.cz": "Back to aerisq.cz",
  "Domluvit call pro vaši výrobu": "Book Call for Your Production",
  "Domluvit call pro vaši výrobu ➔": "Book Call for Your Production ➔",
  "Domluvit hovor": "Book Strategy Call",
  "Chci to pro svůj e-shop →": "I Want This for My E-Shop →",
  "Chci to pro svůj e-shop ➔": "I Want This for My E-Shop ➔",
  "Chci to pro svůj hotel →": "I Want This for My Hotel →",
  "Chci to": "I Want This",
  "pro svůj e-shop": "for my e-shop",
  "Chci systém pro svou výrobu ➔": "I Want This System for My Production ➔",
  "Chci podobný systém →": "I Want a Similar System →",
  "Procházíte reálný prototyp s demo daty": "Interactive prototype with demo data",
  "Přejít na hlavní web AerisQ": "Go to AerisQ main site",
  "AerisQ zakázkový systém": "AerisQ Custom System",
  "Pracovní prostor": "Workspace",
  "Ukázková data": "Mock Demonstration Data",
  "Ukázka": "Demo",
  "ukázka": "demo",
  "Ukázkové řešení": "Solution Blueprint",
  "Plný přístup · Black Friday": "Full Access · Black Friday",
  "plný přístup": "full access",
  "Provozní": "Operations",
  "Provozní manažer": "Operations Manager",
  "Kancelář · AI": "Office · AI Core",
  "Běžná směna": "Standard Shift",
  "Mobilní app": "Mobile App",
  "Mobilní aplikace": "Mobile App",
  "Web": "Web",
  "Přehled": "Overview",
  "Přehled provozu": "Operations Overview",
  "Objednávky": "Orders",
  "Zavřít": "Close",
  "Zpět": "Back",
  "Čas & Délka": "Time & Duration",
  "Částka s DPH": "Amount incl. VAT",
  "Částka": "Amount",
  "Číslo dokladu": "Document No.",
  "Číslo": "Number",
  "Čísla": "Metrics",
  "Fáze": "Phase",
  "Stav": "Status",
  "Termín": "Deadline",
  "Rozpočet": "Budget",
  "Fakturováno": "Invoiced",
  "Marže": "Margin",
  "Výnos": "Yield",
  "Zisk": "Profit",
  "Tržba": "Revenue",
  "Náklady": "Costs",
  "Hosté": "Guests",
  "Směna": "Shift",
  "Položka": "Item",
  "Položky": "Items",
  "Zákazník": "Customer",
  "Poznámka": "Note",
  "Schválit": "Approve",
  "Odeslat": "Send",
  "Nahrát": "Upload",
  "Spustit": "Run",
  "Stáhnout PDF": "Download PDF",
  "Vše": "All",
  "Řešit": "Action",
  "Spěchá": "Urgent",
  "bez ručního zásahu": "zero human intervention",
  "odesláno": "dispatched",
  "cíl < 15 min": "target < 15 min",
  "měří se…": "measuring…",
  "Data aktuální · 11:57": "Live Data · 11:57",
  "Data aktuální · 12:40": "Live Data · 12:40",
  "Data aktuální · 14:02 · e-shop & ERP": "Live Data · 14:02 · E-shop & ERP",
  "· smyšlená data · plnou verzi stavíme na míru nad vaším ERP": "· mock data · full version custom-built on top of your ERP",
  "110 Kč / ks": "110 CZK / pc",
  "15 Kč / ks": "15 CZK / pc",
  "320 Kč / ks": "320 CZK / pc",
  "370 Kč / ks": "370 CZK / pc",
  "750 Kč celkem": "750 CZK total",
  "910 Kč / ks": "910 CZK / pc",
  "95 Kč / ks": "95 CZK / pc",
  "Příjem": "Inbound Receiving",

  # Locked overlays & modals
  "Výpočet normohodin a ceny nabídky": "Standard hours and quotation pricing calculation",
  "Tuhle část ve veřejné ukázce neukazujeme. Projdeme ji na online hovoru, nad výkresy podobnými vašim.": "This section is restricted in the public demo. We walk through it live during an online call using drawings tailored to your production.",
  "Domluvit 30min technický hovor ➔": "Book 30-min Technical Call ➔",
  "Domluvit 20min online technický hovor ➔": "Book 20-min Online Technical Call ➔",
  "Jste z AerisQ? Přihlaste se v administraci": "AerisQ team member? Sign in to Admin",
  "UKÁŽEME NA HOVORU": "WE'LL SHOW THIS ON A CALL",
  "Tenhle krok ukážeme na hovoru": "We'll walk through this step on a call",
  "Ve veřejné ukázce tenhle krok nespouštíme. Projdeme ho na online hovoru, nad daty podobnými vašim.": "We don't trigger this action in the public demo. We'll walk through it live during an online call using data tailored to your operations.",
  "nebo přejít na podrobnou případovou studii": "or explore full case study",
  "PREZENTAČNÍ REŽIM": "PRESENTER MODE",
  "Mód zobrazení pro hovor:": "Display mode for call:",
  "Odemčeno": "Unlocked",
  "Veřejný náhled": "Public Preview",
  "← Zpět do Adminu": "← Back to Admin",
  "EXKLUZIVNÍ NÁHLED PRO:": "VIP ACCESS FOR:",
  "PLNĚ ODEMČENÁ UKÁZKA": "UNLOCKED MODEL",
  "Platnost do: ": "Valid until: ",
  "Neomezená": "Unlimited",
  "Domluvit hovor k této ukázce ➔": "Book Technical Review ➔",
  "Platnost VIP odkazu vypršela": "VIP preview link expired",
  "Požádat o nový odkaz ➔": "Request new access link ➔",
  "Presenter Mode · mock data": "Presenter Mode · mock data",
  "Prezentační režim · smyšlená data": "Presenter Mode · mock data",
  "Prezentační režim": "Presenter Mode",
  "VIP náhled": "VIP Preview",
  "odemčeno pro": "unlocked for"
}

# Sector Dictionaries
STROJ_EN = {
  "Ukázka systému pro strojírenství & zakázkovou výrobu — AerisQ": "Machining & Custom Manufacturing Operating System Demo — AerisQ",
  "Interaktivní prototyp pro strojírenství: vytěžování výkresů, AI kalkulace z historie zakázek a schvalovací panel pro technologa.": "Interactive prototype for machining: drawing data extraction, AI quotation from order history, and technologist approval panel.",
  "Zakázková výroba": "Custom Manufacturing",
  "CNC Machining Hub": "CNC Machining Hub",
  "ERP & CAD (ukázka)": "ERP & CAD (Demo)",
  "Poptávkový tok": "Inquiry Pipeline",
  "Poptávky & Výkresy": "Inquiries & Drawings",
  "AI Extrakce geometrie": "AI Geometry Extraction",
  "Kalkulace normohodin": "Standard Hours Calculation",
  "Historie zakázek & ERP": "Order History & ERP",
  "Schválení technologem": "Technologist Approval",
  "Akviziční portál zakázkového obrábění": "Custom Machining Intake Portal",
  "Poptávka #RFQ-2026-0842 · Výrobní dávka & AI předkalkulace": "Inquiry #RFQ-2026-0842 · Production Batch & AI Pre-Calculation",
  "Zvolit testovací výkres / součást:": "Select sample drawing / component:",
  "Hřídel převodovky — Výkres #V-8429-B": "Gearbox Shaft — Drawing #V-8429-B",
  "Příruba ventilu — Výkres #F-2940-C": "Valve Flange — Drawing #F-2940-C",
  "Svařovaný rám — Výkres #R-1092-A": "Welded Frame — Drawing #R-1092-A",
  "ANALÝZA VÝKRESU (ČSN EN ISO)": "DRAWING ANALYSIS (CSN EN ISO)",
  "Rozpoznaná geometrie & kótování": "Extracted Geometry & Dimensions",
  "Kótovací tolerance": "Dimensional Tolerances",
  "Doporučená technologie": "Recommended Technology",
  "Potřebná kapacita obsluhy": "Operator & Setup Capacity",
  "Alokovaný materiál na sérii": "Allocated Material for Batch",
  "ERP HISTORICKÁ SHODA": "ERP HISTORICAL MATCH",
  "Párování s realizovanými zakázkami": "Matching with Historical Orders",
  "94% SHODA TVARU": "94% SHAPE SIMILARITY",
  "91% SHODA TVARU": "91% SHAPE SIMILARITY",
  "88% SHODA TVARU": "88% SHAPE SIMILARITY",
  "HUMAN-IN-THE-LOOP · DOZOR TECHNOLOGA": "HUMAN-IN-THE-LOOP · TECHNOLOGIST OVERSIGHT",
  "Schvalovací panel kalkulace": "Calculation Approval Panel",
  "ČEKÁ NA SCHVÁLENÍ": "AWAITING APPROVAL",
  "SCHVÁLENO TECHNOLOGEM": "TECHNOLOGIST APPROVED",
  "Kalkulovaná série (n):": "Calculated batch size (n):",
  "50 kusů v dávce": "50 units in batch",
  "50 kusů (opakovaná série)": "50 units (repeat batch)",
  "10 ks": "10 pcs", "25 ks": "25 pcs", "50 ks": "50 pcs", "100 ks": "100 pcs", "250 ks": "250 pcs",
  "Hutní polotovar (tyčovina ⌀ 70 × 330 mm):": "Raw bar stock (round bar ⌀ 70 × 330 mm):",
  "Hutní polotovar (přířezy ⌀ 160 × 45 mm):": "Raw billet (round cuts ⌀ 160 × 45 mm):",
  "Hutní polotovar (profily 80×80×5 mm):": "Raw hollow section (80×80×5 mm):",
  "Přípravný čas & seřízení dávky:": "Setup time & batch tooling:",
  "Přípravný čas & seřízení dávky (t_bc):": "Setup time & batch tooling (t_bc):",
  "Přípravný čas &amp; seřízení dávky:": "Setup time & batch tooling:",
  "Kusový řezný čas CNC:": "Unit cutting time CNC:",
  "Kusový řezný čas CNC (t_as):": "Unit cutting time CNC (t_as):",
  "5osé frézování Hermle C400 (t_as):": "5-axis milling Hermle C400 (t_as):",
  "Dělení na pásové pile Bomar + úkosy (t_as):": "Band saw cutting Bomar + beveling (t_as):",
  "Přesné broušení čepů ⌀ 45 h6 (Ra 0.8):": "Precision journal grinding ⌀ 45 h6 (Ra 0.8):",
  "Vrtání a srážení roztečných děr 8× ⌀ 14 H11:": "Drilling & chamfering pitch circle 8× ⌀ 14 H11:",
  "Svařování MIG/MAG + vizuální VT kontrola:": "MIG/MAG welding + visual VT inspection:",
  "Fixace geometrie, kontrola pravoúhlosti křížem (25 min @ 900 Kč/h)": "Geometry fixture, diagonal squareness check (25 min @ 900 CZK/h)",
  "Kooperace (Tepelné / Povrchové úpravy):": "Subcontracting (Heat & Surface treatment):",
  "Kooperace (Tepelné úpravy):": "Subcontracting (Heat treatment):",
  "Kooperace (Chemické pasivování):": "Subcontracting (Chemical passivation):",
  "Kooperace (Žárové zinkování):": "Subcontracting (Hot-dip galvanizing):",
  "Přímý výrobní náklad (N_výr):": "Direct manufacturing cost (C_mfg):",
  "Materiál + seřízení dávky + řezný čas + dokončení + kooperace": "Material + batch setup + cutting time + finishing + subcontracting",
  "Požadovaná marže zakázky:": "Target order margin:",
  "15 % (Minimální)": "15% (Minimum)",
  "28 % (Doporučená)": "28% (Recommended)",
  "45 % (Kusovka)": "45% (One-off prototype)",
  "NABÍDKOVÁ CENA (BEZ DPH)": "QUOTED PRICE (EXCL. VAT)",
  "Cena za 1 ks:": "Unit Price:",
  "Jednotková cena:": "Unit Price:",
  "Celková cena dávky:": "Total batch price:",
  "Termín dodání zakázky:": "Delivery lead time:",
  "Termín expedice:": "Dispatch Lead Time:",
  "14 pracovních dní od potvrzení": "14 business days from confirmation",
  "18 pracovních dní od potvrzení": "18 business days from confirmation",
  "10 pracovních dní od potvrzení": "10 business days from confirmation",
  "Schválit a odeslat nabídku zákazníkovi": "Approve & Send Quote to Customer",
  "Schválit nabídku ➔": "Approve Quote ➔",
  "Stáhnout PDF nabídku": "Download PDF Quote",
  "📄 Stáhnout PDF nabídku": "Download PDF Quote",
  "EXPEDOVANÁ PDF NABÍDKA": "DISPATCHED PDF QUOTATION",
  "CENOVÁ NABÍDKA #NAB-2026-0891": "PRICE QUOTATION #NAB-2026-0891",
  "PDF PŘIPRAVENO": "PDF READY",
  "Platnost: 30 dní": "Validity: 30 days",
  "Odběratel:": "Customer:",
  "Položka:": "Item:",
  "Poptávané množství": "Requested Quantity",
  "Zákazník #842 (Strojírenský závod ČR)": "Customer #842 (Industrial Plant CZ)",
  "Náhled odesílaného dokladu": "Preview of Dispatched Document",
  "Odeslané nabídky & PDF": "Dispatched Quotes & PDF",
  "Jakost materiálu": "Material Grade",
  "Kritické tolerance": "Critical Tolerances",
  "Kalkulovaný strojní park": "Allocated Machine Fleet",
  "Lidská síla (Obsluha)": "Labor & Operators",
  "Polotovar (tyčoviny)": "Stock Blank (Bar)",
  "Poptávka & Výkresový parser": "Inquiry & Drawing Parser",
  "Předkalkulace z historie": "Historical Pre-Calculation",
  "Schvalovací panel (HITL)": "Approval Panel (HITL)",
  "Schvalovatel kalkulací": "Quotation Approver",
  "Scénář 1: Hřídel 42CrMo4 (Soustružení + Broušení)": "Scenario 1: Shaft 42CrMo4 (Turning + Grinding)",
  "Scénář 2: Příruba nerez 1.4301 (5osé frézování)": "Scenario 2: Flange Stainless 1.4301 (5-Axis Milling)",
  "Scénář 3: Svařenec rámu S355 (Pila + Sváření)": "Scenario 3: Welded Frame S355 (Saw + Welding)",
  "VYČLENĚNÉ ZDROJE: STROJE, MATERIÁL & LIDSKÁ SÍLA": "ALLOCATED RESOURCES: MACHINES, MATERIAL & LABOR",
  "VYČLENĚNÉ ZDROJE: STROJE, MATERIÁL &amp; LIDSKÁ SÍLA": "ALLOCATED RESOURCES: MACHINES, MATERIAL & LABOR",
  "Vzorový výkres:": "Sample Drawing:",
  "● AUTOMATICKY VYTĚŽENO": "● AUTOMATICALLY EXTRACTED",
  "Kapacitní plán CNC": "CNC Capacity Schedule",
  "Vytížení CNC": "CNC Machine Load",
  "5 strojů": "5 machines",
  "CNC dílna": "CNC Machine Shop",
  "Materiál": "Material",
  "Materiál & AGV": "Material & AGV",
  "Balení & pásy": "Packing & Conveyors",
  "Dopravci & Balíkobot": "Couriers & Balíkobot",
  "Poptávky & nabídky": "RFQs & Quotes",
  "Live sledování poptávky": "Live RFQ Tracker",
  "Průběh zakázky": "Order Progress",
  "Průměrný cyklus": "Average Cycle Time",
  "Odesláno / hod": "Dispatched / hour",
  "Nabídky dnes": "Quotes Today",
  "Nápor poptávek po veletrhu": "Post-fair RFQ surge",
  "Čas do odeslání nabídky": "Quotation turnaround time",
  "checkout → odjezd kurýra": "checkout → courier departure",
  "Scénář": "Scenario",
  "Celkem za sérii: 63 200 CZK (50 ks) · Dodání: 14 dní": "Batch Total: 63,200 CZK (50 pcs) · Lead time: 14 days",
  "Seřízení 45 min @ 1 000 Kč/h seřizovač (= 750 Kč na dávku / 50 ks)": "Setup 45 min @ 1,000 CZK/h toolsetter (= 750 CZK per batch / 50 pcs)",
  "Tyčovina ⌀ 70 mm celkem 16.5 m (415 kg 42CrMo4, prořez 4.2 %)": "Round bar ⌀ 70 mm total 16.5 m (415 kg 42CrMo4, scrap 4.2%)",
  "✓ Nabídka #NAB-2026-0891 vygenerována v PDF a odeslána zákazníkovi #842. Data zakázky připravena pro zápis do ERP.": "✓ Quote #NAB-2026-0891 generated in PDF and dispatched to customer #842. Order data ready for ERP commit.",
  "✓ PDF nabídka #NAB-2026-0891 připravena a odeslána ke stažení.": "✓ PDF quote #NAB-2026-0891 ready and queued for download.",
  "Lícování: ⌀ 45 h6 (Broušení)": "Fit: ⌀ 45 h6 (Grinding)",
  "Drážka: 12 P9 (DIN 6885)": "Keyway: 12 P9 (DIN 6885)",
  "GD&T: ↗ 0.015 A (Házivost)": "GD&T: ↗ 0.015 A (Circular Runout)",
  "Razítko: 42CrMo4+QT / Vzorová strojírna": "Title Block: 42CrMo4+QT / Model Machine Shop",
  "Rozteč: 8× ⌀ 14 H11 na ⌀ 130": "Pitch Circle: 8× ⌀ 14 H11 at ⌀ 130",
  "Díra: ⌀ 60 H7 (Lícování Ra 1.6)": "Bore: ⌀ 60 H7 (Fit Ra 1.6)",
  "Drážka O-kroužek (Ra 1.6)": "O-Ring Groove (Ra 1.6)",
  "Materiál: Nerez 1.4301 (Atest 3.1)": "Material: Stainless 1.4301 (Cert 3.1)",
  "Svar: Koutový a=5 (ISO 5817-B)": "Weld: Fillet a=5 (ISO 5817-B)",
  "Profil: Jäckl 80×80×5 (S355J2)": "Profile: Hollow Section 80×80×5 (S355J2)",
  "Geometrie: Úhlovost ±0.5° (1200×800)": "Geometry: Squareness ±0.5° (1200×800)",
  "Povrch: Žárový zinek EN ISO 1461": "Surface: Hot-Dip Galvanizing EN ISO 1461",
  "42CrMo4+QT (Zušlechtěná ocel)": "42CrMo4+QT (Quenched & Tempered Steel)",
  "Nerez 1.4301 (AISI 304)": "Stainless Steel 1.4301 (AISI 304)",
  "Ocel S355J2 + Zinkování EN ISO 1461": "Steel S355J2 + Galvanizing EN ISO 1461",
  "Kruhová tyč ⌀ 70 × 330 mm": "Round bar ⌀ 70 × 330 mm",
  "Kruhová příruba ⌀ 160 × 45 mm": "Round flange ⌀ 160 × 45 mm",
  "Jäckl profil 80×80×5 mm (S355J2)": "Hollow section 80×80×5 mm (S355J2)",
  "⌀ 45 h6 (Broušení pod ložiska)": "⌀ 45 h6 (Grinding for bearings)",
  "Roztečná kružnice 8× ⌀ 14 H11": "Pitch circle 8× ⌀ 14 H11",
  "Pravoúhlost rámu ±0.5 mm": "Frame squareness ±0.5 mm",
  "1× CNC soustruh Okuma LB3000 + Hrotová bruska": "1× CNC lathe Okuma LB3000 + Cylindrical grinder",
  "1× 5osé CNC centrum Hermle C400 (chlazení středem)": "1× 5-axis CNC center Hermle C400 (through-spindle cooling)",
  "1× Pásová pila Bomar + 1× Svařovací box Fronius MIG/MAG": "1× Band saw Bomar + 1× Welding bay Fronius MIG/MAG",
  "1× Technolog (1.5 min HITL) · 1× Operátor CNC": "1× Technologist (1.5 min HITL) · 1× CNC Operator",
  "1× Technolog (2 min HITL) · 1× Seřizovač 5 os": "1× Technologist (2 min HITL) · 1× 5-axis Toolsetter",
  "1× Technolog (1 min HITL) · 1× Pilař + 1× Svářeč EN ISO 9606": "1× Technologist (1 min HITL) · 1× Saw operator + 1× Welder EN ISO 9606",
  "Tyčovina ⌀ 70 mm celkem 16.5 m (415 kg 42CrMo4, prořez 18.1 %)": "Round bar ⌀ 70 mm total 16.5 m (415 kg 42CrMo4, scrap 18.1%)",
  "Kruhové přířezy ⌀ 160 × 45 mm (25 ks, 175 kg nerezu 1.4301)": "Round cuts ⌀ 160 × 45 mm (25 pcs, 175 kg stainless 1.4301)",
  "Jäckl 80×80×5 celkem 10.4 m (118 kg oceli S355J2, prořez 6.8 %)": "Hollow section 80×80×5 total 10.4 m (118 kg steel S355J2, scrap 6.8%)",
  "Hrubá váha 8.3 kg · Čistá váha 6.8 kg (prořez 18.1 %) @ 38.5 Kč/kg": "Gross wt 8.3 kg · Net wt 6.8 kg (scrap 18.1%) @ 38.5 CZK/kg",
  "Přířez ⌀ 160 × 45 mm (7.1 kg Nerez 1.4301) @ 135 Kč/kg": "Billet ⌀ 160 × 45 mm (7.1 kg Stainless 1.4301) @ 135 CZK/kg",
  "Jäckl 80×80×5 mm (11.8 kg ocel S355J2) @ 32 Kč/kg": "Hollow section 80×80×5 mm (11.8 kg steel S355J2) @ 32 CZK/kg",
  "CNC soustruh Okuma LB3000 (18.5 min @ 1 200 Kč/h strojní sazba)": "CNC lathe Okuma LB3000 (18.5 min @ 1,200 CZK/h machine rate)",
  "Hermle C400 5 os (24.0 min @ 1 650 Kč/h strojní sazba)": "Hermle C400 5-axis (24.0 min @ 1,650 CZK/h machine rate)",
  "Pásová pila Bomar + úkosování hran (12.0 min @ 750 Kč/h)": "Band saw Bomar + edge beveling (12.0 min @ 750 CZK/h)",
  "Hrotová bruska (6.0 min @ 1 100 Kč/h broušení pod ložiska)": "Cylindrical grinder (6.0 min @ 1,100 CZK/h bearing journal grinding)",
  "Vrtání a srážení otvorů na Hermle (8.0 min @ 1 650 Kč/h)": "Drilling & chamfering holes on Hermle (8.0 min @ 1,650 CZK/h)",
  "Fronius MIG/MAG pulzní svařování (35.0 min @ 950 Kč/h)": "Fronius MIG/MAG pulse welding (35.0 min @ 950 CZK/h)",
  "Zušlechtění 42CrMo4+QT v kalírně s atestem (11.5 Kč/kg)": "Quench & temper 42CrMo4+QT at certified heat treater (11.5 CZK/kg)",
  "Moření & pasivace nerezu v chemické lázni (95 Kč/ks)": "Stainless pickling & passivation bath (95 CZK/pc)",
  "Žárové zinkování dle EN ISO 1461 v kooperaci (18.5 Kč/kg)": "Hot-dip galvanizing per EN ISO 1461 subcontracted (18.5 CZK/kg)",
  "Referenční zakázka: #Z-2025-1102 (Hřídel náhonu)": "Reference Order: #Z-2025-1102 (Drive Shaft)",
  "Referenční zakázka: #Z-2025-8910 (Příruba tlaková)": "Reference Order: #Z-2025-8910 (Pressure Flange)",
  "Referenční zakázka: #Z-2026-0144 (Podstavec rámu)": "Reference Order: #Z-2026-0144 (Frame Base)",
  "Listopad 2025 · 60 ks": "November 2025 · 60 pcs",
  "Prosinec 2025 · 30 ks": "December 2025 · 30 pcs",
  "Leden 2026 · 10 ks": "January 2026 · 10 pcs",
  "Stroj: CNC soustruh Okuma LB3000 · Skutečný čas: 19.2 min / ks": "Machine: CNC lathe Okuma LB3000 · Actual time: 19.2 min / pc",
  "Stroj: Hermle C400 5 os · Skutečný čas: 25.4 min / ks": "Machine: Hermle C400 5-axis · Actual time: 25.4 min / pc",
  "Svařovací box Fronius · Skutečný čas: 52 min / ks": "Welding bay Fronius · Actual time: 52 min / pc",
  "✓ AI navržený řezný čas: 18.5 min / ks (ověřeno z telemetrie)": "✓ AI recommended cutting time: 18.5 min / pc (verified via telemetry)",
  "✓ AI navržený čas 5 os: 24.0 min / ks (ověřeno z telemetrie)": "✓ AI recommended 5-axis time: 24.0 min / pc (verified via telemetry)",
  "✓ AI navržený svařovací čas: 47.0 min / ks (ověřeno z telemetrie)": "✓ AI recommended welding time: 47.0 min / pc (verified via telemetry)",
  "Hřídel převodovky 42CrMo4": "Gearbox Shaft 42CrMo4",
  "Příruba ventilu 1.4301": "Valve Flange 1.4301",
  "Svařovaný nosný rám 1200×800": "Welded Support Frame 1200×800",
  "Soubor: Hridel_prevodovky_revB.pdf (4.2 MB)": "File: Gearbox_shaft_revB.pdf (4.2 MB)",
  "Soubor: Priruba_ventilu_revC.pdf (3.8 MB)": "File: Valve_flange_revC.pdf (3.8 MB)",
  "Soubor: Nosny_ram_revA.pdf (5.1 MB)": "File: Support_frame_revA.pdf (5.1 MB)",
  "Rohové razítko: Vzorová strojírna s.r.o. / Zakázka #RFQ-0418": "Title block: Model Machine Shop Ltd / RFQ #RFQ-0418",
  "Rohové razítko: Armatury Group / Zakázka #RFQ-0922": "Title block: Armatury Group / RFQ #RFQ-0922",
  "Rohové razítko: Strojmont / Zakázka #RFQ-1105": "Title block: Strojmont / RFQ #RFQ-1105",
  "Svařenec dle ČSN EN ISO 5817-B · Svářeč EN ISO 9606": "Weldment per CSN EN ISO 5817-B · Welder EN ISO 9606",
  "1 200 mm · Jäckl 80×80×5 mm (S355J2)": "1,200 mm · Hollow Section 80×80×5 mm (S355J2)"
}

ECOM_EN = {
  "Ukázka systému pro e-shopy & logistiku — AerisQ": "E-Commerce & Logistics Operating System Demo — AerisQ",
  "Ukázka systému pro e-commerce & logistiku — AerisQ": "E-Commerce & Logistics Operating System Demo — AerisQ",
  "Interaktivní prototyp pro e-commerce: automatizace vratek, příjem zboží ASN, AI produktový katalog a call centrum.": "Interactive e-commerce prototype: paperless returns, ASN warehouse receiving, AI product catalogue and call centre.",
  "Přehled provozu": "Operations Overview",
  "Objednávky & Expedice": "Orders & Dispatch",
  "Vratky & Reklamace": "Returns & Claims",
  "Sklad & Příjem ASN": "Warehouse & ASN Receiving",
  "AI Hovory & STT": "AI Calls & Speech-to-Text",
  "Katalog & AI Studio": "Catalogue & AI Studio",
  "Automatizace & ERP": "Automation & ERP",
  "1. Závozy od dodavatelů & příjem na rampě skladu": "1. Supplier Inbound & Dock Receiving",
  "2. Expedice balíků & Rozvážka kurýrními službami": "2. Outbound Packing & Courier Delivery",
  "3. Vratkový hub s fotodokumentací & Dodavatelské zápočty": "3. Returns Hub with Photo Verification & Supplier Credits",
  "3PL Fulfillment API (externí sklad)": "3PL Fulfillment API (External Warehouse)",
  "Archiv hovorů & AI Debriefing pro operátory": "Call Archive & Agent AI Debriefing",
  "Balíky k předání": "Parcels for Handover",
  "Celý e-shop a logistika v jednom telefonu": "Entire e-shop and logistics operations on mobile",
  "Dodavatelský Dropshipping": "Supplier Dropshipping",
  "Dopravce & Trasování": "Carrier & Tracking",
  "Doslovný přepis hovoru (přepis řeči s časovými značkami)": "Verbatim Call Transcript (Timestamped Speech-to-Text)",
  "Expedice & Balíkobot": "Dispatch & Carrier API (Balíkobot)",
  "Export pro účetní systém ➔": "Export to Accounting ERP ➔",
  "Hromadně odbavit svoz rozvážky": "Batch Dispatch Carrier Pickup",
  "Jak funguje okamžité vyhodnocení pro volače": "How instant caller resolution works",
  "K okamžitému řešení": "Urgent Action Required",
  "Katalog & Schvalování": "Catalogue & Approvals",
  "Naskenovat paletu na rampě ➔": "Scan Pallet at Receiving Dock ➔",
  "Naskenovat závoz čtečkou (PDA / ASN)": "Scan Inbound Shipment (PDA / ASN Barcode)",
  "Objednávka": "Order",
  "Obsah balíku": "Parcel Contents",
  "Okamžité AI vyhodnocení pro volače": "Instant AI Caller Resolution",
  "Položky & Objem": "SKUs & Volume",
  "Poslední vystavené faktury": "Recent Issued Invoices",
  "Potvrdit a uzavřít vratku ➔": "Confirm & Finalize Return ➔",
  "Potvrdit sken na rampě a zapsat do e-shopu ➔": "Confirm Dock Scan & Post to Store ➔",
  "Produkty z feedu ke schválení": "Feed Products Pending Approval",
  "Párování s bankou": "Bank API Reconciliation",
  "Přehrát & Rozbor ➔": "Play Audio & Debrief ➔",
  "Přepis hovoru (STT)": "Call Transcript (STT)",
  "Přijmout na rampě ➔": "Accept at Receiving Dock ➔",
  "Připojení expedice a logistiky k systému": "Connecting fulfillment and carriers to OS",
  "Příjezd & ASN Kód": "Arrival & ASN Identifier",
  "Rozvážková služba & Destinace": "Courier Service & Destination",
  "Rychlé provozní akce": "Quick Operational Actions",
  "Schválit a publikovat na e-shop ➔": "Approve & Publish to E-Shop ➔",
  "Schválit dobropis": "Approve Credit Note",
  "Schválit vše a publikovat na e-shop": "Approve All & Publish to Store",
  "Simulace webového AI asistenta na e-shopu": "E-commerce web AI assistant simulation",
  "Simulovat nový příchozí hovor": "Simulate incoming customer call",
  "Status svozu & Rozvážky": "Carrier Pickup & Route Status",
  "Stav naskladnění": "Inbound Stock Intake Status",
  "Trasování": "Tracking",
  "Téma & Posun sentimentu": "Topic & Sentiment Trajectory",
  "Vytisknout náhradní štítek ➔": "Print Replacement Shipping Label ➔",
  "ZPL Štítek": "ZPL Label",
  "Zákazník & Objednávka": "Customer & Order ID",
  "Zápočet u dodavatele": "Supplier Credit Note Offset",
  "Závoz": "Inbound Delivery",
  "Závozy dodavatelů": "Supplier Inbound Deliveries",
  "Štítek ➔": "Label ➔",
  "← Zpět z celé obrazovky": "← Exit Fullscreen App Mode",
  "● Balíkobot & Dopravci (vlastní expedice)": "● Balíkobot & Couriers (In-House Dispatch)",
  "Black Friday & Vánoce · 4 automatizované pilíře": "Black Friday & Holiday Peak · 4 Automated Pillars",
  "Black Friday · 10× nápor": "Black Friday · 10× Surge",
  "Povánoční vlna vratek": "Post-Holiday Return Peak",
  "Live sledování objednávky": "Live Order Tracking",
  "Průběh objednávky": "Order Fulfillment Flow",
  "Pánská nepromokavá bunda Nordvik Storm": "Nordvik Storm Men's Waterproof Jacket",
  "NordSport Distribuce": "NordSport Distribution",
  "Dnes, 10:15": "Today, 10:15",
  "Dnes, 09:40": "Today, 09:40",
  "Dnes, 08:20": "Today, 08:20",
  "Dnes, 07:15": "Today, 07:15",
  "Technická třívrstvá membránová bunda (vodní sloupec 20 000 mm, prodyšnost 18 000 g/m²/24h) navržená pro extrémní podmínky podzimní a zimní turistiky. Podlepené švy a voděodolné zipy.": "Technical 3-layer membrane jacket (20,000 mm water column, 18,000 g/m²/24h breathability) designed for alpine trekking. Taped seams and waterproof zippers.",
  "Dámské zateplené legíny ThermoActive Fleece": "ThermoActive Fleece Women's Thermal Leggings",
  "Textil Horizont s.r.o.": "Textil Horizont Ltd.",
  "Termo legíny z počesaného mikrofleecu pro běh a outdoor v teplotách od -5 °C do +10 °C. Široký pas, dvě boční kapsy na telefon a reflexní prvky.": "Thermal leggings made of brushed microfleece for running and outdoors in temperatures from -5°C to +10°C. Wide waistband, two phone pockets and reflective accents.",
  "Turistický batoh Alpinist 38L Ripstop": "Alpinist 38L Ripstop Hiking Backpack",
  "BergTech Outdoors": "BergTech Outdoors",
  "Ultralehký batoh z ripstop nylonu s odvětraným zádovým systémem AirFlow, poutky na cepíny a integrovanou pláštěnkou. Hmotnost pouze 980 g.": "Ultralight ripstop nylon pack with AirFlow ventilated back system, ice axe loops and integrated rain cover. Weight only 980g.",
  "Trailové běžecké boty TerraGrip Pro": "TerraGrip Pro Trail Running Shoes",
  "VibraRun Europe": "VibraRun Europe",
  "Univerzální trailová obuv s podrážkou Vibram Megagrip, rychlošněrováním a TPU výztuhami pro technický terén i mokré lesní stezky.": "All-terrain trail runner with Vibram Megagrip outsole, quicklace system and TPU rock plate for technical singletrack.",
  "Membrána 20k": "Membrane 20k",
  "Vodotěsné zipy": "Waterproof Zips",
  "Nepromokavé": "Waterproof",
  "Mikrofleece": "Microfleece",
  "Vysoký pas": "High Waist",
  "Termo": "Thermal",
  "Ripstop 38L": "Ripstop 38L",
  "Ultralehký": "Ultralight",
  "AirFlow": "AirFlow",
  "Vibram Megagrip": "Vibram Megagrip",
  "QuickLace": "QuickLace",
  "Trail": "Trail",
  "Dodavatelský výřez na šedém věšáku (PDF katalog)": "Supplier clip on grey hanger (PDF catalogue)",
  "Mobilní fotografie dodavatele na skladovém stole": "Supplier mobile photo on warehouse bench",
  "Dodavatelský packshot na bílém pozadí": "Supplier packshot on plain white background",
  "Produktová fotografie z továrního katalogu (nízké rozlišení)": "Product photo from factory catalogue (low res)",
  "AI STUDIO: ČISTÝ OŘEZ": "AI STUDIO: CLEAN CUTOUT",
  "AI LIFESTYLE: HORSKÁ SCÉNA": "AI LIFESTYLE: MOUNTAIN SCENE",
  "AI LIFESTYLE: RUNNING SCÉNA": "AI LIFESTYLE: RUNNING TRAIL",
  "AI LIFESTYLE: ALPSKÝ HŘEBEN": "AI LIFESTYLE: ALPINE RIDGE",
  "AI LIFESTYLE: LESNÍ TRAIL": "AI LIFESTYLE: FOREST TRAIL",
  "Automatizovaná pipeline: dodavatelský feed → AI copy → AI Studio & Lifestyle foto → 1-click publikace": "Automated pipeline: supplier feed → AI copy → AI Studio & Lifestyle photos → 1-click publishing",
  "Publikovat do e-shopu": "Publish to E-Shop",
  "AI debrief hovorů & STT": "Call AI Debrief & Speech-to-Text",
  "Audio Intelligence: přepis řeči v reálném čase, detekce sentimentu a bleskový rozbor pro volače do 2,4 s": "Audio Intelligence: real-time transcription, sentiment detection, and resolution within 2.4s",
  "Dotaz na termín doručení a stav balíku před Black Friday": "Delivery lead time & parcel tracking inquiry before Black Friday",
  "Audit vratky potvrzen! Dobropis 2 490 Kč odeslán do e-shopu.": "Return audit confirmed! Credit note 2,490 CZK pushed to e-shop.",
  "Dnešní objednávky, stav rampy, svozy a AI debriefy.": "Today's orders, dock throughput, carrier dispatch, and AI debriefs.",
  "Bez neshod · automatická kontrola dodacího listu": "No discrepancies · automated delivery note audit",
  "Bez neshod · spárováno s ASN na rampě": "No discrepancies · matched with ASN at receiving dock",
  "Dnes 11:50 · Předáno řidiči DPD": "Today 11:50 · Handed over to DPD courier",
  "Dnes 10:30 · Vychystáno ve skladu": "Today 10:30 · Picked & packed in warehouse",
  "Dnes 09:10 · Přijato systémem": "Today 09:10 · Ingested by system",
  "Dobropis vystaven (3 890 Kč)": "Credit note issued (3,890 CZK)",
  "Dobropis vystaven (1 290 Kč)": "Credit note issued (1,290 CZK)",
  "Dobropis vystaven (2 150 Kč)": "Credit note issued (2,150 CZK)",
  "Vyřízeno": "Resolved",
  "Odesláno": "Shipped",
  "Doručeno": "Delivered",
  "V tranzitu": "In Transit",
  "Na rampě": "At Dock",
  "Publikováno": "Published",
  "Čeká na kontrolu": "Pending Review",
  "Zamítnuto": "Rejected",
  "Zákaznická podpora e-shopu": "Customer Support",
  "Call centrum & Okamžité vyhodnocení hovorů": "Call Center & Instant Voice Debriefing",
  "Rychlost přehrávání:": "Playback Speed:",
  "Přepis hovoru (Speech-to-Text)": "Call Transcript (Speech-to-Text)",
  "Okamžitý AI rozbor a akce v CRM": "Instant AI Analysis & CRM Action",
  "Kategorie požadavku:": "Request Category:",
  "Stav balíku / Termín doručení": "Parcel Tracking / Estimated Delivery",
  "Výměna velikosti / Vratka": "Size Exchange / Paperless Return",
  "Reklamace poškození": "Damage Claim",
  "Sentiment zákazníka:": "Customer Sentiment:",
  "Nervózní → Klidný & Spokojený": "Anxious → Reassured & Satisfied",
  "Spokojený (VIP zákazník)": "Satisfied (VIP Customer)",
  "Doporučená akce:": "Automated Action:",
  "Odeslána SMS s PINem pro zrychlený výdej Zásilkovna": "SMS sent with PIN for express parcel box pickup",
  "Generován bezplatný štítek pro zpětnou zásilku": "Prepaid reverse shipping label generated",
  "Nová velikost M automaticky rezervována na skladě": "Replacement size M auto-reserved in stock",
  "Zapsáno do CRM & ERP": "Committed to CRM & ERP",
  "Zápis proběhl za 1,8 s bez zásahu operátora": "Executed in 1.8s with zero human intervention",
  "ASN PŘÍJEM ZBOŽÍ NA RAMPĚ": "ASN WAREHOUSE RECEIVING AT DOCK",
  "Sken čárového kódu palety": "Pallet Barcode Scanner",
  "Paleta #ASN-8941 ověřena proti objednávce dodavatele": "Pallet #ASN-8941 verified against supplier purchase order",
  "Naskenovat další balík": "Scan Next Parcel",
  "Dokončit naskladnění": "Finalize Inventory Intake"
}

RESORT_EN = {
  "Ukázka systému pro hotely a restaurace — AerisQ": "Hotels & Hospitality Operating System Demo — AerisQ",
  "Ukázka systému pro horský resort & hotel — AerisQ": "Mountain Resort & Hotel Operating System Demo — AerisQ",
  "Horský resort · hotel a restaurace": "Mountain Resort · Hotel & Restaurant",
  "Horský resort & Hotel": "Mountain Resort & Hotel",
  "Adresátů": "Recipients",
  "Celá směna v jednom telefonu": "Entire shift management on mobile",
  "Ceny a nabídky v okolí": "Local Competitor Rates & Offers",
  "Co prochází a jak to využít": "Expiring Stock & Menu Recommendations",
  "Co se nejvíc prodávalo": "Top Sellers",
  "Co se nejvíc prodávalo · 19.–25. 10.": "Top Sellers · Oct 19–25",
  "Co se změnilo": "What Changed",
  "Co ukázala loňská sezona": "Last Season Insights",
  "Databáze hostů podle poslední návštěvy": "Guest Database by Last Visit",
  "Devět kategorií pošty": "Nine Inbox Categories",
  "Dochází položka": "Low Stock Alert",
  "Doporučení na tento týden": "Recommendations for This Week",
  "Fronta u výdeje": "Kitchen Pass Queue",
  "Hlášení směn": "Shift Reports",
  "Hlášení směny": "Shift Report",
  "Hned řešit": "Requires Immediate Action",
  "Hodnocení": "Guest Rating",
  "Hosté na člověka · poslední týden": "Guests per staff member · past week",
  "Hrubý zisk": "Gross Profit",
  "Jeden systém pro hotel i restauraci": "Unified system for hotel and dining",
  "Kampaně podle dat z hotelu a restaurace": "Automated Guest Marketing Campaigns",
  "Kampaň": "Campaign",
  "Kanál": "Channel",
  "Kolik lidí bude potřeba · zima 2026/27": "Staffing forecast · Winter 2026/27",
  "Kusů": "Units",
  "Lidé plán / skut.": "Staff Planned vs Actual",
  "Málo využité": "Underutilized",
  "Nabídka": "Offer",
  "Nastavení": "Settings",
  "Nejžádanější stoly": "Most Popular Tables",
  "Nová nabídka": "New Offer",
  "Návrh": "Draft",
  "Obsazenost podle dne v týdnu": "Occupancy by Day of Week",
  "Obsazenost stolů po hodinách": "Table Occupancy by Hour",
  "Otevřít nabídku v Marketingu": "Open Offer in Marketing",
  "Plac a kuchyň": "Floor & Kitchen",
  "Plán stolů": "Floor Plan",
  "Plán stolů · 12:40": "Floor Plan · 12:40",
  "Podle kusů": "By Volume",
  "Po–Čt": "Mon–Thu",
  "Pá–Ne": "Fri–Sun",
  "Pá–So": "Fri–Sat",
  "Problémy": "Issues",
  "Proti min. týdnu": "vs Previous Week",
  "Připravit objednávku": "Prepare Purchase Order",
  "Připravit oslovení": "Draft Guest Outreach",
  "Připravit seznam k objednání": "Generate Supplier Order List",
  "Restaurace teď": "Restaurant Right Now",
  "Restaurace teď · 12:40": "Restaurant Right Now · 12:40",
  "Rezervováno na 14 dní": "Booked 14 Days Ahead",
  "Rychlost odpovědi": "Response Time",
  "Rychlý vzkaz": "Quick Note",
  "Seznam k objednání": "Order List",
  "Sklad": "Inventory",
  "Směny s problémy": "Problem Shifts",
  "Stoly": "Tables",
  "Vrácené jídlo": "Returned Dishes",
  "Vyžaduje pozornost": "Requires Attention",
  "Vzkazy mezi placem a kuchyní": "Floor-to-Kitchen Comms",
  "Za chvíli hotovo": "Finishing Up",
  "Zeptat se kuchyně": "Ask Kitchen",
  "Změna": "Change",
  "Změna 30 dní": "30-Day Change",
  "Zásoby a výhled": "Stock & Outlook",
  "Ø čekání": "Avg Wait Time",
  "Čeká na jídlo": "Waiting for Food",
  "Jídlo vydáno": "Meal Served",
  "Zaplaceno, uvolnit stůl": "Paid, release table",
  "Vložit do odpovědi": "Insert into reply",
  "Odbaveno bez účasti recepce": "Processed without front desk intervention",
  "Noční check-in v němčině odeslán přes WhatsApp": "Late check-in sent via WhatsApp in German",
  "Obsazenost pokojů dnes:": "Room Occupancy Today:",
  "Stoly v restauraci:": "Restaurant Tables:",
  "Čekající objednávky:": "Pending Orders:",
  "Denní tržba celkem:": "Total Daily Revenue:",
  "Spolehlivost klasifikace pod prahem jistoty": "Classification confidence below threshold",
  "Zpráva postoupena k manuálnímu posouzení recepci.": "Message routed to front desk for manual review.",
  "12 pokojů, 2 s večeří": "12 rooms, 2 with dinner included",
  "13:30 · firemní oběd 9 os.": "13:30 · corporate lunch 9 guests",
  "1× Dětský řízek": "1× Kids Schnitzel",
  "1× Guláš s knedlíkem": "1× Beef Goulash with Dumplings",
  "1× Kuřecí řízek bez lepku": "1× Gluten-Free Chicken Schnitzel",
  "1× Polévka dne": "1× Soup of the Day",
  "1× Pstruh na másle": "1× Pan-Seared Trout with Butter",
  "1× Salát s kozím sýrem": "1× Goat Cheese Salad",
  "1× Smažený sýr": "1× Fried Cheese with Tartar Sauce",
  "2× Guláš s knedlíkem": "2× Beef Goulash with Dumplings",
  "2× Hovězí vývar": "2× Beef Broth",
  "2× Smažený sýr": "2× Fried Cheese with Tartar Sauce",
  "3× Svíčková na smetaně": "3× Marinated Sirloin in Cream Sauce",
  "Menu 1 · polévka a guláš": "Menu 1 · Soup and Goulash",
  "Menu 2 · polévka a řízek": "Menu 2 · Soup and Schnitzel",
  "Hosté celkem": "Total Guests",
  "Volné pokoje": "Vacant Rooms",
  "Obsazené pokoje": "Occupied Rooms",
  "Příjezdy dnes": "Arrivals Today",
  "Odjezdy dnes": "Departures Today",
  "Stav úklidu": "Housekeeping Status",
  "Uklizeno": "Cleaned",
  "Probíhá úklid": "Cleaning in Progress",
  "Čeká na úklid": "Awaiting Cleaning",
  "Inspekce hotova": "Inspected & Approved",
  "Minibar doplněn": "Minibar Restocked",
  "Klíčový kód PIN vygenerován": "Keypad PIN Generated",
  "Recepce & Noční audit": "Front Desk & Night Audit",
  "Wellness & Saunový svět": "Wellness & Spa",
  "Vytížení kuchyně": "Kitchen Load",
  "Průměrná doba čekání na jídlo": "Average Kitchen Ticket Time",
  "Snídaně": "Breakfast",
  "Oběd": "Lunch",
  "Večeře": "Dinner",
  "Předpověď obsazenosti na víkend": "Weekend Occupancy Forecast"
}

DEV_EN = {
  "Ukázka systému pro developery — AerisQ": "Real Estate Developers OS Demo — AerisQ",
  "Ukázka systému pro developera & reality — AerisQ": "Real Estate & Construction OS Demo — AerisQ",
  "Rezidenční portfolio": "Residential Portfolio",
  "Jednotky a platby": "Units & Payments",
  "Jednotky a smlouvy": "Units & Leases",
  "Zobrazit méně": "Show Less",
  "Zobrazit dalších": "Show Next",
  "Nabídky nad cílovou marží": "Listings Above Target Margin",
  "Nejlepší nové nabídky týdne": "Top New Deals of the Week",
  "Naplánovat prohlídku": "Schedule Viewing",
  "Přidat náklad": "Add Expense",
  "Upravit prohlídku": "Edit Viewing",
  "Zahájit prohlídku": "Start Viewing",
  "Uložit ke schválení": "Save for Approval",
  "Simulovat příchozí zprávu": "Simulate Tenant Message",
  "Spustit sken teď": "Run Listing Scan Now",
  "Spárovat platby": "Reconcile Payments",
  "Schválit a odeslat": "Approve & Dispatch",
  "Účetní: jen čtení": "Accountant: Read-Only",
  "Denní report": "Daily Briefing",
  "Detailní kalkulace": "Detailed Underwriting Model",
  "Dnes a tento týden": "Today & This Week",
  "Harmonogram projektů": "Project Timeline",
  "Jeden kanál místo několika licencí": "Single channel instead of fragmented SaaS",
  "Jen nad cílovou marží": "Target Margin Only",
  "Kalendář": "Calendar",
  "Ke schválení": "Pending Approval",
  "Kč/m² vs. trh": "CZK/sqm vs Market",
  "Nejbližší termíny": "Upcoming Deadlines",
  "Nejlepší dnes": "Top Picks Today",
  "Nejlepší příležitosti v zadání": "Best Deals Matching Criteria",
  "Nové nabídky v zadání": "New Listings in Brief",
  "Nájem / měs.": "Rent / mo.",
  "Nájemníci": "Tenants",
  "Nájemník": "Tenant",
  "Nájem": "Rent",
  "Pronájem": "Leasing",
  "Předání": "Handover",
  "Příležitosti": "Opportunities",
  "Poslední náklady": "Recent Expenses",
  "Požadavek": "Request",
  "Požadavky a reklamace": "Requests & Maintenance Claims",
  "Prognóza": "Forecast",
  "Rezerva čerpána": "Contingency Committed",
  "Rozpočet": "Budget",
  "Skóre": "Score",
  "Srovnání projektů": "Project Benchmark",
  "Stavby": "Active Construction",
  "Stavební deník": "Construction Site Log",
  "Tento týden": "This Week",
  "Týdenní report": "Weekly Summary",
  "Vyžaduje rozhodnutí": "Decision Required",
  "Všechny projekty": "All Projects",
  "Všechny stavby a nájmy v jednom telefonu": "All sites and leases managed on mobile",
  "Změnové listy": "Change Orders",
  "Zprávy": "Messages",
  "Zpět na vlastníka": "Back to Property Owner",
  "Zálohy": "Utility Advances",
  "Časová osa": "Timeline",
  "Čerpání podle etap": "Commitment by Milestone",
  "Akvizice nemovitostí": "Property Acquisitions",
  "Sken inzerátů & Katastr ČÚZK": "Listing Scan & CUZK Land Registry",
  "Kalkulátor marže a výnosu": "Margin & Yield Calculator",
  "Stavby & Rekonstrukce": "Active Construction & Job Sites",
  "Rozpočty & Čerpání nákladů": "Budgets & Expense Tracking",
  "Foto deník stavbyvedoucího": "Site Manager Photo Log",
  "Nájemníci & Tikety": "Tenants & Helpdesk Tickets",
  "Párování plateb z banky": "Bank API Payment Matching",
  "Upomínky nájemného": "Rent Payment Reminders",
  "Správce portfolia": "Portfolio Asset Manager",
  "Aktivní projekty": "Active Projects",
  "Platby spárovány": "Payments Matched",
  "Nová nabídka v zadání": "New Listing Matching Brief",
  "Pod cílovou marží": "Below Target Margin",
  "Nad cílovou marží": "Above Target Margin",
  "Hrubý výnos": "Gross Yield",
  "Čistý výnos": "Net Yield",
  "Odhad nákladů rekonstrukce": "Estimated Renovation CAPEX",
  "Tržní nájem v lokalitě": "Market Rent in Neighborhood",
  "Katastrální území": "Cadastral District",
  "Číslo listu vlastnictví (LV)": "Ownership Title Deed (LV)",
  "Ověření věcných břemen": "Easement & Encumbrance Verification",
  "Bez věcných břemen a exekucí": "Free of encumbrances and liens",
  "Vícepráce ke schválení": "Change Orders for Approval",
  "Změnový list": "Change Order Sheet",
  "Fakturováno celkem": "Total Invoiced",
  "Čerpáno z rozpočtu": "Committed vs Budget",
  "Smlouvy nájemníků": "Tenant Lease Agreements",
  "Platba po splatnosti": "Overdue Rent Payment",
  "Odeslána 1. upomínka": "1st Reminder Sent",
  "Odeslána 2. upomínka": "2nd Reminder Sent",
  "Předáno správci": "Escalated to Property Manager"
}

# Load the JS template and assemble public/demo/demo-i18n.js
js_engine = """/**
 * AerisQ Live Demos Internationalization (CS / EN) Engine
 * Comprehensive bilingual switcher and DOM translation engine.
 */

(function() {
  const STORAGE_KEY = 'aerisq_lang';

  function getSector() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p.includes('strojirenstvi')) return 'strojirenstvi';
    if (p.includes('ecommerce')) return 'ecommerce';
    if (p.includes('resort')) return 'resort';
    if (p.includes('developer')) return 'developer';
    return 'strojirenstvi';
  }

  function detectLang() {
    try {
      const q = new URLSearchParams(window.location.search);
      const l = q.get('lang');
      if (l === 'en' || l === 'cs') return l;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'cs') return saved;
    } catch (e) {}
    return 'cs';
  }

  let currentLang = detectLang();
  const sector = getSector();

  // Inject language switcher CSS
  const STYLE_ID = 'aerisq-demo-i18n-style';
  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .pub-lang-group {
        display: inline-flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 999px;
        padding: 2px 5px;
        gap: 2px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 11px;
        line-height: 1;
        margin-right: 6px;
        flex-shrink: 0;
      }
      .pub-lang-btn {
        background: none;
        border: none;
        color: #a1a1aa;
        cursor: pointer;
        padding: 3px 6px;
        font-weight: 500;
        border-radius: 999px;
        transition: all .15s ease;
        font-size: 11px;
        line-height: 1;
      }
      .pub-lang-btn:hover {
        color: #ffffff;
      }
      .pub-lang-btn.active {
        background: #34d399;
        color: #04140d;
        font-weight: 700;
      }
      .pub-lang-sep {
        color: #52525b;
        font-size: 10px;
        user-select: none;
      }
      @media (max-width: 860px) {
        .pub-lang-group {
          margin-right: 0;
          padding: 2px 4px;
        }
        .pub-lang-btn {
          padding: 2px 5px;
          font-size: 10.5px;
        }
      }
    `;
    document.head.appendChild(st);
  }

  const SHARED_EN = """ + json.dumps(SHARED_EN, ensure_ascii=False, indent=2) + """;

  const SECTORS_EN = {
    strojirenstvi: """ + json.dumps(STROJ_EN, ensure_ascii=False, indent=2) + """,
    ecommerce: """ + json.dumps(ECOM_EN, ensure_ascii=False, indent=2) + """,
    resort: """ + json.dumps(RESORT_EN, ensure_ascii=False, indent=2) + """,
    developer: """ + json.dumps(DEV_EN, ensure_ascii=False, indent=2) + """
  };

  const PATTERN_RULES = [
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*Kč\\s*\\/\\s*ks\\b/g, '$1 CZK / pc'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*Kč\\s*\\/\\s*h\\b/g, '$1 CZK / h'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*Kč\\s*\\/\\s*kg\\b/g, '$1 CZK / kg'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*Kč\\s+celkem\\b/g, '$1 CZK total'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*tis\\.\\s*Kč\\b/g, '$1k CZK'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*mil\\.\\s*Kč\\b/g, '$1M CZK'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*Kč\\b/g, '$1 CZK'],
    [/\\b(\\d+(?:[\\s\\xa0]\\d+)*)\\s*CZK\\s*\\/\\s*ks\\b/g, '$1 CZK / pc'],
    [/\\bbez\\s+DPH\\b/g, 'excl. VAT'],
    [/\\bs\\s+DPH\\b/g, 'incl. VAT'],
    [/\\b(\\d+)\\s*ks\\s+v\\s+dávce\\b/g, '$1 pcs in batch'],
    [/\\b(\\d+)\\s*ks\\b/g, '$1 pcs'],
    [/\\b(\\d+)\\s*kusů\\s+v\\s+dávce\\b/g, '$1 units in batch'],
    [/\\b(\\d+)\\s*kusů\\s*\\(kalkulovaná série\\)/g, '$1 units (calculated series)'],
    [/\\b(\\d+)\\s*kusů\\s*\\(opakovaná série\\)/g, '$1 units (repeat batch)'],
    [/\\b(\\d+)\\s*kusů\\b/g, '$1 units'],
    [/\\b(\\d+)\\s*pokojů\\b/g, '$1 rooms'],
    [/\\b(\\d+)\\s*hostů\\b/g, '$1 guests'],
    [/\\b(\\d+)\\s*míst\\b/g, '$1 seats'],
    [/\\b(\\d+(?:\\.\\d+)?)\\s*min\\s*\\/\\s*ks\\b/g, '$1 min / pc'],
    [/\\b(\\d+)\\s*min\\s+od\\s+objednávky\\b/g, '$1 min since order'],
    [/\\b(\\d+)\\s*pracovních\\s+dní\\b/g, '$1 business days'],
    [/\\b(\\d+)\\s*pracovních\\s+dnů\\b/g, '$1 business days'],
    [/\\b(\\d+)\\s*dní\\b/g, '$1 days'],
    [/\\b(\\d+)\\s*dnů\\b/g, '$1 days'],
    [/\\bDnes,\\s*/g, 'Today, '],
    [/\\bDnes\\b/g, 'Today'],
    [/\\bVčera,\\s*/g, 'Yesterday, '],
    [/\\bVčera\\b/g, 'Yesterday'],
    [/\\bZítra\\b/g, 'Tomorrow'],
    [/\\bPrávě teď\\b/g, 'Right now'],
    [/\\bStůl\\s+(\\d+)\\s+čeká\\s+(\\d+)\\s*min\\b/g, 'Table $1 waiting $2 min'],
    [/\\bStůl\\s+(\\d+)\\s+čeká\\s+na\\s+jídlo\\s+(\\d+)\\s*minut\\b/g, 'Table $1 waiting for food $2 minutes'],
    [/\\bStůl\\s+(\\d+)\\b/g, 'Table $1'],
    [/\\bčeká\\s+(\\d+)\\s*min\\b/g, 'waiting $1 min'],
    [/\\bčeká\\s+na\\s+jídlo\\b/g, 'waiting for food'],
    [/\\bdatabáze\\s+([0-9\\s\\xa0]+)\\s+hostů\\b/g, 'database of $1 guests'],
    [/\\bhostů\\s+v\\s+restauraci\\b/g, 'guests in restaurant'],
    [/\\bk\\s+objednání\\b/g, 'to reorder'],
    [/\\bprochází\\s+zítra\\b/g, 'expiring tomorrow'],
    [/\\bbrzy\\s+projdou\\b/g, 'expiring soon'],
    [/\\bHlášení\\s+směny\\b/g, 'Shift report'],
    [/\\bHlášení\\s+směn\\b/g, 'Shift reports'],
    [/\\bJídlo\\s+vydáno\\b/g, 'Meal served'],
    [/\\bZaplaceno,\\s*uvolnit\\s+stůl\\b/g, 'Paid, release table'],
    [/\\bVložit\\s+do\\s+odpovědi\\b/g, 'Insert into reply'],
    [/\\bSpolehlivost\\s+klasifikace\\s+pod\\s+prahem\\s+jistoty\\b/g, 'Classification confidence below threshold'],
    [/\\bZpráva\\s+postoupena\\s+k\\s+manuálnímu\\s+posouzení\\s+recepci\\.?/g, 'Message routed to front desk for manual review.'],
    [/\\b([0-9\\s\\xa0]+)\\s+inzerátů\\s+z\\s+([0-9\\s\\xa0]+)\\s+zdrojů\\b/g, '$1 listings from $2 sources'],
    [/\\b(\\d+)\\s+aktivní\\b/g, '$1 active'],
    [/\\b(\\d+)\\s+nabídky\\s+nad\\s+cílovou\\s+marží\\b/g, '$1 offers above target margin'],
    [/\\bnové\\s+nabídky\\s+jsou\\s+nahoře\\s+v\\s+tabulce\\s+a\\s+půjdou\\s+do\\s+zítřejšího\\s+reportu\\b/g, 'new listings shown on top, queued for tomorrow\\'s briefing'],
    [/\\bpřidáno\\s+do\\s+pipeline\\s*·\\s*sledujeme\\s+změny\\s+ceny\\b/g, 'added to pipeline · tracking price changes'],
    [/\\bzamítnuto\\s*·\\s*nebude\\s+v\\s+reportech\\b/g, 'rejected · excluded from reports'],
    [/\\bschválen\\s*·\\s*dodavatel\\s+informován,\\s*hrazeno\\s+z\\s+rezervy\\b/g, 'approved · contractor notified, drawn from reserve'],
    [/\\bschválena\\s+k\\s+úhradě\\b/g, 'approved for disbursement'],
    [/\\bNájem\\s+po\\s+splatnosti\\b/g, 'Overdue Rent'],
    [/\\bpo\\s+splatnosti\\b/g, 'overdue'],
    [/\\b1\\.\\s*upomínka\\b/g, '1st reminder'],
    [/\\bdruhá\\s+upomínka\\b/g, '2nd reminder'],
    [/\\bposlední\\s+sken\\b/g, 'last scan'],
    [/\\bv\\s+zadání\\b/g, 'in brief'],
    [/\\bke\\s+schválení\\b/g, 'pending approval'],
    [/\\bzměnový\\s+list\\b/g, 'change order sheet'],
    [/\\bzměnové\\s+listy\\b/g, 'change orders'],
    [/\\bv\\s+rozpočtu\\b/g, 'within budget'],
    [/\\bnad\\s+rozpočtem\\b/g, 'over budget'],
    [/\\bkryto\\s+rezervou\\b/g, 'covered by contingency'],
    [/\\bzbývá\\b/g, 'remaining'],
    [/\\bfakturováno\\b/g, 'invoiced'],
    [/\\bPředání\\b/g, 'Handover'],
    [/\\bZapsáno\\s+do\\s+skladového\\s+stavu\\s+e-shopu\\b/g, 'Recorded into e-shop stock balance'],
    [/\\bAudit\\s+vratky\\s+potvrzen!\\b/g, 'Return audit confirmed!'],
    [/\\bDobropis\\s+([0-9\\s\\xa0]+)\\s*Kč\\s+odeslán\\s+do\\s+e-shopu\\.?/g, 'Credit note $1 CZK sent to e-shop.'],
    [/\\bPředáno\\s+řidiči\\s+DPD\\b/g, 'Handed over to DPD courier'],
    [/\\bVychystáno\\s+ve\\s+skladu\\b/g, 'Picked & packed in warehouse'],
    [/\\bPřijato\\s+systémem\\b/g, 'Ingested by system'],
    [/\\bBez\\s+neshod\\s*·\\s*automatická\\s+kontrola\\s+dodacího\\s+listu\\b/g, 'No discrepancies · automated delivery note audit'],
    [/\\bBez\\s+neshod\\s*·\\s*spárováno\\s+s\\s+ASN\\s+na\\s+rampě\\b/g, 'No discrepancies · matched with ASN at dock'],
    [/\\bDobropis\\s+vystaven\\s*\\(([0-9\\s\\xa0]+)\\s*Kč\\)/g, 'Credit note issued ($1 CZK)'],
    [/\\bDobropis\\s+vystaven\\b/g, 'Credit note issued'],
    [/\\bVýměna\\s+velikosti\\b/g, 'Size exchange'],
    [/\\bReklamace\\s+poškození\\b/g, 'Damage claim'],
    [/\\bStav\\s+balíku\\b/g, 'Parcel status'],
    [/\\bTermín\\s+doručení\\b/g, 'Delivery lead time'],
    [/\\bNervózní\\s*→\\s*Klidný\\s*&\\s*Spokojený\\b/g, 'Anxious → Reassured & Satisfied'],
    [/\\bSpokojený\\s*\\(VIP\\s*zákazník\\)/g, 'Satisfied (VIP customer)'],
    [/\\bOdeslána\\s+SMS\\s+s\\s+PINem\\b/g, 'SMS with pickup PIN dispatched'],
    [/\\bGenerován\\s+bezplatný\\s+štítek\\b/g, 'Prepaid return label generated'],
    [/\\bNová\\s+velikost\\s+M\\s+automaticky\\s+rezervována\\b/g, 'Replacement size M auto-reserved'],
    [/\\bZápis\\s+proběhl\\s+za\\s+([0-9,\\.]+)\\s*s\\s+bez\\s+zásahu\\s+operátora\\b/g, 'Executed in $1s with zero human intervention'],
    [/\\bověřena\\s+proti\\s+objednávce\\s+dodavatele\\b/g, 'verified against supplier purchase order']
  ];

  const touchedText = new Map();
  const touchedAttrs = new Map();
  let translating = false;

  function collapse(str) {
    return String(str || '').replace(/[\\s\\xa0]+/g, ' ').trim();
  }

  function applyPatterns(str) {
    let res = str;
    for (let i = 0; i < PATTERN_RULES.length; i++) {
      const [regex, rep] = PATTERN_RULES[i];
      res = res.replace(regex, rep);
    }
    return res;
  }

  function translateString(str) {
    if (!str) return null;
    const key = collapse(str);
    if (!key) return null;
    const secDict = SECTORS_EN[sector] || {};

    if (secDict[key]) return secDict[key];
    if (SHARED_EN[key]) return SHARED_EN[key];

    const decoded = key.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
    if (secDict[decoded]) return secDict[decoded];
    if (SHARED_EN[decoded]) return SHARED_EN[decoded];

    const pat = applyPatterns(str);
    if (pat !== str) {
      const patKey = collapse(pat);
      if (secDict[patKey]) return secDict[patKey];
      if (SHARED_EN[patKey]) return SHARED_EN[patKey];
      return pat;
    }
    return null;
  }

  function translatePage() {
    if (currentLang !== 'en') return;
    translating = true;

    // 1. Text nodes
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const p = n.parentElement;
      if (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.classList.contains('pub-lang-btn') || p.classList.contains('pub-lang-group'))) continue;
      const raw = n.textContent;
      const en = translateString(raw);
      if (en && en !== raw) {
        if (!touchedText.has(n)) touchedText.set(n, raw);
        const lead = raw.match(/^\\s*/)[0];
        const trail = raw.match(/\\s*$/)[0];
        n.textContent = lead + en + trail;
      }
    }

    // 2. Select option tags
    document.querySelectorAll('option').forEach(opt => {
      const raw = opt.textContent;
      const en = translateString(raw);
      if (en && en !== raw) {
        if (!touchedText.has(opt)) touchedText.set(opt, raw);
        opt.textContent = en;
      }
    });

    // 3. Attributes (placeholder, title, aria-label)
    const attrs = ['placeholder', 'title', 'aria-label'];
    for (let a = 0; a < attrs.length; a++) {
      const attr = attrs[a];
      const els = document.querySelectorAll(`[${attr}]`);
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const val = el.getAttribute(attr);
        const en = translateString(val);
        if (en && en !== val) {
          const key = el;
          if (!touchedAttrs.has(key)) touchedAttrs.set(key, {});
          if (!(attr in touchedAttrs.get(key))) touchedAttrs.get(key)[attr] = val;
          el.setAttribute(attr, en);
        }
      }
    }

    // 4. Document Title
    const titleEn = {
      strojirenstvi: "Machining & Custom Manufacturing Operating System Demo — AerisQ",
      ecommerce: "E-Commerce & Logistics Operating System Demo — AerisQ",
      resort: "Mountain Resort & Hotel Operating System Demo — AerisQ",
      developer: "Real Estate & Construction OS Demo — AerisQ"
    }[sector];
    if (titleEn && document.title !== titleEn) {
      if (!window.__origTitle) window.__origTitle = document.title;
      document.title = titleEn;
    }

    // 5. Update Case Study Links to include ?lang=en
    document.querySelectorAll('a[href*="/case-studies/"], a[href*="/pripadove-studie/"]').forEach(a => {
      const href = a.getAttribute('href');
      if (href && !href.includes('lang=')) {
        const sep = href.includes('?') ? '&' : '?';
        a.setAttribute('href', href + sep + 'lang=en');
      }
    });

    translating = false;
  }

  function restoreCzech() {
    touchedText.forEach((orig, n) => {
      if (n && (n.parentNode || n.tagName === 'OPTION')) n.textContent = orig;
    });
    touchedText.clear();

    touchedAttrs.forEach((attrs, el) => {
      if (el) {
        for (const [attr, orig] of Object.entries(attrs)) {
          el.setAttribute(attr, orig);
        }
      }
    });
    touchedAttrs.clear();

    if (window.__origTitle) {
      document.title = window.__origTitle;
    }

    // Restore clean case study links
    document.querySelectorAll('a[href*="lang=en"]').forEach(a => {
      const href = a.getAttribute('href');
      if (href) {
        a.setAttribute('href', href.replace(/([?&])lang=en(&|$)/, '$1').replace(/[?&]$/, ''));
      }
    });
  }

  function updateSwitcherUI() {
    const btns = document.querySelectorAll('.pub-lang-btn');
    btns.forEach(btn => {
      const l = btn.getAttribute('data-lang');
      if (l === currentLang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function setLanguage(lang) {
    if (lang !== 'cs' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = lang;

    // Synchronize URL query parameter without page reload
    try {
      const url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.toString());
    } catch (e) {}

    updateSwitcherUI();

    if (lang === 'cs') {
      restoreCzech();
    } else {
      translatePage();
    }

    // Notify auth layer if present
    if (window.AerisQDemoAuth && typeof window.AerisQDemoAuth.applyState === 'function') {
      try { window.AerisQDemoAuth.applyState(); } catch (e) {}
    }
  }

  function injectLanguageSwitcher() {
    if (document.getElementById('aq-demo-lang-switcher')) return;

    const pubBar = document.querySelector('.pub-bar') || document.querySelector('.pub') || document.querySelector('#hud .pub');
    if (!pubBar) return;

    const sp = pubBar.querySelector('.sp') || pubBar;

    const grp = document.createElement('div');
    grp.id = 'aq-demo-lang-switcher';
    grp.className = 'pub-lang-group';
    grp.setAttribute('role', 'group');
    grp.setAttribute('aria-label', 'Language Switcher / Volba jazyka');
    grp.innerHTML = `
      <button type="button" class="pub-lang-btn ${currentLang === 'cs' ? 'active' : ''}" data-lang="cs" aria-pressed="${currentLang === 'cs'}">CS</button>
      <span class="pub-lang-sep">|</span>
      <button type="button" class="pub-lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en" aria-pressed="${currentLang === 'en'}">EN</button>
    `;

    grp.querySelectorAll('.pub-lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const l = btn.getAttribute('data-lang');
        setLanguage(l);
      });
    });

    if (sp.firstChild) {
      sp.insertBefore(grp, sp.firstChild);
    } else {
      sp.appendChild(grp);
    }
  }

  // MutationObserver to auto-translate dynamic additions in English mode
  let animFrame = null;
  const observer = new MutationObserver((mutations) => {
    if (translating || currentLang !== 'en') return;
    if (animFrame) cancelAnimationFrame(animFrame);
    animFrame = requestAnimationFrame(() => {
      animFrame = null;
      translatePage();
    });
  });

  function init() {
    injectLanguageSwitcher();
    document.documentElement.lang = currentLang;
    if (currentLang === 'en') {
      translatePage();
    }
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  window.AerisQDemoI18n = {
    getLang: () => currentLang,
    setLang: setLanguage,
    translatePage: translatePage,
    restoreCzech: restoreCzech
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
"""

with open('public/demo/demo-i18n.js', 'w', encoding='utf-8') as f:
    f.write(js_engine)

print("Updated public/demo/demo-i18n.js with full dictionary coverage!")
