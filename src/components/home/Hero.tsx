"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link, { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";

const accent = "#34d399";
const TAB_KEYS = ["mfg", "hosp", "gastro", "real"] as const;
type TabKey = (typeof TAB_KEYS)[number];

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
  },
  hosp: {
    index: "02",
    tabLabel: "Hotelnictví & Gastro",
    industryBadge: "HOTELOVÉ REZORTY & GASTRO SKUPINY",
    inputTag: "ZPRÁVA HOSTA Z BOOKINGU / WEBU",
    inputTitle: "Dotaz hosta v němčině: „Pozdní příjezd po 22:00 + wellness?”",
    inputMeta: "Rezervace Deluxe Suite #302 · Příjezd dnes večer",
    agentTag: "AERISQ // PMS AUTOMATION LAYER",
    agentTitle: "Kontextová kontrola v PMS & noční check-in",
    agentDetails: [
      "Přirozená odpověď v němčině · Ověřena historie hosta v PMS",
      "Vygenerován PIN k nočnímu zámku pokoje",
      "Automaticky rezervován volný slot wellness (+1 650 Kč upsell)",
    ],
    latency: "0.32s",
    outputTag: "INTEGRACE HOTELOVÉHO SYSTÉMU",
    outputTarget: "Mews Commander / Previo PMS",
    outputAction: "Zápis do rezervace & odeslání německé odpovědi hostu",
    outcome: "Úspora 4 h denně na recepci · Noční odbavení bez personálu · Okamžitý upsell",
    caseStudyUrl: "/case-studies/resort",
    demoUrl: "/demo/resort",
  },
  gastro: {
    index: "03",
    tabLabel: "E-Commerce & Logistika",
    industryBadge: "E-COMMERCE & FULFILLMENT",
    inputTag: "POŽADAVEK NA VRATKU / REKLAMACI",
    inputTitle: "Fotografie poškozeného balíku od zákazníka",
    inputMeta: "Objednávka #8821 · Shoptet / Shopify",
    agentTag: "AERISQ // WMS VISION PIPELINE",
    agentTitle: "Automatická kontrola stavu zboží a nákupu",
    agentDetails: [
      "Počítačové vidění potvrdilo poškození obalu z fotografie",
      "Ověřena 14denní lhůta i sériové číslo v databázi",
      "Vygenerován zpětný štítek Zásilkovny / DPD",
    ],
    latency: "0.45s",
    outputTag: "INTEGRACE E-SHOPU & ÚČETNICTVÍ",
    outputTarget: "Shoptet WMS / Pohoda / ABRA",
    outputAction: "Vystaven dobropis, spárována banka & odeslána refundace",
    outcome: "Odbavení vratky do 30 vteřin · Nulové manuální přepisování na podpoře",
    caseStudyUrl: "/case-studies/ecommerce",
    demoUrl: "/demo/ecommerce",
  },
  real: {
    index: "04",
    tabLabel: "Reality & Stavby",
    industryBadge: "REALITY & INVESTIČNÍ DEVELOPMENT",
    inputTag: "NOVÁ NEMOVITOST V MONITORINGU",
    inputTitle: "Činžovní dům 640 m², Praha 7 (veřejná dražba)",
    inputMeta: "Akviziční scanner realitního trhu a insolvencí",
    agentTag: "AERISQ // KATASTR DUE DILIGENCE",
    agentTitle: "Okamžitá prověrka Katastru (ČÚZK) & výnosu",
    agentDetails: [
      "Ověřen list vlastnictví (LV 1842) a bezdlužnost",
      "Zkontrolována věcná břemena a zástavní práva",
      "Vypočten čistý provozní výnos NOI (výnos: 6.84 %)",
    ],
    latency: "1.12s",
    outputTag: "INTEGRACE REALITNÍHO CRM",
    outputTarget: "Realman CRM / Slack Alert",
    outputAction: "Kompletní akviziční list a investiční memo odesláno vedení",
    outcome: "Zkrácení prověrky z 1 týdne na 3 minuty · Nabídka dříve než konkurence",
    caseStudyUrl: "/case-studies/developer",
    demoUrl: "/demo/developer",
  },
};

const WORKFLOW_DETAILS_EN: Record<TabKey, WorkflowConfig> = {
  mfg: {
    index: "01",
    tabLabel: "Manufacturing & Industry",
    industryBadge: "MANUFACTURING & CNC MACHINING",
    inputTag: "INCOMING TECHNICAL DOCUMENT",
    inputTitle: "Technical CAD / PDF drawing for an RFQ",
    inputMeta: "Flange_V4_A3.pdf (1.2 MB) · Client RFQ #2026-089",
    agentTag: "AERISQ // CAD EXTRACTION PIPELINE",
    agentTitle: "Extracting geometry, dimensions and BOM",
    agentDetails: [
      "14 dimensions and tolerances extracted (Ra 0.8, 42CrMo4 steel)",
      "Itemized bill of materials (BOM) compiled",
      "Tolerances validated against ISO / DIN standards",
    ],
    latency: "0.84s",
    outputTag: "ENTERPRISE ERP INTEGRATION",
    outputTarget: "Helios Nephrite / SAP S/4HANA",
    outputAction: "Stock blank verified & formal quote draft created for review",
    outcome: "Quoting cycle cut from 3 days to 20 minutes · Estimator freed for workshop",
    caseStudyUrl: "/case-studies/strojirenstvi",
    demoUrl: "/demo/strojirenstvi?lang=en",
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
    demoUrl: "/demo/resort?lang=en",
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
    demoUrl: "/demo/ecommerce?lang=en",
  },
  real: {
    index: "04",
    tabLabel: "Real Estate & Construction",
    industryBadge: "REAL ESTATE & INVESTMENT DEVELOPMENT",
    inputTag: "NEW PROPERTY IN MONITORING",
    inputTitle: "Apartment building 640 m², Prague 7 (public auction)",
    inputMeta: "Acquisition scanner for the property market and insolvencies",
    agentTag: "AERISQ // CADASTRE DUE DILIGENCE",
    agentTitle: "Instant Land Registry (CUZK) & yield check",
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
    demoUrl: "/demo/developer?lang=en",
  },
};

export default function Hero({ t }: { t: ReturnType<typeof getDictionary> }) {
  const [activeTab, setActiveTab] = useState<TabKey>("mfg");
  const isEn = useLang() === "en";
  const details = isEn ? WORKFLOW_DETAILS_EN : WORKFLOW_DETAILS;
  const current = details[activeTab];

  const frameRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [tickerCount, setTickerCount] = useState(1428);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerCount((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  return (
    <section
      data-parity="hero"
      style={{
        position: "relative",
        maxWidth: 1320,
        margin: "0 auto",
        padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(32px,4vw,48px)",
      }}
    >
      {/* Ambient Radial Aura Mesh */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -80,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1280px, 96vw)",
          height: 480,
          background: "radial-gradient(ellipse 65% 55% at 50% 20%, rgba(52, 211, 153, 0.11) 0%, rgba(52, 211, 153, 0.02) 50%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "ambientAura 9s ease-in-out infinite alternate",
        }}
      />

      {/* Top Header & Executive Value Proposition */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 920, margin: "0 auto 32px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", marginBottom: 14 }}>
          <Link href="/pilot" style={{ textDecoration: "none" }}>
            <Badge variant="live" style={{ cursor: "pointer" }}>
              {t.heroBadge}
            </Badge>
          </Link>
        </div>

        <h1
          style={{
            fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: "clamp(27px, 4.4vw, 56px)",
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
            margin: "0 0 16px",
            color: "#ffffff",
          }}
        >
          <span>{t.heroTitle1}</span>
          <span
            style={{
              display: "block",
              marginTop: 6,
              background: "linear-gradient(180deg, #ffffff 30%, #94a3b8 100%)",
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
            fontSize: "clamp(15px, 1.15vw, 17px)",
            lineHeight: 1.55,
            color: "#a1a1aa",
            maxWidth: 720,
            margin: "0 auto 24px",
            fontWeight: 400,
          }}
        >
          {t.heroSub}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", alignItems: "center", flexWrap: "wrap", marginBottom: 24 }}>
          <a
            href="#audit"
            className="attio-btn-primary"
            style={{
              padding: "13px 28px",
              fontSize: 14,
            }}
          >
            <span>{t.ctaDeployAI}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a
            href="#obory"
            className="attio-btn-secondary"
            style={{
              padding: "13px 24px",
              fontSize: 14,
            }}
          >
            {t.ctaBuildMVP}
          </a>
        </div>

        {/* 4 Executive Trust Guarantees */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {[t.heroTrust1, t.heroTrust2, t.heroTrust3, t.heroTrust4].map((trust, idx) => {
            if (idx === 0) {
              return (
                <Link
                  key={trust}
                  href="/pilot"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 12px",
                    background: "rgba(52,211,153,.1)",
                    border: "1px solid rgba(52,211,153,.3)",
                    borderRadius: 9999,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#ffffff",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                  <span>{trust}</span>
                  <span style={{ color: accent, fontSize: 11, marginLeft: 2, fontWeight: 700 }}>→</span>
                </Link>
              );
            }
            return (
              <div
                key={trust}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 11px",
                  background: "rgba(255,255,255,.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 9999,
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  color: "#d4d4d8",
                }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{trust}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CLEAN INTERACTIVE 3-STEP PIPELINE SIMULATOR */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1220,
          margin: "0 auto",
        }}
      >
        <div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setCoords(null);
          }}
          style={{
            position: "relative",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 20,
            background: "linear-gradient(180deg, #0e0e13 0%, #070709 100%)",
            boxShadow: "0 40px 100px -20px rgba(0,0,0,0.95), 0 0 70px -15px rgba(52,211,153,0.12), inset 0 1px 0 rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          {/* Dynamic Cursor Spotlight Layer */}
          {isHovered && coords && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                background: `radial-gradient(650px circle at ${coords.x}px ${coords.y}px, rgba(52, 211, 153, 0.12), transparent 70%)`,
                zIndex: 1,
              }}
            />
          )}

          {/* Top Window Bar: Industry Switcher Tabs & Live Status */}
          <div
            style={{
              position: "relative",
              zIndex: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 18px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.65)",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {/* Window Dots & Live Status */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", opacity: 0.65 }} />
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#eab308", opacity: 0.65 }} />
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", opacity: 0.65 }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 4 }}>
                <span style={{ position: "relative", display: "inline-flex", width: 6, height: 6 }}>
                  <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                  <span style={{ position: "relative", width: 6, height: 6, borderRadius: "50%", background: accent }} />
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#fafafa", letterSpacing: "0.05em" }}>
                  {isEn ? `AERISQ // RUNTIME · ${tickerCount.toLocaleString("en-US")} TX/H · LATENCY ${current.latency}` : `AERISQ // PRODUKČNÍ PIPELINE · ${tickerCount.toLocaleString("cs-CZ")} TX/H · ODEZVA ${current.latency}`}
                </span>
              </div>
            </div>

            {/* 4 Interactive Industry Switcher Pills */}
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
                      gap: 6,
                      padding: "6px 13px",
                      borderRadius: 9999,
                      fontFamily: "'Geist', sans-serif",
                      fontSize: 12,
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
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: active ? accent : "#71717a", fontWeight: 700 }}>
                      {tabData.index}
                    </span>
                    <span>{tabData.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean 3-Node Workflow View */}
          <div
            key={`${activeTab}-workflow`}
            className="attio-tab-content-morph"
            style={{
              position: "relative",
              padding: "clamp(18px, 2.5vw, 24px)",
              backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
                gap: 16,
                alignItems: "stretch",
                position: "relative",
                zIndex: 2,
              }}
            >
              {/* Node 1: Vstupní doklad / požadavek */}
              <div
                style={{
                  position: "relative",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: 16,
                  background: "rgba(12, 12, 16, 0.75)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08), 0 20px 40px -15px rgba(0,0,0,0.7)",
                  overflow: "hidden",
                }}
              >
                {/* Socket Port OUT */}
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
                  <div style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 10 }}>
                    {current.inputTitle}
                  </div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5, background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "10px 12px", marginBottom: 12 }}>
                    {current.inputMeta}
                  </div>

                  {/* Vector Schematic Preview */}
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
                    <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <svg width="110" height="42" viewBox="0 0 110 42" fill="none" style={{ flexShrink: 0 }}>
                        <rect x="10" y="6" width="90" height="30" rx="4" stroke={accent} strokeWidth="1.5" fill="rgba(52,211,153,0.06)" />
                        <rect x="20" y="13" width="14" height="14" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                        <line x1="42" y1="16" x2="88" y2="16" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
                        <line x1="42" y1="24" x2="72" y2="24" stroke={accent} strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", lineHeight: 1.4, textAlign: "right" }}>
                        <div style={{ color: "#fafafa" }}>M. Weber · Suite #302</div>
                        <div style={{ color: accent }}>PIN *8821# · Mews sync</div>
                      </div>
                    </div>
                  )}
                  {activeTab === "gastro" && (
                    <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <svg width="110" height="42" viewBox="0 0 110 42" fill="none" style={{ flexShrink: 0 }}>
                        <rect x="6" y="8" width="98" height="26" rx="3" stroke="rgba(255,255,255,0.2)" fill="rgba(255,255,255,0.02)" />
                        <line x1="16" y1="12" x2="16" y2="30" stroke={accent} strokeWidth="2" />
                        <line x1="22" y1="12" x2="22" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
                        <line x1="28" y1="12" x2="28" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
                        <line x1="36" y1="12" x2="36" y2="30" stroke={accent} strokeWidth="1.5" />
                        <line x1="44" y1="12" x2="44" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
                        <line x1="52" y1="12" x2="52" y2="30" stroke={accent} strokeWidth="2.5" />
                        <line x1="60" y1="12" x2="60" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
                        <line x1="68" y1="12" x2="68" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
                        <line x1="76" y1="12" x2="76" y2="30" stroke={accent} strokeWidth="2" />
                        <line x1="84" y1="12" x2="84" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                        <line x1="92" y1="12" x2="92" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
                      </svg>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", lineHeight: 1.4, textAlign: "right" }}>
                        <div style={{ color: "#fafafa" }}>OBJ-88219 · DPD</div>
                        <div style={{ color: accent }}>{isEn ? "Damage 99.4% verified" : "Poškození ověřeno 99.4%"}</div>
                      </div>
                    </div>
                  )}
                  {activeTab === "real" && (
                    <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <svg width="110" height="42" viewBox="0 0 110 42" fill="none" style={{ flexShrink: 0 }}>
                        <polygon points="12,34 32,8 78,6 98,26 64,36" stroke={accent} strokeWidth="1.5" fill="rgba(52,211,153,0.08)" />
                        <line x1="32" y1="8" x2="64" y2="36" stroke="rgba(255,255,255,0.2)" strokeDasharray="2 2" />
                        <circle cx="32" cy="8" r="2.5" fill={accent} />
                        <circle cx="78" cy="6" r="2.5" fill={accent} />
                        <circle cx="98" cy="26" r="2.5" fill={accent} />
                        <circle cx="64" cy="36" r="2.5" fill={accent} />
                        <circle cx="12" cy="34" r="2.5" fill={accent} />
                      </svg>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", lineHeight: 1.4, textAlign: "right" }}>
                        <div style={{ color: "#fafafa" }}>Parc. #412/18 Holešovice</div>
                        <div style={{ color: accent }}>ČÚZK LV 1842 · SV-5</div>
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 7, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                    {isEn ? "STATUS: INGESTION COMPLETE" : "STAV: PŘIJATO DO PIPELINE"}
                  </span>
                </div>
              </div>

              {/* Node 2: AerisQ Multimodal Core (HERO NODE) */}
              <div
                style={{
                  position: "relative",
                  border: `1px solid rgba(52, 211, 153, 0.45)`,
                  borderRadius: 16,
                  background: "rgba(14, 22, 18, 0.8)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  boxShadow: `0 0 50px rgba(52,211,153,0.18), inset 0 1px 0 0 rgba(52,211,153,0.45)`,
                  overflow: "hidden",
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
                        color: accent,
                        border: `1px solid ${accent}55`,
                        fontWeight: 700,
                      }}
                    >
                      {current.latency}
                    </span>
                  </div>

                  <div style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 10 }}>
                    {current.agentTitle}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 8 }}>
                    {current.agentDetails.map((detail, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 9,
                          fontFamily: "'Geist', sans-serif",
                          fontSize: 13,
                          color: "#d4d4d8",
                          lineHeight: 1.45,
                        }}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${accent}33`, paddingTop: 12 }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 600 }}>
                    {isEn ? "VALIDATION: AUTOMATED RULE-CHECK" : "VALIDACE: KONTROLA PRAVIDEL"}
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
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: 16,
                  background: "rgba(12, 12, 16, 0.75)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08), 0 20px 40px -15px rgba(0,0,0,0.7)",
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
                  <div style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 8 }}>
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

          {/* Bottom Bar: Concrete Management Outcome & Direct Action Links */}
          <div
            style={{
              padding: "12px 20px",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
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
                  padding: "8px 16px",
                  borderRadius: 9999,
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
                  padding: "8px 16px",
                  borderRadius: 9999,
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
