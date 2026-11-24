"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

const accent = "#34d399";

interface PilotHeroTerminalProps {
  lang: Lang;
}

interface Scenario {
  id: string;
  tabLabel: { cs: string; en: string };
  sourceTitle: { cs: string; en: string };
  sourceBadge: string;
  sourceText: string[];
  erpTarget: string;
  extractedFields: { label: { cs: string; en: string }; value: string; verified?: boolean }[];
  actionLabel: { cs: string; en: string };
  successMessage: { cs: string; en: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "gastro",
    tabLabel: { cs: "Příjemka do skladu", en: "Kitchen Stock Intake" },
    sourceTitle: { cs: "Dodací list #DL-2026/088 · PDF / Foto", en: "Delivery Note #DL-2026/088 · PDF / Scan" },
    sourceBadge: "OCR 300 DPI · SCAN",
    sourceText: [
      "Dodavatel: Zelenina Čerstvá s.r.o. (IČO: 28491021)",
      "Položka: Brambory Agria výběr — 120 kg @ 18,50 Kč/kg",
      "Položka: Mrkev karotka praná — 40 kg @ 22,00 Kč/kg",
      "Položka: Cibule žlutá kuchyňská — 30 kg @ 16,00 Kč/kg",
      "Celkem bez DPH: 3 580,00 Kč | DPH 12 %: 429,60 Kč",
      "Datum dodání: Dnes 06:45 | Převzal: Službukonající šéfkuchař",
    ],
    erpTarget: "Pohoda / Helios · Skladová příjemka",
    extractedFields: [
      { label: { cs: "Dodavatel & IČO", en: "Vendor & ID" }, value: "Zelenina Čerstvá · Spárováno s adresářem", verified: true },
      { label: { cs: "Položky na sklad", en: "Stock Line Items" }, value: "3 suroviny rozepsány na skladové karty", verified: true },
      { label: { cs: "Částka & DPH", en: "Amount & VAT" }, value: "4 009,60 Kč vč. 12 % DPH", verified: true },
      { label: { cs: "Stav kontroly cen", en: "Price Drift Check" }, value: "Ceny odpovídají rámcové smlouvě (0 % drift)", verified: true },
    ],
    actionLabel: { cs: "Schválit & Zapsat příjemku do ERP", en: "Approve & Post Receipt into ERP" },
    successMessage: { cs: "Příjemka #PR-9921 zaúčtována v ERP · Zásoby aktualizovány", en: "Receipt #PR-9921 posted to ERP · Stock balance updated" },
  },
  {
    id: "cadastre",
    tabLabel: { cs: "Prověrka parcely ČÚZK", en: "Cadastral Screening" },
    sourceTitle: { cs: "Katastr nemovitostí · Parcela 1842/4", en: "Land Cadastre · Parcel 1842/4" },
    sourceBadge: "ČÚZK WFS · GIS DATA",
    sourceText: [
      "Katastrální území: Říčany u Prahy [745812]",
      "Výměra: 1 420 m² | Druh: Zahrada | Využití: Zastavitelná plocha",
      "Vlastnické právo: 2 spoluvlastníci (podíly 1/2)",
      "Omezení: Věcné břemeno chůze a jízdy pro parc. 1842/5",
      "Ochranné pásmo: Plynovod STL (koridor 4 m od osy)",
      "Záplavové území: Mimo aktivní zónu Q100 (bezpečné)",
    ],
    erpTarget: "Due-Diligence Protokol · CRM Developer",
    extractedFields: [
      { label: { cs: "Čistá zastavitelnost", en: "Net Buildable Area" }, value: "639 m² (koeficient max. 45 %)", verified: true },
      { label: { cs: "Právní břemena", en: "Legal Liens" }, value: "1 věcné břemeno (příjezdová komunikace)", verified: true },
      { label: { cs: "Inženýrské sítě", en: "Utility Restrictions" }, value: "STL plynovod — vyžaduje 4m odstup", verified: true },
      { label: { cs: "Rizikový rating", en: "Risk Score" }, value: "NÍZKÉ RIZIKO · Vhodné pro akvizici", verified: true },
    ],
    actionLabel: { cs: "Schválit & Exportovat PDF prověrku", en: "Approve & Export Cadastre PDF" },
    successMessage: { cs: "Prověrka uložena do CRM · Notifikace odeslána akvizičnímu řediteli", en: "Due-diligence report saved to CRM · Notification dispatched" },
  },
  {
    id: "dispatch",
    tabLabel: { cs: "Poptávka & Záloha", en: "Inquiry & 50% Deposit" },
    sourceTitle: { cs: "Formulář poptávky · Čištění střechy 320 m²", en: "Inquiry Form · Roof Restoration 320 m²" },
    sourceBadge: "ZÁKAZNICKÝ INBOX",
    sourceText: [
      "Zákazník: Majitel nemovitosti (Benešov)",
      "Objekt: Rodinný dům, střešní krytina Bramac Classic",
      "Plocha: cca 320 m² | Sklon: 35° | Silné znečištění mechem",
      "Požadavek: Tlakové mytí + biocidní impregnace + nátěr",
      "Termín realizace: Preferuje duben–květen 2026",
      "Příloha: 4 fotografie fasády a střechy z mobilu",
    ],
    erpTarget: "ERP Zakázky · Fio Banka QR platba",
    extractedFields: [
      { label: { cs: "Kalkulace prací", en: "Cost Estimate" }, value: "48 500 Kč bez DPH (151 Kč/m²)", verified: true },
      { label: { cs: "Doporučená technika", en: "Allocated Equipment" }, value: "Tlaková mycí souprava + zvedací plošina", verified: true },
      { label: { cs: "Generovaná záloha 50 %", en: "50% Advance Invoice" }, value: "27 160 Kč vč. DPH (QR SPAYD vygenerován)", verified: true },
      { label: { cs: "Slot v dispečinku", en: "Dispatch Slot" }, value: "14.–15. 4. 2026 (kapacita týmu B volná)", verified: true },
    ],
    actionLabel: { cs: "Schválit nabídku & Odeslat QR zálohu", en: "Approve Proposal & Send QR Deposit" },
    successMessage: { cs: "Nabídka a QR záloha odeslány klientovi · Rezervace v kalendáři", en: "Proposal & QR deposit sent to client · Calendar slot booked" },
  },
];

export default function PilotHeroTerminal({ lang }: PilotHeroTerminalProps) {
  const isEn = lang === "en";
  const [viewMode, setViewMode] = useState<"video" | "sandbox">("sandbox");
  const [activeScenarioId, setActiveScenarioId] = useState("gastro");
  const [approvedState, setApprovedState] = useState<Record<string, boolean>>({});
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isPip, setIsPip] = useState(false);
  const [pipDismissed, setPipDismissed] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Picture-in-Picture on scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger PiP when video is playing and hero container scrolls out of view
        setIsPip(!entry.isIntersecting && isPlayingVideo);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlayingVideo]);

  const scenario = SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];
  const isApproved = approvedState[scenario.id];

  const handleApprove = () => {
    setApprovedState((prev) => ({ ...prev, [scenario.id]: true }));
  };

  const handleReset = () => {
    setApprovedState((prev) => ({ ...prev, [scenario.id]: false }));
  };

  const showFloatingPip = isPip && !pipDismissed;

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        maxWidth: 720,
        borderRadius: 16,
        border: "1px solid rgba(52,211,153,0.3)",
        background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,0.06) 0%, rgba(10,13,12,0.96) 65%, #070908 100%)",
        boxShadow: "0 28px 70px -20px rgba(0,0,0,0.95), 0 0 50px rgba(52,211,153,0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
        overflow: "hidden",
      }}
    >
      {/* Window Titlebar with View Mode Switcher */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.02)",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#ef4444", opacity: 0.8 }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#f59e0b", opacity: 0.8 }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#10b981", opacity: 0.8 }} />
          <span
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: "#a1a1aa",
              marginLeft: 8,
              letterSpacing: ".04em",
            }}
          >
            AerisQ Pilot Cockpit
          </span>
        </div>

        {/* View Mode Switcher (Video vs Live Sandbox) */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            type="button"
            onClick={() => setViewMode("video")}
            style={{
              background: viewMode === "video" ? "rgba(52,211,153,0.18)" : "transparent",
              color: viewMode === "video" ? accent : "#a1a1aa",
              border: viewMode === "video" ? "1px solid rgba(52,211,153,0.4)" : "1px solid rgba(255,255,255,0.06)",
              borderRadius: 6,
              padding: "4px 9px",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all .15s ease",
            }}
          >
            <span>▶</span>
            <span>{isEn ? "Video (0:45)" : "Video ukázka (0:45)"}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("sandbox")}
            style={{
              background: viewMode === "sandbox" ? "rgba(52,211,153,0.18)" : "transparent",
              color: viewMode === "sandbox" ? accent : "#a1a1aa",
              border: viewMode === "sandbox" ? "1px solid rgba(52,211,153,0.4)" : "1px solid rgba(255,255,255,0.06)",
              borderRadius: 6,
              padding: "4px 9px",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all .15s ease",
            }}
          >
            <span>⚡️</span>
            <span>{isEn ? "Interactive Sandbox" : "Živý sandbox"}</span>
          </button>
        </div>
      </div>

      {viewMode === "video" ? (
        /* ── VIEW 1: VIDEO PLAYER / EXECUTIVE PREVIEW ── */
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 9",
            background: "#050706",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            overflow: "hidden",
          }}
        >
          {/* Background Cockpit Grid Graphic */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(circle at 50% 50%, rgba(52,211,153,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              textAlign: "center",
              maxWidth: 480,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setIsPlayingVideo((v) => !v);
                setPipDismissed(false);
              }}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: accent,
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 0 35px rgba(52,211,153,0.6)",
                transition: "transform .18s ease",
              }}
              aria-label={isPlayingVideo ? "Pozastavit video" : "Spustit video ukázku"}
            >
              {isPlayingVideo ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#04140d">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#04140d" style={{ marginLeft: 3 }}>
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              )}
            </button>

            <div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#fafafa", marginBottom: 4 }}>
                {isPlayingVideo
                  ? (isEn ? "Video is playing · Scroll to test PiP" : "Video hraje · Vyzkoušejte scrollování pro PiP v rohu")
                  : (isEn ? "Watch 14-Day Pilot in Live Action (0:45)" : "Ukázka pilotu v reálném provozu (0:45)")}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa" }}>
                {isEn ? "1080p 60fps · Shadow Deployment & HITL Flow" : "1080p 60fps · Stínový provoz & Schvalování na 1 klik"}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setViewMode("sandbox")}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "6px 14px",
                fontFamily: "'Geist', sans-serif",
                fontSize: 12,
                color: "#d4d4d8",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span>{isEn ? "Or test the interactive sandbox" : "Nebo kliknout a vyzkoušet v sandboxu"}</span>
              <span style={{ color: accent }}>→</span>
            </button>
          </div>

          {/* Player Bottom Bar */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "8px 16px",
              background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: "#8e8e98",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: isPlayingVideo ? accent : "#52525b" }} />
              <span>{isPlayingVideo ? "0:14 / 0:45" : "0:00 / 0:45"}</span>
            </div>
            <span>Auto PiP on scroll</span>
          </div>
        </div>
      ) : (
        /* ── VIEW 2: INTERACTIVE LIVE SANDBOX ── */
        <>
          {/* Scenario Selector Tabs */}
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.25)",
              overflowX: "auto",
            }}
          >
            {SCENARIOS.map((sc) => {
              const active = sc.id === activeScenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveScenarioId(sc.id)}
                  style={{
                    flex: 1,
                    minWidth: 150,
                    padding: "10px 12px",
                    background: active ? "rgba(52,211,153,0.08)" : "transparent",
                    color: active ? accent : "#8e8e98",
                    border: "none",
                    borderBottom: active ? `2px solid ${accent}` : "2px solid transparent",
                    fontFamily: "'Geist', sans-serif",
                    fontSize: 12.5,
                    fontWeight: active ? 700 : 500,
                    cursor: "pointer",
                    transition: "all .15s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  {isEn ? sc.tabLabel.en : sc.tabLabel.cs}
                </button>
              );
            })}
          </div>

          {/* Split Cockpit: Source Unstructured vs Structured AI Extraction */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
              gap: 0,
            }}
          >
            {/* Left Column: Source Document / Unstructured Stream */}
            <div
              style={{
                padding: "14px 16px",
                borderRight: "1px solid rgba(255,255,255,0.08)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#8e8e98", textTransform: "uppercase", letterSpacing: ".05em" }}>
                  {isEn ? "1. Input Stream" : "1. Vstupní doklad"}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10,
                    color: "#34d399",
                    background: "rgba(52,211,153,0.1)",
                    border: "1px solid rgba(52,211,153,0.25)",
                    borderRadius: 4,
                    padding: "2px 6px",
                  }}
                >
                  {scenario.sourceBadge}
                </span>
              </div>

              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 700, color: "#fafafa" }}>
                {isEn ? scenario.sourceTitle.en : scenario.sourceTitle.cs}
              </div>

              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  lineHeight: 1.6,
                  color: "#a1a1aa",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 8,
                  padding: "10px 12px",
                  minHeight: 140,
                }}
              >
                {scenario.sourceText.map((line, idx) => (
                  <div key={idx} style={{ marginBottom: 2 }}>
                    <span style={{ color: "#52525b", marginRight: 6 }}>{idx + 1}.</span>
                    {line}
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#8e8e98" }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#a1a1aa" }} />
                <span>{isEn ? "Connected read-only via API / SFTP" : "Napojeno přes read-only API / zabezpečený import"}</span>
              </div>
            </div>

            {/* Right Column: Structured AI Extraction & 1-Click Approval */}
            <div
              style={{
                padding: "14px 16px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(52,211,153,0.02)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700 }}>
                    {isEn ? "2. Extracted & Ready for ERP" : "2. Strukturovaná data pro ERP"}
                  </span>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa" }}>
                    1.4s · Cached FinOps
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {scenario.extractedFields.map((f, fIdx) => (
                    <div
                      key={fIdx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 6,
                        padding: "6px 10px",
                      }}
                    >
                      <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#a1a1aa" }}>
                        {isEn ? f.label.en : f.label.cs}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, fontWeight: 600, color: "#fafafa", textAlign: "right" }}>
                        {f.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action / Success Status Block */}
              <div style={{ paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {isApproved ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <div
                      style={{
                        background: "rgba(52,211,153,0.12)",
                        border: "1px solid rgba(52,211,153,0.4)",
                        borderRadius: 8,
                        padding: "8px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#fafafa", fontWeight: 600 }}>
                        {isEn ? scenario.successMessage.en : scenario.successMessage.cs}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#8e8e98",
                        fontSize: 10.5,
                        textDecoration: "underline",
                        cursor: "pointer",
                        alignSelf: "flex-end",
                      }}
                    >
                      {isEn ? "Reset scenario" : "Vyzkoušet znovu"}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleApprove}
                    style={{
                      width: "100%",
                      background: accent,
                      color: "#04140d",
                      border: "none",
                      borderRadius: 8,
                      padding: "9px 14px",
                      fontFamily: "'Geist', sans-serif",
                      fontSize: 12.5,
                      fontWeight: 750,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      boxShadow: "0 2px 14px rgba(52,211,153,0.35)",
                      transition: "all .15s ease",
                    }}
                  >
                    <span>{isEn ? scenario.actionLabel.en : scenario.actionLabel.cs}</span>
                    <span>→</span>
                  </button>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6, fontSize: 10.5, color: "#8e8e98" }}>
                  <span>Cíl: {scenario.erpTarget}</span>
                  <span style={{ color: accent }}>Bez přepisu člověkem</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Terminal Footer Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
          padding: "8px 14px",
          background: "rgba(0,0,0,0.35)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          fontFamily: "'Geist Mono', monospace",
          fontSize: 11,
          color: "#8e8e98",
        }}
      >
        <span>Garance: 1 proces · 14 pracovních dnů · 25 000 Kč</span>
        <span style={{ color: "#fafafa" }}>100% kód i dokumentace jsou vaše</span>
      </div>

      {/* Picture-in-Picture Floating Window on Scroll */}
      {showFloatingPip && (
        <div
          style={{
            position: "fixed",
            right: 16,
            bottom: 84,
            width: "min(280px, 70vw)",
            aspectRatio: "16 / 9",
            background: "#080b09",
            border: "1px solid rgba(52,211,153,0.5)",
            borderRadius: 12,
            boxShadow: "0 20px 50px rgba(0,0,0,0.85), 0 0 25px rgba(52,211,153,0.25)",
            zIndex: 90,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 10,
          }}
        >
          <button
            type="button"
            onClick={() => setPipDismissed(true)}
            style={{
              position: "absolute",
              top: 6,
              right: 6,
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.7)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fafafa",
              fontSize: 13,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
            }}
            aria-label="Zavřít PiP"
          >
            ×
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, fontWeight: 700 }}>
              LIVE DEMO · 0:45
            </span>
          </div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#fafafa", fontWeight: 600, textAlign: "center" }}>
            {isEn ? "14-Day Pilot in Operations" : "14denní pilot v ostrém provozu"}
          </div>
        </div>
      )}
    </div>
  );
}
