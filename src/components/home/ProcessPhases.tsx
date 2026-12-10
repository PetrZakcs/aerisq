"use client";

import Link from "next/link";
import { useLang } from "@/components/LangLink";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

interface PhaseItem {
  number: string;
  badge: { cs: string; en: string };
  title: { cs: string; en: string };
  desc: { cs: string; en: string };
  output: { cs: string; en: string };
  highlight?: boolean;
}

const PHASES: PhaseItem[] = [
  {
    number: "01",
    badge: { cs: "20 MIN", en: "20 MIN" },
    title: { cs: "Konzultace nad jedním procesem", en: "Consultation on One Process" },
    desc: {
      cs: "Projdeme proces, který vás stojí nejvíc času, a na rovinu řekneme proveditelnost. Mluvíte přímo s inženýry, kteří řešení staví.",
      en: "We review the process that costs you the most time and assess feasibility upfront. You talk directly with the engineers building it.",
    },
    output: {
      cs: "Jasné doporučení: pokračovat, nebo ne",
      en: "A clear recommendation: go ahead or not",
    },
  },
  {
    number: "02",
    badge: { cs: "SOUČÁST PILOTU", en: "PART OF THE PILOT" },
    title: { cs: "Analýza potřeb", en: "Needs Analysis" },
    desc: {
      cs: "Prověříme data a napojení na vaše systémy. Písemně stanovíme přesný rozsah pilotu a akceptační kritéria.",
      en: "We inspect your data and system connectors, agreeing in writing on scope and exact acceptance criteria.",
    },
    output: {
      cs: "Rozsah pilotu a akceptační kritéria",
      en: "Pilot scope and acceptance criteria",
    },
  },
  {
    number: "03",
    badge: { cs: "25 000 KČ · 14 DNÍ", en: "25,000 CZK · 14 DAYS" },
    title: { cs: "14denní pilot na vašich datech", en: "14-Day Pilot on Your Data" },
    desc: {
      cs: "Postavíme automatizaci pro 1 proces nad systémy, které už máte. Běží přímo v provozu a každý výstup schvaluje člověk.",
      en: "We deploy assistive AI for 1 process over your ERP. It runs live in shadow mode with 1-click human sign-off.",
    },
    output: {
      cs: "Funkční automatizace, 100% zápočet ceny",
      en: "Working automation, 100% price credited",
    },
    highlight: true,
  },
  {
    number: "04",
    badge: { cs: "KÓD JE VÁŠ", en: "YOUR CODE" },
    title: { cs: "Provoz a další procesy", en: "Operation and Further Processes" },
    desc: {
      cs: "Po splnění kritérií zaškolíme tým a nasadíme další proces. Kód je po úhradě 100% váš, pro provoz nabízíme SLA.",
      en: "Once accepted, we onboard your team and scale. Source code is 100% yours, with an optional SLA for support.",
    },
    output: {
      cs: "Zaškolený tým, váš kód a volitelné SLA",
      en: "Trained team, full code ownership & SLA",
    },
  },
];

export default function ProcessPhases() {
  const isEn = useLang() === "en";

  return (
    <section
      id="proces"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(48px,6vw,72px) clamp(20px,4vw,48px)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
            color: accent,
            letterSpacing: ".08em",
            marginBottom: 10,
            textTransform: "uppercase",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
          <span>{isEn ? "How We Work · 4 Steps" : "Jak pracujeme · 4 kroky"}</span>
        </div>
        <h2
          style={{
            fontFamily: "'Geist', -apple-system, sans-serif",
            fontSize: "clamp(24px,2.8vw,36px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            margin: "0 0 14px",
            maxWidth: 820,
            lineHeight: 1.25,
            color: "#ffffff",
          }}
        >
          {isEn
            ? "One process at a time, from the first call to everyday use"
            : "Jeden proces po druhém, od prvního hovoru po běžný provoz"}
        </h2>
        <p
          style={{
            color: "#a1a1aa",
            fontFamily: "'Geist', sans-serif",
            fontSize: 15,
            lineHeight: 1.6,
            margin: 0,
            maxWidth: 760,
          }}
        >
          {isEn
            ? "After every step you decide whether to continue. We build working software on your real data, not presentations."
            : "Po každém kroku se rozhodujete, zda pokračovat. Stavíme funkční software na vašich datech, ne prezentace."}
        </p>
      </div>

      {/* 4 Steps Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {PHASES.map((p) => {
          const isHl = p.highlight;
          return (
            <SpotlightCard
              key={p.number}
              className={`phase-card ${isHl ? "is-highlighted" : ""}`}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "24px 20px",
                borderRadius: 14,
                border: isHl ? "1px solid rgba(52,211,153,0.5)" : "1px solid rgba(255,255,255,0.08)",
                background: isHl
                  ? "linear-gradient(180deg, rgba(52,211,153,0.08) 0%, rgba(11,15,13,0.95) 100%)"
                  : "rgba(255,255,255,0.015)",
                boxShadow: isHl ? "0 0 28px rgba(52,211,153,0.12)" : "none",
                minHeight: 310,
              }}
            >
              <div>
                {/* Top Number & Badge */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 22,
                      fontWeight: 800,
                      color: isHl ? accent : "#8e8e98",
                      letterSpacing: "-.02em",
                    }}
                  >
                    {p.number}{" "}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      fontWeight: 700,
                      color: isHl ? accent : "#a1a1aa",
                      background: isHl ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.05)",
                      border: isHl ? "1px solid rgba(52,211,153,0.35)" : "1px solid rgba(255,255,255,0.08)",
                      padding: "3px 8px",
                      borderRadius: 6,
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {isEn ? p.badge.en : p.badge.cs}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "'Geist', sans-serif",
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#fafafa",
                    margin: "0 0 10px",
                    lineHeight: 1.3,
                  }}
                >
                  {isEn ? p.title.en : p.title.cs}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "'Geist', sans-serif",
                    fontSize: 13,
                    color: "#a1a1aa",
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {isEn ? p.desc.en : p.desc.cs}
                </p>
              </div>

              {/* Bottom Output Pill */}
              <div
                style={{
                  marginTop: 18,
                  paddingTop: 12,
                  borderTop: isHl ? "1px solid rgba(52,211,153,0.2)" : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: isHl ? accent : "#8e8e98",
                    textTransform: "uppercase",
                    letterSpacing: ".06em",
                    marginBottom: 4,
                  }}
                >
                  {isEn ? "Outcome" : "Výstup kroku"}
                </div>
                <div
                  style={{
                    fontFamily: "'Geist', sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    color: isHl ? "#e4e4e7" : "#d4d4d8",
                    lineHeight: 1.35,
                  }}
                >
                  {isEn ? p.output.en : p.output.cs}
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Methodology Partner Banner & CTA */}
      <div
        style={{
          marginTop: 24,
          padding: "16px 20px",
          borderRadius: 12,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "rgba(52,211,153,0.12)",
              border: "1px solid rgba(52,211,153,0.3)",
              display: "grid",
              placeItems: "center",
              color: accent,
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, fontWeight: 700, color: "#ffffff" }}>
              {isEn ? "How to start with AI implementation in your company?" : "Jak začít s implementací AI ve vaší firmě?"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa" }}>
              {isEn
                ? "The first step is a non-binding 20-minute consultation to review technical feasibility and ROI."
                : "Prvním krokem je nezávazná 20minutová technická konzultace k ověření proveditelnosti a návratnosti."}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <Link
            href="/pilot"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              fontWeight: 700,
              padding: "9px 16px",
              borderRadius: 8,
              border: "1px solid rgba(52,211,153,0.4)",
              background: "rgba(52,211,153,0.12)",
              color: accent,
              textDecoration: "none",
              transition: "all .15s ease",
            }}
          >
            <span>{isEn ? "HOW THE 14-DAY PILOT WORKS →" : "JAK FUNGUJE 14DENNÍ PILOT →"}</span>
          </Link>

          <Link
            href="/#audit"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              fontWeight: 600,
              padding: "9px 16px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)",
              color: "#e4e4e7",
              textDecoration: "none",
              transition: "all .15s ease",
            }}
          >
            <span>{isEn ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

