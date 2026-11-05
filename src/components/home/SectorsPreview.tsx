"use client";

import Link, { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

const METRICS = {
  ecommerce: { cs: { kpi: "DO 3 S / VRATKA", label: "Cíl: příjem vratky v samoobslužném portálu" }, en: { kpi: "UNDER 3 S / RETURN", label: "Target: self-service return intake & credit note" }, demoHref: "/demo/ecommerce" },
  hospitality: { cs: { kpi: "-4 HOD / DEN", label: "Cíl: úspora recepce & odpovědi hostům v němčině" }, en: { kpi: "-4 H / DAY", label: "Target: front-desk time saved & guest replies in German" }, demoHref: "/demo/resort" },
  manufacturing: { cs: { kpi: "3 DNY → 20 MIN", label: "Cíl: předkalkulace z historie ERP do nabídky" }, en: { kpi: "3 DAYS → 20 MIN", label: "Target: historical ERP pre-calculation into quote" }, demoHref: "/demo/strojirenstvi" },
  realestate: { cs: { kpi: "1 TÝDEN → 3 MIN", label: "Cíl: akviziční scanner katastru ČÚZK & výnos" }, en: { kpi: "1 WEEK → 3 MIN", label: "Target: ČÚZK Land Registry acquisition scanner & yield" }, demoHref: "/demo/developer" },
};
// Card badges differ per language, so map both to the same sector
const BADGE_SECTOR: Record<string, keyof typeof METRICS> = {
  "E-Commerce & Logistika": "ecommerce", "E-Commerce & Logistics": "ecommerce",
  "Hotelnictví & Restaurace": "hospitality", "Hotels & Restaurants": "hospitality",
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

      <div className="m-swipe" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 16 }}>
        {t.oboryCards.map((card, idx) => {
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
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", letterSpacing: ".06em" }}>
                      SEC_0{idx + 1} {"// DOMAIN"}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10.5,
                        letterSpacing: ".06em",
                        color: accent,
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        borderRadius: 9999,
                        background: "rgba(52,211,153,.1)",
                        border: `1px solid ${accent}44`,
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
                        padding: "4px 10px",
                        borderRadius: 9999,
                        display: "inline-block",
                        boxShadow: "0 0 12px rgba(52,211,153,0.14)",
                      }}
                    >
                      {metric.kpi}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginTop: 4 }}>
                      {metric.label}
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
                          borderRadius: 9999,
                          padding: "3px 9px",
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
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
