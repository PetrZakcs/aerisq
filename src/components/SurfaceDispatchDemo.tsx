"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

type Text = { cs: string; en: string };

type ScenarioType = "roof" | "hall" | "scaffolding";

type RoofScenario = {
  key: string;
  type: ScenarioType;
  badge: Text;
  title: Text;
  shortTitle: Text;
  address: string;
  cadastreCode: string;
  photoUrl: string;
  thumbnail: string;
  flatArea2D: number;
  pitchAngle: number;
  overhangM2: number;
  realArea3D: number;
  unitPriceM2: number;
  material: Text;
  contamination: Text;
  deductions: Text;
  targetPrice: number;
  crewName: Text;
  vehicle: Text;
  fleetCode: string;
  transitKm: number;
  transitSavedKm: number;
  transitSavingsCz: number;
  previousJob: Text;
  previousJobCity: string;
  currentCity: string;
  nextCity: string;
  lodgingRecommendation: Text;
  equipmentAllocated: Text;
  followupScheduled: Text;
  pointsCloudCount: number;
  elevationMsl: number;
  waterTemp: string;
  waterPressure: string;
  variableSymbol: string;
};

const SCENARIOS: RoofScenario[] = [
  {
    key: "brno-roof",
    type: "roof",
    badge: { cs: "ČÚZK & 3D LIDAR", en: "CADASTRE & 3D LIDAR" },
    title: { cs: "RD Brno-venkov · Čištění a 2× ochranný nátěr krytiny", en: "Brno House · Cleaning & 2x protective coating" },
    shortTitle: { cs: "RD Brno · Sedlová střecha s vikýřem", en: "Brno House · Pitched Roof & Dormer" },
    address: "Brno – referenční rodinný dům (RD #2026-01)",
    cadastreCode: "Referenční lokalita KÚ Brno · st. parcela 412/1",
    photoUrl: "/assets/dispatch/roof-brno.jpg",
    thumbnail: "/assets/dispatch/roof-brno.jpg",
    flatArea2D: 184,
    pitchAngle: 35,
    overhangM2: 18,
    realArea3D: 225,
    unitPriceM2: 200,
    material: { cs: "Betonová taška (Bramac Classic Protector)", en: "Concrete tile (Bramac Classic Protector)" },
    contamination: { cs: "Lišejníky a mech (střední znečištění 40 %)", en: "Lichen & moss (moderate 40%)" },
    deductions: {
      cs: "Obě strany střechy (225 m²) vč. vikýře (+13,6 m²) a stříšky (+3,8 m²) · Odečteno okno (-1,4 m²) a 2× Velux (-3,2 m²)",
      en: "Both roof slopes (225 m²) incl. dormer (+13.6 m²) & canopy (+3.8 m²) · Deducted dormer window (-1.4 m²) & 2x Velux (-3.2 m²)",
    },
    targetPrice: 45000,
    crewName: { cs: "Parta A (střechy & výškové práce)", en: "Crew A (roofs & high-reach)" },
    vehicle: { cs: "Iveco Daily 35S18 #02 · Horkovodní mycí vlek", en: "Iveco Daily 35S18 #02 · Hot-water trailer" },
    fleetCode: "Vůz #02 (Flotila A)",
    transitKm: 14,
    transitSavedKm: 190,
    transitSavingsCz: 3800,
    previousJob: { cs: "Kuřim (dokončení mytí 08:45)", en: "Kurim (wash completed 08:45 am)" },
    previousJobCity: "Kuřim",
    currentCity: "Brno",
    nextCity: "Rosice",
    lodgingRecommendation: { cs: "Penzion Brno-venkov (uzel pro páteční zakázku v Rosicích)", en: "Guesthouse Brno-environs (hub for Friday job in Rosice)" },
    equipmentAllocated: { cs: "Vysokotlaký mycí stroj s ohřevem 90 °C #02 + airless stříkací jednotka", en: "90 °C hot-water washer #02 + airless sprayer unit" },
    followupScheduled: { cs: "Automatická kontrola spokojenosti 14 dní po předání + nabídka impregnace za 2 roky", en: "Automated satisfaction check 14 days post-handover + 2-yr maintenance check" },
    pointsCloudCount: 18420,
    elevationMsl: 284,
    waterTemp: "90 °C",
    waterPressure: "250 bar",
    variableSymbol: "20260412",
  },
  {
    key: "pardubice-hall",
    type: "hall",
    badge: { cs: "ČÚZK & 3D LIDAR · HALA", en: "CADASTRE & 3D LIDAR · HALL" },
    title: { cs: "Logistický areál Pardubice · Tlakové mytí fasády a PUR panelů haly", en: "Pardubice Logistics Hub · Industrial Hall Facade & PUR Panel Wash" },
    shortTitle: { cs: "Hala Pardubice · Fasáda 1 280 m²", en: "Pardubice Hall · Facade 1,280 m²" },
    address: "Pardubice – komerční logistický park (Hala #2026-02)",
    cadastreCode: "Průmyslová zóna KÚ Pardubice · parcela 1205/3",
    photoUrl: "/assets/dispatch/hall-pardubice.jpg",
    thumbnail: "/assets/dispatch/hall-pardubice.jpg",
    flatArea2D: 980,
    pitchAngle: 90,
    overhangM2: 120,
    realArea3D: 1280,
    unitPriceM2: 45,
    material: { cs: "Sendvičové PUR/PIR panely (antracit RAL 7016 + stříbrná RAL 9006)", en: "Sandwich PUR/PIR panels (anthracite RAL 7016 + silver RAL 9006)" },
    contamination: { cs: "Průmyslový prach, saze z kamionů a usazeniny (střední 45 %)", en: "Industrial dust, transport soot & fallout (moderate 45%)" },
    deductions: { cs: "Sekční vrata (-56 m²) a pásová okna (-84 m²) odpočtena", en: "Sectional dock gates (-56 m²) and ribbon windows (-84 m²) deducted" },
    targetPrice: 57600,
    crewName: { cs: "Parta B (průmyslové fasády & haly)", en: "Crew B (industrial facades & halls)" },
    vehicle: { cs: "Mercedes Sprinter 316 #04 · Mobilní chemie 90 °C", en: "Mercedes Sprinter 316 #04 · Mobile wash chemistry 90 °C" },
    fleetCode: "Vůz #04 (Flotila B)",
    transitKm: 22,
    transitSavedKm: 140,
    transitSavingsCz: 2800,
    previousJob: { cs: "Hradec Králové (mytí opláštění do 11:30)", en: "Hradec Kralove (cladding wash until 11:30 am)" },
    previousJobCity: "Hradec Králové",
    currentCity: "Pardubice",
    nextCity: "Chrudim",
    lodgingRecommendation: { cs: "Návrat na základnu v rámci denního limitu (přejezd 22 km)", en: "Same-day return within transit limits (22 km drive)" },
    equipmentAllocated: { cs: "Kloubová teleskopická plošina 16 m + Horkovodní agregát 90 °C / 250 bar + aktivní chemie", en: "16m articulated boom lift + 90 °C / 250 bar hot-water washer + biodegradable foam" },
    followupScheduled: { cs: "Automatické vygenerování předávacího protokolu a roční plán údržby fasády", en: "Automated handover protocol & annual facade maintenance plan" },
    pointsCloudCount: 14200,
    elevationMsl: 218,
    waterTemp: "90 °C",
    waterPressure: "220 bar",
    variableSymbol: "20260418",
  },
  {
    key: "hradec-rental",
    type: "scaffolding",
    badge: { cs: "PŮJČOVNA LEŠENÍ", en: "SCAFFOLDING RENTAL" },
    title: { cs: "Půjčovna lešení · Fasádní rámové 320 m²", en: "Scaffolding Rental · Modular facade set 320 m²" },
    shortTitle: { cs: "Hradec · Rámové lešení 320 m²", en: "Hradec · Scaffolding 320 m²" },
    address: "Hradec Králové – revitalizace fasády (#2026-03)",
    cadastreCode: "Městská zóna KÚ Hradec Králové · smlouva #2026-041",
    photoUrl: "/assets/dispatch/scaffolding-hradec.jpg",
    thumbnail: "/assets/dispatch/scaffolding-hradec.jpg",
    flatArea2D: 320,
    pitchAngle: 0,
    overhangM2: 0,
    realArea3D: 320,
    unitPriceM2: 50,
    material: { cs: "Ocelové pozinkované rámové dílce (šířka 0,73 m)", en: "Galvanized steel modular frames (0.73 m width)" },
    contamination: { cs: "Technický stav: zkontrolováno, platná revize", en: "Equipment health: inspected, safety certified" },
    deductions: { cs: "Kauce 30 000 Kč složena a spárována na účtu", en: "30 000 CZK security deposit reconciled" },
    targetPrice: 16000,
    crewName: { cs: "Svoz začleněn do trasy Parta B (pátek 15:30)", en: "Retrieval slotted into Crew B Friday route" },
    vehicle: { cs: "MAN TGL 8.180 Valník #03 · Hydraulické čelo", en: "MAN TGL 8.180 Flatbed #03 · Hydraulic tail lift" },
    fleetCode: "Vůz #03 (Flotila B)",
    transitKm: 8,
    transitSavedKm: 160,
    transitSavingsCz: 3200,
    previousJob: { cs: "Svoz navazuje na návrat party z Pardubic do Hradce", en: "Retrieval connects to Pardubice return transit" },
    previousJobCity: "Pardubice",
    currentCity: "Hradec Králové",
    nextCity: "Centrální sklad",
    lodgingRecommendation: { cs: "Bez ubytování: vybavení se vrací do centrálního skladu", en: "No lodging required: gear returned to central warehouse" },
    equipmentAllocated: { cs: "Valníkový nákladní vůz s hydraulickým čelem #03 + popruhy", en: "Flatbed truck with hydraulic lift gate #03 + tie-down ratchets" },
    followupScheduled: { cs: "Automatické generování protokolu o vrácení kauce a servisní list", en: "Automated deposit release protocol & maintenance card" },
    pointsCloudCount: 4200,
    elevationMsl: 235,
    waterTemp: "N/A",
    waterPressure: "N/A",
    variableSymbol: "20260441",
  },
];

export default function SurfaceDispatchDemo({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"photo-hud" | "cad-mesh" | "2d">("photo-hud");
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"cadastre" | "route" | "billing">("cadastre");
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [photoOpacity, setPhotoOpacity] = useState<number>(0.88);
  const [showPointsCloud, setShowPointsCloud] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[activeIdx];
  const isConfirmed = Boolean(confirmed[scenario.key]);
  const is2D = viewMode === "2d";
  const isPhotoHud = viewMode === "photo-hud";

  const displayedArea = is2D ? scenario.flatArea2D : scenario.realArea3D;
  const areaDiffPercent = Math.round(((scenario.realArea3D - scenario.flatArea2D) / scenario.flatArea2D) * 100);

  const text = (t: Text) => (isEn ? t.en : t.cs);

  useEffect(() => {
    const list = rootRef.current?.querySelector<HTMLElement>(".sm-list");
    const active = list?.querySelector<HTMLElement>(".sm-item.is-active");
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ top: active.offsetTop - list.offsetTop - 12, behavior: "smooth" });
  }, [activeIdx]);

  return (
    <div className="sd sm gi" ref={rootRef} style={{ width: "100%", position: "relative" }}>
      {/* PDF Calculation Preview Modal */}
      {showPdfModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? "Calculation PDF Quote Preview" : "Náhled PDF cenové nabídky"}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(5,7,6,0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
          onClick={() => setShowPdfModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 620,
              background: "#0c110e",
              border: "1px solid rgba(52,211,153,0.35)",
              borderRadius: 16,
              padding: "26px 28px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
              position: "relative",
              color: "#fafafa",
              fontFamily: "'Geist', sans-serif",
            }}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 16, marginBottom: 18 }}>
              <div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                  AERISQ ENGINEERING · CENOVÁ NABÍDKA #{scenario.variableSymbol}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, margin: "4px 0 0", color: "#ffffff" }}>
                  {text(scenario.title)}
                </h3>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", marginTop: 3 }}>
                  {scenario.address} · {scenario.cadastreCode}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPdfModal(false)}
                aria-label={isEn ? "Close modal" : "Zavřít náhled"}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fafafa",
                  borderRadius: 8,
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 12,
                }}
              >
                [ESC] Zavřít
              </button>
            </div>

            {/* Calculations Breakdown */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 13, color: "#d4d4d8", marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Půdorys z katastrální mapy (ČÚZK 2D):</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 600 }}>{scenario.flatArea2D} m²</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Korekce sklonu střechy ({scenario.pitchAngle}°):</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", color: "#34d399", fontWeight: 700 }}>+{scenario.realArea3D - scenario.flatArea2D} m²</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Odečty nečištěných ploch:</span>
                <span style={{ fontFamily: "'Geist Mono', monospace" }}>{text(scenario.deductions)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Reálná výměra díla (3D LiDAR):</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", color: "#34d399", fontWeight: 800, fontSize: 15 }}>{scenario.realArea3D} m²</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Jednotková cena:</span>
                <span style={{ fontFamily: "'Geist Mono', monospace" }}>{scenario.unitPriceM2} Kč / m² bez DPH</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px solid rgba(52,211,153,0.4)", color: "#ffffff", fontWeight: 800, fontSize: 16 }}>
                <span>Celková cena zakázky:</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", color: "#34d399" }}>{scenario.targetPrice.toLocaleString("cs-CZ")} Kč bez DPH</span>
              </div>
            </div>

            {/* Staged Payment Notice */}
            <div style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 10, padding: "12px 16px", marginBottom: 18 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", fontWeight: 700, textTransform: "uppercase" }}>
                Dvoufázové financování zakázky:
              </div>
              <div style={{ fontSize: 12.5, color: "#fafafa", marginTop: 4, lineHeight: 1.5 }}>
                1. fáze: 50% záloha ({(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč) po online podpisu smlouvy.
                <br />
                2. fáze: 50% doplatek ({(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč) až po předání díla s fotodokumentací.
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button
                type="button"
                onClick={() => {
                  setConfirmed((cur) => ({ ...cur, [scenario.key]: true }));
                  setShowPdfModal(false);
                }}
                style={{
                  background: "#34d399",
                  color: "#050706",
                  border: "none",
                  borderRadius: 999,
                  padding: "9px 20px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                Potvrdit nabídku & vystavit zálohu 50 %
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Window */}
      <div className="sd-window" style={{ border: "1px solid rgba(52,211,153,0.3)", borderRadius: 16, overflow: "hidden" }}>
        {/* Top Control Bar */}
        <div
          className="sd-bar"
          style={{
            background: "rgba(10,14,12,0.95)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "12px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 12px #34d399" }} />
            <span
              className="sd-bar-title"
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 12.5,
                fontWeight: 700,
                color: "#fafafa",
                letterSpacing: ".04em",
              }}
            >
              {isEn ? "OPERATIONAL COMMAND & 3D GIS DISPATCH HUB" : "OPERAČNÍ DISPEČINK & 3D GIS KALKULÁTOR"}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10,
                color: "#34d399",
                background: "rgba(52,211,153,0.12)",
                border: "1px solid rgba(52,211,153,0.3)",
                borderRadius: 4,
                padding: "2px 8px",
                fontWeight: 600,
              }}
            >
              {isEn ? "LIVE IN PRODUCTION" : "OSTRÝ PROVOZ"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a" }}>
              {isEn ? "View Layer:" : "Vrstvy:"}
            </span>
            <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.05)", padding: 2, borderRadius: 6, border: "1px solid rgba(255,255,255,0.1)" }}>
              <button
                type="button"
                onClick={() => setViewMode("photo-hud")}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  padding: "4px 10px",
                  borderRadius: 4,
                  border: "none",
                  background: isPhotoHud ? "#34d399" : "transparent",
                  color: isPhotoHud ? "#050706" : "#a1a1aa",
                  cursor: "pointer",
                  fontWeight: isPhotoHud ? 700 : 500,
                  transition: "all .15s ease",
                }}
              >
                {isEn ? "Real Photo + 3D HUD" : "Foto + 3D HUD"}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cad-mesh")}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  padding: "4px 10px",
                  borderRadius: 4,
                  border: "none",
                  background: viewMode === "cad-mesh" ? "#34d399" : "transparent",
                  color: viewMode === "cad-mesh" ? "#050706" : "#a1a1aa",
                  fontWeight: viewMode === "cad-mesh" ? 700 : 500,
                  cursor: "pointer",
                  transition: "all .15s ease",
                }}
              >
                3D LiDAR Mesh
              </button>
              <button
                type="button"
                onClick={() => setViewMode("2d")}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  padding: "4px 10px",
                  borderRadius: 4,
                  border: "none",
                  background: is2D ? "rgba(245,158,11,0.25)" : "transparent",
                  color: is2D ? "#f59e0b" : "#71717a",
                  cursor: "pointer",
                  fontWeight: is2D ? 700 : 500,
                  transition: "all .15s ease",
                }}
              >
                2D Katastr
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Responsive Cockpit */}
        <div className="sm-body dispatch-cockpit-body">
          {/* Left Inquiries / Rental Queue: Clean, Spacious, Structured */}
          <div
            className="sm-list hide-scrollbar"
            role="tablist"
            aria-label={isEn ? "Inquiries" : "Poptávky a zakázky"}
            style={{
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              background: "rgba(0,0,0,0.4)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10.5,
                color: "#71717a",
                letterSpacing: ".06em",
                textTransform: "uppercase",
                padding: "4px 6px 2px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{isEn ? "Active Requests" : "Poptávky k vyřízení"}</span>
              <span style={{ color: "#34d399", fontWeight: 700 }}>3 {isEn ? "sites" : "lokality"}</span>
            </div>

            {SCENARIOS.map((sc, i) => {
              const isActive = i === activeIdx;
              const hasConfirmed = Boolean(confirmed[sc.key]);
              return (
                <button
                  key={sc.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? "sm-item is-active" : "sm-item"}
                  onClick={() => setActiveIdx(i)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    gap: 8,
                    padding: "10px 12px",
                    borderRadius: 12,
                    textAlign: "left",
                    cursor: "pointer",
                    border: isActive ? "1px solid rgba(52,211,153,0.45)" : "1px solid rgba(255,255,255,0.07)",
                    borderLeft: isActive ? "3px solid #34d399" : "3px solid transparent",
                    background: isActive
                      ? "linear-gradient(180deg, rgba(52,211,153,0.12) 0%, rgba(10,18,14,0.85) 100%)"
                      : "rgba(255,255,255,0.02)",
                    boxShadow: isActive ? "0 4px 16px rgba(0,0,0,0.5)" : "none",
                    transition: "all .15s ease",
                    width: "100%",
                  }}
                >
                  {/* Card Header: Badge + Status */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 9.5,
                        color: isActive ? "#34d399" : "#a1a1aa",
                        letterSpacing: ".04em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        background: isActive ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.05)",
                        padding: "2px 7px",
                        borderRadius: 4,
                      }}
                    >
                      {text(sc.badge)}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 9.5,
                        color: hasConfirmed ? "#34d399" : "#71717a",
                        fontWeight: 600,
                      }}
                    >
                      {hasConfirmed ? (isEn ? "Deposit OK" : "Záloha 50% OK") : (isEn ? "Unverified" : "Čeká na hovor")}
                    </span>
                  </div>

                  {/* Thumbnail + Title & Address Row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
                    <div
                      style={{
                        width: 58,
                        height: 42,
                        borderRadius: 6,
                        overflow: "hidden",
                        position: "relative",
                        flexShrink: 0,
                        border: isActive ? "1px solid rgba(52,211,153,0.5)" : "1px solid rgba(255,255,255,0.1)",
                        background: "#090c0a",
                      }}
                    >
                      <img
                        src={sc.thumbnail}
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.6) 100%)",
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flex: 1 }}>
                      <b
                        style={{
                          fontFamily: "'Geist', sans-serif",
                          color: isActive ? "#ffffff" : "#e4e4e7",
                          fontSize: 13,
                          lineHeight: 1.3,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {text(sc.shortTitle)}
                      </b>
                      <small
                        style={{
                          fontFamily: "'Geist', sans-serif",
                          color: "#a1a1aa",
                          fontSize: 11,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {sc.address}
                      </small>
                    </div>
                  </div>

                  {/* Metrics & Price Strip */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: 6,
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                      fontSize: 11,
                      fontFamily: "'Geist Mono', monospace",
                      width: "100%",
                    }}
                  >
                    <span style={{ color: isActive ? "#34d399" : "#a1a1aa", fontWeight: 700 }}>
                      {sc.realArea3D} m² {sc.pitchAngle > 0 ? `(${sc.pitchAngle}°)` : ""}
                    </span>
                    <span style={{ color: "#fafafa", fontWeight: 700 }}>
                      {sc.targetPrice.toLocaleString("cs-CZ")} Kč
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Visual & Interactive Cockpit */}
          <div className="gi-view" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Top Interactive Tabs inside the Cockpit */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                paddingBottom: 10,
              }}
            >
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setActiveTab("cadastre")}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    padding: "6px 13px",
                    borderRadius: 6,
                    border: "1px solid",
                    borderColor: activeTab === "cadastre" ? "rgba(52,211,153,0.45)" : "rgba(255,255,255,0.08)",
                    background: activeTab === "cadastre" ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.02)",
                    color: activeTab === "cadastre" ? "#34d399" : "#a1a1aa",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {isEn ? "1. 3D GIS Geometry & Pitch" : "1. 3D GIS Geometrie & Sklon"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("route")}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    padding: "6px 13px",
                    borderRadius: 6,
                    border: "1px solid",
                    borderColor: activeTab === "route" ? "rgba(52,211,153,0.45)" : "rgba(255,255,255,0.08)",
                    background: activeTab === "route" ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.02)",
                    color: activeTab === "route" ? "#34d399" : "#a1a1aa",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {isEn ? "2. Route & Lodging Dispatch" : "2. Dispečink tras & ubytování"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("billing")}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    padding: "6px 13px",
                    borderRadius: 6,
                    border: "1px solid",
                    borderColor: activeTab === "billing" ? "rgba(52,211,153,0.45)" : "rgba(255,255,255,0.08)",
                    background: activeTab === "billing" ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.02)",
                    color: activeTab === "billing" ? "#34d399" : "#a1a1aa",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  {isEn ? "3. Staged Billing & Follow-up" : "3. Záloha, doplatek & follow-up"}
                </button>
              </div>

              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa" }}>
                {scenario.cadastreCode}
              </div>
            </div>

            {/* TAB 1: GIS 3D Geometry Canvas */}
            {activeTab === "cadastre" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Visual Vector Geometry Frame with Exact-Fit Real Photo Underlay */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "#080c0a",
                    padding: "16px 18px 12px",
                    overflow: "hidden",
                  }}
                >
                  {/* Canvas Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, position: "relative", zIndex: 3 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                          {!is2D
                            ? isPhotoHud
                              ? isEn
                                ? "Real Site Photograph + Calibrated 3D LiDAR Projection"
                                : "Reálná fotografie objektu + Kalibrovaná 3D LiDAR projekce"
                              : isEn
                                ? "LiDAR DMR 5G Elevation Mesh + Cadastral Polygon (True 3D Surface)"
                                : "LiDAR DMR 5G Výškový model + Katastrální polygon (Reálná 3D plocha)"
                            : isEn
                              ? "Standard 2D Cadastral Footprint (Underestimated Flat Area)"
                              : "Standardní 2D půdorys z katastru (Podstřelená plochá výměra)"}
                        </span>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#34d399", background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.3)", padding: "1px 6px", borderRadius: 3 }}>
                          {scenario.pointsCloudCount.toLocaleString()} {isEn ? "pts" : "bodů"}
                        </span>
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#fafafa", marginTop: 2 }}>
                        {scenario.address}
                      </div>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 6 }}>
                        {is2D && (
                          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, color: "#71717a", textDecoration: "line-through" }}>
                            {scenario.realArea3D} m²
                          </span>
                        )}
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 26, fontWeight: 800, color: !is2D ? "#34d399" : "#f59e0b", lineHeight: 1 }}>
                          {displayedArea} m²
                        </span>
                      </div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", marginTop: 3 }}>
                        {!is2D
                          ? scenario.pitchAngle > 0
                            ? isEn
                              ? `Computed with ${scenario.pitchAngle}° pitch (+${areaDiffPercent}%)`
                              : `Vypočteno se sklonem ${scenario.pitchAngle}° (+${areaDiffPercent} %)`
                            : isEn
                              ? "Flat terrain with 2° runoff gradient"
                              : "Rovinný sklon 2° s odtokovým žlabem"
                          : isEn
                            ? "Flat 2D projection (missing slope)"
                            : "Plochý 2D průmět (chybí sklon)"}
                      </div>
                    </div>
                  </div>

                  {/* Canvas Controls Bar (Photo Opacity + Point Cloud Toggle) */}
                  {isPhotoHud && (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, position: "relative", zIndex: 3 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, fontFamily: "'Geist Mono', monospace", color: "#a1a1aa" }}>
                        <span>Podklad:</span>
                        {[
                          { label: "30%", val: 0.35 },
                          { label: "70%", val: 0.7 },
                          { label: "100%", val: 0.95 },
                        ].map((btn) => (
                          <button
                            key={btn.label}
                            type="button"
                            onClick={() => setPhotoOpacity(btn.val)}
                            style={{
                              background: photoOpacity === btn.val ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.05)",
                              border: "1px solid",
                              borderColor: photoOpacity === btn.val ? "rgba(52,211,153,0.5)" : "rgba(255,255,255,0.1)",
                              color: photoOpacity === btn.val ? "#34d399" : "#71717a",
                              borderRadius: 4,
                              padding: "1px 6px",
                              cursor: "pointer",
                              fontSize: 10,
                            }}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button
                          type="button"
                          onClick={() => setShowPointsCloud((v) => !v)}
                          style={{
                            background: showPointsCloud ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.05)",
                            border: "1px solid",
                            borderColor: showPointsCloud ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.1)",
                            color: showPointsCloud ? "#34d399" : "#71717a",
                            borderRadius: 4,
                            padding: "2px 8px",
                            cursor: "pointer",
                            fontSize: 10,
                            fontFamily: "'Geist Mono', monospace",
                          }}
                        >
                          {showPointsCloud ? "Laserové body: ZAP" : "Laserové body: VYP"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* High-Tech Isometric Graphic for the Scenario (Aspect Ratio 16:9, ViewBox 688x384 matching 1376x768 exactly) */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "100%",
                      aspectRatio: "16 / 9",
                      maxHeight: 330,
                      position: "relative",
                      borderRadius: 10,
                      overflow: "hidden",
                    }}
                  >
                    <svg viewBox="0 0 688 384" style={{ width: "100%", height: "100%" }}>
                      <defs>
                        {/* Shading gradients */}
                        <linearGradient id="roofPlaneLeft" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity={isPhotoHud ? 0.35 : 0.5} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={isPhotoHud ? 0.15 : 0.22} />
                        </linearGradient>
                        <linearGradient id="roofDormerGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
                        </linearGradient>
                        <linearGradient id="canopyGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#059669" stopOpacity="0.22" />
                        </linearGradient>
                        <linearGradient id="dormerCheekGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity={isPhotoHud ? 0.45 : 0.55} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={isPhotoHud ? 0.2 : 0.3} />
                        </linearGradient>
                        <linearGradient id="hallFacadeMain" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#34d399" stopOpacity={isPhotoHud ? 0.32 : 0.45} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={isPhotoHud ? 0.14 : 0.22} />
                        </linearGradient>
                        <linearGradient id="hallFacadeSide" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity={isPhotoHud ? 0.25 : 0.35} />
                          <stop offset="100%" stopColor="#047857" stopOpacity={isPhotoHud ? 0.12 : 0.18} />
                        </linearGradient>
                        <radialGradient id="stainGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
                          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="photoVignette" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#080c0a" stopOpacity="0.35" />
                          <stop offset="50%" stopColor="#080c0a" stopOpacity="0.1" />
                          <stop offset="100%" stopColor="#080c0a" stopOpacity="0.65" />
                        </linearGradient>
                      </defs>

                      {/* LAYER 1: REAL SITE PHOTOGRAPH */}
                      {isPhotoHud && (
                        <g>
                          <image
                            href={scenario.photoUrl}
                            x="0"
                            y="0"
                            width="688"
                            height="384"
                            preserveAspectRatio="none"
                            opacity={photoOpacity}
                          />
                          <rect width="688" height="384" fill="url(#photoVignette)" />
                        </g>
                      )}

                      {/* Subdued CAD Grid (when in pure CAD mode or dark underlay) */}
                      {!isPhotoHud && (
                        <g stroke="rgba(52,211,153,0.1)" strokeWidth="1">
                          <line x1="30" y1="340" x2="658" y2="340" />
                          <line x1="50" y1="365" x2="344" y2="280" strokeDasharray="3 3" />
                          <line x1="344" y1="280" x2="638" y2="365" strokeDasharray="3 3" />
                        </g>
                      )}

                      {/* SCENARIO 1: ROOF (RD Brno) - Pixel-calibrated to roof-brno.jpg 1376x768 -> SVG 688x384
                          Photometrically verified (corner-to-corner):
                          Apex (hřeben vlevo):       (181, 36)
                          Ridge right end (vrchol):  (498, 88) - přesný pravý vrchol hřebene
                          Right verge corner (okap): (622, 238) - přesný pravý okraj okapu nad garáží
                          Left eave corner (okap):   (275, 220)
                          Dormer ridge peak:         (457, 93), base meeting roof: (446, 80)
                          Dormer front eaves:        (416, 140) and (496, 156)
                          Dormer window:             (424, 152 to 189)
                          Velux 1 (left of chimney): (388, 77)
                          Velux 2 (right of dormer): (496, 155)
                      */}
                      {scenario.type === "roof" && (
                        <>
                          {!is2D ? (
                            /* 3D LiDAR Projection - calibrated to roof-brno.jpg */
                            <g>
                              {/* Main Pitched Roof Polygon with exact gutter geometry:
                                  Left-eave (270,223) -> Main gutter (415,220) -> Canopy step down (433,237) -> Canopy gutter (517,236) -> Canopy step up (507,219) -> Mid gutter (582,219) -> Garage step (582,237) -> Garage gutter (642,242) -> Ridge-end (495,87) -> Apex (181,36) */}
                              <polygon
                                points="270,223 415,220 433,237 517,236 507,219 582,219 582,237 642,242 495,87 181,36"
                                fill="url(#roofPlaneLeft)"
                                stroke="#34d399"
                                strokeWidth="2.5"
                              />

                              {/* Ridge Line: apex to ridge-end */}
                              <line x1="181" y1="36" x2="495" y2="87" stroke="#ffffff" strokeWidth="3" />
                              <circle cx="181" cy="36" r="4" fill="#ffffff" />
                              <circle cx="495" cy="87" r="4" fill="#ffffff" />

                              {/* Left Verge: apex down to left eave corner */}
                              <line x1="181" y1="36" x2="270" y2="223" stroke="#34d399" strokeWidth="2.5" />

                              {/* Stepped Front Eaves & Gutters - exactly aligned to physical gutters */}
                              {/* 1. Left main gutter section */}
                              <line x1="270" y1="223" x2="415" y2="220" stroke="#34d399" strokeWidth="2.5" />
                              {/* 2. Entrance canopy left step down */}
                              <line x1="415" y1="220" x2="433" y2="237" stroke="#34d399" strokeWidth="2.5" />
                              {/* 3. Entrance canopy front gutter */}
                              <line x1="433" y1="237" x2="517" y2="236" stroke="#34d399" strokeWidth="2.5" />
                              {/* 4. Entrance canopy right step up */}
                              <line x1="517" y1="236" x2="507" y2="219" stroke="#34d399" strokeWidth="2.5" />
                              {/* 5. Middle gutter section above window - extends fully to roof end cap */}
                              <line x1="507" y1="219" x2="582" y2="219" stroke="#34d399" strokeWidth="2.5" />
                              {/* 6. Step down to garage gutter at gable wall */}
                              <line x1="582" y1="219" x2="582" y2="237" stroke="#34d399" strokeWidth="2.5" />
                              {/* 7. Garage eave gutter - horizontal along garage wall to corner */}
                              <line x1="582" y1="237" x2="642" y2="242" stroke="#34d399" strokeWidth="2.5" />

                              {/* Right Verge: ridge-end down to right-eave corner */}
                              <line x1="495" y1="87" x2="642" y2="242" stroke="#34d399" strokeWidth="2.5" />
                              <circle cx="642" cy="242" r="3.5" fill="#34d399" />

                              {/* Entrance Canopy Protrusion Highlight */}
                              <polygon
                                points="416,182 485,185 517,236 433,237"
                                fill="url(#canopyGrad)"
                                stroke="#38bdf8"
                                strokeWidth="1.4"
                                strokeDasharray="3 2"
                              />
                              <text
                                x="475"
                                y="226"
                                textAnchor="middle"
                                fill="#38bdf8"
                                fontSize="8"
                                fontFamily="'Geist Mono', monospace"
                                fontWeight="700"
                              >
                                Vstupní stříška (+3,8 m²)
                              </text>

                              {/* Dormer (Vikýř) */}
                              {/* Dormer left roof slope */}
                              <polygon
                                points="446,80 457,93 416,140 410,126"
                                fill="url(#roofDormerGrad)"
                                stroke="#34d399"
                                strokeWidth="1.8"
                              />
                              {/* Dormer right roof slope */}
                              <polygon
                                points="446,80 457,93 496,156 486,142"
                                fill="url(#roofDormerGrad)"
                                stroke="#34d399"
                                strokeWidth="1.8"
                              />
                              {/* Dormer ridge (apex point) */}
                              <line x1="446" y1="80" x2="457" y2="93" stroke="#ffffff" strokeWidth="2.5" />
                              <circle cx="457" cy="93" r="3.5" fill="#ffffff" />

                              {/* Dormer front pediment (triangular gable face) */}
                              <polygon
                                points="457,93 416,140 496,156"
                                fill="rgba(52,211,153,0.22)"
                                stroke="#34d399"
                                strokeWidth="1.5"
                              />
                              {/* Dormer window cutout - double window with mullion and transom */}
                              <polygon
                                points="423,153 465,155 465,189 423,187"
                                fill="rgba(0,0,0,0.85)"
                                stroke="#38bdf8"
                                strokeWidth="1.5"
                              />
                              <line x1="444" y1="154" x2="444" y2="188" stroke="#38bdf8" strokeWidth="1" />
                              <line x1="423" y1="171" x2="465" y2="171" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="2 1" />
                              <text x="444" y="167" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Okno
                              </text>
                              <text x="444" y="183" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="'Geist Mono', monospace">
                                -1,4 m²
                              </text>

                              {/* Valley gutter lines (Úžlabí) */}
                              <line x1="446" y1="80" x2="410" y2="126" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
                              <line x1="446" y1="80" x2="486" y2="142" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />

                              {/* Dormer spec callout */}
                              <path d="M 457,93 L 485,64 L 545,64" fill="none" stroke="#34d399" strokeWidth="1.2" />
                              <circle cx="457" cy="93" r="2.5" fill="#34d399" />
                              <text x="550" y="62" fill="#34d399" fontSize="10.5" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Vikýř · Exteriér +13,6 m²
                              </text>
                              <text x="550" y="74" fill="#a1a1aa" fontSize="9" fontFamily="'Geist Mono', monospace">
                                Krytina stříšky i boční opláštění v ceně
                              </text>

                              {/* Velux Skylights - exact physical coordinates */}
                              {/* Velux 1 (left of chimney) */}
                              <polygon
                                points="380,69 407,75 416,101 388,96"
                                fill="rgba(0,0,0,0.85)"
                                stroke="#38bdf8"
                                strokeWidth="1.4"
                              />
                              <polygon
                                points="382,71 405,76 414,99 390,94"
                                fill="rgba(56,189,248,0.35)"
                                stroke="rgba(255,255,255,0.7)"
                                strokeWidth="0.8"
                              />

                              {/* Velux 2 (right of dormer) */}
                              <polygon
                                points="492,155 524,163 555,208 523,200"
                                fill="rgba(0,0,0,0.85)"
                                stroke="#38bdf8"
                                strokeWidth="1.4"
                              />
                              <polygon
                                points="496,157 521,164 551,205 526,198"
                                fill="rgba(56,189,248,0.35)"
                                stroke="rgba(255,255,255,0.7)"
                                strokeWidth="0.8"
                              />
                              {/* Pill label for Velux 2 */}
                              <rect x="536" y="174" width="98" height="16" rx="4" fill="rgba(10,18,14,0.9)" stroke="rgba(56,189,248,0.45)" strokeWidth="0.8" />
                              <text x="541" y="186" fill="#38bdf8" fontSize="8.5" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Velux 2× (-3,2 m²)
                              </text>

                              {/* LiDAR Point Cloud: strictly along roof tiles */}
                              {showPointsCloud && (
                                <g fill="#6ee7b7" opacity={isPhotoHud ? 0.9 : 0.8}>
                                  {/* Ridge row */}
                                  <circle cx="230" cy="47" r="2" />
                                  <circle cx="285" cy="58" r="2" />
                                  <circle cx="340" cy="68" r="2" />
                                  <circle cx="380" cy="77" r="2" />
                                  <circle cx="480" cy="90" r="2" />
                                  {/* Upper slope */}
                                  <circle cx="250" cy="90" r="2" fill="#34d399" />
                                  <circle cx="300" cy="102" r="2" fill="#34d399" />
                                  <circle cx="350" cy="115" r="2" fill="#34d399" />
                                  <circle cx="480" cy="130" r="2" fill="#34d399" />
                                  {/* Mid slope */}
                                  <circle cx="270" cy="145" r="2" fill="#34d399" />
                                  <circle cx="320" cy="158" r="2" fill="#34d399" />
                                  <circle cx="370" cy="170" r="2" fill="#34d399" />
                                  <circle cx="560" cy="170" r="2" fill="#34d399" />
                                  <circle cx="600" cy="195" r="2" fill="#34d399" />
                                  {/* Eaves row */}
                                  <circle cx="290" cy="205" r="2" fill="#10b981" />
                                  <circle cx="340" cy="210" r="2" fill="#10b981" />
                                  <circle cx="400" cy="214" r="2" fill="#10b981" />
                                  <circle cx="535" cy="225" r="2" fill="#10b981" />
                                  <circle cx="585" cy="230" r="2" fill="#10b981" />
                                  <circle cx="630" cy="238" r="2" fill="#10b981" />
                                </g>
                              )}

                              {/* Overhang Callout */}
                              <line x1="270" y1="223" x2="245" y2="238" stroke="#34d399" strokeWidth="1.4" strokeDasharray="2 2" />
                              <text x="165" y="252" fill="#ffffff" fontSize="10" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Přesah okapu: +0,5 m
                              </text>

                              {/* Pitch Angle Arc at left eave */}
                              <path d="M 270,223 L 305,223 A 35 35 0 0 0 290,193 Z" fill="rgba(52,211,153,0.4)" stroke="#34d399" strokeWidth="1.5" />
                              <text x="310" y="209" fill="#34d399" fontSize="12" fontFamily="'Geist Mono', monospace" fontWeight="800">
                                ∠ 35° sklon
                              </text>

                              {/* Elevation Gauge on Right */}
                              <g opacity="0.9">
                                <line x1="665" y1="36" x2="665" y2="244" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeDasharray="2 2" />
                                <line x1="658" y1="36" x2="672" y2="36" stroke="#34d399" strokeWidth="2" />
                                <text x="653" y="29" textAnchor="end" fill="#34d399" fontSize="10" fontFamily="'Geist Mono', monospace" fontWeight="700">284 m (hřeben)</text>
                                <line x1="658" y1="244" x2="672" y2="244" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                                <text x="653" y="256" textAnchor="end" fill="#a1a1aa" fontSize="10" fontFamily="'Geist Mono', monospace">280 m (okap)</text>
                              </g>

                              {/* Ridge label above photo */}
                              <text x="290" y="24" fill="#ffffff" fontSize="11" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Hřeben střechy: 284 m n.m. (ČÚZK DMR 5G)
                              </text>
                            </g>
                          ) : (
                            /* Flat 2D Katastr view */
                            <g>
                              <polygon
                                points="270,223 642,242 495,175 181,165"
                                fill="rgba(245,158,11,0.22)"
                                stroke="#f59e0b"
                                strokeWidth="2.5"
                              />
                              <line x1="270" y1="223" x2="642" y2="242" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="360" y="195" fill="#f59e0b" fontSize="14" fontFamily="'Geist Mono', monospace" fontWeight="800">
                                2D Katastr: 184 m²
                              </text>
                              <text x="250" y="215" fill="#fca5a5" fontSize="11" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Chybí sklon střechy 35° → Podstřelení o 41 m² (-22 %)
                              </text>
                            </g>
                          )}
                        </>
                      )}

                      {/* SCENARIO 2: INDUSTRIAL HALL FACADE (Areál Pardubice) - Pixel-calibrated to hall-pardubice.jpg */}
                      {/* Photo 1376x768 -> SVG 688x384 (1:2 scale). Key features:
                          Atika top: y=59 (sky-to-structure transition)
                          Antracit top band: y=59-86
                          Light PUR panels: y=87-215, joints at y=86, 130, 173, 215
                          Dock doors: top=y=216, bottom=y=296, 4 doors spaced evenly
                          Ground concrete: y=316+ */}
                      {scenario.type === "hall" && (
                        <>
                          {!is2D ? (
                            /* 3D LiDAR Projection - calibrated to frontal hall photo */
                            <g>
                              {/* Main Facade Envelope: atika y=59 to ground y=296 */}
                              <polygon
                                points="28,59 660,59 660,296 28,296"
                                fill="url(#hallFacadeMain)"
                                stroke="#34d399"
                                strokeWidth="2.5"
                              />

                              {/* Atika (Parapet) Top Edge */}
                              <line x1="28" y1="59" x2="660" y2="59" stroke="#ffffff" strokeWidth="3" />
                              <circle cx="28" cy="59" r="4" fill="#ffffff" />
                              <circle cx="660" cy="59" r="4" fill="#ffffff" />

                              {/* Dark Antracit Top Band Overlay (y=59-86) */}
                              <rect x="28" y="59" width="632" height="27"
                                fill="rgba(30,35,33,0.55)" stroke="none" />

                              {/* Horizontal PUR Panel Joint Lines (calibrated from photo) */}
                              <g stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeDasharray="6 4">
                                <line x1="28" y1="86"  x2="660" y2="86"  />
                                <line x1="28" y1="130" x2="660" y2="130" />
                                <line x1="28" y1="173" x2="660" y2="173" />
                                <line x1="28" y1="216" x2="660" y2="216" />
                              </g>

                              {/* 4 Sectional Loading Dock Doors - calibrated pixel positions:
                                  Dock 1: x=55-155, Dock 2: x=193-293, Dock 3: x=331-431, Dock 4: x=469-569
                                  All doors: top=y=216, bottom=y=296 */}
                              <g fill="rgba(8,10,9,0.78)" stroke="#38bdf8" strokeWidth="1.6">
                                <rect x="55"  y="216" width="100" height="80" rx="4" />
                                <rect x="193" y="216" width="100" height="80" rx="4" />
                                <rect x="331" y="216" width="100" height="80" rx="4" />
                                <rect x="469" y="216" width="100" height="80" rx="4" />
                              </g>
                              {/* Dock door shutter detail lines */}
                              <g stroke="rgba(56,189,248,0.35)" strokeWidth="0.8">
                                {[0,1,2,3].map(d => {
                                  const bx = [55,193,331,469][d];
                                  return [220,228,236,244,252,260,268,276,284].map(hy => (
                                    <line key={`sh${d}_${hy}`} x1={bx+4} y1={hy} x2={bx+96} y2={hy} />
                                  ));
                                })}
                              </g>
                              {/* Dock labels */}
                              <text x="105"  y="310" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">Vrata 01</text>
                              <text x="243"  y="310" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">Vrata 02</text>
                              <text x="381"  y="310" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">Vrata 03</text>
                              <text x="519"  y="310" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">Vrata 04</text>
                              {/* Dock deduction line */}
                              <text x="344" y="322" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="600">
                                4× sekční vrata s límci (-56 m²) · odpočtena
                              </text>

                              {/* Articulated Boom Lift sweep circle - positioned on upper facade zone */}
                              <circle cx="490" cy="140" r="38" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
                              <text x="490" y="136" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">Kloubová plošina</text>
                              <text x="490" y="147" textAnchor="middle" fill="#34d399" fontSize="8.5" fontFamily="'Geist Mono', monospace" fontWeight="700">16 m · 90 °C / 220 bar</text>
                              <text x="490" y="158" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="'Geist Mono', monospace">aktivní alkalická pěna</text>

                              {/* Height Gauge on Left */}
                              <g opacity="0.92">
                                <line x1="12" y1="59" x2="12" y2="296" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
                                <line x1="6"  y1="59"  x2="18" y2="59"  stroke="#34d399" strokeWidth="2" />
                                <text x="22" y="55" fill="#34d399" fontSize="10" fontFamily="'Geist Mono', monospace" fontWeight="700">Atika +8,5 m</text>
                                <line x1="6"  y1="296" x2="18" y2="296" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                                <text x="22" y="300" fill="#a1a1aa" fontSize="10" fontFamily="'Geist Mono', monospace">Rampa ±0,0 m</text>
                              </g>

                              {/* Top Facade Label */}
                              <text x="344" y="46" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontFamily="'Geist Mono', monospace" fontWeight="800">
                                Fasáda logistické haly: 1 280 m² (PUR/PIR panely · výška 8,5 m)
                              </text>

                              {/* Soot contamination hotspot near dock 4 */}
                              <ellipse cx="519" cy="289" rx="44" ry="10" fill="url(#stainGlow)" />
                              <text x="519" y="292" textAnchor="middle" fill="#f59e0b" fontSize="8.5" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Saze z expedice (45 %)
                              </text>

                              {/* LiDAR Point Cloud */}
                              {showPointsCloud && (
                                <g fill="#6ee7b7" opacity={isPhotoHud ? 0.9 : 0.8}>
                                  {/* Atika row */}
                                  {[80,152,224,296,368,440,512,584,648].map(cx => (
                                    <circle key={`pa${cx}`} cx={cx} cy="59" r="2" />
                                  ))}
                                  {/* Panel tier 1 */}
                                  {[90,190,290,390,490,590].map(cx => (
                                    <circle key={`t1${cx}`} cx={cx} cy="86" r="2" fill="#34d399" />
                                  ))}
                                  {/* Panel tier 2 */}
                                  {[70,180,310,440,570,640].map(cx => (
                                    <circle key={`t2${cx}`} cx={cx} cy="130" r="2" fill="#34d399" />
                                  ))}
                                  {/* Panel tier 3 */}
                                  {[110,250,370,510,630].map(cx => (
                                    <circle key={`t3${cx}`} cx={cx} cy="173" r="2" fill="#10b981" />
                                  ))}
                                </g>
                              )}
                            </g>
                          ) : (
                            /* Flat 2D Katastr footprint view of the hall */
                            <g>
                              <polygon
                                points="60,296 628,296 590,355 98,355"
                                fill="rgba(245,158,11,0.22)"
                                stroke="#f59e0b"
                                strokeWidth="2.5"
                              />
                              <text x="344" y="325" textAnchor="middle" fill="#f59e0b" fontSize="14" fontFamily="'Geist Mono', monospace" fontWeight="800">
                                2D Katastr: 980 m² (půdorys pozemku)
                              </text>
                              <text x="344" y="342" textAnchor="middle" fill="#fca5a5" fontSize="11" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                Chybí svislá plocha fasády 8,5 m → Reálne opláštění k mytí 1 280 m² (+31 %)
                              </text>
                            </g>
                          )}
                        </>
                      )}

                      {/* SCENARIO 3: SCAFFOLDING (Půjčovna lešení Hradec) - Calibrated to exact frontal scaffolding in scaffolding-hradec.jpg */}
                      {scenario.type === "scaffolding" && (
                        <g>
                          {/* 5 Working Platform Levels: Perfectly horizontal lines running across the real platforms from x:106 to x:615 */}
                          {[
                            { y: 64, label: "5. patro (+10 m)" },
                            { y: 117, label: "4. patro (+8 m)" },
                            { y: 170, label: "3. patro (+6 m)" },
                            { y: 222, label: "2. patro (+4 m)" },
                            { y: 250, label: "1. patro / Záchytná stříška" },
                          ].map((lvl) => (
                            <g key={lvl.y}>
                              {/* Horizontal platform deck */}
                              <line x1="106" y1={lvl.y} x2="615" y2={lvl.y} stroke="#34d399" strokeWidth="2.8" />
                              {/* Safety toeboard */}
                              <line x1="106" y1={lvl.y + 3} x2="615" y2={lvl.y + 3} stroke="#f59e0b" strokeWidth="1.5" />
                              <text x="622" y={lvl.y + 3} fill="#34d399" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">
                                {lvl.label}
                              </text>
                            </g>
                          ))}

                          {/* 8 Vertical Standard Legs / Columns: Perfectly vertical uprights from y:18 to y:350 */}
                          {[106, 163, 265, 317, 368, 420, 522, 615].map((x) => (
                            <g key={x}>
                              <line x1={x} y1="350" x2={x} y2="18" stroke="#ffffff" strokeWidth="2" />
                              {/* Screw jack base plate at ground level */}
                              <rect x={x - 6} y="347" width="12" height="6" fill="#34d399" />
                            </g>
                          ))}

                          {/* Diagonal Wind Braces matching real scaffolding structure */}
                          <line x1="106" y1="222" x2="163" y2="117" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="3 3" />
                          <line x1="163" y1="117" x2="265" y2="18" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="3 3" />
                          <line x1="420" y1="222" x2="522" y2="117" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="3 3" />
                          <line x1="522" y1="117" x2="615" y2="18" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="3 3" />

                          {/* Safety Netting Highlight matching green mesh on photo */}
                          <rect x="175" y="45" width="245" height="197" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.3)" strokeWidth="1" strokeDasharray="4 4" />

                          {/* Dimension Envelope Annotation */}
                          <text x="360" y="14" textAnchor="middle" fill="#34d399" fontSize="12" fontFamily="'Geist Mono', monospace" fontWeight="800">
                            Fasádní rámová sestava: 40 m × 8 m = 320 m²
                          </text>
                          <text x="360" y="372" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="'Geist Mono', monospace" fontWeight="700">
                            Kauce 30 000 Kč spárována · Revize ČSN EN 12811-1 (Nosnost 200 kg/m²)
                          </text>
                        </g>
                      )}
                    </svg>
                  </div>

                  {/* Canvas Footer Metadata Strip */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      paddingTop: 10,
                      marginTop: 6,
                      flexWrap: "wrap",
                      gap: 10,
                      position: "relative",
                      zIndex: 3,
                    }}
                  >
                    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                      <div>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                          {isEn ? "Vision AI Surface:" : "Detekce krytiny (Vision LLM):"}{" "}
                        </span>
                        <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#ffffff" }}>
                          {text(scenario.material)}
                        </span>
                      </div>
                      <div>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                          {isEn ? "Contamination:" : "Znečištění:"}{" "}
                        </span>
                        <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#d4d4d8" }}>
                          {text(scenario.contamination)}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: !is2D ? "#34d399" : "#f59e0b", fontWeight: 700 }}>
                      {text(scenario.deductions)}
                    </div>
                  </div>
                </div>

                {/* Instant Quoting Strip */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
                  <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)", padding: "12px 14px" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                      {isEn ? "Preliminary Quote" : "Předkalkulace celkem"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#ffffff", marginTop: 2 }}>
                      {scenario.targetPrice.toLocaleString("cs-CZ")} Kč bez DPH
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#34d399", marginTop: 2 }}>
                      {isEn ? "Ready in 7 seconds" : "Spočteno do 7 sekund"}
                    </div>
                  </div>

                  <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)", padding: "12px 14px" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                      {isEn ? "50% Upfront Deposit" : "Záloha 50 % při podpisu"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#34d399", marginTop: 2 }}>
                      {(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", marginTop: 2 }}>
                      {isEn ? "Auto-billed after call" : "Automatické vystavení po hovoru"}
                    </div>
                  </div>

                  <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)", padding: "12px 14px" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                      {isEn ? "Sales Response Time" : "Rychlost reakce obchodu"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#34d399", marginTop: 2 }}>
                      {isEn ? "< 2 minutes" : "Do 2 minut"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", marginTop: 2 }}>
                      {isEn ? "Calling with verified m²" : "Hovor s ověřenou výměrou"}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Route & Lodging Dispatch */}
            {activeTab === "route" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Visual GPS Transit Route Graphic */}
                <div
                  style={{
                    border: "1px solid rgba(52,211,153,0.3)",
                    borderRadius: 14,
                    background: "radial-gradient(130% 120% at 50% 10%, rgba(52,211,153,0.08) 0%, rgba(8,11,9,0.96) 75%)",
                    padding: "16px 20px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>
                        {isEn ? "OPTIMIZED CREW DISPATCH CORRIDOR" : "OPTIMALIZOVANÝ KORIDOR TRASY & PŘEJEZDŮ"}
                      </span>
                    </div>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#ffffff", background: "rgba(52,211,153,0.25)", border: "1px solid rgba(52,211,153,0.4)", padding: "2px 10px", borderRadius: 4, fontWeight: 700 }}>
                      {isEn ? `Transit Saved: ${scenario.transitSavedKm} km` : `Ušetřeno: ${scenario.transitSavedKm} km (${scenario.transitSavingsCz.toLocaleString("cs-CZ")} Kč/den)`}
                    </span>
                  </div>

                  {/* Visual Route SVG Map */}
                  <div style={{ height: 160, width: "100%", position: "relative" }}>
                    <svg viewBox="0 0 520 160" style={{ width: "100%", height: "100%" }}>
                      {/* Regional Highway Vector Grid */}
                      <path d="M 20,40 Q 180,80 340,30 T 500,90" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                      <path d="M 60,140 Q 240,60 480,120" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />

                      {/* Active Dispatch Corridor line */}
                      <path
                        d="M 80,105 C 150,45 220,115 270,75 S 400,125 440,85"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="3"
                        strokeDasharray="6 4"
                      />

                      {/* Waypoint 1: Morning Previous Job */}
                      <g transform="translate(80, 105)">
                        <circle cx="0" cy="0" r="10" fill="rgba(255,255,255,0.1)" stroke="#a1a1aa" strokeWidth="1.5" />
                        <circle cx="0" cy="0" r="4" fill="#a1a1aa" />
                        <text x="-30" y="24" fill="#a1a1aa" fontSize="9.5" fontFamily="'Geist Mono', monospace">
                          1. {scenario.previousJobCity} (08:45)
                        </text>
                      </g>

                      {/* Mileage Badge Leg 1 */}
                      <g transform="translate(165, 68)">
                        <rect x="-35" y="-10" width="70" height="20" rx="4" fill="rgba(10,14,12,0.9)" stroke="rgba(52,211,153,0.4)" strokeWidth="1" />
                        <text x="0" y="4" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="'Geist Mono', monospace" fontWeight="700">
                          +{scenario.transitKm} km (19 min)
                        </text>
                      </g>

                      {/* Waypoint 2: Current Active Job (Hero Node) */}
                      <g transform="translate(270, 75)">
                        <circle cx="0" cy="0" r="18" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="2" />
                        <circle cx="0" cy="0" r="6" fill="#34d399" />
                        <text x="0" y="-24" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="'Geist', sans-serif" fontWeight="700">
                          2. {scenario.currentCity} (Aktivní zakázka)
                        </text>
                        <text x="0" y="32" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="'Geist Mono', monospace">
                          {text(scenario.crewName)}
                        </text>
                      </g>

                      {/* Mileage Badge Leg 2 */}
                      <g transform="translate(360, 110)">
                        <rect x="-35" y="-10" width="70" height="20" rx="4" fill="rgba(10,14,12,0.9)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                        <text x="0" y="4" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="'Geist Mono', monospace">
                          +18 km do uzlu
                        </text>
                      </g>

                      {/* Waypoint 3: Next Hub / Lodging */}
                      <g transform="translate(440, 85)">
                        <circle cx="0" cy="0" r="10" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="1.5" />
                        <circle cx="0" cy="0" r="4" fill="#38bdf8" />
                        <text x="-40" y="24" fill="#38bdf8" fontSize="9.5" fontFamily="'Geist Mono', monospace">
                          3. {scenario.nextCity} (Ubytování)
                        </text>
                      </g>
                    </svg>
                  </div>

                  {/* Route Steps Description */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10, marginTop: 10, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 12 }}>
                    <div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase" }}>
                        {isEn ? "Morning Job" : "1. Ranní dokončení"}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#d4d4d8", marginTop: 2 }}>
                        {text(scenario.previousJob)}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#34d399", textTransform: "uppercase", fontWeight: 700 }}>
                        {isEn ? "Current Work Window" : "2. Realizační okno"}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#ffffff", fontWeight: 600, marginTop: 2 }}>
                        {scenario.address} · {scenario.transitKm} km přejezd
                      </div>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#38bdf8", textTransform: "uppercase" }}>
                        {isEn ? "Overnight Lodging" : "3. Nocleh a páteční uzel"}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#d4d4d8", marginTop: 2 }}>
                        {text(scenario.lodgingRecommendation)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fleet & Telematics Strip */}
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 10 }}>
                  <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)", padding: "12px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", textTransform: "uppercase" }}>
                        {isEn ? "Assigned Vehicle & Equipment Fleet" : "Přiřazený vůz & technologické vybavení"}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#34d399", background: "rgba(52,211,153,0.15)", padding: "1px 6px", borderRadius: 3, fontWeight: 700 }}>
                        {scenario.fleetCode}
                      </span>
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#ffffff", fontWeight: 600 }}>
                      {text(scenario.vehicle)}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", marginTop: 4 }}>
                      {text(scenario.equipmentAllocated)}
                    </div>
                  </div>

                  <div style={{ border: "1px solid rgba(52,211,153,0.2)", borderRadius: 10, background: "rgba(52,211,153,0.04)", padding: "12px 16px" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", textTransform: "uppercase", marginBottom: 4, fontWeight: 700 }}>
                      {isEn ? "Zero-Backtracking Clustering" : "Shlukování montážních part"}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#fafafa", lineHeight: 1.45 }}>
                      {isEn
                        ? "1 crew handles roofs & residential high-reach jobs all week; 2nd crew handles industrial hall facades & logistics parks."
                        : "Parta A má celý týden zakázky střech rodinných domů (výšková technika), Parta B myje fasády průmyslových hal s vysokozdvižnou plošinou."}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Staged Billing & Automated Follow-up */}
            {activeTab === "billing" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* 4-Stage Lifecycle Stepper */}
                <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, background: "rgba(255,255,255,0.02)", padding: "16px 20px" }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
                    {isEn ? "STAGED BILLING & POST-COMPLETION LIFECYCLE" : "AUTOMATIZOVANÝ FAKTURAČNÍ A POPRODEJNÍ CYKLUS"}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
                    {/* Step 1 */}
                    <div style={{ border: "1px solid rgba(52,211,153,0.4)", borderRadius: 8, background: "rgba(52,211,153,0.08)", padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#34d399", fontWeight: 700 }}>1. KATASTR & 3D</div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#ffffff", marginTop: 2 }}>{displayedArea} m² ověřeno</div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", marginTop: 2 }}>Do 7 s</div>
                    </div>

                    {/* Step 2 */}
                    <div style={{ border: isConfirmed ? "1px solid rgba(52,211,153,0.5)" : "1px solid rgba(255,255,255,0.12)", borderRadius: 8, background: isConfirmed ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.03)", padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: isConfirmed ? "#34d399" : "#fafafa", fontWeight: 700 }}>2. ZÁLOHA 50 %</div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#ffffff", marginTop: 2 }}>{(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč</div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: isConfirmed ? "#34d399" : "#71717a", marginTop: 2 }}>
                        {isConfirmed ? (isEn ? "Issued & paired" : "Vystaveno & spárováno") : (isEn ? "Pending call" : "Po potvrzení")}
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, background: "rgba(255,255,255,0.02)", padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa" }}>3. PŘEDÁNÍ DÍLA</div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#d4d4d8", marginTop: 2 }}>Digitální protokol</div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a", marginTop: 2 }}>Podpis na mobilu</div>
                    </div>

                    {/* Step 4 */}
                    <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, background: "rgba(255,255,255,0.02)", padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa" }}>4. DOPLATEK 50 %</div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#d4d4d8", marginTop: 2 }}>{(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč</div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a", marginTop: 2 }}>Po předání</div>
                    </div>

                    {/* Step 5 */}
                    <div style={{ border: "1px solid rgba(56,189,248,0.3)", borderRadius: 8, background: "rgba(56,189,248,0.05)", padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#38bdf8", fontWeight: 700 }}>5. FOLLOW-UP</div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 600, color: "#ffffff", marginTop: 2 }}>Google recenze</div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#38bdf8", marginTop: 2 }}>T+7 & T+14 dní</div>
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdown Strip with QR Code & SMS simulation */}
                <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 12 }}>
                  {/* Staged Invoice Breakout with Simulated QR Code */}
                  <div style={{ border: "1px solid rgba(52,211,153,0.3)", borderRadius: 10, background: "rgba(52,211,153,0.04)", padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", fontWeight: 700, textTransform: "uppercase" }}>
                        {isEn ? "STAGED BILLING & QR PAYMENT" : "DVOJÍ FAKTURACE S QR KÓDEM"}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#fafafa", background: "rgba(52,211,153,0.2)", padding: "1px 6px", borderRadius: 3 }}>
                        VS #{scenario.variableSymbol}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      {/* Realistic SVG QR Payment Mockup */}
                      <div style={{ width: 72, height: 72, background: "#ffffff", padding: 4, borderRadius: 6, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg viewBox="0 0 25 25" style={{ width: "100%", height: "100%" }} shapeRendering="crispEdges">
                          {/* Corner Finder Pattern Top-Left */}
                          <rect x="0" y="0" width="7" height="7" fill="#000000" />
                          <rect x="1" y="1" width="5" height="5" fill="#ffffff" />
                          <rect x="2" y="2" width="3" height="3" fill="#000000" />
                          {/* Corner Finder Pattern Top-Right */}
                          <rect x="18" y="0" width="7" height="7" fill="#000000" />
                          <rect x="19" y="1" width="5" height="5" fill="#ffffff" />
                          <rect x="20" y="2" width="3" height="3" fill="#000000" />
                          {/* Corner Finder Pattern Bottom-Left */}
                          <rect x="0" y="18" width="7" height="7" fill="#000000" />
                          <rect x="1" y="19" width="5" height="5" fill="#ffffff" />
                          <rect x="2" y="20" width="3" height="3" fill="#000000" />
                          {/* QR Data Pattern Dots */}
                          <rect x="9" y="1" width="2" height="2" fill="#000000" />
                          <rect x="13" y="1" width="1" height="3" fill="#000000" />
                          <rect x="15" y="4" width="2" height="2" fill="#000000" />
                          <rect x="8" y="8" width="2" height="2" fill="#000000" />
                          <rect x="12" y="8" width="3" height="1" fill="#000000" />
                          <rect x="18" y="9" width="2" height="2" fill="#000000" />
                          <rect x="1" y="9" width="3" height="1" fill="#000000" />
                          <rect x="10" y="12" width="5" height="3" fill="#000000" />
                          <rect x="18" y="13" width="3" height="2" fill="#000000" />
                          <rect x="9" y="18" width="2" height="3" fill="#000000" />
                          <rect x="13" y="18" width="3" height="2" fill="#000000" />
                          <rect x="18" y="18" width="4" height="2" fill="#000000" />
                          <rect x="14" y="22" width="3" height="2" fill="#000000" />
                        </svg>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 800, color: "#ffffff" }}>
                          Záloha 50 %: {(scenario.targetPrice / 2).toLocaleString("cs-CZ")} Kč
                        </div>
                        <div style={{ fontSize: 11, color: "#a1a1aa", lineHeight: 1.4 }}>
                          QR platba SPAYD · Okamžité připsání & automatické spárování na bankovním účtu
                        </div>
                        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: isConfirmed ? "#34d399" : "#71717a", fontWeight: 700, marginTop: 2 }}>
                          {isConfirmed ? "Stav: Platba spárována (3 s)" : "Stav: Připraveno k odeslání"}
                        </div>
                      </div>
                    </div>

                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", marginTop: 10, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      {isEn ? "Direct bank sync via API: zero manual matching" : "Bankovní API: platba spárována do 3 sekund bez účetní"}
                    </div>
                  </div>

                  {/* Reputation Engine with SMS simulation */}
                  <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, background: "rgba(255,255,255,0.02)", padding: "14px 16px" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
                      {isEn ? "AUTOMATED REPUTATION PIPELINE" : "AUTOMATIZACE RECENZÍ & PÉČE"}
                    </div>

                    {/* Smartphone Message Preview */}
                    <div style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px", marginTop: 6, fontSize: 11.5, color: "#d4d4d8", lineHeight: 1.45 }}>
                      <span style={{ color: "#38bdf8", fontFamily: "'Geist Mono', monospace", fontSize: 10, display: "block", marginBottom: 2 }}>
                        SMS odeslaná v T+7 dní:
                      </span>
                      Dobrý den, děkujeme za realizaci zakázky {scenario.shortTitle.cs}. Byli jste spokojeni s kvalitou díla? Ohodnoťte nás jedním klikem na Google: aerisq.cz/g/{scenario.key}
                    </div>

                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginTop: 8 }}>
                      {isEn
                        ? "5-star Google reviews sync directly to web; dissatisfaction alerts management immediately"
                        : "Kladné recenze se propisují na web; v případě nespokojenosti jde okamžitá SMS majiteli firmy"}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Action Footer with Human-in-the-Loop Confirmation & PDF Preview Button */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                borderTop: "1px solid rgba(255,255,255,0.08)",
                paddingTop: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a" }}>
                  {isEn
                    ? "Human-in-the-Loop: sales estimator reviews calculated m² and confirms before client call"
                    : "Rozhoduje člověk: obchodník ověřuje údaje před vystavením zálohy a telefonátem"}
                </span>

                <button
                  type="button"
                  onClick={() => setShowPdfModal(true)}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#fafafa",
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    padding: "5px 12px",
                    borderRadius: 6,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span>Náhled PDF nabídky</span>
                </button>
              </div>

              <div>
                {isConfirmed ? (
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#34d399",
                      background: "rgba(52,211,153,0.12)",
                      border: "1px solid rgba(52,211,153,0.4)",
                      borderRadius: 999,
                      padding: "8px 18px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>{isEn ? "Confirmed by estimator · Deposit invoice issued" : "Potvrzeno obchodníkem · Zálohová faktura 50 % vystavena"}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmed((cur) => ({ ...cur, [scenario.key]: true }))}
                    style={{
                      fontFamily: "'Geist', sans-serif",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#050706",
                      background: "#34d399",
                      border: "none",
                      borderRadius: 999,
                      padding: "8px 20px",
                      cursor: "pointer",
                      boxShadow: "0 0 16px rgba(52,211,153,0.35)",
                      transition: "transform .1s ease",
                    }}
                  >
                    {isEn ? "Confirm Quote & Issue 50% Deposit" : "Potvrdit kalkulaci & vystavit zálohu 50 %"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Parameters & KPI Facts */}
          <dl className="sm-info" key={`info-${scenario.key}`} style={{ padding: "18px 16px" }}>
            <div className="sm-info-head">
              <dt className="sr-only">{isEn ? "Parameters" : "Parametry"}</dt>
              <dd>
                <b style={{ color: "#ffffff", fontSize: 14 }}>{text(scenario.title)}</b>
                <small style={{ color: "#71717a", marginTop: 2 }}>{scenario.address}</small>
              </dd>
            </div>

            <div>
              <dt>{isEn ? "2D Cadastral Footprint" : "Půdorys ČÚZK (2D)"}</dt>
              <dd className="gi-fact">{scenario.flatArea2D} m²</dd>
            </div>

            <div>
              <dt>{isEn ? "3D LiDAR Area (DMR 5G)" : "Reálná 3D plocha (LiDAR)"}</dt>
              <dd className="gi-fact is-flag" style={{ color: "#34d399", fontWeight: 700 }}>
                {scenario.realArea3D} m² ({scenario.pitchAngle > 0 ? `sklon ${scenario.pitchAngle}°` : "sklon 2,0°"})
              </dd>
            </div>

            <div>
              <dt>{isEn ? "Material / Surface Type" : "Detekovaný povrch"}</dt>
              <dd className="gi-fact">{text(scenario.material)}</dd>
            </div>

            <div>
              <dt>{isEn ? "Preliminary Quote" : "Kalkulovaná cena"}</dt>
              <dd className="gi-fact" style={{ fontWeight: 700 }}>{scenario.targetPrice.toLocaleString("cs-CZ")} Kč</dd>
            </div>

            <div>
              <dt>{isEn ? "Crew Transit Distance" : "Přejezd montážní party"}</dt>
              <dd className="gi-fact">{scenario.transitKm} km ({text(scenario.crewName)})</dd>
            </div>

            <div>
              <dt>{isEn ? "Transit Mileage Saved" : "Ušetřené kilometry"}</dt>
              <dd className="gi-fact is-flag" style={{ color: "#34d399", fontWeight: 700 }}>-{scenario.transitSavedKm} km</dd>
            </div>

            <div>
              <dt>{isEn ? "Daily Transit Savings" : "Denní úspora přejezdů"}</dt>
              <dd className="gi-fact" style={{ color: "#34d399", fontWeight: 700 }}>+{scenario.transitSavingsCz.toLocaleString("cs-CZ")} Kč / den</dd>
            </div>

            <div>
              <dt>{isEn ? "Deposit Status" : "Stav zálohy"}</dt>
              <dd className="gi-fact">{isConfirmed ? (isEn ? "Issued (50%)" : "Vystavena (50 %)") : (isEn ? "Pending call" : "Připravena po hovoru")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
