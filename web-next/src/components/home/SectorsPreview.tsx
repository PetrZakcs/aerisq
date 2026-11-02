"use client";

import Link from "next/link";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

const SECTOR_METRICS: Record<string, { kpi: string; label: string; demoHref: string }> = {
  "E-Commerce & Logistika": {
    kpi: "30 SEKUND",
    label: "Automatické odbavení vratky & dobropis",
    demoHref: "/demo/ecommerce",
  },
  "Hotelnictví & Gastro": {
    kpi: "-4 HOD / DEN",
    label: "Úspora recepce & noční odbavení v DE",
    demoHref: "/demo/resort",
  },
  "Strojírenství & Výroba": {
    kpi: "3 DNY → 20 MIN",
    label: "Vytěžení kót z CAD výkresu do nabídky",
    demoHref: "/demo/strojirenstvi",
  },
  "Developeři & Reality": {
    kpi: "1 TÝDEN → 3 MIN",
    label: "Akviziční scanner Katastru ČÚZK & výnos",
    demoHref: "/demo/developer",
  },
};

export default function SectorsPreview({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      data-parity="sectors-preview"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(48px,6vw,80px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 36 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
            {t.sectorsHomeEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: 0, maxWidth: 740, lineHeight: 1.25, color: "#fafafa" }}>
            {t.sectorsHomeTitle}
          </h2>
        </div>
        <Link
          href="/obory"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(255,255,255,.04)",
            border: "1px solid rgba(255,255,255,.14)",
            color: "#fafafa",
            padding: "9px 18px",
            borderRadius: 6,
            fontFamily: "'Geist Mono', monospace",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            textDecoration: "none",
            transition: "all .15s ease",
          }}
        >
          <span>{t.navSectorsAll}</span>
          <span>→</span>
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 20 }}>
        {t.oboryCards.map((card, idx) => {
          const metric = SECTOR_METRICS[card.badge] || { kpi: "100% PŘESNOST", label: "Automatizace do ERP", demoHref: "/demo/strojirenstvi" };
          const systems = card.systems.split(/·|,/).map((s) => s.trim()).filter(Boolean);

          return (
            <SpotlightCard
              key={card.badge}
              style={{
                borderRadius: 10,
                background: "linear-gradient(180deg, rgba(20,21,26,0.7) 0%, rgba(9,10,12,0.98) 100%)",
                border: "1px solid rgba(255,255,255,.08)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 30px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 28,
                minHeight: 340,
                position: "relative",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a", letterSpacing: ".06em" }}>
                      SEC_0{idx + 1} {"// DOMAIN"}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10.5,
                        letterSpacing: ".06em",
                        color: accent,
                        textTransform: "uppercase",
                        padding: "3px 8px",
                        borderRadius: 4,
                        background: "rgba(52,211,153,.08)",
                        border: `1px solid ${accent}33`,
                        fontWeight: 700,
                        alignSelf: "flex-start",
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#fafafa",
                        background: "rgba(0,0,0,0.6)",
                        border: "1px solid rgba(255,255,255,0.14)",
                        padding: "3px 8px",
                        borderRadius: 4,
                        display: "inline-block",
                        boxShadow: "0 0 12px rgba(52,211,153,0.14)",
                      }}
                    >
                      {metric.kpi}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a", marginTop: 4 }}>
                      {metric.label}
                    </div>
                  </div>
                </div>

                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 17.5, fontWeight: 700, margin: "0 0 10px", color: "#fafafa", letterSpacing: "-.01em", lineHeight: 1.35 }}>
                  {card.title}
                </h3>
                <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.6, margin: "0 0 20px", fontFamily: "'Geist', sans-serif" }}>
                  {card.text}
                </p>
              </div>

              <div>
                <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)", marginBottom: 16 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 6 }}>
                    INTEGROVANÉ SYSTÉMY:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {systems.map((sys) => (
                      <span
                        key={sys}
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          color: "#d4d4d8",
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: 3,
                          padding: "2px 7px",
                        }}
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Link
                    href={card.href || "/obory"}
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 12,
                      color: accent,
                      textDecoration: "none",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    Prozkoumat řešení →
                  </Link>
                  <Link
                    href={metric.demoHref}
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      color: "#fafafa",
                      textDecoration: "none",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 4,
                      padding: "4px 9px",
                      background: "rgba(255,255,255,0.04)",
                      transition: "all .15s ease",
                    }}
                  >
                    Živé demo
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
