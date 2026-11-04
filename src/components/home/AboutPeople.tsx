"use client";

import { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function AboutPeople({ t }: { t: ReturnType<typeof getDictionary> }) {
  const isEn = useLang() === "en";

  const cards = [
    {
      title: t.aboutAiTitle,
      role: t.aboutAiRole,
      desc: t.aboutAiDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
      tags: isEn
        ? ["Land Registry (CUZK)", "GIS Polygon Operations", "Zoning & Satellite Maps", "Spatial Indexing"]
        : ["Katastr nemovitostí (ČÚZK)", "GIS polygonální vrstvy", "Územní plány & satelity", "Prostorové indexování"],
    },
    {
      title: t.aboutBizTitle,
      role: t.aboutBizRole,
      desc: t.aboutBizDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <circle cx="4" cy="6" r="2" />
          <circle cx="20" cy="6" r="2" />
          <circle cx="4" cy="18" r="2" />
          <circle cx="20" cy="18" r="2" />
          <line x1="6" y1="7" x2="9.5" y2="10.5" />
          <line x1="18" y1="7" x2="14.5" y2="10.5" />
          <line x1="6" y1="17" x2="9.5" y2="13.5" />
          <line x1="18" y1="17" x2="14.5" y2="13.5" />
        </svg>
      ),
      tags: isEn
        ? ["Assistive Vision OCR", "Technical Blueprints", "Private Document RAG", "Human-in-the-Loop"]
        : ["Asistivní Vision OCR", "Technické výkresy", "Privátní dokumentový RAG", "Human-in-the-Loop"],
    },
    {
      title: t.aboutSweTitle,
      role: t.aboutSweRole,
      desc: t.aboutSweDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <polyline points="7 8 10 10.5 7 13" />
          <line x1="12" y1="13" x2="16" y2="13" />
        </svg>
      ),
      tags: isEn
        ? ["Direct Founder Contact", "Private EU Cloud / On-Premise", "Strict NDA & GDPR", "Guaranteed SLA"]
        : ["Přímý kontakt se zakladatelem", "Privátní EU Cloud / On-Premise", "Přísné NDA & GDPR", "Garantované SLA"],
    },
  ];

  const trustItems = [t.aboutTrust1, t.aboutTrust2, t.aboutTrust3, t.aboutTrust4];

  return (
    <section
      data-parity="about"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(36px, 5vw, 60px) clamp(20px, 4vw, 48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 12, textTransform: "uppercase" }}>
        {t.aboutEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(24px, 2.8vw, 36px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 14px", maxWidth: 840, lineHeight: 1.2 }}>
        {t.aboutTitle}
      </h2>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(14.5px, 1.2vw, 16px)", color: "#a1a1aa", maxWidth: 820, lineHeight: 1.6, margin: "0 0 32px" }}>
        {t.aboutSub}
      </p>

      {/* Founder Personal Profile Card */}
      <SpotlightCard
        style={{
          border: "1px solid rgba(52, 211, 153, 0.28)",
          borderRadius: 20,
          padding: "clamp(20px, 3.5vw, 32px)",
          background: "linear-gradient(180deg, rgba(20,24,28,0.7) 0%, rgba(10,12,16,0.95) 100%)",
          marginBottom: 24,
          boxShadow: "0 20px 45px -15px rgba(0,0,0,0.8), inset 0 1px 0 rgba(52,211,153,0.15)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "clamp(20px, 3vw, 36px)",
            alignItems: "center",
          }}
        >
          {/* Left: Founder Identity */}
          <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(52,211,153,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                border: "2px solid rgba(52,211,153,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 0 24px rgba(52,211,153,0.2)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#f4f4f5",
                  letterSpacing: ".02em",
                }}
              >
                PŽ
              </span>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                <h3
                  style={{
                    fontFamily: "'Geist', -apple-system, sans-serif",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#fafafa",
                    letterSpacing: "-.02em",
                    margin: 0,
                  }}
                >
                  Petr Žák
                </h3>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10.5,
                    color: accent,
                    border: "1px solid rgba(52,211,153,0.35)",
                    background: "rgba(52,211,153,0.08)",
                    padding: "2px 8px",
                    borderRadius: 4,
                    letterSpacing: ".04em",
                    fontWeight: 600,
                  }}
                >
                  {isEn ? "FOUNDER & LEAD ENGINEER" : "ZAKLADATEL & LEAD ENGINEER"}
                </span>
              </div>

              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11.5,
                  color: "#a1a1aa",
                  lineHeight: 1.5,
                  marginBottom: 10,
                }}
              >
                {isEn
                  ? "Registered Sole Proprietorship · ID: 24016926 · Prague, Czech Republic"
                  : "Fyzická osoba zapsaná v živnostenském rejstříku · IČO: 24016926 · Praha, ČR"}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <a
                  href="mailto:petr@aerisq.cz"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: "#f4f4f5",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "rgba(255,255,255,0.04)",
                    padding: "4px 10px",
                    borderRadius: 6,
                    transition: "all .15s ease",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>petr@aerisq.cz</span>
                </a>

                <a
                  href="#audit"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: accent,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    border: "1px solid rgba(52,211,153,0.3)",
                    background: "rgba(52,211,153,0.06)",
                    padding: "4px 10px",
                    borderRadius: 6,
                  }}
                >
                  <span>{isEn ? "Book 20-min Audit →" : "Domluvit 20min audit →"}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Personal Guarantee Manifesto */}
          <div
            style={{
              padding: "16px 20px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
            }}
          >
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10,
                color: accent,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                marginBottom: 6,
                fontWeight: 700,
              }}
            >
              {isEn ? "PERSONAL COMMITMENT & DIRECT OWNERSHIP" : "OSOBNÍ GARANCE & PŘÍMÁ ODPOVĚDNOST"}
            </div>
            <p
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: 13.5,
                lineHeight: 1.6,
                color: "#d4d4d8",
                margin: 0,
              }}
            >
              {isEn
                ? "At AerisQ, you never deal with commissioned salespeople or hand off company data to detached junior coders. Every architecture, ERP connector, and data security perimeter is designed and personally guaranteed by me — from the initial feasibility consultation through live production support."
                : "V AerisQ nejednáte s obchodníky ani nepředáváte citlivá firemní data externím juniorním kodérům. Každou systémovou architekturu, integraci do vašeho ERP i bezpečnostní perimetr navrhuji a ručím za ni osobně — od prvního 20minutového auditu až po ostrý provoz."}
            </p>
          </div>
        </div>
      </SpotlightCard>

      {/* 3 Pillar Spotlight Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 18, marginBottom: 24 }}>
        {cards.map((card) => (
          <SpotlightCard
            key={card.title}
            style={{
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: 18,
              padding: "24px 22px",
              background: "linear-gradient(180deg, rgba(20,20,26,0.6) 0%, rgba(10,10,14,0.96) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 280,
              boxShadow: "0 20px 40px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
              transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {card.icon}
                </div>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#d4d4d8", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", padding: "3px 8px", borderRadius: 4, letterSpacing: ".04em", textAlign: "right" }}>
                  {card.role}
                </span>
              </div>

              <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 16.5, fontWeight: 750, letterSpacing: "-.02em", color: "#fafafa", margin: "0 0 10px", lineHeight: 1.35 }}>
                {card.title}
              </h3>

              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6, marginBottom: 18 }}>
                {card.desc}
              </div>
            </div>

            <div>
              {/* Micro-tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10,
                      color: "#94a3b8",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      padding: "2px 7px",
                      borderRadius: 4,
                      letterSpacing: ".02em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, letterSpacing: ".05em", fontWeight: 600 }}>
                  {isEn ? "VERIFIED ENGINEERING CREDENTIALS" : "OVĚŘENÉ INŽENÝRSKÉ STANDARDY"}
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a" }}>
                  AERISQ // FOUNDER & CORE
                </span>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Executive 4-Trust Banner Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
          gap: 12,
          padding: "16px 20px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 14,
        }}
      >
        {trustItems.map((item) => (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(52, 211, 153, 0.12)", border: "1px solid rgba(52, 211, 153, 0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", letterSpacing: ".02em", fontWeight: 600 }}>
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
