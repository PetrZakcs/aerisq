"use client";

import { useState, useEffect } from "react";
import type { getDictionary, Lang } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import WorkflowEngine, { type WorkflowVertical } from "./WorkflowEngine";

const accent = "#34d399";

interface LiveEvent {
  id: string;
  time: string;
  tag: string;
  color: string;
  text: string;
  saved: string;
}

interface ConnectorItem {
  name: string;
  category: string;
  protocol: string;
  latency: string;
  type: string;
}

interface PillarData {
  tag: string;
  title: string;
  desc: string;
  items: string[];
}

interface VerticalContent {
  pillars: [PillarData, PillarData, PillarData];
  events: LiveEvent[];
  connectors: ConnectorItem[];
  securityNote: {
    cloudTitle: string;
    cloudDesc: string;
    onpremTitle: string;
    onpremDesc: string;
  };
}

const VERTICAL_DATA: Record<Lang, Record<WorkflowVertical, VerticalContent>> = {
  cs: {
    mfg: {
      pillars: [
        {
          tag: "PILÍŘ 01 // ASISTIVNÍ AGENTI",
          title: "Čtení CAD výkresů & strojní předkalkulace",
          desc: "Agenti samostatně extrahují kóty, tolerance (Ra, ISO) a materiály z 2D PDF a 3D CAD výkresů. Počítají strojní čas a marži bez manuálního přepisování.",
          items: [
            "Čtení výkresů v PDF, DWG a STEP 3D",
            "Předkalkulace strojního času a materiálu",
            "Ověření tolerancí a jakosti povrchu dle ISO",
          ],
        },
        {
          tag: "PILÍŘ 02 // ZÁKLADNÍ KONEKTORY",
          title: "Přímé napojení do podnikového ERP",
          desc: "Kusovníky BOM a technologické postupy se zapisují přímo do vašeho stávajícího ERP. Žádná migrace dat ani změna zvyklostí konstruktérů.",
          items: [
            "Automatické zakládání zakázek a kusovníků BOM",
            "Obousměrná synchronizace skladových zásob",
            "Generování podkladů pro nákup hutního materiálu",
          ],
        },
        {
          tag: "PILÍŘ 03 // BEZPEČNOST & SVRCHOVANOST",
          title: "Průmyslová bezpečnost & On-Premise",
          desc: "Vaše výkresy a výrobní know-how neopustí brány podniku. Možnost provozovat AI modely plně izolovaně na vašem firemním serverovém HW.",
          items: [
            "Air-gapped režim bez připojení k internetu",
            "Lokální běh modelů na vlastním hardwaru",
            "100% ochrana patentů a výrobního tajemství",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "INCOMING_RFQ", color: "#38bdf8", text: "Výkres H-204_revC.pdf přijat z e-mailu klienta", saved: "0.2s" },
        { id: "2", time: "14:32:03", tag: "TOLERANCE_OK", color: "#34d399", text: "Všechny kóty (⌀140 mm ±0.05) v normě ISO 2768-m", saved: "+25 min" },
        { id: "3", time: "14:32:04", tag: "ERP_SYNC", color: "#a78bfa", text: "Kusovník zapsán do zakázky #2026-0849 ve vašem ERP", saved: "+20 min" },
        { id: "4", time: "14:32:06", tag: "QUOTE_SENT", color: "#fbbf24", text: "Cenová nabídka odeslána s marží 38 % schválenou modelem", saved: "Hotovo" },
      ],
      connectors: [
        { name: "Podnikové ERP (REST API)", category: "ERP & Výroba", protocol: "REST API / SQL View", latency: "11 ms", type: "Obousměrná synchronizace zakázek a kusovníků BOM" },
        { name: "Skladové hospodářství", category: "Sklad & Materiál", protocol: "SQL / Webhooks", latency: "18 ms", type: "Čtení skladových zásob a zápis materiálových karet" },
        { name: "Výrobní dispečink & CNC", category: "Výrobní plánování", protocol: "Direct DB / API", latency: "15 ms", type: "Plánování výrobních kapacit a technologických operací" },
        { name: "SolidWorks PDM", category: "CAD Repository", protocol: "Vault API", latency: "9 ms", type: "Automatická extrakce 3D modelů a revizí výkresů" },
        { name: "Autodesk Vault", category: "Konstrukce", protocol: "Job Processor API", latency: "14 ms", type: "Čtení metadat sestav a export kusovníků" },
      ],
      securityNote: {
        cloudTitle: "PRIVÁTNÍ EU INFRASTRUKTURA (VÝROBA)",
        cloudDesc: "Datacentrum Frankfurt (ISO 27001), 100% GDPR, dedikovaná síť s mTLS šifrováním CAD souborů.",
        onpremTitle: "AIR-GAPPED ON-PREMISE (CNC DÍLNA)",
        onpremDesc: "Modely i výkresy běží výhradně na vašem firemním serverovém hardwaru bez přístupu k veřejnému internetu.",
      },
    },
    hospitality: {
      pillars: [
        {
          tag: "PILÍŘ 01 // ASISTIVNÍ AGENTI",
          title: "24/7 Vícejazyčný concierge & online check-in",
          desc: "Agent komunikuje s hosty v 15 jazycích přes WhatsApp, e-mail i Booking.com. Samostatně odbavuje rezervace wellness, dotazy na stravu a bezkontaktní check-in.",
          items: [
            "Okamžitá vícejazyčná komunikace s hosty",
            "Digitální check-in a generování klíčů / PINů",
            "Automatický up-sell wellness a zážitkových balíčků",
          ],
        },
        {
          tag: "PILÍŘ 02 // ZÁKLADNÍ KONEKTORY",
          title: "Propojení s hotelovým PMS a recepcí",
          desc: "Žádné ruční přepisování hostů z OTAs. Systém synchronizuje dostupnost pokojů, ceny i platby napříč rezervačními kanály v reálném čase.",
          items: [
            "Přímé obousměrné napojení do hotelového PMS",
            "Párování plateb a eliminace overbookingu",
            "Vytěžování papírových dodáků z restaurace z fotky",
          ],
        },
        {
          tag: "PILÍŘ 03 // BEZPEČNOST & SVRCHOVANOST",
          title: "GDPR ochrana údajů hostů & PCI-DSS",
          desc: "Osobní údaje hostů i čísla karet podléhají přísné enkripci. Splňujeme nejvyšší hotelové standardy bezpečnosti s auditní stopou každého požadavku.",
          items: [
            "Šifrování platebních a osobních údajů hostů",
            "Soulad s GDPR a bezpečné ukládání dokladů",
            "Nepřetržitá dostupnost pro hosty i během nočních check-inů",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "WHATSAPP_GUEST", color: "#38bdf8", text: "Dotaz hosta ze Španělska na bezlepkovou snídani a wellness", saved: "0.1s" },
        { id: "2", time: "14:32:02", tag: "NLP_ROUTED", color: "#34d399", text: "Zpráva přeložena a potvrzena bez asistence recepce", saved: "+10 min" },
        { id: "3", time: "14:32:04", tag: "PMS_SYNC", color: "#a78bfa", text: "Rezervace Suite #302 zapsána a přiřazen přístupový PIN", saved: "+15 min" },
        { id: "4", time: "14:32:05", tag: "CHECKIN_SENT", color: "#fbbf24", text: "Odkaz na mobilní check-in doručen hostovi přes WhatsApp", saved: "Hotovo" },
      ],
      connectors: [
        { name: "Hotelové PMS API", category: "Property Management (PMS)", protocol: "REST API", latency: "12 ms", type: "Synchronizace pokojů, hostů a virtuální platební brány" },
        { name: "Channel Manager & Rezervace", category: "Hotelové kanály", protocol: "XML / REST Connector", latency: "16 ms", type: "Přímé propojení recepce, úklidu a rezervačních balíčků" },
        { name: "Cloudový rezervační engine", category: "Hotelové systémy", protocol: "Webhooks Stream", latency: "14 ms", type: "Aktualizace obsazenosti a automatická fakturace pobytů" },
        { name: "Gastro POS & Pokladna", category: "Restaurace & Bar", protocol: "API Real-time", latency: "9 ms", type: "Přepis restauračních účtů přímo na hotelový pokoj hosta" },
        { name: "Skladový systém surovin", category: "Sklad surovin", protocol: "REST Cloud", latency: "13 ms", type: "Automatické vytěžování dodacích listů surovin z fotky" },
      ],
      securityNote: {
        cloudTitle: "PRIVÁTNÍ EU INFRASTRUKTURA (REZORTY)",
        cloudDesc: "Splňuje standardy PCI-DSS pro platební karty a striktní GDPR normy pro uchovávání dokladů hostů.",
        onpremTitle: "LOKÁLNÍ HOTELOVÁ BRÁNA (ON-PREMISE)",
        onpremDesc: "Možnost provozovat komunikačního agenta na interním serveru rezortu s lokální PMS databází.",
      },
    },
    ecommerce: {
      pillars: [
        {
          tag: "PILÍŘ 01 // ASISTIVNÍ AGENTI",
          title: "Automatizace vratek, reklamací & podpora",
          desc: "Počítačové vidění zkontroluje stav vráceného zboží z fotky, vygeneruje štítek pro dopravce a okamžitě informuje zákazníka bez práce skladu.",
          items: [
            "Vizuální kontrola poškození a výrobních pečetí z fotky",
            "Okamžité vystavení dobropisu a vrácení platby",
            "24/7 AI operátor pro dotazy ke stavu objednávek",
          ],
        },
        {
          tag: "PILÍŘ 02 // ZÁKLADNÍ KONEKTORY",
          title: "Přímé propojení e-shopu, skladu a účetnictví",
          desc: "Napojení na skladový systém WMS, dopravce (Zásilkovna, DPD) i platební brány. Zápisy probíhají automaticky bez prodlev a chyb.",
          items: [
            "Webhook synchronizace objednávek v milisekundách",
            "Předpověď vyprodání zásob a doporučení nákupu",
            "Automatické generování štítků a svozů dopravců",
          ],
        },
        {
          tag: "PILÍŘ 03 // BEZPEČNOST & SVRCHOVANOST",
          title: "Škálovatelnost pro Black Friday & nápory",
          desc: "Infrastruktura dimenzovaná na tisíce transakcí za minutu bez pádu. Vaše klientská databáze a nákupní historie zůstávají v bezpečí v privátním cloudu.",
          items: [
            "Garantovaná propustnost i při 10× zvýšení provozu",
            "Dedikované servery ve Frankfurtu (ISO 27001)",
            "Zero data retention — data neopouští váš e-shop",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "RETURN_SUBMIT", color: "#38bdf8", text: "Zákazník nahrál vratku k objednávce #2026-7849", saved: "0.2s" },
        { id: "2", time: "14:32:02", tag: "VISION_PASS", color: "#34d399", text: "AI vize potvrdila neporušený originální obal z fotky", saved: "+18 min" },
        { id: "3", time: "14:32:03", tag: "REFUND_SYNC", color: "#a78bfa", text: "Dobropis vystaven a zapsán do účetního ERP", saved: "+15 min" },
        { id: "4", time: "14:32:05", tag: "LABEL_ISSUED", color: "#fbbf24", text: "Kód pro Zásilkovnu odeslán zákazníkovi v SMS zprávě", saved: "Hotovo" },
      ],
      connectors: [
        { name: "E-Commerce platforma", category: "E-Commerce", protocol: "Webhook API", latency: "8 ms", type: "Synchronizace objednávek, stavů expedice a refundací" },
        { name: "Globální e-shop systém", category: "Multi-store", protocol: "GraphQL Admin API", latency: "14 ms", type: "Automatizace katalogu, tagování zákazníků a vratek" },
        { name: "Účetní & fakturační ERP", category: "Sklad & Účetnictví", protocol: "XML / API Bridge", latency: "22 ms", type: "Generování faktur, dobropisů a skladových příjemek" },
        { name: "Zásilkovna / Packeta", category: "Logistika & Doprava", protocol: "REST Logistics API", latency: "11 ms", type: "Okamžité vystavení podacího štítku pro vratku" },
        { name: "Comgate & Stripe", category: "Platební brány", protocol: "REST Webhook", latency: "7 ms", type: "Automatické vyplacení refundace po schválení vratky" },
      ],
      securityNote: {
        cloudTitle: "PRIVÁTNÍ EU INFRASTRUKTURA (E-COMMERCE)",
        cloudDesc: "Splňuje požadavky PSD2 pro platební transakce, zero data retention pro údaje o kartách.",
        onpremTitle: "ON-PREMISE SKLADOVÝ KONEKTOR",
        onpremDesc: "Lokální synchronizační můstek přímo ve vašem centrálním skladu napojený na interní WMS.",
      },
    },
    realestate: {
      pillars: [
        {
          tag: "PILÍŘ 01 // ASISTIVNÍ AGENTI",
          title: "Screening trhu nemovitostí & výpočet Net Yield",
          desc: "Agenti 24/7 sledují inzertní servery, dražby a insolvence. U každé nabídky okamžitě modelují výnosnost, rekonstrukční CAPEX a právní rizika.",
          items: [
            "Okamžitý výpočet čisté marže a výnosnosti Yield pod 3s",
            "Vytěžování technického stavu a vad z textu a fotek",
            "Automatická příprava investičního memoranda",
          ],
        },
        {
          tag: "PILÍŘ 02 // ZÁKLADNÍ KONEKTORY",
          title: "Napojení na Katastr (ČÚZK) & účetnictví",
          desc: "Automatické ověření listu vlastnictví (LV), zástavních práv a exekucí. Převedení koupené nemovitosti do správy stavby a evidence nájemníků.",
          items: [
            "Přímé dotazy do katastru nemovitostí a cenových map",
            "Sledování nákladů staveb z vyfocených účtenek a faktur",
            "Jeden komunikační kanál pro nájemníky (SMS, e-mail, WA)",
          ],
        },
        {
          tag: "PILÍŘ 03 // BEZPEČNOST & SVRCHOVANOST",
          title: "Institucionální bezpečnost & data pod NDA",
          desc: "Ceny vašich akvizic, investoři a nájemní smlouvy jsou chráněny silným šifrováním. Žádné sdílené veřejné databáze.",
          items: [
            "Oddělená databáze pro každého investičního partnera",
            "Role-based přístupy (účetní a stavbyvedoucí jen pro čtení)",
            "Auditní stopa všech kalkulací pro financující banky",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "LISTING_SCRAPED", color: "#38bdf8", text: "Byt 78 m² Praha 7 (insolvenční řízení) zachycen", saved: "0.3s" },
        { id: "2", time: "14:32:03", tag: "CADASTRE_OK", color: "#34d399", text: "ČÚZK ověřeno: LV 1849 bez zástav a právních vad", saved: "+35 min" },
        { id: "3", time: "14:32:04", tag: "YIELD_CALCULATED", color: "#a78bfa", text: "Kalkulace Net Yield 7.8 % p.a. (CAPEX rekonstrukce 1.48 mil.)", saved: "+40 min" },
        { id: "4", time: "14:32:06", tag: "DEAL_DISPATCHED", color: "#fbbf24", text: "Investiční teaser odeslán partnerům fondu", saved: "Hotovo" },
      ],
      connectors: [
        { name: "ČÚZK Katastr nemovitostí", category: "Státní správa & Mapy", protocol: "WFS / REST API", latency: "14 ms", type: "Ověření listů vlastnictví (LV), parcel a věcných břemen" },
        { name: "CenovéMapy.cz & Reality", category: "Realitní data", protocol: "Aggregator API", latency: "19 ms", type: "Srovnávací analýza realizovaných prodejních cen v mikro-lokalitě" },
        { name: "Stavební ERP & Rozpočty", category: "Projektové řízení", protocol: "SQL ERP Bridge", latency: "16 ms", type: "Evidence rozpočtů staveb, subdodavatelů a zádržného" },
        { name: "StavebníDeník.cz", category: "Evidence staveb", protocol: "REST Cloud", latency: "11 ms", type: "Vytěžování fotodokumentace a denních zápisů ze staveb" },
        { name: "Bankovní API (Fio / ČSOB)", category: "Financování", protocol: "Open Banking PSD2", latency: "8 ms", type: "Automatické párování nájmů a úvěrového čerpání" },
      ],
      securityNote: {
        cloudTitle: "INSTITUCIONÁLNÍ INVESTIČNÍ CLOUD",
        cloudDesc: "Přísná izolace investičních memorand, nájemních smluv a finančních modelů pod podepsaným NDA.",
        onpremTitle: "ON-PREMISE PRO INVESTIČNÍ FONDY",
        onpremDesc: "Lokální nasazení pro developerské a private-equity skupiny s vlastní serverovou infrastrukturou.",
      },
    },
  },
  en: {
    mfg: {
      pillars: [
        {
          tag: "PILLAR 01 // ASSISTIVE AGENTS",
          title: "CAD Drawing Parsing & Machining Costing",
          desc: "Agents autonomously extract dimensions, tolerances (Ra, ISO), and materials from 2D PDFs and 3D CAD files. They compute cutting time and margin without manual effort.",
          items: [
            "Parsing drawings in PDF, DWG, and STEP 3D",
            "Pre-calculation of CNC machining time and raw stock",
            "Validation of tolerances and surface roughness to ISO",
          ],
        },
        {
          tag: "PILLAR 02 // CORE CONNECTORS",
          title: "Direct Bridge into Enterprise ERP",
          desc: "BOM lines and manufacturing operations write directly into your existing ERP. Zero data migration and zero workflow disruption for mechanical engineers.",
          items: [
            "Autonomous job creation and BOM line entry",
            "Two-way inventory and raw stock synchronization",
            "Automatic generation of steel purchasing requisitions",
          ],
        },
        {
          tag: "PILLAR 03 // SECURITY & SOVEREIGNTY",
          title: "Industrial Security & On-Premise HW",
          desc: "Your blueprints and manufacturing proprietary methods never leave your premises. Run AI models completely isolated on your own on-prem hardware.",
          items: [
            "Air-gapped operation without internet connectivity",
            "Local model execution on your dedicated hardware",
            "100% protection of proprietary trade secrets & IP",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "INCOMING_RFQ", color: "#38bdf8", text: "Drawing H-204_revC.pdf ingested from client email", saved: "0.2s" },
        { id: "2", time: "14:32:03", tag: "TOLERANCE_OK", color: "#34d399", text: "All dimensions (⌀140 mm ±0.05) verified ISO 2768-m", saved: "+25 min" },
        { id: "3", time: "14:32:04", tag: "ERP_SYNC", color: "#a78bfa", text: "BOM recorded into job #2026-0849 in your ERP", saved: "+20 min" },
        { id: "4", time: "14:32:06", tag: "QUOTE_SENT", color: "#fbbf24", text: "Automated quote dispatched with 38% pre-verified margin", saved: "Done" },
      ],
      connectors: [
        { name: "Enterprise ERP (REST API)", category: "ERP & Manufacturing", protocol: "REST API / SQL View", latency: "11 ms", type: "Two-way synchronization of work orders and BOM lines" },
        { name: "Inventory & Material Ledger", category: "Enterprise ERP", protocol: "OData / Webhooks", latency: "18 ms", type: "Warehouse stock lookup and material card updates" },
        { name: "Production Dispatch & CNC", category: "Industrial ERP", protocol: "Direct DB / API", latency: "15 ms", type: "Machine capacity scheduling and operation routing" },
        { name: "SolidWorks PDM", category: "CAD Repository", protocol: "Vault API", latency: "9 ms", type: "Automated 3D model geometry and revision extraction" },
        { name: "Autodesk Vault", category: "Engineering CAD", protocol: "Job Processor API", latency: "14 ms", type: "Assembly metadata extraction and BOM exports" },
      ],
      securityNote: {
        cloudTitle: "PRIVATE EU INFRASTRUCTURE (MANUFACTURING)",
        cloudDesc: "Frankfurt datacenter (ISO 27001), 100% GDPR, dedicated network with mTLS CAD encryption.",
        onpremTitle: "AIR-GAPPED ON-PREMISE (CNC FACTORY)",
        onpremDesc: "Models and drawing binaries run strictly on your on-premise hardware without internet access.",
      },
    },
    hospitality: {
      pillars: [
        {
          tag: "PILLAR 01 // ASSISTIVE AGENTS",
          title: "24/7 Multilingual Concierge & Digital Check-in",
          desc: "The agent talks to guests in 15 languages over WhatsApp, email, and Booking.com. It autonomously processes spa bookings, dietary queries, and keyless check-in.",
          items: [
            "Instant multilingual guest inquiries resolution",
            "Digital contactless check-in with door PIN generation",
            "Autonomous upselling of dining, spa, and experiences",
          ],
        },
        {
          tag: "PILLAR 02 // CORE CONNECTORS",
          title: "Native Integration with Hotel PMS & Front Desk",
          desc: "Zero manual OTA re-typing. The system synchronizes room availability, dynamic rates, and card transactions across booking channels in real time.",
          items: [
            "Native bi-directional link to your existing hotel PMS",
            "Payment reconciliation and zero overbooking guarantee",
            "OCR extraction of restaurant delivery receipts from photos",
          ],
        },
        {
          tag: "PILLAR 03 // SECURITY & SOVEREIGNTY",
          title: "GDPR Guest Privacy & PCI-DSS Compliance",
          desc: "Guest personal profiles and payment methods are safeguarded by strict encryption with full audit logs for every operational query.",
          items: [
            "End-to-end encryption of cardholder and guest PII",
            "Full GDPR compliance and secure document storage",
            "Continuous availability for guests during overnight check-in flows",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "WHATSAPP_GUEST", color: "#38bdf8", text: "Inquiry from Spanish guest regarding spa booking and gluten-free dining", saved: "0.1s" },
        { id: "2", time: "14:32:02", tag: "NLP_ROUTED", color: "#34d399", text: "Query translated and answered with zero front desk delay", saved: "+10 min" },
        { id: "3", time: "14:32:04", tag: "PMS_SYNC", color: "#a78bfa", text: "Suite #302 secured in PMS with digital door PIN assigned", saved: "+15 min" },
        { id: "4", time: "14:32:05", tag: "CHECKIN_SENT", color: "#fbbf24", text: "Digital key check-in voucher delivered to guest via WhatsApp", saved: "Done" },
      ],
      connectors: [
        { name: "Hotel PMS API", category: "Property Management (PMS)", protocol: "REST API v2", latency: "12 ms", type: "Syncs rooms, guests, and tokenized payment terminals" },
        { name: "Channel Manager & Rates", category: "Hotel PMS", protocol: "XML / REST Connector", latency: "16 ms", type: "Connects reception, housekeeping, and dynamic rate packages" },
        { name: "Cloud Booking Engine", category: "Cloud PMS", protocol: "Webhooks Stream", latency: "14 ms", type: "Live room status updates and automated invoicing" },
        { name: "Dining POS & Bar System", category: "Dining & Bar", protocol: "API Real-time", latency: "9 ms", type: "Posts dining tabs directly to guest hotel folio" },
        { name: "Kitchen Inventory & OCR", category: "Inventory & POS", protocol: "REST Cloud", latency: "13 ms", type: "Extracts handwritten delivery notes from smartphone photos" },
      ],
      securityNote: {
        cloudTitle: "PRIVATE EU CLOUD (HOSPITALITY)",
        cloudDesc: "Meets PCI-DSS standards for card processing and strict GDPR retention rules for guest IDs.",
        onpremTitle: "LOCAL RESORT GATEWAY (ON-PREMISE)",
        onpremDesc: "Option to run concierge engines locally on internal resort servers linked to on-premise PMS.",
      },
    },
    ecommerce: {
      pillars: [
        {
          tag: "PILLAR 01 // ASSISTIVE AGENTS",
          title: "Automated Returns, Warranty & 24/7 Support",
          desc: "Computer vision verifies product and packaging condition from customer photos, prints return carrier shipping labels, and triggers instant refunds.",
          items: [
            "Visual inspection of package seal integrity from photos",
            "Instant credit note creation and payment gateway refund",
            "24/7 AI agent resolving order status and tracking tickets",
          ],
        },
        {
          tag: "PILLAR 02 // CORE CONNECTORS",
          title: "Direct Connectors to E-Commerce, WMS & ERP",
          desc: "Seamless bridge to warehouse WMS, shipping couriers (DHL, Packeta), and payment gateways. Updates execute in milliseconds with zero errors.",
          items: [
            "Millisecond webhook sync for new orders and inventory",
            "Stock depletion forecasting and purchase recommendations",
            "Automated courier label generation and pickup scheduling",
          ],
        },
        {
          tag: "PILLAR 03 // SECURITY & SOVEREIGNTY",
          title: "High-Throughput Scalability for Peak Seasons",
          desc: "Engineered to withstand Black Friday order spikes without downtime. Customer purchase history stays strictly sovereign in private cloud storage.",
          items: [
            "Guaranteed throughput even during 10× traffic surges",
            "Dedicated Frankfurt instances with ISO 27001 compliance",
            "Zero data retention — customer data stays inside your shop",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "RETURN_SUBMIT", color: "#38bdf8", text: "Customer initiated return for order #2026-7849", saved: "0.2s" },
        { id: "2", time: "14:32:02", tag: "VISION_PASS", color: "#34d399", text: "Computer vision confirmed undamaged original seal from photo", saved: "+18 min" },
        { id: "3", time: "14:32:03", tag: "REFUND_SYNC", color: "#a78bfa", text: "Credit note generated and synced into accounting ERP", saved: "+15 min" },
        { id: "4", time: "14:32:05", tag: "LABEL_ISSUED", color: "#fbbf24", text: "Packeta return barcode delivered to customer via SMS", saved: "Done" },
      ],
      connectors: [
        { name: "E-Commerce Platform", category: "E-Commerce", protocol: "Webhook API", latency: "8 ms", type: "Syncs order status, fulfillment, and automated refunds" },
        { name: "Global Store Architecture", category: "Multi-store", protocol: "GraphQL Admin API", latency: "14 ms", type: "Automates inventory, customer tagging, and return flows" },
        { name: "Accounting & Warehouse ERP", category: "Warehouse & Accounting", protocol: "XML / API Bridge", latency: "22 ms", type: "Issues invoices, credit notes, and warehouse receipts" },
        { name: "Zásilkovna / Packeta", category: "Logistics Carrier", protocol: "REST Logistics API", latency: "11 ms", type: "Instant return drop-off label and tracking generation" },
        { name: "Comgate & Stripe", category: "Payment Gateways", protocol: "REST Webhook", latency: "7 ms", type: "Autonomous refund trigger upon verified return intake" },
      ],
      securityNote: {
        cloudTitle: "PRIVATE EU INFRASTRUCTURE (E-COMMERCE)",
        cloudDesc: "Complies with PSD2 for payment workflows, zero data retention for checkout card details.",
        onpremTitle: "ON-PREMISE WAREHOUSE CONNECTOR",
        onpremDesc: "Local synchronization node located directly in your central distribution warehouse.",
      },
    },
    realestate: {
      pillars: [
        {
          tag: "PILLAR 01 // ASSISTIVE AGENTS",
          title: "Real Estate Market Screening & Net Yield",
          desc: "Agents monitor listings, land registries, and auctions 24/7. For every target property, they model net margin, renovation CAPEX, and legal risks under 3 seconds.",
          items: [
            "Instant Net Yield and margin modeling under 3 seconds",
            "Property defect and condition extraction from descriptions and photos",
            "Automated generation of investment committee memos",
          ],
        },
        {
          tag: "PILLAR 02 // CORE CONNECTORS",
          title: "Integration with Land Registry (ČÚZK) & ERP",
          desc: "Automated verification of title deeds (LV), liens, easements, and cadastral maps. Seamless handoff from acquisition to construction and tenant management.",
          items: [
            "Direct queries to cadastre databases and price maps",
            "Construction cost tracking from receipt & invoice photos",
            "Unified tenant communication channel (SMS, email, WhatsApp)",
          ],
        },
        {
          tag: "PILLAR 03 // SECURITY & SOVEREIGNTY",
          title: "Institutional Security & Strict NDA Data",
          desc: "Acquisition purchase prices, investor identities, and lease contracts are protected by strong encryption and strict NDA isolation. Zero shared multi-tenant public databases.",
          items: [
            "Isolated database instances for each investment entity",
            "Role-based permissions (read-only for accountants and site managers)",
            "Comprehensive audit trail for bank financing underwriting",
          ],
        },
      ],
      events: [
        { id: "1", time: "14:32:01", tag: "LISTING_SCRAPED", color: "#38bdf8", text: "78 sqm apartment Prague 7 (insolvency auction) detected", saved: "0.3s" },
        { id: "2", time: "14:32:03", tag: "CADASTRE_OK", color: "#34d399", text: "ČÚZK verified: Title Deed 1849 free of liens & encumbrances", saved: "+35 min" },
        { id: "3", time: "14:32:04", tag: "YIELD_CALCULATED", color: "#a78bfa", text: "Net Yield modeled at 7.8% p.a. (Renovation CAPEX €62k)", saved: "+40 min" },
        { id: "4", time: "14:32:06", tag: "DEAL_DISPATCHED", color: "#fbbf24", text: "Executive deal memo dispatched to investment committee", saved: "Done" },
      ],
      connectors: [
        { name: "ČÚZK Land Registry", category: "Cadastre & Maps", protocol: "WFS / REST API", latency: "14 ms", type: "Verifies title deeds, parcel borders, and easements" },
        { name: "PriceMaps & Portals", category: "Market Intelligence", protocol: "Aggregator API", latency: "19 ms", type: "Micro-market comps and transaction pricing benchmarks" },
        { name: "Construction ERP", category: "Project Management", protocol: "SQL ERP Bridge", latency: "16 ms", type: "Tracks site job budgets, subcontractors, and holdbacks" },
        { name: "SiteLog Cloud", category: "Job Site Records", protocol: "REST Cloud", latency: "11 ms", type: "Extracts site logs and photo progress documentation" },
        { name: "Open Banking APIs", category: "Financing & Escrow", protocol: "PSD2 Open Banking", latency: "8 ms", type: "Automated rent reconciliation and loan drawdown tracking" },
      ],
      securityNote: {
        cloudTitle: "INSTITUTIONAL INVESTMENT CLOUD",
        cloudDesc: "Strict isolation of investment memos, lease contracts, and financial models under signed NDA.",
        onpremTitle: "ON-PREMISE FOR PRIVATE EQUITY",
        onpremDesc: "Local deployment tailored for private equity and development groups with internal server infrastructure.",
      },
    },
  },
};

export default function Services({ t, lang = "cs" }: { t: ReturnType<typeof getDictionary>; lang?: Lang }) {
  const isCs = lang === "cs";

  // Active industry vertical shared across WorkflowEngine and the 3 Bento cards
  const [activeVertical, setActiveVertical] = useState<WorkflowVertical>("mfg");

  // Data corresponding to the selected vertical
  const currentVerticalData = VERTICAL_DATA[lang][activeVertical];

  // State for Card 1 (Live telemetry stream)
  const [events, setEvents] = useState<LiveEvent[]>(currentVerticalData.events);
  const [isLiveRunning, setIsLiveRunning] = useState(true);

  // State for Card 2 (System connectors)
  const [activeConnectorIndex, setActiveConnectorIndex] = useState(0);

  // State for Card 3 (Security deployment toggle: cloud vs on-prem)
  const [deployMode, setDeployMode] = useState<"cloud" | "onprem">("cloud");

  // Periodic ticker for live telemetry simulation
  useEffect(() => {
    if (!isLiveRunning) return;

    const interval = setInterval(() => {
      setEvents((prev) => {
        const nextTime = new Date().toLocaleTimeString("cs-CZ", { hour12: false });
        const nextId = String(Date.now());
        const pool = currentVerticalData.events;
        const randomItem = pool[Math.floor(Math.random() * pool.length)];

        const newEvent: LiveEvent = {
          id: nextId,
          time: nextTime,
          tag: randomItem.tag,
          color: randomItem.color,
          text: randomItem.text,
          saved: randomItem.saved,
        };
        return [newEvent, ...prev.slice(0, 3)];
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [isLiveRunning, currentVerticalData]);

  const activeConnector = currentVerticalData.connectors[activeConnectorIndex] || currentVerticalData.connectors[0];
  const pillars = currentVerticalData.pillars;

  return (
    <section
      id="services"
      data-parity="services"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(28px,4vw,44px) clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        position: "relative",
      }}
    >
      {/* Section Header */}
      <div style={{ maxWidth: 780, marginBottom: 20 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
            color: accent,
            letterSpacing: ".08em",
            marginBottom: 10,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
          {t.servicesEyebrow}
        </div>
        <h2
          style={{
            fontFamily: "'Geist', -apple-system, sans-serif",
            fontSize: "clamp(22px,2.6vw,30px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            margin: "0 0 10px",
            lineHeight: 1.25,
            color: "#fafafa",
          }}
        >
          {t.servicesTitle}
        </h2>
        <p
          style={{
            fontFamily: "'Geist', sans-serif",
            color: "#a1a1aa",
            fontSize: 14,
            margin: 0,
            lineHeight: 1.55,
          }}
        >
          {t.servicesSub}
        </p>
      </div>

      {/* 01 // Interactive Workflow Automation Canvas (Attio-style Engine) */}
      <WorkflowEngine
        lang={lang}
        activeVertical={activeVertical}
        onVerticalChange={(v) => {
          // Switching vertical resets the live stream and connector to that vertical's data
          setActiveVertical(v);
          setEvents(VERTICAL_DATA[lang][v].events);
          setActiveConnectorIndex(0);
        }}
      />

      {/* 02 // Living Bento Grid (3 Dynamic Living Product Cards Tailored to the Selected Industry) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
          gap: 20,
        }}
      >
        {/* Living Bento 1: Asistivní agent & Live Audit Telemetry Stream */}
        <SpotlightCard
          style={{
            padding: "22px 20px",
            background: "linear-gradient(180deg, rgba(20,20,24,0.7) 0%, rgba(10,10,12,0.98) 100%)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: 18,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase" }}>
                {pillars[0].tag}
              </div>
              <button
                type="button"
                onClick={() => setIsLiveRunning(!isLiveRunning)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "3px 8px",
                  borderRadius: 4,
                  border: isLiveRunning ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.12)",
                  background: isLiveRunning ? "rgba(52,211,153,0.1)" : "rgba(255,255,255,0.03)",
                  color: isLiveRunning ? accent : "#71717a",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10,
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: isLiveRunning ? accent : "#71717a",
                    boxShadow: isLiveRunning ? `0 0 6px ${accent}` : "none",
                  }}
                />
                {isLiveRunning ? "LIVE STREAM" : "PAUSED"}
              </button>
            </div>

            <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 12px", color: "#fafafa" }}>
              {pillars[0].title}
            </h3>
            <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.55, margin: "0 0 20px" }}>
              {pillars[0].desc}
            </p>

            {/* Interactive Live Stream Terminal */}
            <div
              style={{
                background: "#050507",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 6,
                padding: "12px",
                marginBottom: 20,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {events.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "55px auto 55px",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10.5,
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    paddingBottom: 6,
                  }}
                >
                  <span style={{ color: "#71717a" }}>{ev.time}</span>
                  <span style={{ color: "#e4e4e7", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <span style={{ color: ev.color, marginRight: 6 }}>[{ev.tag}]</span>
                    {ev.text}
                  </span>
                  <span style={{ color: accent, textAlign: "right" }}>{ev.saved}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
            {pillars[0].items.map((it) => (
              <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8" }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Living Bento 2: Univerzální systémový můstek (API & DB Connectors) */}
        <SpotlightCard
          style={{
            padding: "22px 20px",
            background: "linear-gradient(180deg, rgba(20,20,24,0.7) 0%, rgba(10,10,12,0.98) 100%)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: 18,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 20 }}>
              {pillars[1].tag}
            </div>

            <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 12px", color: "#fafafa" }}>
              {pillars[1].title}
            </h3>
            <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.55, margin: "0 0 20px" }}>
              {pillars[1].desc}
            </p>

            {/* Clickable System Connectors specific to this vertical */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
              {currentVerticalData.connectors.map((conn, idx) => {
                const isActive = activeConnectorIndex === idx;
                return (
                  <button
                    key={conn.name}
                    type="button"
                    onClick={() => setActiveConnectorIndex(idx)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 9999,
                      border: isActive ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.1)",
                      background: isActive ? "rgba(52,211,153,0.12)" : "rgba(0,0,0,0.4)",
                      color: isActive ? "#fafafa" : "#a1a1aa",
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      cursor: "pointer",
                      transition: "all .15s ease",
                    }}
                  >
                    {conn.name}
                  </button>
                );
              })}
            </div>

            {/* Live Connector Specs Box */}
            <div
              style={{
                background: "rgba(6, 6, 8, 0.7)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: "16px 18px",
                marginBottom: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa", fontWeight: 600 }}>
                  {activeConnector.name}
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>
                  {activeConnector.latency}
                </span>
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 6 }}>
                Protokol: {activeConnector.protocol} · {activeConnector.category}
              </div>
              <div style={{ fontSize: 12, color: "#d4d4d8", lineHeight: 1.45 }}>
                {activeConnector.type}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
            {pillars[1].items.map((it) => (
              <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8" }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Living Bento 3: Svrchovaná bezpečnost & On-Premise Shield */}
        <SpotlightCard
          style={{
            padding: "22px 20px",
            background: "linear-gradient(180deg, rgba(20,20,24,0.7) 0%, rgba(10,10,12,0.98) 100%)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: 18,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase" }}>
                {pillars[2].tag}
              </div>

              {/* Interactive Cloud vs On-Prem Switch */}
              <div style={{ display: "flex", background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 9999, padding: 3 }}>
                <button
                  type="button"
                  onClick={() => setDeployMode("cloud")}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 9999,
                    border: "none",
                    background: deployMode === "cloud" ? accent : "transparent",
                    color: deployMode === "cloud" ? "#04140d" : "#71717a",
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                >
                  EU CLOUD
                </button>
                <button
                  type="button"
                  onClick={() => setDeployMode("onprem")}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 9999,
                    border: "none",
                    background: deployMode === "onprem" ? accent : "transparent",
                    color: deployMode === "onprem" ? "#04140d" : "#71717a",
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                >
                  ON-PREM
                </button>
              </div>
            </div>

            <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 12px", color: "#fafafa" }}>
              {pillars[2].title}
            </h3>
            <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.55, margin: "0 0 20px" }}>
              {pillars[2].desc}
            </p>

            {/* Architecture Shield Spec Box tailored to the vertical */}
            <div
              style={{
                background: "rgba(6, 6, 8, 0.7)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: "16px 18px",
                marginBottom: 20,
              }}
            >
              {deployMode === "cloud" ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa", fontWeight: 600 }}>
                      {currentVerticalData.securityNote.cloudTitle}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>
                    {currentVerticalData.securityNote.cloudDesc}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#38bdf8", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa", fontWeight: 600 }}>
                      {currentVerticalData.securityNote.onpremTitle}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>
                    {currentVerticalData.securityNote.onpremDesc}
                  </div>
                </>
              )}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
            {pillars[2].items.map((it) => (
              <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8" }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
