"use client";

import { useState, useEffect } from "react";
import type { Lang } from "@/lib/i18n";

const accent = "#34d399";

export type WorkflowVertical = "mfg" | "hospitality" | "ecommerce" | "realestate";

interface NodeData {
  step: string;
  badge: string;
  title: string;
  desc: string;
  payloadKey: string;
  payloadValue: string;
  status: string;
  metric: string;
}

interface VerticalWorkflow {
  key: WorkflowVertical;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  nodes: [NodeData, NodeData, NodeData, NodeData];
  telemetry: {
    latency: string;
    throughput: string;
    accuracy: string;
  };
}

const WORKFLOWS: Record<Lang, Record<WorkflowVertical, VerticalWorkflow>> = {
  cs: {
    mfg: {
      key: "mfg",
      tabLabel: "Strojírenství (CAD → BOM)",
      badge: "VÝROBNÍ OPERACE // STROJÍRENSTVÍ",
      title: "Od příchozího CAD výkresu k naskladněnému kusovníku v ERP za 4 sekundy.",
      subtitle: "Žádné ruční přepisování tolerancí, měření kót z PDF ani počítání strojního času na kalkulačce.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "INCOMING_STREAM",
          title: "Příjem poptávky",
          desc: "Automatický záchyt výkresu z e-mailu či zákaznického portálu.",
          payloadKey: "source_file",
          payloadValue: "H-204_revC.pdf (2D DWG / STEP 3D)",
          status: "PŘIJATO · 14 dílů",
          metric: "0.2s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "VISION_AGENT",
          title: "Laser OCR & Kóty",
          desc: "Extrakce tolerancí, jakosti povrchu Ra a materiálové specifikace.",
          payloadKey: "tolerances",
          payloadValue: "⌀140 mm ±0.05 · Ra 0.8 · Ocel 1.4301",
          status: "OVĚŘENO DLE ISO 2768-m",
          metric: "1.2s",
        },
        {
          step: "03 // LOGIC",
          badge: "MARGIN_SOLVER",
          title: "Kalkulace & Marže",
          desc: "Výpočet strojního času na 5osé fréze a srovnání s historií zakázek.",
          payloadKey: "cost_model",
          payloadValue: "Čas: 18 min · Polotovar: 140 Kč · Marže: 38 %",
          status: "OPTIMALIZOVÁNO",
          metric: "0.8s",
        },
        {
          step: "04 // ACTION",
          badge: "ERP_DISPATCH",
          title: "Zápis do Heliosu",
          desc: "Vytvoření kusovníku BOM, naskladnění operací a odeslání nabídky.",
          payloadKey: "target_erp",
          payloadValue: "Helios iNuvio (Zakázka #2026-0849)",
          status: "DISPEČINK DOKONČEN",
          metric: "0.4s",
        },
      ],
      telemetry: {
        latency: "2.6s celkový čas",
        throughput: "Až 120 výkresů / hod",
        accuracy: "99.8 % spolehlivost kót",
      },
    },
    hospitality: {
      key: "hospitality",
      tabLabel: "Hotelnictví (Host → PMS)",
      badge: "REZORTNÍ OPERACE // GUEST CONCIERGE",
      title: "Od dotazu hosta v e-mailu k online check-inu a zápisu do PMS bez recepce.",
      subtitle: "24/7 vícejazyčná komunikace s hosty napojená přímo do rezervačního systému Mews či Previo.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "INBOX_STREAM",
          title: "Poptávka hosta",
          desc: "E-mail, WhatsApp nebo zpráva z Booking.com ve španělštině.",
          payloadKey: "channel",
          payloadValue: "WhatsApp (+34 612 849 201)",
          status: "PŘIJATO · Španělština",
          metric: "0.1s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "NLP_AGENT",
          title: "Záměr & Preference",
          desc: "Identifikace termínu, bezlepkové stravy a rezervace wellness.",
          payloadKey: "intent",
          payloadValue: "Rezervace 14.–18. 11. · 2 dospělí · Wellness",
          status: "PARSOVÁNO 100 %",
          metric: "0.9s",
        },
        {
          step: "03 // LOGIC",
          badge: "PMS_LOOKUP",
          title: "Ověření v Mews",
          desc: "Vyhledání volného pokoje Suite Deluxe s dynamickou cenou.",
          payloadKey: "pms_availability",
          payloadValue: "Suite #302 volný · Cena: 4 200 Kč/noc",
          status: "KAPACITA ZAJIŠTĚNA",
          metric: "0.5s",
        },
        {
          step: "04 // ACTION",
          badge: "GUEST_REPLY",
          title: "Odeslání & Check-in",
          desc: "Odeslání odpovědi ve španělštině s odkazem na bezkontaktní check-in.",
          payloadKey: "dispatched",
          payloadValue: "WhatsApp + e-mailová potvrzenka s QR kódem",
          status: "NOTIFIKOVÁNO",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "1.8s celkový čas",
        throughput: "24/7 bez lidského zásahu",
        accuracy: "98.9 % spokojenost hostů",
      },
    },
    ecommerce: {
      key: "ecommerce",
      tabLabel: "E-commerce (Vratky → Sklad)",
      badge: "LOGISTICKÉ OPERACE // VRATKY & SKLAD",
      title: "Od vyplnění vratkového formuláře k expedici nového kusu a refundaci.",
      subtitle: "Automatická vizuální kontrola poškození z fotky, generování štítku a zápis do Shoptetu.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "RETURN_INIT",
          title: "Ohlášení vratky",
          desc: "Zákazník nahrál číslo objednávky a 2 fotografie poškozeného obalu.",
          payloadKey: "order_id",
          payloadValue: "Objednávka #2026-7849 (Hodnota 3 490 Kč)",
          status: "PŘIJATO · 2 fotografie",
          metric: "0.2s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "IMAGE_VALIDATOR",
          title: "AI Kontrola stavu",
          desc: "Počítačové vidění ověřilo neporušenou originální pečeť produktu.",
          payloadKey: "inspection",
          payloadValue: "Pečeť: INTAC · Sériové číslo: SN-849182",
          status: "REKLAMACE SCHVÁLENA",
          metric: "1.1s",
        },
        {
          step: "03 // LOGIC",
          badge: "CARRIER_ROUTING",
          title: "Svoz & Štítek",
          desc: "Automatický výběr nejlevnějšího svozu (Zásilkovna / PPL).",
          payloadKey: "carrier_label",
          payloadValue: "Zásilkovna Z-Point · Kód štítku: Z-491-882",
          status: "ŠTÍTEK VYGENEROVÁN",
          metric: "0.4s",
        },
        {
          step: "04 // ACTION",
          badge: "SHOPTET_SYNC",
          title: "Účetnictví & Refund",
          desc: "Vystavení dobropisu v Pohodě a vrácení platby přes platební bránu.",
          payloadKey: "pohoda_credit",
          payloadValue: "Dobropis #DB-2026-0849 vystaven",
          status: "SYNCHRONIZOVÁNO",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "2.0s celkový čas",
        throughput: "Až 300 vratek / hod",
        accuracy: "99.4 % shoda kontroly",
      },
    },
    realestate: {
      key: "realestate",
      tabLabel: "Development (Akce → Yield)",
      badge: "INVESTIČNÍ DEVELOPMENT // YIELD ENGINE",
      title: "Od nového inzerátu k modelaci čisté výnosnosti a odhadu stavebních nákladů.",
      subtitle: "Automatický screening trhu nemovitostí, katastrální ověření a kalkulace marže pod 3 sekundy.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "LISTING_SCRAPER",
          title: "Monitoring trhu",
          desc: "Nový byt k rekonstrukci na realitním portálu / insolvenční aukci.",
          payloadKey: "property_url",
          payloadValue: "Praha 7, 78 m², cihla, původní stav",
          status: "ZACHYCENO V REÁLNÉM ČASE",
          metric: "0.3s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "GEO_ANALYTICS",
          title: "Katastr & ČÚZK",
          desc: "Automatické ověření listu vlastnictví (LV), věcných břemen a parcel.",
          payloadKey: "cadastre_check",
          payloadValue: "LV 1849 · Žádné zástavy · Vlastnictví 1/1",
          status: "PRÁVNĚ ČISTÉ",
          metric: "1.4s",
        },
        {
          step: "03 // LOGIC",
          badge: "CAPEX_ESTIMATOR",
          title: "Náklady stavby",
          desc: "Odhad nákladů rekonstrukce z fotek (stoupačky, elektřina, okna).",
          payloadKey: "capex_model",
          payloadValue: "Stavební CAPEX: 1.48 mil. Kč (19 000 Kč/m²)",
          status: "SPOČÍTÁNO ZE 14 ZAKÁZEK",
          metric: "0.7s",
        },
        {
          step: "04 // ACTION",
          badge: "DEAL_DISPATCH",
          title: "Investiční teaser",
          desc: "Zápis do interní pipeline s čistým výnosem (Net Yield) 7.8 % p.a.",
          payloadKey: "deal_pipeline",
          payloadValue: "Doporučení: KOUPIT (Marže projektu 24 %)",
          status: "NOTIFIKACE INVESTORŮM",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "2.7s celkový čas",
        throughput: "Kontinuální monitoring 24/7",
        accuracy: "96.4 % odhad nákladů",
      },
    },
  },
  en: {
    mfg: {
      key: "mfg",
      tabLabel: "Machining (CAD → BOM)",
      badge: "PRODUCTION OPERATIONS // MANUFACTURING",
      title: "From incoming CAD drawing to an entered Bill of Materials in ERP in 4 seconds.",
      subtitle: "Zero manual tolerance transcription, PDF measuring, or spreadsheet calculator estimations.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "INCOMING_STREAM",
          title: "RFQ Ingestion",
          desc: "Autonomous drawing capture from client email or portal upload.",
          payloadKey: "source_file",
          payloadValue: "H-204_revC.pdf (2D DWG / STEP 3D)",
          status: "RECEIVED · 14 parts",
          metric: "0.2s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "VISION_AGENT",
          title: "Laser OCR & Geometry",
          desc: "Extracts geometric tolerances, surface roughness Ra, and material alloys.",
          payloadKey: "tolerances",
          payloadValue: "⌀140 mm ±0.05 · Ra 0.8 · Steel 1.4301",
          status: "VERIFIED ISO 2768-m",
          metric: "1.2s",
        },
        {
          step: "03 // LOGIC",
          badge: "MARGIN_SOLVER",
          title: "Costing & Margin",
          desc: "Calculates CNC cutting time and compares with historical jobs.",
          payloadKey: "cost_model",
          payloadValue: "Time: 18 min · Stock: $16.50 · Margin: 38%",
          status: "OPTIMIZED",
          metric: "0.8s",
        },
        {
          step: "04 // ACTION",
          badge: "ERP_DISPATCH",
          title: "Helios / SAP Entry",
          desc: "Generates ERP BOM lines, schedules operations, and formats the client quote.",
          payloadKey: "target_erp",
          payloadValue: "Helios iNuvio (Order #2026-0849)",
          status: "DISPATCH COMPLETE",
          metric: "0.4s",
        },
      ],
      telemetry: {
        latency: "2.6s end-to-end",
        throughput: "Up to 120 drawings / hour",
        accuracy: "99.8% dimension accuracy",
      },
    },
    hospitality: {
      key: "hospitality",
      tabLabel: "Hospitality (Guest → PMS)",
      badge: "RESORT OPERATIONS // GUEST CONCIERGE",
      title: "From multilingual guest query to online check-in and PMS sync in 2 seconds.",
      subtitle: "24/7 autonomous guest communications connected natively to Mews, Previo, or HotelTime.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "INBOX_STREAM",
          title: "Guest Inquiry",
          desc: "Email, WhatsApp, or Booking.com message in Spanish.",
          payloadKey: "channel",
          payloadValue: "WhatsApp (+34 612 849 201)",
          status: "RECEIVED · Spanish",
          metric: "0.1s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "NLP_AGENT",
          title: "Intent & Preferences",
          desc: "Identifies arrival dates, dietary requests, and wellness booking intent.",
          payloadKey: "intent",
          payloadValue: "Nov 14–18 · 2 Guests · Spa request",
          status: "100% PARSED",
          metric: "0.9s",
        },
        {
          step: "03 // LOGIC",
          badge: "PMS_LOOKUP",
          title: "Mews PMS Check",
          desc: "Locates available Suite Deluxe room with dynamic rate optimization.",
          payloadKey: "pms_availability",
          payloadValue: "Suite #302 available · €168 / night",
          status: "ROOM SECURED",
          metric: "0.5s",
        },
        {
          step: "04 // ACTION",
          badge: "GUEST_REPLY",
          title: "Reply & Check-in",
          desc: "Sends personalized reply in Spanish with direct digital key check-in link.",
          payloadKey: "dispatched",
          payloadValue: "WhatsApp + Email voucher with QR code",
          status: "GUEST NOTIFIED",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "1.8s end-to-end",
        throughput: "24/7 zero human wait time",
        accuracy: "98.9% guest satisfaction",
      },
    },
    ecommerce: {
      key: "ecommerce",
      tabLabel: "E-commerce (Returns → Warehouse)",
      badge: "LOGISTICS OPERATIONS // RETURNS & STOCK",
      title: "From return slip submission to warehouse receipt, carrier routing, and instant refund.",
      subtitle: "Autonomous vision inspection of package damage, carrier label dispatch, and ERP ledger sync.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "RETURN_INIT",
          title: "Return Initiated",
          desc: "Customer uploads order ID and 2 photos of shipping package.",
          payloadKey: "order_id",
          payloadValue: "Order #2026-7849 (Value €145)",
          status: "RECEIVED · 2 images",
          metric: "0.2s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "IMAGE_VALIDATOR",
          title: "AI Quality Inspection",
          desc: "Computer vision verifies factory security seal and serial number.",
          payloadKey: "inspection",
          payloadValue: "Seal: INTACT · S/N: SN-849182",
          status: "RETURN APPROVED",
          metric: "1.1s",
        },
        {
          step: "03 // LOGIC",
          badge: "CARRIER_ROUTING",
          title: "Carrier Label",
          desc: "Selects optimal return carrier and generates printable barcode.",
          payloadKey: "carrier_label",
          payloadValue: "DHL Express · Barcode: DHL-491-882",
          status: "LABEL DISPATCHED",
          metric: "0.4s",
        },
        {
          step: "04 // ACTION",
          badge: "SHOPTET_SYNC",
          title: "Accounting & Refund",
          desc: "Issues credit note in ERP and triggers instant payment gateway refund.",
          payloadKey: "pohoda_credit",
          payloadValue: "Credit note #CN-2026-0849 issued",
          status: "ERP LEDGER SYNCED",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "2.0s end-to-end",
        throughput: "Up to 300 returns / hour",
        accuracy: "99.4% inspection accuracy",
      },
    },
    realestate: {
      key: "realestate",
      tabLabel: "Development (Deals → Yield)",
      badge: "INVESTMENT DEVELOPMENT // YIELD ENGINE",
      title: "From newly published real estate listing to Net Yield modeling and CAPEX estimation.",
      subtitle: "Real-time portal monitoring, cadastre land registry checks, and margin underwriting under 3 seconds.",
      nodes: [
        {
          step: "01 // TRIGGER",
          badge: "LISTING_SCRAPER",
          title: "Market Monitoring",
          desc: "New fixer-upper listing detected in bankruptcy auction or market portal.",
          payloadKey: "property_url",
          payloadValue: "Prague 7, 78 sqm, Brick, Original state",
          status: "LIVE ACQUISITION FEED",
          metric: "0.3s",
        },
        {
          step: "02 // COGNITIVE",
          badge: "GEO_ANALYTICS",
          title: "Land Registry (ČÚZK)",
          desc: "Extracts property deed, encumbrances, easements, and cadastral maps.",
          payloadKey: "cadastre_check",
          payloadValue: "Deed 1849 · Zero liens · 100% clean",
          status: "TITLE VERIFIED",
          metric: "1.4s",
        },
        {
          step: "03 // LOGIC",
          badge: "CAPEX_ESTIMATOR",
          title: "Construction CAPEX",
          desc: "Models renovation cost from photos and building era benchmarks.",
          payloadKey: "capex_model",
          payloadValue: "CAPEX: €62,000 (€795 / sqm)",
          status: "ESTIMATED FROM 14 SITES",
          metric: "0.7s",
        },
        {
          step: "04 // ACTION",
          badge: "DEAL_DISPATCH",
          title: "Deal Underwriting",
          desc: "Logs into acquisition pipeline with 7.8% Net Yield and PDF executive memo.",
          payloadKey: "deal_pipeline",
          payloadValue: "Recommendation: ACQUIRE (24% Margin)",
          status: "DISPATCHED TO PARTNERS",
          metric: "0.3s",
        },
      ],
      telemetry: {
        latency: "2.7s end-to-end",
        throughput: "24/7 continuous market scan",
        accuracy: "96.4% cost accuracy",
      },
    },
  },
};

export default function WorkflowEngine({
  lang,
  activeVertical: propVertical,
  onVerticalChange,
}: {
  lang: Lang;
  activeVertical?: WorkflowVertical;
  onVerticalChange?: (v: WorkflowVertical) => void;
}) {
  const [internalVertical, setInternalVertical] = useState<WorkflowVertical>("mfg");
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto-advancing pipeline simulation
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % 4);
    }, 3400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeVertical = propVertical !== undefined ? propVertical : internalVertical;
  const isCs = lang === "cs";
  const current = WORKFLOWS[lang][activeVertical];
  const activeNode = current.nodes[activeNodeIndex];

  const handleVerticalSelect = (vKey: WorkflowVertical) => {
    if (onVerticalChange) {
      onVerticalChange(vKey);
    } else {
      setInternalVertical(vKey);
    }
    setActiveNodeIndex(0);
    setIsPlaying(true);
  };

  const handleNodeClick = (i: number) => {
    setActiveNodeIndex(i);
    setIsPlaying(false);
  };

  return (
    <div
      style={{
        marginBottom: 56,
        position: "relative",
        background: "radial-gradient(130% 130% at 50% 0%, rgba(20,20,28,0.7) 0%, #08080a 100%)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      }}
    >
      {/* Precision Attio Crosshairs in all 4 corners */}
      <span className="attio-crosshair tl">+</span>
      <span className="attio-crosshair tr">+</span>
      <span className="attio-crosshair bl">+</span>
      <span className="attio-crosshair br">+</span>

      {/* Top Header & Vertical Switcher Bar */}
      <div
        style={{
          padding: "16px clamp(16px,3vw,28px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(10,10,12,0.8)",
          backdropFilter: "blur(12px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              letterSpacing: ".08em",
              color: accent,
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            SYS_FLOW // AUTOMATION_ENGINE
          </div>

          {/* Interactive Simulation Toggle */}
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: isPlaying ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${isPlaying ? accent : "rgba(255,255,255,0.12)"}`,
              borderRadius: 4,
              padding: "4px 8px",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10,
              color: isPlaying ? "#fafafa" : "#a1a1aa",
              cursor: "pointer",
              transition: "all .15s ease",
            }}
          >
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: isPlaying ? accent : "#71717a", animation: isPlaying ? "pulseDot 1.6s infinite" : "none" }} />
            <span>{isPlaying ? (isCs ? "ŽIVÁ SIMULACE BĚŽÍ" : "SIMULATION RUNNING") : (isCs ? "POZASTAVENO" : "PAUSED")}</span>
          </button>
        </div>

        {/* 4 Industry Workflow Switchers */}
        <div className="hide-scrollbar" style={{ display: "flex", gap: 6, overflowX: "auto", WebkitOverflowScrolling: "touch", maxWidth: "100%", padding: "2px 0" }}>
          {(["mfg", "hospitality", "ecommerce", "realestate"] as WorkflowVertical[]).map((vKey) => {
            const isActive = activeVertical === vKey;
            return (
              <button
                key={vKey}
                type="button"
                onClick={() => handleVerticalSelect(vKey)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 4,
                  border: isActive ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.1)",
                  background: isActive ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                  color: isActive ? "#fafafa" : "#a1a1aa",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 500,
                  cursor: "pointer",
                  transition: "all .15s ease",
                }}
              >
                {WORKFLOWS[lang][vKey].tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Explainer within the Engine */}
      <div style={{ padding: "24px clamp(16px,3vw,32px) 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <h3
          style={{
            fontFamily: "'Unbounded', sans-serif",
            fontSize: "clamp(16px,2vw,20px)",
            fontWeight: 700,
            color: "#fafafa",
            margin: "0 0 6px",
            lineHeight: 1.35,
          }}
        >
          {current.title}
        </h3>
        <p style={{ color: "#a1a1aa", fontSize: 13.5, margin: 0, lineHeight: 1.55 }}>
          {current.subtitle}
        </p>
      </div>

      {/* Main Interactive Canvas with Connected Nodes (Desktop >= 769px) */}
      <div
        className="workflow-desktop-canvas attio-grid-bg"
        style={{
          padding: "36px clamp(16px,3vw,32px)",
          position: "relative",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            minWidth: 880,
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr auto 1fr auto 1fr",
            alignItems: "center",
            gap: 0,
            position: "relative",
          }}
        >
          {current.nodes.map((node, i) => {
            const isSelected = activeNodeIndex === i;
            const isLast = i === current.nodes.length - 1;

            return (
              <div key={node.step} style={{ display: "contents" }}>
                {/* Node Box */}
                <div
                  onClick={() => handleNodeClick(i)}
                  style={{
                    padding: "20px 18px",
                    borderRadius: 8,
                    background: isSelected
                      ? "linear-gradient(180deg, rgba(52,211,153,0.12) 0%, rgba(15,22,18,0.95) 100%)"
                      : "linear-gradient(180deg, rgba(22,22,26,0.9) 0%, rgba(12,12,14,0.95) 100%)",
                    border: isSelected ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.1)",
                    boxShadow: isSelected
                      ? "0 0 25px rgba(52,211,153,0.18), inset 0 1px 0 rgba(255,255,255,0.2)"
                      : "0 4px 16px rgba(0,0,0,0.5)",
                    cursor: "pointer",
                    transition: "all .2s ease",
                    position: "relative",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10,
                        color: isSelected ? accent : "#71717a",
                        letterSpacing: ".06em",
                      }}
                    >
                      {node.step}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 9.5,
                        color: isSelected ? accent : "#a1a1aa",
                        background: isSelected ? "rgba(52,211,153,0.16)" : "rgba(255,255,255,0.04)",
                        border: isSelected ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.08)",
                        padding: "2px 6px",
                        borderRadius: 3,
                      }}
                    >
                      {node.badge}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: "'Unbounded', sans-serif",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#fafafa",
                      marginBottom: 6,
                    }}
                  >
                    {node.title}
                  </div>

                  <p style={{ color: "#a1a1aa", fontSize: 12, lineHeight: 1.45, margin: "0 0 14px", minHeight: 34 }}>
                    {node.desc}
                  </p>

                  <div
                    style={{
                      background: "rgba(0,0,0,0.45)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: 4,
                      padding: "8px 10px",
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10.5,
                      color: isSelected ? "#34d399" : "#d4d4d8",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {node.payloadValue}
                    </span>
                    <span style={{ color: "#71717a", fontSize: 9.5, flexShrink: 0 }}>{node.metric}</span>
                  </div>
                </div>

                {/* Animated Connector Line between nodes */}
                {!isLast && (
                  <div
                    style={{
                      width: 50,
                      height: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    <svg width="50" height="24" viewBox="0 0 50 24" fill="none" style={{ overflow: "visible" }}>
                      {/* Base conduit wire */}
                      <path
                        d="M 0 12 L 50 12"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1.5"
                      />
                      {/* Flowing laser pulse */}
                      <path
                        d="M 0 12 L 50 12"
                        stroke={accent}
                        strokeWidth="2"
                        strokeDasharray="8 12"
                        className="cable-flow"
                      />
                      {/* Traveling laser photon */}
                      <circle cx="0" cy="12" r="3" fill={accent} style={{ filter: `drop-shadow(0 0 5px ${accent})` }}>
                        <animate attributeName="cx" from="0" to="48" dur={isSelected ? "1.2s" : "2.2s"} repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.3;1;0.3" dur={isSelected ? "1.2s" : "2.2s"} repeatCount="indefinite" />
                      </circle>
                      {/* Direction arrow head */}
                      <polygon points="46,9 52,12 46,15" fill={accent} />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Interactive Stepper (Optimized for Mobile screens <= 768px) */}
      <div
        className="workflow-mobile-stepper"
        style={{
          padding: "20px 16px",
          background: "rgba(10,10,14,0.9)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Horizontal Step Tabs with Underline */}
        <div
          className="hide-scrollbar"
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            paddingBottom: 12,
            marginBottom: 16,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {current.nodes.map((node, i) => {
            const isSelected = activeNodeIndex === i;
            return (
              <button
                key={node.step}
                type="button"
                onClick={() => handleNodeClick(i)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: isSelected ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.1)",
                  background: isSelected ? "rgba(52,211,153,0.16)" : "rgba(255,255,255,0.03)",
                  color: isSelected ? "#ffffff" : "#a1a1aa",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  fontWeight: isSelected ? 700 : 500,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "all 0.15s ease",
                }}
              >
                <span style={{ color: isSelected ? accent : "#71717a" }}>0{i + 1}</span>
                <span>{node.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Step Mobile Presentation Card */}
        <div
          style={{
            padding: "20px 18px",
            borderRadius: 8,
            background: "linear-gradient(180deg, rgba(52,211,153,0.1) 0%, rgba(12,14,16,0.96) 100%)",
            border: `1px solid ${accent}66`,
            boxShadow: `0 8px 30px rgba(52,211,153,0.12), inset 0 1px 0 rgba(255,255,255,0.15)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, fontWeight: 700 }}>
              {activeNode.step}
            </span>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, background: "rgba(52,211,153,0.15)", border: `1px solid ${accent}55`, padding: "2px 6px", borderRadius: 3 }}>
              {activeNode.badge}
            </span>
          </div>

          <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 16, fontWeight: 700, color: "#fafafa", marginBottom: 8 }}>
            {activeNode.title}
          </div>

          <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.5, margin: "0 0 16px" }}>
            {activeNode.desc}
          </p>

          <div
            style={{
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 6,
              padding: "10px 12px",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: accent,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              marginBottom: 14,
            }}
          >
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {activeNode.payloadValue}
            </span>
            <span style={{ color: "#71717a", fontSize: 10, flexShrink: 0 }}>{activeNode.metric}</span>
          </div>

          {/* Step Navigation Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
              Krok {activeNodeIndex + 1} ze 4
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveNodeIndex((prev) => (prev + 1) % 4);
                setIsPlaying(false);
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 4,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#fafafa",
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <span>{isCs ? "Další krok" : "Next step"}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Operational Telemetry Inspector (Below Nodes) */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(10,10,12,0.9)",
          padding: "16px clamp(16px,3vw,28px)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                letterSpacing: ".06em",
              }}
            >
              AKTIVNÍ KROK:
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#fafafa",
                background: "rgba(255,255,255,0.06)",
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              {activeNode.step} · {activeNode.title}
            </span>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#71717a",
                background: "rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              {current.telemetry.latency}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#71717a",
                background: "rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              {current.telemetry.throughput}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                background: "rgba(52,211,153,0.08)",
                border: `1px solid rgba(52,211,153,0.25)`,
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              {current.telemetry.accuracy}
            </span>
          </div>
        </div>

        {/* Clean Enterprise SLA status badge instead of technical JSON button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: "#a1a1aa",
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
          <span>{isCs ? "100% PRODUKČNÍ KÓD · ZERO IT DISRUPTION" : "100% PRODUCTION CODE · ZERO IT DISRUPTION"}</span>
        </div>
      </div>
    </div>
  );
}
