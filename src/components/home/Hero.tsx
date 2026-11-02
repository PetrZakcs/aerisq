"use client";

import { useState } from "react";
import Link, { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";

const accent = "#34d399";
const TAB_KEYS = ["mfg", "hosp", "gastro", "real"] as const;
type TabKey = (typeof TAB_KEYS)[number];
type ViewMode = "workflow" | "bom" | "payload";

interface BomRow {
  item: string;
  param: string;
  norm: string;
  stock: string;
  status: string;
  time: string;
}

interface TelemetryField {
  key: string;
  label: string;
  val: string;
  status: string;
}

interface TelemetryLogEvent {
  offset: string;
  msg: string;
}

interface TelemetryAudit {
  endpoint: string;
  security: string;
  latencyMs: string;
  checksum: string;
  fields: TelemetryField[];
  logs: TelemetryLogEvent[];
}

interface WorkflowConfig {
  index: string;
  tabLabel: string;
  industryBadge: string;
  inputTag: string;
  inputTitle: string;
  inputMeta: string;
  agentTag: string;
  agentTitle: string;
  agentDetails: string[];
  latency: string;
  outputTag: string;
  outputTarget: string;
  outputAction: string;
  outcome: string;
  caseStudyUrl: string;
  demoUrl: string;
  bomTitle: string;
  bomRows: BomRow[];
  telemetry: TelemetryAudit;
}

const WORKFLOW_DETAILS: Record<TabKey, WorkflowConfig> = {
  mfg: {
    index: "01",
    tabLabel: "Strojírenství & Výroba",
    industryBadge: "STROJÍRENSTVÍ & CNC VÝROBA",
    inputTag: "VSTUPNÍ TECHNICKÝ DOKUMENT",
    inputTitle: "Technický CAD / PDF výkres zakázky",
    inputMeta: "Priruba_V4_A3.pdf (1.2 MB) · Poptávka #2026-089 od klienta",
    agentTag: "AERISQ // CAD EXTRACTION PIPELINE",
    agentTitle: "Vytěžení geometrie, kót a kusovníku",
    agentDetails: [
      "Vytěženo 14 kót a tolerancí (Ra 0.8, materiál 42CrMo4)",
      "Sestaven položkový kusovník zakázky (BOM)",
      "Kóty ověřené proti normám ČSN / ISO",
    ],
    latency: "0.84s",
    outputTag: "INTEGRACE DO PODNIKOVÉHO ERP",
    outputTarget: "Helios Nephrite / SAP S/4HANA",
    outputAction: "Ověřen skladový polotovar & vytvořen návrh nabídky ke schválení",
    outcome: "Zkrácení kalkulace z 3 dnů na 20 minut · Uvolněný technolog pro dílnu",
    caseStudyUrl: "/case-studies/strojirenstvi",
    demoUrl: "/demo/strojirenstvi",
    bomTitle: "Položkový kusovník zakázky (BOM) & Kóty dle ČSN EN ISO 2768",
    bomRows: [
      { item: "Příruba tělesa V4", param: "⌀ 140 mm ±0.05", norm: "ISO 2768-m", stock: "Tyč 42CrMo4 (24 ks)", status: "SKLADEM", time: "0.42s" },
      { item: "Středový otvor H7", param: "⌀ 80 mm (+0.030)", norm: "ISO 286-2", stock: "CNC soustruh #2", status: "KAPACITA OK", time: "0.21s" },
      { item: "Závity příruby (4×)", param: "M12 × 1.5 - 6H", norm: "ISO 965-1", stock: "Závitník M12 skladem", status: "OVĚŘENO", time: "0.11s" },
      { item: "Drsnost těsnicí plochy", param: "Ra 0.8 μm", norm: "ISO 4287", stock: "Broušení na kulato", status: "POŽADAVEK OK", time: "0.10s" },
    ],
    telemetry: {
      endpoint: "POST /api/v2/helios/inuvio/quotes/commit",
      security: "mTLS 1.3 · AES-256-GCM · On-Prem DB Bridge",
      latencyMs: "142 ms",
      checksum: "SHA-256: 4f8b91a27e04 · KONTROLNÍ SOUČET OVĚŘEN",
      fields: [
        { key: "drawing_id", label: "Technický CAD výkres", val: "DWG-2026-H204 (DXF/PDF)", status: "PARSED" },
        { key: "material_norm", label: "Materiálová jakost", val: "1.4301 / AISI 304 Nerez", status: "SKLADEM" },
        { key: "tolerances", label: "Kritické tolerance", val: "⌀ 140 mm ±0.05 · Ra 0.8", status: "ČSN ISO OK" },
        { key: "machining_time", label: "Normohodiny na CNC", val: "18.4 min (5osé frézování)", status: "VYPOČTENO" },
        { key: "erp_system", label: "Podnikové ERP", val: "Helios iNuvio (Asseco)", status: "ONLINE" },
        { key: "bom_lines_inserted", label: "Řádky kusovníku", val: "14 položek zapsáno do DB", status: "SUCCESS" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Záchyt CAD/PDF výkresu z poptávkového portálu" },
        { offset: "+0.42s", msg: "Vytěžení kót, tolerancí a jakosti povrchu Ra" },
        { offset: "+0.84s", msg: "Validace kusovníku proti normě ČSN EN ISO 2768" },
        { offset: "+1.12s", msg: "Výpočet strojního času a materiálové předkalkulace" },
        { offset: "+1.42s", msg: "Transakční commit do Helios iNuvio (HTTP 200)" },
      ],
    },
  },
  hosp: {
    index: "02",
    tabLabel: "Hotelnictví & Gastro",
    industryBadge: "HOTELOVÉ REZORTY & GASTRO SÍTĚ",
    inputTag: "BOOKING & WEB ZPRÁVA HOSTA",
    inputTitle: "Poptávka v němčině: „Late arrival after 22:00 + spa?“",
    inputMeta: "Rezervace Deluxe Suite #302 · Příjezd dnes večer",
    agentTag: "AERISQ // PMS AUTOMATION LAYER",
    agentTitle: "Kontextové ověření v PMS & noční odbavení",
    agentDetails: [
      "Přirozený překlad do DE · Ověřena historie hosta v PMS",
      "Vygenerován PIN kód nočního zámku dveří",
      "Automaticky rezervován volný slot wellness (+1 650 Kč upsell)",
    ],
    latency: "0.32s",
    outputTag: "INTEGRACE DO HOTELOVÉHO SYSTÉMU",
    outputTarget: "Mews Commander / Previo PMS",
    outputAction: "Rezervace aktualizována & odeslána německá odpověď hostovi",
    outcome: "Recepce ušetří 4 h denně · Noční dotazy vyřízené · Okamžitý upsell",
    caseStudyUrl: "/case-studies/resort",
    demoUrl: "/demo/resort",
    bomTitle: "Mews PMS Transakční záznam & Noční odbavení hosta",
    bomRows: [
      { item: "Rezervace #BKG-99218", param: "Deluxe Suite #302", norm: "Booking.com API", stock: "M. Weber (Mnichov, DE)", status: "PMS ZAPSÁNO", time: "0.12s" },
      { item: "Noční přístupový PIN", param: "Kód *8821#", norm: "Zámek dveří Salto", stock: "Platnost 22:00-06:00", status: "AKTIVOVÁNO", time: "0.08s" },
      { item: "Wellness slot (Upsell)", param: "Sauna + Masáž 10:30", norm: "Kapacita wellness OK", stock: "+1 650 Kč tržba", status: "PŘIPSÁNO NA ÚČET", time: "0.07s" },
      { item: "Odpověď hostovi", param: "Němčina (přirozená)", norm: "E-mail & WhatsApp", stock: "Automatické odeslání", status: "DORUČENO", time: "0.05s" },
    ],
    telemetry: {
      endpoint: "POST /api/v1/mews/commander/reservations/update",
      security: "OAuth 2.0 · TLS 1.3 · Mews Open API Connector",
      latencyMs: "98 ms",
      checksum: "SHA-256: 9e2c4180fd91 · KONTROLNÍ SOUČET OVĚŘEN",
      fields: [
        { key: "guest_profile", label: "Profil hosta", val: "M. Weber (Mnichov, DE)", status: "VIP HOST" },
        { key: "reservation_id", label: "Rezervace pokoje", val: "Deluxe Suite #302", status: "POTVRZENO" },
        { key: "checkin_mode", label: "Režim příjezdu", val: "Noční bezkontaktní příjezd", status: "AKTIVNÍ" },
        { key: "door_pin_issued", label: "Noční PIN kód", val: "*8821# (Platnost 22:00-06:00)", status: "ZÁMEK OK" },
        { key: "upsell_service", label: "Doplňková služba", val: "Privátní sauna (+1 650 Kč)", status: "PŘIPSÁNO" },
        { key: "pms_target", label: "Hotelové PMS", val: "Mews Commander Enterprise", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Příjem dotazu hosta v němčině přes Booking API" },
        { offset: "+0.11s", msg: "Ověření volné kapacity wellness v PMS kalendáři" },
        { offset: "+0.19s", msg: "Generování PINu pro zámek Salto a přiřazení k pokoji" },
        { offset: "+0.28s", msg: "Přípis doplňkové služby 1 650 Kč na hotelový účet" },
        { offset: "+0.32s", msg: "Odeslání odpovědi v němčině hostovi na WhatsApp/Mail" },
      ],
    },
  },
  gastro: {
    index: "03",
    tabLabel: "E-Commerce & Logistika",
    industryBadge: "E-COMMERCE & FULFILLMENT",
    inputTag: "ŽÁDOST O VRATKU / REKLAMACI",
    inputTitle: "Fotografie poškozeného balíku od zákazníka",
    inputMeta: "Objednávka #8821 · Shoptet / Shopify",
    agentTag: "AERISQ // WMS VISION PIPELINE",
    agentTitle: "Automatická validace stavu zboží a nákupu",
    agentDetails: [
      "Computer vision ověřila poškození obalu z fotografie",
      "Kontrola 14denní lhůty & sériového čísla v databázi",
      "Vygenerován zpětný štítek Zásilkovny / DPD",
    ],
    latency: "0.45s",
    outputTag: "INTEGRACE DO E-SHOPU & ÚČETNICTVÍ",
    outputTarget: "Shoptet WMS / Pohoda / ABRA",
    outputAction: "Vystaven dobropis, spárováno v bance & odeslána náhrada",
    outcome: "Vratka vyřízena do 30 sekund · Nulové ruční přepisování na podpoře",
    caseStudyUrl: "/case-studies/ecommerce",
    demoUrl: "/demo/ecommerce",
    bomTitle: "WMS Inspekce vratky & Pohoda Účetní synchronizace",
    bomRows: [
      { item: "Objednávka OBJ-88219", param: "Vratka: Prasklý displej", norm: "14denní zákonná lhůta", stock: "Sklad Shoptet", status: "PÁROVÁNO V ERP", time: "0.15s" },
      { item: "Vision test poškození", param: "Mechanický náraz obalu", norm: "Spolehlivost 99.4 %", stock: "Fotografie zákazníka", status: "ŠKODA UZNÁNA", time: "0.14s" },
      { item: "Zpětný štítek přepravce", param: "DPD #CZ-88219-R", norm: "DPD / Zásilkovna API", stock: "Svozové depo Říčany", status: "VYGENEROVÁNO", time: "0.09s" },
      { item: "Dobropis DB-8429", param: "Částka 2 490 Kč", norm: "ČSOB / Comgate brána", stock: "Pohoda účetnictví", status: "VRÁCENO NA KARTU", time: "0.07s" },
    ],
    telemetry: {
      endpoint: "POST /api/v3/shoptet/returns/process",
      security: "Signed Webhook HMAC · Shoptet Enterprise API",
      latencyMs: "115 ms",
      checksum: "SHA-256: 3a77d19c0be5 · KONTROLNÍ SOUČET OVĚŘEN",
      fields: [
        { key: "order_id", label: "Objednávka e-shopu", val: "OBJ-88219 (Shoptet)", status: "DORUČENO" },
        { key: "return_reason", label: "Důvod vratky", val: "Mechanické poškození obalu", status: "KONTROLA" },
        { key: "vision_confidence", label: "Vision analýza", val: "Shoda s poškozením (99.4 %)", status: "POTVRZENO" },
        { key: "carrier_label", label: "Zpětný štítek", val: "DPD CZ-88219-R (Svoz Říčany)", status: "GENEROVÁNO" },
        { key: "credit_note", label: "Vystavený dobropis", val: "DB-8429 (Částka: 2 490 Kč)", status: "POHODA OK" },
        { key: "wms_target", label: "WMS & Účetnictví", val: "Shoptet WMS / Stormware Pohoda", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Zákazník nahrál fotografii poškozeného balíku" },
        { offset: "+0.14s", msg: "Computer vision ověřila poškození obalu a sériové číslo" },
        { offset: "+0.22s", msg: "Kontrola 14denní zákonné lhůty v Shoptet DB" },
        { offset: "+0.35s", msg: "Vygenerován zpětný štítek přepravce DPD" },
        { offset: "+0.45s", msg: "Vystaven dobropis v Pohodě a spárována platba v bance" },
      ],
    },
  },
  real: {
    index: "04",
    tabLabel: "Reality & Development",
    industryBadge: "REALITY & INVESTIČNÍ DEVELOPMENT",
    inputTag: "NOVÁ NEMOVITOST V MONITORINGU",
    inputTitle: "Činžovní dům 640 m², Praha 7 (Veřejná dražba)",
    inputMeta: "Akviziční scanner realitního trhu a insolvencí",
    agentTag: "AERISQ // KATASTR DUE DILIGENCE",
    agentTitle: "Okamžitá prověrka Katastru (ČÚZK) & Výnosu",
    agentDetails: [
      "Ověřen list vlastnictví (LV 1842) a bezdlužnost",
      "Kontrola věcných břemen a zástavních práv",
      "Propočteno čisté NOI a výnos (Yield: 6.84 %)",
    ],
    latency: "1.12s",
    outputTag: "INTEGRACE DO REALITNÍHO CRM",
    outputTarget: "Realman CRM / Slack Alert",
    outputAction: "Kompletní akviziční list a investiční memo odesláno vedení",
    outcome: "Due-diligence zkrácena z 1 týdne na 3 minuty · Nabídka dřív než konkurence",
    caseStudyUrl: "/case-studies/developer",
    demoUrl: "/demo/developer",
    bomTitle: "Katastr ČÚZK Prověrka listu vlastnictví & Výnosový model",
    bomRows: [
      { item: "Činžovní dům 640 m²", param: "Praha 7, Holešovice", norm: "ČÚZK LV 1842", stock: "Veřejná aukce", status: "LIST PROVĚŘEN", time: "0.38s" },
      { item: "Kontrola právních vad", param: "0 věcných břemen", norm: "Insolvenční rejstřík OK", stock: "Čisté vlastnictví", status: "BEZDLUŽNÉ", time: "0.31s" },
      { item: "Územní plán & regulace", param: "Kód SV-5 (Obytné)", norm: "Stavební úřad P7", stock: "Možnost nástavby +2NP", status: "PŘÍPUSTNÉ", time: "0.24s" },
      { item: "Čistý provozní výnos", param: "NOI: 6.84 % p.a.", norm: "Nájem: 2 480 000 Kč", stock: "Realman CRM feed", status: "INVESTIČNÍ MEMO OK", time: "0.19s" },
    ],
    telemetry: {
      endpoint: "POST /api/v2/cuzk/cadastre/diligence",
      security: "ČÚZK WSGP API · Realman CRM Bridge",
      latencyMs: "165 ms",
      checksum: "SHA-256: 7b15fa4281f9 · KONTROLNÍ SOUČET OVĚŘEN",
      fields: [
        { key: "cadastre_lv", label: "List vlastnictví", val: "LV 1842 (ČÚZK Praha 7)", status: "PROVĚŘENO" },
        { key: "property_type", label: "Nemovitost", val: "Činžovní dům 640 m² (Holešovice)", status: "AUKCE" },
        { key: "legal_defects", label: "Právní vady", val: "0 věcných břemen · 0 exekucí", status: "ČISTÝ STAV" },
        { key: "noi_net_yield", label: "Čistý výnos", val: "6.84 % p.a. (2 480 000 Kč)", status: "VYPOČTENO" },
        { key: "zoning_code", label: "Územní plán", val: "Kód SV-5 · Možnost nástavby +2NP", status: "SCHVÁLENO" },
        { key: "crm_distribution", label: "Distribuce", val: "Realman CRM / Slack Alert", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Scanner zachytil novou dražbu v katastrálním území Holešovice" },
        { offset: "+0.38s", msg: "Dotaz na Katastr nemovitostí (ČÚZK) na LV 1842" },
        { offset: "+0.69s", msg: "Kontrola insolvenčního rejstříku ISIR a věcných břemen" },
        { offset: "+0.92s", msg: "Výpočet provozního výnosu NOI a stavebního koeficientu" },
        { offset: "+1.12s", msg: "Akviziční memo odesláno partnerům do Realman CRM" },
      ],
    },
  },
};

const WORKFLOW_DETAILS_EN: Record<TabKey, WorkflowConfig> = {
  mfg: {
    index: "01",
    tabLabel: "Machining & Manufacturing",
    industryBadge: "MACHINING & CNC MANUFACTURING",
    inputTag: "INCOMING TECHNICAL DOCUMENT",
    inputTitle: "Technical CAD / PDF job drawing",
    inputMeta: "Flange_V4_A3.pdf (1.2 MB) · RFQ #2026-089 from a customer",
    agentTag: "AERISQ // CAD EXTRACTION PIPELINE",
    agentTitle: "Extracting geometry, dimensions and BOM",
    agentDetails: [
      "14 dimensions and tolerances extracted (Ra 0.8, material 42CrMo4)",
      "Job bill of materials (BOM) assembled",
      "Dimensions checked against ČSN / ISO standards",
    ],
    latency: "0.84s",
    outputTag: "ENTERPRISE ERP INTEGRATION",
    outputTarget: "Helios Nephrite / SAP S/4HANA",
    outputAction: "Stock blank verified & draft quote created for approval",
    outcome: "Quoting cut from 3 days to 20 minutes · Estimator freed up for the shop floor",
    caseStudyUrl: "/case-studies/strojirenstvi",
    demoUrl: "/demo/strojirenstvi",
    bomTitle: "Job bill of materials (BOM) & dimensions per ČSN EN ISO 2768",
    bomRows: [
      { item: "Housing flange V4", param: "⌀ 140 mm ±0.05", norm: "ISO 2768-m", stock: "Bar 42CrMo4 (24 pcs)", status: "IN STOCK", time: "0.42s" },
      { item: "Centre bore H7", param: "⌀ 80 mm (+0.030)", norm: "ISO 286-2", stock: "CNC lathe #2", status: "CAPACITY OK", time: "0.21s" },
      { item: "Flange threads (4×)", param: "M12 × 1.5 - 6H", norm: "ISO 965-1", stock: "M12 tap in stock", status: "VERIFIED", time: "0.11s" },
      { item: "Sealing face roughness", param: "Ra 0.8 μm", norm: "ISO 4287", stock: "Cylindrical grinding", status: "REQUIREMENT OK", time: "0.10s" },
    ],
    telemetry: {
      endpoint: "POST /api/v2/helios/inuvio/quotes/commit",
      security: "mTLS 1.3 · AES-256-GCM · On-Prem DB Bridge",
      latencyMs: "142 ms",
      checksum: "SHA-256: 4f8b91a27e04 · CHECKSUM VERIFIED",
      fields: [
        { key: "drawing_id", label: "Technical CAD drawing", val: "DWG-2026-H204 (DXF/PDF)", status: "PARSED" },
        { key: "material_norm", label: "Material grade", val: "1.4301 / AISI 304 stainless", status: "IN STOCK" },
        { key: "tolerances", label: "Critical tolerances", val: "⌀ 140 mm ±0.05 · Ra 0.8", status: "ČSN ISO OK" },
        { key: "machining_time", label: "CNC time standard", val: "18.4 min (5-axis milling)", status: "CALCULATED" },
        { key: "erp_system", label: "Enterprise ERP", val: "Helios iNuvio (Asseco)", status: "ONLINE" },
        { key: "bom_lines_inserted", label: "BOM lines", val: "14 items written to DB", status: "SUCCESS" },
      ],
      logs: [
        { offset: "+0.00s", msg: "CAD/PDF drawing captured from the RFQ portal" },
        { offset: "+0.42s", msg: "Extracting dimensions, tolerances and surface finish Ra" },
        { offset: "+0.84s", msg: "Validating the BOM against ČSN EN ISO 2768" },
        { offset: "+1.12s", msg: "Calculating machine time and material pre-costing" },
        { offset: "+1.42s", msg: "Transactional commit to Helios iNuvio (HTTP 200)" },
      ],
    },
  },
  hosp: {
    index: "02",
    tabLabel: "Hotels & Hospitality",
    industryBadge: "HOTEL RESORTS & RESTAURANT GROUPS",
    inputTag: "BOOKING & WEB GUEST MESSAGE",
    inputTitle: "Request in German: “Late arrival after 22:00 + spa?”",
    inputMeta: "Booking Deluxe Suite #302 · Arriving tonight",
    agentTag: "AERISQ // PMS AUTOMATION LAYER",
    agentTitle: "Context check in the PMS & late-night check-in",
    agentDetails: [
      "Natural reply in German · Guest history verified in the PMS",
      "Night door-lock PIN generated",
      "Free wellness slot booked automatically (+1,650 CZK upsell)",
    ],
    latency: "0.32s",
    outputTag: "HOTEL SYSTEM INTEGRATION",
    outputTarget: "Mews Commander / Previo PMS",
    outputAction: "Booking updated & German reply sent to the guest",
    outcome: "Front desk saves 4 h a day · Night requests answered · Instant upsell",
    caseStudyUrl: "/case-studies/resort",
    demoUrl: "/demo/resort",
    bomTitle: "Mews PMS transaction record & late-night guest check-in",
    bomRows: [
      { item: "Booking #BKG-99218", param: "Deluxe Suite #302", norm: "Booking.com API", stock: "M. Weber (Munich, DE)", status: "WRITTEN TO PMS", time: "0.12s" },
      { item: "Night access PIN", param: "Code *8821#", norm: "Salto door lock", stock: "Valid 22:00–06:00", status: "ACTIVATED", time: "0.08s" },
      { item: "Wellness slot (upsell)", param: "Sauna + massage 10:30", norm: "Wellness capacity OK", stock: "+1,650 CZK revenue", status: "POSTED TO BILL", time: "0.07s" },
      { item: "Reply to guest", param: "German (natural)", norm: "E-mail & WhatsApp", stock: "Sent automatically", status: "DELIVERED", time: "0.05s" },
    ],
    telemetry: {
      endpoint: "POST /api/v1/mews/commander/reservations/update",
      security: "OAuth 2.0 · TLS 1.3 · Mews Open API Connector",
      latencyMs: "98 ms",
      checksum: "SHA-256: 9e2c4180fd91 · CHECKSUM VERIFIED",
      fields: [
        { key: "guest_profile", label: "Guest profile", val: "M. Weber (Munich, DE)", status: "VIP GUEST" },
        { key: "reservation_id", label: "Room booking", val: "Deluxe Suite #302", status: "CONFIRMED" },
        { key: "checkin_mode", label: "Arrival mode", val: "Contactless late-night arrival", status: "ACTIVE" },
        { key: "door_pin_issued", label: "Night PIN code", val: "*8821# (valid 22:00–06:00)", status: "LOCK OK" },
        { key: "upsell_service", label: "Extra service", val: "Private sauna (+1,650 CZK)", status: "POSTED" },
        { key: "pms_target", label: "Hotel PMS", val: "Mews Commander Enterprise", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Guest question in German received via the Booking API" },
        { offset: "+0.11s", msg: "Checking free wellness capacity in the PMS calendar" },
        { offset: "+0.19s", msg: "Generating a Salto lock PIN and assigning it to the room" },
        { offset: "+0.28s", msg: "Posting the 1,650 CZK extra service to the hotel bill" },
        { offset: "+0.32s", msg: "Sending the German reply to the guest via WhatsApp/e-mail" },
      ],
    },
  },
  gastro: {
    index: "03",
    tabLabel: "E-Commerce & Logistics",
    industryBadge: "E-COMMERCE & FULFILLMENT",
    inputTag: "RETURN / COMPLAINT REQUEST",
    inputTitle: "Customer photo of a damaged parcel",
    inputMeta: "Order #8821 · Shoptet / Shopify",
    agentTag: "AERISQ // WMS VISION PIPELINE",
    agentTitle: "Automatic check of goods condition and purchase",
    agentDetails: [
      "Computer vision confirmed packaging damage from the photo",
      "14-day return window & serial number checked in the database",
      "Packeta / DPD return label generated",
    ],
    latency: "0.45s",
    outputTag: "STORE & ACCOUNTING INTEGRATION",
    outputTarget: "Shoptet WMS / Pohoda / ABRA",
    outputAction: "Credit note issued, matched at the bank & refund sent",
    outcome: "Return handled in 30 seconds · No manual retyping in support",
    caseStudyUrl: "/case-studies/ecommerce",
    demoUrl: "/demo/ecommerce",
    bomTitle: "WMS return inspection & Pohoda accounting sync",
    bomRows: [
      { item: "Order OBJ-88219", param: "Return: cracked display", norm: "14-day statutory period", stock: "Shoptet warehouse", status: "MATCHED IN ERP", time: "0.15s" },
      { item: "Vision damage check", param: "Impact damage to packaging", norm: "Confidence 99.4 %", stock: "Customer photo", status: "DAMAGE ACCEPTED", time: "0.14s" },
      { item: "Carrier return label", param: "DPD #CZ-88219-R", norm: "DPD / Packeta API", stock: "Říčany collection depot", status: "GENERATED", time: "0.09s" },
      { item: "Credit note DB-8429", param: "Amount 2,490 CZK", norm: "ČSOB / Comgate gateway", stock: "Pohoda accounting", status: "REFUNDED TO CARD", time: "0.07s" },
    ],
    telemetry: {
      endpoint: "POST /api/v3/shoptet/returns/process",
      security: "Signed Webhook HMAC · Shoptet Enterprise API",
      latencyMs: "115 ms",
      checksum: "SHA-256: 3a77d19c0be5 · CHECKSUM VERIFIED",
      fields: [
        { key: "order_id", label: "Store order", val: "OBJ-88219 (Shoptet)", status: "DELIVERED" },
        { key: "return_reason", label: "Return reason", val: "Impact damage to packaging", status: "CHECK" },
        { key: "vision_confidence", label: "Vision analysis", val: "Damage match (99.4 %)", status: "CONFIRMED" },
        { key: "carrier_label", label: "Return label", val: "DPD CZ-88219-R (Říčany pickup)", status: "GENERATED" },
        { key: "credit_note", label: "Credit note issued", val: "DB-8429 (amount: 2,490 CZK)", status: "POHODA OK" },
        { key: "wms_target", label: "WMS & accounting", val: "Shoptet WMS / Stormware Pohoda", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Customer uploaded a photo of the damaged parcel" },
        { offset: "+0.14s", msg: "Computer vision confirmed packaging damage and serial number" },
        { offset: "+0.22s", msg: "Checking the 14-day statutory period in the Shoptet DB" },
        { offset: "+0.35s", msg: "DPD carrier return label generated" },
        { offset: "+0.45s", msg: "Credit note issued in Pohoda and payment matched at the bank" },
      ],
    },
  },
  real: {
    index: "04",
    tabLabel: "Real Estate & Development",
    industryBadge: "REAL ESTATE & INVESTMENT DEVELOPMENT",
    inputTag: "NEW PROPERTY IN MONITORING",
    inputTitle: "Apartment building 640 m², Prague 7 (public auction)",
    inputMeta: "Acquisition scanner for the property market and insolvencies",
    agentTag: "AERISQ // CADASTRE DUE DILIGENCE",
    agentTitle: "Instant Land Registry (ČÚZK) & yield check",
    agentDetails: [
      "Title deed (LV 1842) and debt-free status verified",
      "Easements and liens checked",
      "Net NOI and yield calculated (yield: 6.84 %)",
    ],
    latency: "1.12s",
    outputTag: "REAL ESTATE CRM INTEGRATION",
    outputTarget: "Realman CRM / Slack Alert",
    outputAction: "Full acquisition sheet and investment memo sent to management",
    outcome: "Due diligence cut from 1 week to 3 minutes · An offer ahead of competitors",
    caseStudyUrl: "/case-studies/developer",
    demoUrl: "/demo/developer",
    bomTitle: "ČÚZK Land Registry title check & yield model",
    bomRows: [
      { item: "Apartment building 640 m²", param: "Prague 7, Holešovice", norm: "ČÚZK LV 1842", stock: "Public auction", status: "TITLE CHECKED", time: "0.38s" },
      { item: "Legal defects check", param: "0 easements", norm: "Insolvency register OK", stock: "Clear ownership", status: "DEBT-FREE", time: "0.31s" },
      { item: "Zoning & regulation", param: "Code SV-5 (residential)", norm: "Prague 7 building office", stock: "+2 storeys possible", status: "PERMISSIBLE", time: "0.24s" },
      { item: "Net operating yield", param: "NOI: 6.84 % p.a.", norm: "Rent: 2,480,000 CZK", stock: "Realman CRM feed", status: "INVESTMENT MEMO OK", time: "0.19s" },
    ],
    telemetry: {
      endpoint: "POST /api/v2/cuzk/cadastre/diligence",
      security: "ČÚZK WSGP API · Realman CRM Bridge",
      latencyMs: "165 ms",
      checksum: "SHA-256: 7b15fa4281f9 · CHECKSUM VERIFIED",
      fields: [
        { key: "cadastre_lv", label: "Title deed", val: "LV 1842 (ČÚZK Prague 7)", status: "CHECKED" },
        { key: "property_type", label: "Property", val: "Apartment building 640 m² (Holešovice)", status: "AUCTION" },
        { key: "legal_defects", label: "Legal defects", val: "0 easements · 0 enforcements", status: "CLEAR" },
        { key: "noi_net_yield", label: "Net yield", val: "6.84 % p.a. (2,480,000 CZK)", status: "CALCULATED" },
        { key: "zoning_code", label: "Zoning plan", val: "Code SV-5 · +2 storeys possible", status: "APPROVED" },
        { key: "crm_distribution", label: "Distribution", val: "Realman CRM / Slack Alert", status: "ONLINE" },
      ],
      logs: [
        { offset: "+0.00s", msg: "Scanner caught a new auction in the Holešovice cadastral area" },
        { offset: "+0.38s", msg: "Querying the Land Registry (ČÚZK) for LV 1842" },
        { offset: "+0.69s", msg: "Checking the ISIR insolvency register and easements" },
        { offset: "+0.92s", msg: "Calculating NOI operating yield and building coefficient" },
        { offset: "+1.12s", msg: "Acquisition memo sent to partners in Realman CRM" },
      ],
    },
  },
};

export default function Hero({ t }: { t: ReturnType<typeof getDictionary> }) {
  const [activeTab, setActiveTab] = useState<TabKey>("mfg");
  const [viewMode, setViewMode] = useState<ViewMode>("workflow");
  const isEn = useLang() === "en";
  const details = isEn ? WORKFLOW_DETAILS_EN : WORKFLOW_DETAILS;
  const current = details[activeTab];

  return (
    <section
      data-parity="hero"
      style={{
        position: "relative",
        maxWidth: 1320,
        margin: "0 auto",
        padding: "clamp(56px,7vw,92px) clamp(20px,4vw,48px) clamp(56px,7vw,92px)",
      }}
    >
      {/* Ambient Radial Aura Mesh (STRV-style subtle breathing background glow) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -100,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1280px, 96vw)",
          height: 560,
          background: "radial-gradient(ellipse 65% 55% at 50% 20%, rgba(52, 211, 153, 0.11) 0%, rgba(52, 211, 153, 0.02) 50%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "ambientAura 9s ease-in-out infinite alternate",
        }}
      />

      {/* Top Header & Executive Value Proposition (Attio Monumental Centered Style) */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 940, margin: "0 auto 48px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", marginBottom: 20 }}>
          <Badge variant="live">
            {t.heroBadge}
          </Badge>
        </div>

        <h1
          style={{
            fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: "clamp(34px, 4.4vw, 58px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            margin: "0 0 22px",
            color: "#fafafa",
          }}
        >
          <span>{t.heroTitle1}</span>
          <span
            style={{
              display: "block",
              marginTop: 6,
              background: "linear-gradient(180deg, #ffffff 40%, #a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t.heroTitle2}
          </span>
        </h1>

        <p
          style={{
            fontFamily: "'Geist', sans-serif",
            fontSize: "clamp(15.5px, 1.15vw, 18px)",
            lineHeight: 1.68,
            color: "#a1a1aa",
            maxWidth: 720,
            margin: "0 auto 34px",
          }}
        >
          {t.heroSub}
        </p>

        {/* CTA Buttons: Executive High-Contrast Apple/STRV Styling */}
        <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap", marginBottom: 34 }}>
          <a
            href="#audit"
            style={{
              padding: "15px 32px",
              background: "#fafafa",
              color: "#08080a",
              border: "1px solid rgba(255,255,255,0.9)",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 14.5,
              cursor: "pointer",
              fontFamily: "'Geist', sans-serif",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 20px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.6)",
              textDecoration: "none",
              transition: "transform .15s ease, box-shadow .15s ease",
            }}
          >
            <span>{t.ctaDeployAI}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a
            href="#roi"
            style={{
              padding: "15px 28px",
              background: "rgba(255,255,255,.04)",
              color: "#fafafa",
              border: "1px solid rgba(255,255,255,.12)",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 14.5,
              cursor: "pointer",
              fontFamily: "'Geist', sans-serif",
              textDecoration: "none",
              backdropFilter: "blur(8px)",
              transition: "background .15s ease, border-color .15s ease",
            }}
          >
            {t.ctaBuildMVP}
          </a>
        </div>

        {/* 4 Executive Trust Guarantees - Pure Precision SVG checkmarks, ZERO emojis */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {[t.heroTrust1, t.heroTrust2, t.heroTrust3, t.heroTrust4].map((trust) => (
            <div
              key={trust}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "6px 14px",
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.09)",
                borderRadius: 20,
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                color: "#d4d4d8",
                backdropFilter: "blur(8px)",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{trust}</span>
            </div>
          ))}
        </div>
      </div>

      {/* GRAND ATTIO & SCALE ENTERPRISE OPERATIONS CANVAS (Monumental Frame) */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1220,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            position: "relative",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            background: "linear-gradient(180deg, #0e0e13 0%, #070709 100%)",
            boxShadow: "0 40px 100px -20px rgba(0,0,0,0.95), 0 0 70px -15px rgba(52,211,153,0.15), inset 0 1px 0 rgba(255,255,255,0.14)",
            overflow: "hidden",
          }}
        >
          {/* 4 Architectural Framing Crosshairs (Attio / STRV Standard) */}
          <span aria-hidden="true" style={{ position: "absolute", top: 6, left: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.22)", pointerEvents: "none", zIndex: 10 }}>+</span>
          <span aria-hidden="true" style={{ position: "absolute", top: 6, right: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.22)", pointerEvents: "none", zIndex: 10 }}>+</span>
          <span aria-hidden="true" style={{ position: "absolute", bottom: 6, left: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.22)", pointerEvents: "none", zIndex: 10 }}>+</span>
          <span aria-hidden="true" style={{ position: "absolute", bottom: 6, right: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.22)", pointerEvents: "none", zIndex: 10 }}>+</span>

          {/* Top Window Bar: Industry Switcher Tabs & Live Status */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 22px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.65)",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {/* Window Dots & Live Engine Status */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#ef4444", opacity: 0.65 }} />
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#eab308", opacity: 0.65 }} />
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#22c55e", opacity: 0.65 }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginLeft: 6 }}>
                <span style={{ position: "relative", display: "inline-flex", width: 7, height: 7 }}>
                  <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                  <span style={{ position: "relative", width: 7, height: 7, borderRadius: "50%", background: accent }} />
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa", letterSpacing: "0.05em" }}>
                  AERISQ // RUNTIME · 1 428 TX/H · LATENCE 0.42s · 0.0% ERROR
                </span>
              </div>
            </div>

            {/* 4 Interactive Industry Switcher Pills (Touch-friendly & mobile scrollable) */}
            <div
              className="hide-scrollbar"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                overflowX: "auto",
                WebkitOverflowScrolling: "touch",
                maxWidth: "100%",
                padding: "2px 0",
              }}
            >
              {TAB_KEYS.map((key) => {
                const active = key === activeTab;
                const tabData = details[key];
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "7px 14px",
                      borderRadius: 6,
                      fontFamily: "'Geist', sans-serif",
                      fontSize: 12.5,
                      fontWeight: active ? 700 : 500,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                      border: `1px solid ${active ? accent : "rgba(255,255,255,0.08)"}`,
                      background: active ? `${accent}1c` : "rgba(255,255,255,0.02)",
                      color: active ? "#ffffff" : "#a1a1aa",
                      boxShadow: active ? `0 0 16px ${accent}26, inset 0 1px 0 rgba(255,255,255,0.2)` : "none",
                    }}
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: active ? accent : "#71717a", fontWeight: 700 }}>
                      {tabData.index}
                    </span>
                    <span>{tabData.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Authentic Attio Inspector Mode Switcher: 3 Deep Operational Views */}
            <div
              className="hide-scrollbar"
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 6,
                overflow: "hidden",
                background: "rgba(0,0,0,0.5)",
                flexShrink: 0,
                maxWidth: "100%",
                overflowX: "auto",
              }}
            >
              <button
                onClick={() => setViewMode("workflow")}
                style={{
                  padding: "6px 12px",
                  background: viewMode === "workflow" ? "rgba(255,255,255,0.12)" : "transparent",
                  color: viewMode === "workflow" ? "#fafafa" : "#a1a1aa",
                  border: "none",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "background .15s ease",
                }}
              >
                01 // WORKFLOW
              </button>
              <button
                onClick={() => setViewMode("bom")}
                style={{
                  padding: "6px 12px",
                  background: viewMode === "bom" ? `${accent}24` : "transparent",
                  color: viewMode === "bom" ? accent : "#a1a1aa",
                  border: "none",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "background .15s ease",
                }}
              >
                {isEn ? "02 // DATA BOM" : "02 // DATOVÝ KUSOVNÍK (BOM)"}
              </button>
              <button
                onClick={() => setViewMode("payload")}
                style={{
                  padding: "6px 12px",
                  background: viewMode === "payload" ? "rgba(255,255,255,0.12)" : "transparent",
                  color: viewMode === "payload" ? "#fafafa" : "#a1a1aa",
                  border: "none",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "background .15s ease",
                }}
              >
                03 // ERP TELEMETRIE & AUDIT
              </button>
            </div>
          </div>

          {/* VIEW 1: Attio Node-Based Workflow Canvas */}
          {viewMode === "workflow" && (
            <div
              style={{
                position: "relative",
                padding: "clamp(24px, 3.5vw, 36px)",
                backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
                  gap: 20,
                  alignItems: "stretch",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {/* Node 1: Vstupní doklad / požadavek */}
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(255,255,255,0.14)",
                    borderRadius: 10,
                    background: "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,0.04) 0%, rgba(8,8,10,0.96) 100%)",
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 16,
                    boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  {/* Socket Port OUT (Attio-style node connector circle) */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: -5,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: accent,
                      border: "2px solid #08080a",
                      boxShadow: `0 0 8px ${accent}`,
                      zIndex: 4,
                    }}
                  />

                  {/* Active Laser Scanning Beam */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
                      boxShadow: `0 0 14px 3px ${accent}`,
                      animation: "scanBeam 2.4s ease-in-out infinite",
                      pointerEvents: "none",
                      zIndex: 5,
                    }}
                  />

                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        01 // {current.inputTag}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          color: accent,
                          border: `1px solid ${accent}44`,
                          background: `${accent}12`,
                          padding: "2px 7px",
                          borderRadius: 3,
                          letterSpacing: ".05em",
                          fontWeight: 600,
                        }}
                      >
                        RAW_INPUT
                      </span>
                    </div>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 10 }}>
                      {current.inputTitle}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5, background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "10px 12px", marginBottom: 12 }}>
                      {current.inputMeta}
                    </div>

                    {/* Authentic Vector CAD Schematic / Data Mockup */}
                    {activeTab === "mfg" && (
                      <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <svg width="120" height="42" viewBox="0 0 120 42" fill="none">
                          <rect x="2" y="2" width="116" height="38" rx="2" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
                          <circle cx="36" cy="21" r="14" stroke={accent} strokeWidth="1.5" />
                          <circle cx="36" cy="21" r="6" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                          <line x1="8" y1="21" x2="64" y2="21" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 2" />
                          <line x1="36" y1="4" x2="36" y2="38" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 2" />
                          <path d="M78 12 L108 12 M78 28 L108 28" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                        </svg>
                        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", lineHeight: 1.4 }}>
                          <div>⌀ 140 mm ±0.05</div>
                          <div style={{ color: accent }}>Ra 0.8 / 42CrMo4</div>
                        </div>
                      </div>
                    )}
                    {activeTab === "hosp" && (
                      <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", lineHeight: 1.45 }}>
                        <div style={{ color: "#fafafa", marginBottom: 2 }}>M. Weber (München, DE)</div>
                        <div>Booking.com ID: #BKG-99218 · Deluxe Suite #302</div>
                        <div style={{ color: accent, marginTop: 4 }}>{isEn ? "Arrival: today 22:45 · Contactless PIN *8821#" : "Příjezd: Dnes 22:45 · Bezkontaktní PIN *8821#"}</div>
                      </div>
                    )}
                    {activeTab === "gastro" && (
                      <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", lineHeight: 1.45 }}>
                        <div style={{ color: "#fafafa", marginBottom: 2 }}>{isEn ? "Return: OBJ-88219 (Shoptet)" : "Vratka: OBJ-88219 (Shoptet)"}</div>
                        <div>{isEn ? "DPD tracking code: #DPD-CZ-88219" : "Sledovací kód DPD: #DPD-CZ-88219"}</div>
                        <div style={{ color: accent, marginTop: 4 }}>{isEn ? "Status: packaging damage verified (99.4%)" : "Stav: Mechanické poškození obalu ověřeno (99.4%)"}</div>
                      </div>
                    )}
                    {activeTab === "real" && (
                      <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", lineHeight: 1.45 }}>
                        <div style={{ color: "#fafafa", marginBottom: 2 }}>{isEn ? "ČÚZK Land Registry: Prague 7, LV 1842" : "Katastr ČÚZK: Praha 7, LV 1842"}</div>
                        <div>{isEn ? "Area: 640 m² · Zoning SV-5" : "Výměra: 640 m² · Funkční využití SV-5"}</div>
                        <div style={{ color: accent, marginTop: 4 }}>{isEn ? "Net annual yield: 6.84 % (NOI)" : "Čistý roční výnos: 6.84 % (NOI)"}</div>
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                      {isEn ? "STATUS: ACCEPTED INTO PIPELINE" : "STATUS: PŘIJATO DO PIPELINE"}
                    </span>
                  </div>
                </div>

                {/* Node 2: AerisQ Multimodal Core (HERO NODE) */}
                <div
                  style={{
                    position: "relative",
                    border: `1px solid ${accent}`,
                    borderRadius: 10,
                    background: `radial-gradient(120% 120% at 50% 0%, ${accent}16 0%, rgba(9,15,12,0.97) 100%)`,
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 16,
                    boxShadow: `0 0 50px ${accent}26, inset 0 1px 0 0 rgba(52,211,153,0.45)`,
                    overflow: "hidden",
                  }}
                >
                  {/* Active Neural Scanning Beam across AI Core */}
                  <div className="neural-scan-line" />

                  {/* Socket Port IN on left */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: -5,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: accent,
                      border: "2px solid #08080a",
                      boxShadow: `0 0 8px ${accent}`,
                      zIndex: 4,
                    }}
                  />
                  {/* Socket Port OUT on right */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: -5,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: accent,
                      border: "2px solid #08080a",
                      boxShadow: `0 0 8px ${accent}`,
                      zIndex: 4,
                    }}
                  />

                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 10px ${accent}`, display: "inline-block", animation: "pulseDot 1.5s infinite" }} />
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          02 // {current.agentTag}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10.5,
                          padding: "2px 8px",
                          borderRadius: 4,
                          background: `${accent}1f`,
                          border: `1px solid ${accent}55`,
                          color: accent,
                          fontWeight: 700,
                        }}
                      >
                        LATENCY: {current.latency}
                      </span>
                    </div>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 12 }}>
                      {current.agentTitle}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {current.agentDetails.map((detail, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 8,
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: 11.5,
                            color: "#d4d4d8",
                            lineHeight: 1.45,
                          }}
                        >
                          <span style={{ color: accent, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>›</span>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${accent}33`, paddingTop: 12 }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 600 }}>
                      {isEn ? "VALIDATION: ESTIMATOR REVIEW" : "VALIDACE: KONTROLA TECHNOLOGEM"}
                    </span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
                      Zero Data Retention
                    </span>
                  </div>
                </div>

                {/* Node 3: Integrace a Zápis do ERP/PMS */}
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(255,255,255,0.18)",
                    borderRadius: 10,
                    background: "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,0.04) 0%, rgba(8,8,10,0.96) 100%)",
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 16,
                    boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)",
                  }}
                >
                  {/* Socket Port IN on left */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: -5,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: accent,
                      border: "2px solid #08080a",
                      boxShadow: `0 0 8px ${accent}`,
                      zIndex: 4,
                    }}
                  />

                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        03 // {current.outputTag}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          padding: "2px 8px",
                          borderRadius: 4,
                          background: `${accent}22`,
                          border: `1px solid ${accent}66`,
                          color: accent,
                          fontWeight: 700,
                        }}
                      >
                        COMMITTED
                      </span>
                    </div>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 8 }}>
                      {current.outputTarget}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5, background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "10px 12px" }}>
                      {current.outputAction}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8" }}>
                      {isEn ? "DB write completed in" : "Zápis do DB dokončen za"} {current.latency}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: Attio-Style High-Density Data Grid (BOM & Parameters Table) */}
          {viewMode === "bom" && (
            <div
              style={{
                padding: "24px 28px",
                background: "#060608",
                overflowX: "auto",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                  {"// "}{current.bomTitle}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
                  {isEn ? "EXTRACTED VIA AERISQ PIPELINE · CHECKED AGAINST ČSN EN ISO" : "VYTĚŽENO AERISQ PIPELINE · KONTROLA PROTI ČSN EN ISO"}
                </div>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Geist Mono', monospace", fontSize: 12, textAlign: "left" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "ITEM / OPERATION" : "POLOŽKA / OPERACE"}</th>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "PARAMETER" : "PARAMETR"}</th>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "STANDARD" : "NORMA / STANDARD"}</th>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "STOCK / BLANK" : "SKLAD / POLOTOVAR"}</th>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "ERP STATUS" : "ERP STAV"}</th>
                    <th style={{ padding: "10px 14px", color: "#71717a", fontWeight: 600 }}>{isEn ? "LATENCY" : "LATENCE"}</th>
                  </tr>
                </thead>
                <tbody>
                  {current.bomRows.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", transition: "background .15s ease" }}>
                      <td style={{ padding: "12px 14px", color: "#ffffff", fontWeight: 700 }}>{row.item}</td>
                      <td style={{ padding: "12px 14px", color: accent }}>{row.param}</td>
                      <td style={{ padding: "12px 14px", color: "#a1a1aa" }}>{row.norm}</td>
                      <td style={{ padding: "12px 14px", color: "#d4d4d8" }}>{row.stock}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ background: `${accent}16`, color: accent, border: `1px solid ${accent}44`, padding: "2px 7px", borderRadius: 3, fontSize: 10.5, fontWeight: 700 }}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px 14px", color: "#71717a" }}>{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* VIEW 3: Attio Enterprise ERP Telemetry & Audit Inspector */}
          {viewMode === "payload" && (
            <div
              style={{
                padding: "24px 28px",
                background: "#050507",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Endpoint & Security Protocol Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 14,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      color: "#ffffff",
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.16)",
                      padding: "3px 9px",
                      borderRadius: 4,
                      fontWeight: 700,
                    }}
                  >
                    {current.telemetry.endpoint}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10.5,
                      color: "#a1a1aa",
                    }}
                  >
                    {current.telemetry.security}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10.5,
                      color: accent,
                      background: `${accent}16`,
                      border: `1px solid ${accent}44`,
                      padding: "3px 9px",
                      borderRadius: 4,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
                    HTTP 200 OK · {current.telemetry.latencyMs}
                  </span>
                </div>
              </div>

              {/* Two-Column Telemetry Inspector */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
                  gap: 20,
                  alignItems: "stretch",
                }}
              >
                {/* Column 1: Verified Transaction Parameters */}
                <div
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    padding: "16px 18px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                      {isEn ? "// VALIDATED ERP INTEGRATION" : "// ZVALIDOVANÁ INTEGRACE ERP"}
                    </span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a" }}>
                      {isEn ? "TYPE-CHECKED DATA" : "TYPOVĚ KONTROLOVANÁ DATA"}
                    </span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {current.telemetry.fields.map((f, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                          padding: "8px 10px",
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid rgba(255,255,255,0.04)",
                          borderRadius: 5,
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 11.5,
                        }}
                      >
                        <div>
                          <span style={{ color: "#71717a", fontSize: 10.5, display: "block" }}>{f.label} ({f.key})</span>
                          <span style={{ color: "#fafafa", fontWeight: 600 }}>{f.val}</span>
                        </div>
                        <span
                          style={{
                            color: accent,
                            background: `${accent}12`,
                            border: `1px solid ${accent}33`,
                            padding: "2px 6px",
                            borderRadius: 3,
                            fontSize: 10,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {f.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Live Deterministic Audit Trail */}
                <div
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#fafafa", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                        {isEn ? "// PRODUCTION AUDIT TRAIL" : "// PRODUKČNÍ AUDIT TRAIL"}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#34d399" }}>
                        {isEn ? "GROUNDED AI RESPONSES" : "ODPOVĚDI VÁZANÉ NA DATA"}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
                      {current.telemetry.logs.map((log, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "'Geist Mono', monospace", fontSize: 11 }}>
                          <span style={{ color: "#71717a", flexShrink: 0, minWidth: 46 }}>{log.offset}</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span style={{ color: "#d4d4d8", lineHeight: 1.4 }}>{log.msg}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cryptographic Signature Stamp */}
                  <div
                    style={{
                      padding: "10px 12px",
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 6,
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10,
                      color: "#a1a1aa",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 6,
                    }}
                  >
                    <span>{current.telemetry.checksum}</span>
                    <span style={{ color: accent, fontWeight: 700 }}>ENTERPRISE SLA MET</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Bar: Concrete Management Outcome & Direct Action Links */}
          <div
            style={{
              padding: "16px 24px",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  color: accent,
                  background: `${accent}18`,
                  border: `1px solid ${accent}44`,
                  padding: "3px 7px",
                  borderRadius: 3,
                  fontWeight: 700,
                }}
              >
                {isEn ? "OPERATIONAL IMPACT" : "PROVOZNÍ DOPAD"}
              </span>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12.5, color: "#fafafa", fontWeight: 500 }}>
                {current.outcome}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {activeTab === "gastro" && (
                <Link
                  href="/demo/ecommerce-3d.html"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: accent,
                    textDecoration: "none",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 14px",
                    borderRadius: 5,
                    background: `${accent}18`,
                    border: `1px solid ${accent}55`,
                    boxShadow: `0 0 16px ${accent}25`,
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
                  {isEn ? "Launch 3D Warehouse →" : "Spustit 3D Sklad →"}
                </Link>
              )}
              {activeTab === "mfg" && (
                <Link
                  href="/demo/strojirenstvi-3d.html"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: accent,
                    textDecoration: "none",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 14px",
                    borderRadius: 5,
                    background: `${accent}18`,
                    border: `1px solid ${accent}55`,
                    boxShadow: `0 0 16px ${accent}25`,
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
                  {isEn ? "Launch 3D Workshop →" : "Spustit 3D CNC Dílnu →"}
                </Link>
              )}
              <Link
                href={current.demoUrl}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 12,
                  color: "#fafafa",
                  textDecoration: "none",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 5,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  transition: "all 0.15s ease",
                }}
              >
                {isEn ? "Open the live demo →" : "Otevřít živou ukázku (Demo) →"}
              </Link>
              <Link
                href={current.caseStudyUrl}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 12,
                  color: accent,
                  textDecoration: "none",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 5,
                  background: `${accent}14`,
                  border: `1px solid ${accent}33`,
                  transition: "all 0.15s ease",
                }}
              >
                {isEn ? "Detailed case study →" : "Detailní případová studie →"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
