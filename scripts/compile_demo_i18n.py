"""
Master compiler for public/demo/demo-i18n.js
Merges SHARED_EN, stroj_dict.json, ecom_dict.json, resort_dict.json, dev_dict.json,
and comprehensive PATTERN_RULES into a bulletproof client-side i18n engine.
"""

import json, os, sys

def build():
    # 1. Load sector dictionaries
    with open('scripts/stroj_dict.json', 'r', encoding='utf-8') as f:
        stroj_dict = json.load(f)

    with open('scripts/ecom_dict.json', 'r', encoding='utf-8') as f:
        ecom_dict = json.load(f)

    resort_path = 'scripts/resort_dict.json'
    if not os.path.exists(resort_path):
        print("Waiting for resort_dict.json...")
        return False
    with open(resort_path, 'r', encoding='utf-8') as f:
        resort_dict = json.load(f)

    dev_path = 'scripts/dev_dict.json'
    if not os.path.exists(dev_path):
        print("Waiting for dev_dict.json...")
        return False
    with open(dev_path, 'r', encoding='utf-8') as f:
        dev_dict = json.load(f)

    # 2. Universal shared dictionary
    SHARED_EN = {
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
        "Chci to pro svou firmu →": "I Want This for My Company →",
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
        "Aktivní": "Active",
        "Dnes": "Today",
        "Včera": "Yesterday",
        "Zítra": "Tomorrow",
        "Právě teď": "Just now",
        "Stav": "Status",
        "Detail": "Detail",
        "Zavřít": "Close",
        "Uložit": "Save",
        "Storno": "Cancel",
        "Zrušit": "Cancel",
        "Potvrdit": "Confirm",
        "Schválit": "Approve",
        "Schváleno": "Approved",
        "Odesláno": 'Sent',
        "Čeká": "Pending",
        "Jste z AerisQ? Přihlaste se v administraci": "Are you from AerisQ? Sign in to admin",
        "Tuhle část ve veřejné ukázce neukazujeme. Projdeme ji na online hovoru, nad výkresy podobnými vašim.": "We do not display this step in the public demo. We will review it on an online call using drawings similar to yours.",
        "Ve veřejné ukázce tenhle krok nespouštíme.": "We do not run this action in the public demo.",
        "Domluvit 30min technický hovor ➔": "Book 30-min Technical Call ➔",
        "Výpočet normohodin a ceny nabídky": "Standard Hours & Quoting Calculation",
        "Čas do odeslání nabídky": "Time to Quote",
        "Vytížení CNC": "CNC Utilization",
        "Nabídky dnes": "Quotes Today",
        "odesláno": "sent",
        "potvrzeno —": "confirmed —",
        "cíl < 15 min": "target < 15 min",
        "5 strojů": "5 machines",
        "Příjem": "Intake",
        "Materiál": "Material",
        "CNC dílna": "CNC Shop",
        "Kontrola": "Inspection",
        "Scénář": "Scenario",
        "Nápor poptávek po veletrhu": "Post-Trade Fair Inquiry Surge",
        "Noc · stroje bez obsluhy": "Night · Unattended Machining",
        "Porucha soustruhu SOU-02": "Lathe SOU-02 Breakdown",
        "Průběh zakázky": "Job Progress",
        "Telemetrie": "Telemetry",
        "Provoz": "Operations",
        "Den / noc": "Day / Night",
        "Skrýt panely": "Hide Panels",
        "Skrýt / zobrazit panely": "Hide / show panels",
        "Rychlost simulace": "Simulation Speed",
        "Pauza": "Pause"
    }

    print(f"Loaded: stroj={len(stroj_dict)}, ecom={len(ecom_dict)}, resort={len(resort_dict)}, dev={len(dev_dict)}")

    js_template = f"""/**
 * AerisQ Live Demos Internationalization (CS / EN) Engine
 * Comprehensive bilingual switcher and DOM translation engine.
 * Covers 100% of Machining, E-Commerce, Resort, and Developer demos.
 */

(function() {{
  const STORAGE_KEY = 'aerisq_lang';

  function getSector() {{
    const p = (window.location.pathname || '').toLowerCase();
    if (p.includes('strojirenstvi')) return 'strojirenstvi';
    if (p.includes('ecommerce')) return 'ecommerce';
    if (p.includes('resort')) return 'resort';
    if (p.includes('developer')) return 'developer';
    return 'strojirenstvi';
  }}

  function detectLang() {{
    try {{
      const q = new URLSearchParams(window.location.search);
      const l = q.get('lang');
      if (l === 'en' || l === 'cs') return l;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'cs') return saved;
    }} catch (e) {{}}
    return 'cs';
  }}

  let currentLang = detectLang();
  const sector = getSector();

  // Inject language switcher CSS
  const STYLE_ID = 'aerisq-demo-i18n-style';
  if (!document.getElementById(STYLE_ID)) {{
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = `
      .pub-lang-group {{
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
      }}
      .pub-lang-btn {{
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
      }}
      .pub-lang-btn:hover {{
        color: #ffffff;
      }}
      .pub-lang-btn.active {{
        background: #34d399;
        color: #04140d;
        font-weight: 700;
      }}
      .pub-lang-sep {{
        color: #52525b;
        font-size: 10px;
        user-select: none;
      }}
      @media (max-width: 860px) {{
        .pub-lang-group {{
          margin-right: 0;
          padding: 2px 4px;
        }}
        .pub-lang-btn {{
          padding: 2px 5px;
          font-size: 10.5px;
        }}
      }}
    `;
    document.head.appendChild(st);
  }}

  const SHARED_EN = {json.dumps(SHARED_EN, ensure_ascii=False, indent=2)};

  const SECTORS_EN = {{
    strojirenstvi: {json.dumps(stroj_dict, ensure_ascii=False, indent=4)},
    ecommerce: {json.dumps(ecom_dict, ensure_ascii=False, indent=4)},
    resort: {json.dumps(resort_dict, ensure_ascii=False, indent=4)},
    developer: {json.dumps(dev_dict, ensure_ascii=False, indent=4)}
  }};

  const PATTERN_RULES = [
    // Currency & Rates
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\s*\\/\\s*ks\\b/g, '$1 CZK / pc'],
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\s*\\/\\s*h\\b/g, '$1 CZK / h'],
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\s*\\/\\s*kg\\b/g, '$1 CZK / kg'],
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\s*\\/\\s*m²\\b/g, '$1 CZK / m²'],
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\s+celkem\\b/g, '$1 CZK total'],
    [/\\b([0-9\\s\\xa0]+)\\s*tis\\.\\s*Kč\\b/g, '$1k CZK'],
    [/\\b([0-9\\s\\xa0]+)\\s*mil\\.\\s*Kč\\b/g, '$1M CZK'],
    [/\\b([0-9\\s\\xa0]+)\\s*Kč\\b/g, '$1 CZK'],
    [/\\b([0-9\\s\\xa0]+)\\s*CZK\\s*\\/\\s*ks\\b/g, '$1 CZK / pc'],
    [/\\bbez\\s+DPH\\b/g, 'excl. VAT'],
    [/\\bs\\s+DPH\\b/g, 'incl. VAT'],

    // Quantities & Series
    [/\\b([0-9\\s\\xa0]+)\\s*ks\\s+v\\s+dávce\\b/g, '$1 pcs in batch'],
    [/\\b([0-9\\s\\xa0]+)\\s*kusů\\s+v\\s+dávce\\b/g, '$1 units in batch'],
    [/\\b([0-9\\s\\xa0]+)\\s*kusů\\s*\\(kalkulovaná série\\)/g, '$1 units (calculated series)'],
    [/\\b([0-9\\s\\xa0]+)\\s*kusů\\s*\\(opakovaná série\\)/g, '$1 units (repeat batch)'],
    [/\\b([0-9\\s\\xa0]+)\\s*kusů\\b/g, '$1 units'],
    [/\\b([0-9\\s\\xa0]+)\\s*ks\\b/g, '$1 pcs'],
    [/\\b([0-9\\s\\xa0]+)\\s*pokojů\\b/g, '$1 rooms'],
    [/\\b([0-9\\s\\xa0]+)\\s*hostů\\b/g, '$1 guests'],
    [/\\b([0-9\\s\\xa0]+)\\s*míst\\b/g, '$1 seats'],
    [/\\b([0-9\\s\\xa0]+)\\s*inzerátů\\b/g, '$1 listings'],
    [/\\b([0-9\\s\\xa0]+)\\s*zdrojů\\b/g, '$1 sources'],
    [/\\b([0-9\\s\\xa0]+)\\s*nájemníků\\b/g, '$1 tenants'],
    [/\\b([0-9\\s\\xa0]+)\\s*smluv\\b/g, '$1 lease agreements'],
    [/\\b([0-9\\s\\xa0]+)\\s*jednotek\\b/g, '$1 units'],

    // Strojirenstvi evaluated templates
    [/^Celkem za sérii:\\s*([0-9\\s\\xa0]+)\\s*CZK\\s*\\(([0-9\\s\\xa0]+)\\s*ks\\)\\s*·\\s*Dodání:\\s*([0-9\\s\\xa0]+)\\s*dní$/g, 'Total for batch: $1 CZK ($2 pcs) · Delivery: $3 days'],
    [/^Seřízení\\s*([0-9\\s\\xa0]+)\\s*min\\s*@\\s*([0-9\\s\\xa0]+)\\s*Kč\\/h\\s*seřizovač\\s*\\(=\\s*([0-9\\s\\xa0]+)\\s*Kč\\s*na\\s*dávku\\s*\\/\\s*([0-9\\s\\xa0]+)\\s*ks\\)$/g, 'Setup $1 min @ $2 CZK/h toolmaker (= $3 CZK per batch / $4 pcs)'],
    [/^Seřízení a upnutí\\s*([0-9\\s\\xa0]+)\\s*min\\s*@\\s*([0-9\\s\\xa0]+)\\s*Kč\\/h\\s*seřizovač\\s*5\\s*os\\s*\\(=\\s*([0-9\\s\\xa0]+)\\s*Kč\\s*na\\s*dávku\\s*\\/\\s*([0-9\\s\\xa0]+)\\s*ks\\)$/g, 'Setup & clamp $1 min @ $2 CZK/h 5-axis tech (= $3 CZK per batch / $4 pcs)'],
    [/^Nastavení dorazů Demmeler a přípravků\\s*\\(([0-9\\s\\xa0]+)\\s*min\\s*@\\s*([0-9\\s\\xa0]+)\\s*Kč\\/h\\s*=\\s*([0-9\\s\\xa0]+)\\s*Kč\\s*na\\s*dávku\\s*\\/\\s*([0-9\\s\\xa0]+)\\s*ks\\)$/g, 'Demmeler fixture stops setup ($1 min @ $2 CZK/h = $3 CZK per batch / $4 pcs)'],
    [/^([0-9\\s\\xa0]+)\\s*Kč\\s*celkem\\s*\\(([0-9\\s\\xa0]+)\\s*min\\s*@\\s*([0-9\\s\\xa0]+)\\s*Kč\\/h\\)$/g, '$1 CZK total ($2 min @ $3 CZK/h)'],
    [/^✓ AI navržený řezný čas:\\s*(.*?)\\s*\\(ověřeno z telemetrie\\)$/g, '✓ AI proposed cycle time: $1 (verified from telemetry)'],
    [/^✓ Nabídka (#[A-Z0-9-]+)\\s*\\(([0-9\\s\\xa0]+)\\s*CZK\\)\\s*odeslána zákazníkovi (#[A-Z0-9-]+)\\. Data zakázky připravena pro zápis do ERP\\.$/g, '✓ Quote $1 ($2 CZK) dispatched to customer $3. Job data queued for ERP ingestion.'],
    [/^✓ Cenová nabídka (#[A-Z0-9-]+)\\s*pro\\s*(.*?)\\s*vygenerována v PDF a uložena\\.$/g, '✓ Price Quote $1 for $2 generated as PDF and saved.'],
    [/^✓ Nabídka (#[A-Z0-9-]+)\\s*vygenerována v PDF a odeslána zákazníkovi (#[A-Z0-9-]+)\\. Data zakázky připravena pro zápis do ERP\\.$/g, '✓ Quote $1 generated as PDF and dispatched to customer $2. Job data queued for ERP ingestion.'],

    // Dates & Times
    [/\\b(\\d+)\\s*min\\s*\\/\\s*ks\\b/g, '$1 min / pc'],
    [/\\b(\\d+)\\s*min\\s+od\\s+objednávky\\b/g, '$1 min since order'],
    [/\\b(\\d+)\\s*pracovních\\s+dní\\b/g, '$1 business days'],
    [/\\b(\\d+)\\s*pracovních\\s+dnů\\b/g, '$1 business days'],
    [/\\b(\\d+)\\s*dní\\s+po\\s+splatnosti\\b/g, '$1 days overdue'],
    [/\\b(\\d+)\\s*dní\\b/g, '$1 days'],
    [/\\b(\\d+)\\s*dnů\\b/g, '$1 days'],
    [/\\b(\\d+)\\s*týdnů\\b/g, '$1 weeks'],
    [/\\b(\\d+)\\s*hodin\\b/g, '$1 hours'],
    [/\\b(\\d+)\\s*hodiny\\b/g, '$1 hours'],
    [/\\b(\\d+)\\s*vteřin\\b/g, '$1 seconds'],
    [/\\b(\\d+)\\s*vteřiny\\b/g, '$1 seconds'],
    [/\\bDnes,\\s*/g, 'Today, '],
    [/\\bDnes\\b/g, 'Today'],
    [/\\bVčera,\\s*/g, 'Yesterday, '],
    [/\\bVčera\\b/g, 'Yesterday'],
    [/\\bZítra\\b/g, 'Tomorrow'],
    [/\\bPrávě teď\\b/g, 'Right now'],

    // Resort tickets & shifts
    [/\\bStůl\\s+(\\d+)\\s+čeká\\s+(\\d+)\\s*min\\b/g, 'Table $1 waiting $2 min'],
    [/\\bStůl\\s+(\\d+)\\s+čeká\\s+na\\s+jídlo\\s+(\\d+)\\s*minut\\b/g, 'Table $1 waiting for food $2 minutes'],
    [/\\bStůl\\s+(\\d+)\\s*·\\s*(\\d+)\\s*min\\s+od\\s+objednávky\\b/g, 'Table $1 · $2 min since order'],
    [/\\bStůl\\s+(\\d+)\\b/g, 'Table $1'],
    [/\\bPokoj\\s+(\\d+)\\b/g, 'Room $1'],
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

    // Developer & Pipeline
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

    // E-commerce dynamic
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

  function collapse(str) {{
    return String(str || '').replace(/[\\s\\xa0]+/g, ' ').trim();
  }}

  function applyPatterns(str) {{
    let res = str;
    for (let i = 0; i < PATTERN_RULES.length; i++) {{
      const [regex, rep] = PATTERN_RULES[i];
      res = res.replace(regex, rep);
    }}
    return res;
  }}

  function translateString(str) {{
    if (!str) return null;
    const key = collapse(str);
    if (!key) return null;
    const secDict = SECTORS_EN[sector] || {{}};

    // 1. Direct match in sector dictionary
    if (secDict[key]) return secDict[key];
    // 2. Direct match in shared dictionary
    if (SHARED_EN[key]) return SHARED_EN[key];

    // 3. Decoded HTML entity match
    const decoded = key.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
    if (secDict[decoded]) return secDict[decoded];
    if (SHARED_EN[decoded]) return SHARED_EN[decoded];

    // 4. Pattern rules
    const pat = applyPatterns(str);
    if (pat !== str) {{
      const patKey = collapse(pat);
      if (secDict[patKey]) return secDict[patKey];
      if (SHARED_EN[patKey]) return SHARED_EN[patKey];
      return pat;
    }}
    return null;
  }}

  function translatePage() {{
    if (currentLang !== 'en') return;
    translating = true;

    // 1. Text nodes
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (let i = 0; i < nodes.length; i++) {{
      const n = nodes[i];
      const p = n.parentElement;
      if (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.classList.contains('pub-lang-btn') || p.classList.contains('pub-lang-group'))) continue;
      const raw = n.textContent;
      const en = translateString(raw);
      if (en && en !== raw) {{
        if (!touchedText.has(n)) touchedText.set(n, raw);
        const lead = raw.match(/^\\s*/)[0];
        const trail = raw.match(/\\s*$/)[0];
        n.textContent = lead + en + trail;
      }}
    }}

    // 2. Select option tags
    document.querySelectorAll('option').forEach(opt => {{
      const raw = opt.textContent;
      const en = translateString(raw);
      if (en && en !== raw) {{
        if (!touchedText.has(opt)) touchedText.set(opt, raw);
        opt.textContent = en;
      }}
    }});

    // 3. Attributes (placeholder, title, aria-label)
    const attrs = ['placeholder', 'title', 'aria-label'];
    for (let a = 0; a < attrs.length; a++) {{
      const attr = attrs[a];
      const els = document.querySelectorAll(`[${{attr}}]`);
      for (let i = 0; i < els.length; i++) {{
        const el = els[i];
        const val = el.getAttribute(attr);
        const en = translateString(val);
        if (en && en !== val) {{
          const key = el;
          if (!touchedAttrs.has(key)) touchedAttrs.set(key, {{}});
          if (!(attr in touchedAttrs.get(key))) touchedAttrs.get(key)[attr] = val;
          el.setAttribute(attr, en);
        }}
      }}
    }}

    // 4. Document Title
    const titleEn = {{
      strojirenstvi: "Machining & Custom Manufacturing Operating System Demo — AerisQ",
      ecommerce: "E-Commerce & Logistics Operating System Demo — AerisQ",
      resort: "Mountain Resort & Hotel Operating System Demo — AerisQ",
      developer: "Real Estate & Construction OS Demo — AerisQ"
    }}[sector];
    if (titleEn && document.title !== titleEn) {{
      if (!window.__origTitle) window.__origTitle = document.title;
      document.title = titleEn;
    }}

    // 5. Update Case Study Links to include ?lang=en
    document.querySelectorAll('a[href*="/case-studies/"], a[href*="/pripadove-studie/"]').forEach(a => {{
      const href = a.getAttribute('href');
      if (href && !href.includes('lang=')) {{
        const sep = href.includes('?') ? '&' : '?';
        a.setAttribute('href', href + sep + 'lang=en');
      }}
    }});

    translating = false;
  }}

  function restoreCzech() {{
    touchedText.forEach((orig, n) => {{
      if (n && (n.parentNode || n.tagName === 'OPTION')) n.textContent = orig;
    }});
    touchedText.clear();

    touchedAttrs.forEach((attrs, el) => {{
      if (el) {{
        for (const [attr, orig] of Object.entries(attrs)) {{
          el.setAttribute(attr, orig);
        }}
      }}
    }});
    touchedAttrs.clear();

    if (window.__origTitle) {{
      document.title = window.__origTitle;
    }}

    // Restore clean case study links
    document.querySelectorAll('a[href*="lang=en"]').forEach(a => {{
      const href = a.getAttribute('href');
      if (href) {{
        a.setAttribute('href', href.replace(/([?&])lang=en(&|$)/, '$1').replace(/[?&]$/, ''));
      }}
    }});
  }}

  function updateSwitcherUI() {{
    const btns = document.querySelectorAll('.pub-lang-btn');
    btns.forEach(btn => {{
      const l = btn.getAttribute('data-lang');
      if (l === currentLang) {{
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      }} else {{
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }}
    }});
  }}

  function setLanguage(lang) {{
    if (lang !== 'cs' && lang !== 'en') return;
    currentLang = lang;
    try {{
      localStorage.setItem(STORAGE_KEY, lang);
    }} catch (e) {{}}

    document.documentElement.lang = lang;

    // Synchronize URL query parameter without page reload
    try {{
      const url = new URL(window.location.href);
      if (lang === 'en') {{
        url.searchParams.set('lang', 'en');
      }} else {{
        url.searchParams.delete('lang');
      }}
      window.history.replaceState(null, '', url.toString());
    }} catch (e) {{}}

    updateSwitcherUI();

    if (lang === 'cs') {{
      restoreCzech();
    }} else {{
      translatePage();
    }}

    // Notify auth layer if present
    if (window.AerisQDemoAuth && typeof window.AerisQDemoAuth.applyState === 'function') {{
      try {{ window.AerisQDemoAuth.applyState(); }} catch (e) {{}}
    }}
  }}

  function injectLanguageSwitcher() {{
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
      <button type="button" class="pub-lang-btn ${{currentLang === 'cs' ? 'active' : ''}}" data-lang="cs" aria-pressed="${{currentLang === 'cs'}}">CS</button>
      <span class="pub-lang-sep">|</span>
      <button type="button" class="pub-lang-btn ${{currentLang === 'en' ? 'active' : ''}}" data-lang="en" aria-pressed="${{currentLang === 'en'}}">EN</button>
    `;

    grp.querySelectorAll('.pub-lang-btn').forEach(btn => {{
      btn.addEventListener('click', (e) => {{
        e.preventDefault();
        e.stopPropagation();
        const l = btn.getAttribute('data-lang');
        setLanguage(l);
      }});
    }});

    if (sp.firstChild) {{
      sp.insertBefore(grp, sp.firstChild);
    }} else {{
      sp.appendChild(grp);
    }}
  }}

  // MutationObserver to auto-translate dynamic additions in English mode
  let animFrame = null;
  const observer = new MutationObserver((mutations) => {{
    if (translating || currentLang !== 'en') return;
    if (animFrame) cancelAnimationFrame(animFrame);
    animFrame = requestAnimationFrame(() => {{
      animFrame = null;
      translatePage();
    }});
  }});

  function init() {{
    injectLanguageSwitcher();
    document.documentElement.lang = currentLang;
    if (currentLang === 'en') {{
      translatePage();
    }}
    observer.observe(document.body, {{ childList: true, subtree: true, characterData: true }});
  }}

  window.AerisQDemoI18n = {{
    getLang: () => currentLang,
    setLang: setLanguage,
    translatePage: translatePage,
    restoreCzech: restoreCzech
  }};

  if (document.readyState === 'loading') {{
    document.addEventListener('DOMContentLoaded', init);
  }} else {{
    init();
  }}
}})();
"""

    with open('public/demo/demo-i18n.js', 'w', encoding='utf-8') as f:
        f.write(js_template)

    print(f"Successfully compiled public/demo/demo-i18n.js!")
    return True

if __name__ == '__main__':
    build()

