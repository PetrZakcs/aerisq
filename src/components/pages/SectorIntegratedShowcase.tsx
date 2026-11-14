"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import SectorDemo, { type DemoSector } from "@/components/SectorDemo";
import GuestInboxDemo from "@/components/GuestInboxDemo";
import SiteModelDemo from "@/components/SiteModelDemo";
import SurfaceDispatchDemo from "@/components/SurfaceDispatchDemo";

const accent = "#34d399";

export type ShowcaseSector = DemoSector | "dispatch";

interface SectorIntegratedShowcaseProps {
  sector: ShowcaseSector;
  lang: Lang;
}

export default function SectorIntegratedShowcase({ sector, lang }: SectorIntegratedShowcaseProps) {
  const isEn = lang === "en";

  // Tab state for sectors with multi-view demonstrations
  const [realTab, setRealTab] = useState<"cadastre" | "site3d">("cadastre");
  const [mfgTab, setMfgTab] = useState<"drawing" | "twin3d">("drawing");
  const [ecomTab, setEcomTab] = useState<"returns" | "warehouse3d">("returns");

  // 1. HOSPITALITY & RESTAURANTS: Rich 3-tab operations suite (Reception, Kitchen OCR, Shifts)
  if (sector === "hosp") {
    return <GuestInboxDemo lang={lang} />;
  }

  // 2. SURFACE RESTORATION & MACHINERY RENTAL (Dedicated Case Study)
  if (sector === "dispatch") {
    return <SurfaceDispatchDemo lang={lang} />;
  }

  // 3. REAL ESTATE, DEVELOPMENT & CONSTRUCTION: Cadastral due-diligence (PhasQ) + 3D Site Photogrammetry
  if (sector === "real") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Domain Tab Switcher */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: "8px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
              {isEn ? "Select module to test:" : "Zvolte modul k vyzkoušení:"}
            </span>
          </div>

          <div className="demo-module-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", flexWrap: "nowrap", WebkitOverflowScrolling: "touch", maxWidth: "100%", paddingBottom: 2 }}>
            <button
              type="button"
              onClick={() => setRealTab("cadastre")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: realTab === "cadastre" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: realTab === "cadastre" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: realTab === "cadastre" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "1. Cadastre Due-Diligence & PhasQ (ČÚZK)" : "1. Katastrální prověrka parcel & PhasQ (ČÚZK)"}
            </button>
            <button
              type="button"
              onClick={() => setRealTab("site3d")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: realTab === "site3d" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: realTab === "site3d" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: realTab === "site3d" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "2. 3D Digital Twin from Phone Photos" : "2. Stavba ve 3D z fotek (Staveniště)"}
            </button>
          </div>
        </div>

        {realTab === "cadastre" ? (
          <SectorDemo sector="real" showTabs={false} />
        ) : (
          <SiteModelDemo lang={lang} />
        )}
      </div>
    );
  }

  // 3. MACHINING & MANUFACTURING: Drawing Quoting Cockpit + 3D Workshop Digital Twin
  if (sector === "mfg") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Domain Tab Switcher */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: "8px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
              {isEn ? "Select module to test:" : "Zvolte modul k vyzkoušení:"}
            </span>
          </div>

          <div className="demo-module-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", flexWrap: "nowrap", WebkitOverflowScrolling: "touch", maxWidth: "100%", paddingBottom: 2 }}>
            <button
              type="button"
              onClick={() => setMfgTab("drawing")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: mfgTab === "drawing" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: mfgTab === "drawing" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: mfgTab === "drawing" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "1. 2D Quoting Cockpit (Concept)" : "1. 2D Kalkulační cockpit (Koncepční návrh)"}
            </button>
            <button
              type="button"
              onClick={() => setMfgTab("twin3d")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: mfgTab === "twin3d" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: mfgTab === "twin3d" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: mfgTab === "twin3d" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "2. 3D Shopfloor Twin (Concept)" : "2. 3D Digitální dvojče dílny (Koncepční návrh)"}
            </button>
          </div>
        </div>

        {mfgTab === "drawing" ? (
          <SectorDemo sector="mfg" showTabs={false} />
        ) : (
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 16,
              background: "radial-gradient(120% 120% at 50% 10%, rgba(52,211,153,0.08) 0%, rgba(10,14,12,0.95) 70%)",
              padding: "clamp(20px, 3vw, 32px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
              <div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textTransform: "uppercase", letterSpacing: ".06em" }}>
                  {isEn ? "Design Proposal · 3D WebGL Digital Twin (Not a pilot)" : "Koncepční návrh · 3D WebGL Digitální dvojče (nejedná se o pilot)"}
                </div>
                <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 20, fontWeight: 700, color: "#fafafa", margin: "4px 0 6px" }}>
                  {isEn ? "Live Shopfloor Routing & Spindle Utilization" : "Přehled vytížení strojů & fronta zakázek z ERP"}
                </h3>
                <p style={{ fontSize: 14, color: "#a1a1aa", margin: 0, maxWidth: 640, lineHeight: 1.5 }}>
                  {isEn
                    ? "Interactive WebGL environment modeling CNC lathes, vertical machining centers, and raw material buffer queues. Groups orders by alloy to minimize changeover downtime."
                    : "Interaktivní WebGL prostředí pro modelování fronty práce na CNC soustruzích a frézkách. Shlukuje zakázky podle stejného materiálu (např. 42CrMo4) pro minimalizaci seřizovacích časů."}
                </p>
              </div>

              <a
                href="/demo/strojirenstvi-3d.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  background: accent,
                  color: "#04140d",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  borderRadius: 9999,
                  textDecoration: "none",
                  boxShadow: "0 2px 14px rgba(52,211,153,0.35)",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{isEn ? "Launch Full 3D Twin (WebGL) →" : "Otevřít celoobrazovkové 3D demo →"}</span>
              </a>
            </div>

            {/* 3 Capacity Metric Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "Spindle Load" : "Vytížení vřeten"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: accent, marginTop: 4 }}>
                  84 %
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Optimal envelope without bottlenecks" : "Optimální stav bez přetížení"}
                </div>
              </div>

              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "Changeover Savings" : "Úspora seřizování"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: "#fafafa", marginTop: 4 }}>
                  -45 min / den
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Via material alloy clustering" : "Seskupením stejných jakostí oceli"}
                </div>
              </div>

              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "ERP Queue Sync" : "Fronta zakázek"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: "#fafafa", marginTop: 4 }}>
                  12 zakázek
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Directly scheduled into MES" : "Rozvrženo do výrobního MES"}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 4. E-COMMERCE & LOGISTICS: Returns & ERP Invoicing + 3D Warehouse Wave-Picking
  if (sector === "ecom") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Domain Tab Switcher */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: "8px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
              {isEn ? "Select module to test:" : "Zvolte modul k vyzkoušení:"}
            </span>
          </div>

          <div className="demo-module-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", flexWrap: "nowrap", WebkitOverflowScrolling: "touch", maxWidth: "100%", paddingBottom: 2 }}>
            <button
              type="button"
              onClick={() => setEcomTab("returns")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: ecomTab === "returns" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: ecomTab === "returns" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: ecomTab === "returns" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "1. Self-Service Returns & Invoicing" : "1. Samoobslužné vratky & ERP fakturace"}
            </button>
            <button
              type="button"
              onClick={() => setEcomTab("warehouse3d")}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: ecomTab === "warehouse3d" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: ecomTab === "warehouse3d" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: ecomTab === "warehouse3d" ? accent : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "2. 3D Warehouse Twin & Wave Picking" : "2. 3D Digitální dvojče skladu & Expedice"}
            </button>
          </div>
        </div>

        {ecomTab === "returns" ? (
          <SectorDemo sector="ecom" showTabs={false} />
        ) : (
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 16,
              background: "radial-gradient(120% 120% at 50% 10%, rgba(52,211,153,0.08) 0%, rgba(10,14,12,0.95) 70%)",
              padding: "clamp(20px, 3vw, 32px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
              <div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textTransform: "uppercase", letterSpacing: ".06em" }}>
                  {isEn ? "3D WebGL Digital Twin · Logistics Blueprint" : "3D WebGL Digitální dvojče · Logistický blueprint"}
                </div>
                <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 20, fontWeight: 700, color: "#fafafa", margin: "4px 0 6px" }}>
                  {isEn ? "Warehouse Wave Picking & Courier Label Routing" : "Wave picking na skladě & Expedice přes Balíkobot"}
                </h3>
                <p style={{ fontSize: 14, color: "#a1a1aa", margin: 0, maxWidth: 640, lineHeight: 1.5 }}>
                  {isEn
                    ? "Algorithmic pathfinding through warehouse racks A–D. Batches customer orders into single-pass pick waves and streams shipping labels directly to Zebra printers."
                    : "Optimalizace tras skladníků mezi regály A–D. Seskupuje více objednávek do jedné vlny vyskladnění a přes Balíkobot automaticky chrlí štítky pro dopravce."}
                </p>
              </div>

              <a
                href="/demo/ecommerce-3d.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  background: accent,
                  color: "#04140d",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  borderRadius: 9999,
                  textDecoration: "none",
                  boxShadow: "0 2px 14px rgba(52,211,153,0.35)",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{isEn ? "Launch Full Warehouse 3D Twin →" : "Otevřít 3D skladové demo →"}</span>
              </a>
            </div>

            {/* 3 Metric Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "Path Reduction" : "Zkrácení pochůzek"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: accent, marginTop: 4 }}>
                  -34 %
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Optimized rack traversal" : "Díky shlukování do pickovacích vln"}
                </div>
              </div>

              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "Label Latency" : "Rychlost tisku štítků"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: "#fafafa", marginTop: 4 }}>
                  1.2 s
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Direct stream to thermal printers" : "Přímý stream přes Balíkobot API"}
                </div>
              </div>

              <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", fontFamily: "'Geist Mono', monospace" }}>
                  {isEn ? "Return Intake" : "Samoobslužná vratka"}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, fontWeight: 800, color: "#fafafa", marginTop: 4 }}>
                  Do 30 s
                </div>
                <div style={{ fontSize: 11.5, color: "#8e8e98", marginTop: 2 }}>
                  {isEn ? "Customer submits, credit note ready" : "Zákazník zadá online, dobropis připraven"}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return <SectorDemo sector={sector} showTabs={false} />;
}

