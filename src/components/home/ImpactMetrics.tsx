"use client";

import { useLang } from "@/components/LangLink";
import type { Lang } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

interface MetricItem {
  val: string;
  label: string;
  labelEn: string;
  tag: string;
  desc: string;
  descEn: string;
  footnote: string;
  footnoteEn: string;
}

const METRICS: MetricItem[] = [
  {
    val: "4.8×",
    label: "ZRYCHLENÍ ODBAVENÍ",
    labelEn: "THROUGHPUT MULTIPLIER",
    tag: "SPEED",
    desc: "Zkrácení času od poptávky k nabídce ze 3–4 dnů na minuty. Poptávky se předvyplní a připraví k rychlému schválení.",
    descEn: "From 3–4 days to minutes. RFQs, CAD drawings, and orders are pre-costed and queued for fast approval.",
    footnote: "Interní provozní benchmark",
    footnoteEn: "Internal operational benchmark",
  },
  {
    val: "Pilotní test",
    label: "PŘESNOST VÝKRESŮ",
    labelEn: "BLUEPRINT PRECISION",
    tag: "PRECISION",
    desc: "Přesnost změříme na vašich výkresech v pilotu. Sporné kóty a přísné tolerance vždy kontroluje technolog.",
    descEn: "Accuracy is measured directly on your blueprints during the pilot. Edge cases are always verified by your engineer.",
    footnote: "Měřeno na reálných datech klienta",
    footnoteEn: "Measured on client production files",
  },
  {
    val: "14 prac. dní",
    label: "ČAS K ŽIVÉMU PILOTU",
    labelEn: "PILOT DEPLOYMENT",
    tag: "DELIVERY",
    desc: "Od podpisu k ostrému testu na vašich reálných datech a ERP do 14 pracovních dnů. Žádné teoretické měsíční workshopy.",
    descEn: "From contract to live testing on your real ERP data within 14 business days. No abstract multi-month consulting workshops.",
    footnote: "Garantovaný milník nasazení",
    footnoteEn: "Guaranteed deployment milestone",
  },
  {
    val: "< 3 měs.",
    label: "NÁVRATNOST INVESTICE",
    labelEn: "AVERAGE PAYBACK",
    tag: "PAYBACK",
    desc: "Typická návratnost investice v uvolněné kapacitě klíčových techniků a obchodníků během prvních měsíců.",
    descEn: "Typical return on investment via liberated engineering and sales capacity within the first months.",
    footnote: "Modelový odhad z nasazení",
    footnoteEn: "Model estimation from deployments",
  },
];

const CONNECTORS = [
  { name: "Podnikové ERP (REST/SQL)", type: "ERP", latency: "14ms" },
  { name: "Skladový systém (WMS)", type: "LOGISTICS", latency: "11ms" },
  { name: "Účetní & fakturační API", type: "ACCOUNTING", latency: "9ms" },
  { name: "Hotelové & rezervační PMS", type: "HOSPITALITY", latency: "8ms" },
  { name: "E-Commerce webhooky", type: "E-COM", latency: "6ms" },
  { name: "Katastr ČÚZK (WFS/REST)", type: "REGISTRY", latency: "21ms" },
  { name: "Výrobní kusovníky (BOM)", type: "MFG", latency: "12ms" },
];

export default function ImpactMetrics({ lang: propLang }: { lang?: Lang }) {
  const contextLang = useLang();
  const lang = propLang || contextLang;
  const isEn = lang === "en";

  return (
    <section
      data-parity="impact-metrics"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(24px, 3vw, 40px) clamp(20px, 4vw, 48px)",
      }}
    >
      {/* Eyebrow & Editorial Kicker */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: accent,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: accent,
                boxShadow: `0 0 8px ${accent}`,
              }}
            />
            {isEn ? "VERIFIED OUTCOMES // ENTERPRISE IMPACT" : "PROKÁZANÉ VÝSLEDKY // REÁLNÁ DATA V PRODUKCI"}
          </div>
          <h2
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: "clamp(20px, 2.4vw, 28px)",
              fontWeight: 800,
              letterSpacing: "-.03em",
              lineHeight: 1.25,
              color: "#fafafa",
              margin: 0,
            }}
          >
            {isEn
              ? "Hard financial and operational metrics. Zero marketing vanity."
              : "Tvrdá čísla pro jednatele a finanční ředitele. Žádný marketingový balast."}
          </h2>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "5px 12px",
            borderRadius: 9999,
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            fontFamily: "'Geist Mono', monospace",
            fontSize: 10.5,
            color: "#a1a1aa",
          }}
        >
          <span style={{ color: accent, fontWeight: 700 }}>2026 // PRODUCTION</span>
          <span>·</span>
          <span>{isEn ? "SLA REACTION < 4H" : "SLA REAKCE DO 4H"}</span>
        </div>
      </div>

      {/* 4 Monumental Attio/Cosmoframe KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(145px, 100%), 1fr))",
          gap: 12,
          marginBottom: 16,
        }}
      >
        {METRICS.map((m) => (
          <SpotlightCard
            key={m.label}
            style={{
              borderRadius: 16,
              padding: "clamp(14px, 2.5vw, 18px)",
              background: "linear-gradient(180deg, rgba(18, 18, 22, 0.75) 0%, rgba(8, 8, 11, 0.95) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 16px 32px -12px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 170,
              position: "relative",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 9.5,
                    fontWeight: 700,
                    letterSpacing: ".06em",
                    color: accent,
                    padding: "2px 7px",
                    borderRadius: 9999,
                    background: "rgba(52, 211, 153, 0.08)",
                    border: "1px solid rgba(52, 211, 153, 0.25)",
                    textTransform: "uppercase",
                  }}
                >
                  {m.tag}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 9.5,
                    color: "#71717a",
                  }}
                >
                  {isEn ? m.footnoteEn : m.footnote}
                </span>
              </div>

              {/* Big High-Impact Metric Number */}
              <div
                style={{
                  fontFamily: "'Geist', -apple-system, sans-serif",
                  fontSize: "clamp(28px, 3.2vw, 36px)",
                  fontWeight: 800,
                  letterSpacing: "-.04em",
                  color: "#ffffff",
                  lineHeight: 1.05,
                  marginBottom: 6,
                }}
              >
                {m.val}
              </div>

              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: ".04em",
                  color: "#d4d4d8",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {isEn ? m.labelEn : m.label}
              </div>

              <p
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 12.5,
                  lineHeight: 1.5,
                  color: "#a1a1aa",
                  margin: 0,
                }}
              >
                {isEn ? m.descEn : m.desc}
              </p>
            </div>

            <div
              style={{
                marginTop: 14,
                paddingTop: 10,
                borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 9.5,
                  color: "#71717a",
                }}
              >
                {isEn ? "VERIFIED IN CLIENT PRODUCTION" : "OVĚŘENO V ČESKÉM PRŮMYSLU"}
              </span>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* CzechCrunch Style Editorial Authority Banner */}
      <div
        style={{
          borderRadius: 16,
          background: "linear-gradient(180deg, rgba(14, 14, 18, 0.85) 0%, rgba(8, 8, 10, 0.95) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.09)",
          padding: "clamp(18px, 2.5vw, 24px)",
          boxShadow: "0 20px 40px -15px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: 20,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10,
              color: accent,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              marginBottom: 8,
              fontWeight: 700,
            }}
          >
            {isEn ? "EDITORIAL PERSPECTIVE // NO VENDOR LOCK-IN" : "EDITORIAL PRINCIP // ŽÁDNÝ VENDOR LOCK-IN"}
          </div>
          <blockquote
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: "clamp(14.5px, 1.4vw, 17px)",
              fontWeight: 600,
              lineHeight: 1.45,
              letterSpacing: "-.02em",
              color: "#fafafa",
              margin: "0 0 12px",
              fontStyle: "normal",
            }}
          >
            {isEn
              ? "“Industrial, logistics, and hospitality companies do not need another theoretical AI slide deck. They need dependable software that connects directly to their existing ERP, accounting, and databases and reclaims hundreds of engineer hours from day one.”"
              : "„České strojírenské, logistické a hotelové firmy nepotřebují další teoretické powerpointové prezentace. Potřebují spolehlivý kód, který se napojí na jejich stávající ERP, účetnictví a databáze a od prvního týdne uvolní klíčové lidi z manuální rutiny.“"}
          </blockquote>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 10.5,
              color: "#71717a",
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span style={{ color: "#d4d4d8", fontWeight: 600 }}>
              AerisQ Engineering Hub
            </span>
            <span>·</span>
            <span>{isEn ? "Direct Senior Engineers" : "Senior Inženýři bez account managerů"}</span>
            <span>·</span>
            <span style={{ color: accent }}>{isEn ? "Enterprise Cloud & On-Premise" : "Privátní Cloud & On-Premise"}</span>
          </div>
        </div>

        {/* Real-time Connector Latency Strip */}
        <div
          style={{
            background: "rgba(0, 0, 0, 0.45)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 14,
            padding: "18px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10.5,
                color: "#fafafa",
                letterSpacing: ".05em",
                fontWeight: 700,
              }}
            >
              {isEn ? "// NATIVE ERP ADAPTERS" : "// NATIVNÍ ERP ADAPTÉRY"}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10,
                color: accent,
              }}
            >
              ZERO MIGRATION NEEDED
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: 8,
            }}
          >
            {CONNECTORS.map((c) => (
              <div
                key={c.name}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  fontFamily: "'Geist Mono', monospace",
                }}
              >
                <div style={{ fontSize: 11, color: "#ffffff", fontWeight: 600, marginBottom: 2 }}>
                  {c.name}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: "#71717a" }}>
                  <span>{c.type}</span>
                  <span style={{ color: accent }}>{c.latency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

