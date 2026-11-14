"use client";

import Link, { useLang } from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { isLockedHref } from "@/lib/nav";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

const METRICS = {
  realestate: {
    cs: {
      stat: "90 s",
      kpi: "PROVĚRKA PARCEL & LIDAR",
      label: "Katastr, záplavy, břemena a 3D LiDAR v jednom přehledu",
    },
    en: {
      stat: "90 s",
      kpi: "LAND DUE-DILIGENCE & LIDAR",
      label: "Cadastre, flood zones, liens & 3D LiDAR in one overview",
    },
    demoHref: "/demo/developer",
  },
  hospitality: {
    cs: {
      stat: "3 s",
      kpi: "GUEST INBOX & PŘÍJEMKY",
      label: "Odpověď hostovi v jeho jazyce ke schválení recepcí",
    },
    en: {
      stat: "3 s",
      kpi: "GUEST INBOX & INVENTORY",
      label: "Multilingual guest reply ready for front-desk approval",
    },
    demoHref: "/demo/resort",
  },
  ecommerce: {
    cs: {
      stat: "4 min",
      kpi: "AUTONOMNÍ VRATKY & WMS",
      label: "Vratka zkontrolována a dobropis připravený v ERP",
    },
    en: {
      stat: "4 min",
      kpi: "AUTONOMOUS RETURNS & WMS",
      label: "Return verified and credit note drafted in ERP",
    },
    demoHref: "/demo/ecommerce",
  },
  manufacturing: {
    cs: {
      stat: "20 min",
      kpi: "KALKULACE DÍLŮ Z CAD",
      label: "Kalkulace z výkresu ke kontrole technologem",
    },
    en: {
      stat: "20 min",
      kpi: "CAD DRAWING COSTING",
      label: "Cost draft from engineering drawings for review",
    },
    demoHref: "/demo/strojirenstvi",
  },
};
// Card badges differ per language, so map both to the same sector
const BADGE_SECTOR: Record<string, keyof typeof METRICS> = {
  "E-Commerce & Logistika": "ecommerce", "E-Commerce & Logistics": "ecommerce",
  "Hotelnictví & Gastro": "hospitality", "Hotels & Restaurants": "hospitality",
  "Strojírenství & Výroba": "manufacturing", "Machining & Manufacturing": "manufacturing",
  "Reality, Development & Stavby": "realestate", "Real Estate, Development & Construction": "realestate",
  "Developeři & Reality": "realestate", "Real Estate & Land": "realestate",
  "Realizace & Stavby": "realestate", "Construction & Delivery": "realestate",
};

export default function SectorsPreview({ t }: { t: ReturnType<typeof getDictionary> }) {
  const lang = useLang();
  return (
    <section
      id="obory"
      data-parity="sectors-preview"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(28px,4vw,44px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
            {t.sectorsHomeEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 800, letterSpacing: "-.03em", margin: 0, maxWidth: 740, lineHeight: 1.25, color: "#fafafa" }}>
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
            padding: "8px 16px",
            borderRadius: 9999,
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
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

      <div className="m-stack" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 16, width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
        {t.oboryCards.map((card) => {
          const m = METRICS[BADGE_SECTOR[card.badge] || "realestate"];
          const metric = { ...m[lang], demoHref: m.demoHref };
          const systems = card.systems.split(/·|,/).map((s) => s.trim()).filter(Boolean);

          return (
            <SpotlightCard
              key={card.badge}
              style={{
                borderRadius: 18,
                background: "linear-gradient(180deg, rgba(20,21,26,0.7) 0%, rgba(9,10,12,0.98) 100%)",
                border: "1px solid rgba(255,255,255,.08)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 30px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "20px 20px",
                minHeight: 250,
                position: "relative",
              }}
              contentStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div className="sector-card-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10,
                        letterSpacing: ".06em",
                        color: accent,
                        textTransform: "uppercase",
                        padding: "3px 9px",
                        borderRadius: 6,
                        background: "rgba(52,211,153,.08)",
                        border: `1px solid ${accent}33`,
                        fontWeight: 700,
                        alignSelf: "flex-start",
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <div className="sector-card-metric" style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 24,
                        fontWeight: 850,
                        color: "#ffffff",
                        letterSpacing: "-.03em",
                        lineHeight: 1,
                        textShadow: "0 0 20px rgba(52, 211, 153, 0.35)",
                      }}
                    >
                      <span style={{ color: accent }}>{metric.stat}</span>
                    </div>
                    <div
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 9.5,
                        color: "#a1a1aa",
                        letterSpacing: ".06em",
                        textTransform: "uppercase",
                        marginTop: 4,
                        fontWeight: 700,
                      }}
                    >
                      {metric.kpi}
                    </div>
                  </div>
                </div>

                <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 10px", color: "#fafafa", letterSpacing: "-.02em", lineHeight: 1.35 }}>
                  {card.title}
                </h3>
                <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.6, margin: "0 0 20px", fontFamily: "'Geist', sans-serif" }}>
                  {card.text}
                </p>
              </div>

              <div>
                <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)", marginBottom: 16 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 6 }}>
                    {lang === "en" ? "SYSTEMS:" : "SYSTÉMY:"}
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
                          borderRadius: 9999,
                          padding: "3px 9px",
                        }}
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>

                {isLockedHref(card.href) ? (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <LockedTag isEn={lang === "en"} />
                  </div>
                ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Link
                    href={card.href || "/obory"}
                    className="card-link"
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
                    {lang === "en" ? "Explore the solution →" : "Prozkoumat řešení →"}
                  </Link>
                  <Link
                    href={`${metric.demoHref}${lang === "en" ? "?lang=en" : ""}`}
                    className="card-link-above"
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
                    {lang === "en" ? "Live demo" : "Živé demo"}
                  </Link>
                </div>
                )}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
