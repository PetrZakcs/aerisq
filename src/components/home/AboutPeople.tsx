"use client";

import { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function AboutPeople({ t }: { t: ReturnType<typeof getDictionary> }) {
  const isEn = useLang() === "en";

  const cards = [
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
        ? ["Applied Machine Learning", "Multimodal Vision RAG", "Local LLMs (Llama / DeepSeek)", "Private Cloud & On-Prem"]
        : ["Aplikované strojové učení", "Multimodální Vision RAG", "Lokální LLM modely", "Privátní Cloud & On-Prem"],
    },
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
        ? ["Land Registry (CUZK)", "GIS Polygon Operations", "Spatial Indexing", "Satellite Remote Sensing"]
        : ["Katastr nemovitostí (ČÚZK)", "GIS polygonální vrstvy", "Prostorové indexování", "Dálkový průzkum Země"],
    },
    {
      title: t.aboutSweTitle,
      role: t.aboutSweRole,
      desc: t.aboutSweDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      tags: isEn
        ? ["Real Operations Experience", "Targeted Scoping & Root Cause", "Bottleneck Elimination", "Measurable ROI & Margin Gain"]
        : ["Zkušenosti z reálných provozů", "Správné otázky místo dohadů", "Odhalení úzkých hrdel", "Měřitelná úspora nákladů"],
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

      {/* Founder Profile Spotlight Card */}
      <SpotlightCard
        style={{
          border: "1px solid rgba(52, 211, 153, 0.28)",
          borderRadius: 20,
          padding: "clamp(24px, 3.5vw, 36px)",
          background: "linear-gradient(180deg, rgba(20, 24, 22, 0.7) 0%, rgba(9, 11, 12, 0.98) 100%)",
          boxShadow: "0 24px 48px -18px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(52, 211, 153, 0.25)",
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "clamp(20px, 3vw, 36px)" }}>
          {/* Avatar with photo and fallback */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: "50%",
                padding: 3,
                background: "linear-gradient(135deg, #34d399 0%, rgba(52,211,153,0.2) 50%, rgba(255,255,255,0.08) 100%)",
                boxShadow: "0 0 24px rgba(52, 211, 153, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background: "#0d0f12",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {/* Real photo if available, fallback to stylized SVG avatar */}
                <img
                  src="/uploads/petr-zak.jpg"
                  alt={t.aboutFounderName}
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (target.src.endsWith(".jpg")) {
                      target.src = "/uploads/petr-zak.svg";
                    }
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", letterSpacing: ".04em" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
              AERISQ // FOUNDER
            </div>
          </div>

          {/* Founder Details */}
          <div style={{ flex: 1, minWidth: "min(100%, 320px)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(20px, 2.2vw, 24px)", fontWeight: 700, color: "#fafafa", margin: 0, letterSpacing: "-.02em" }}>
                  {t.aboutFounderName}
                </h3>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", background: "rgba(52, 211, 153, 0.12)", border: "1px solid rgba(52, 211, 153, 0.3)", padding: "3px 8px", borderRadius: 4, letterSpacing: ".05em", fontWeight: 700 }}>
                  {t.aboutFounderBadge}
                </span>
              </div>

              {/* Direct links: LinkedIn & Email */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <a
                  href="https://www.linkedin.com/in/zakpetr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#d4d4d8",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    padding: "5px 12px",
                    borderRadius: 5,
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#34d399";
                    e.currentTarget.style.borderColor = "rgba(52, 211, 153, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#d4d4d8";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.14)";
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>LinkedIn ↗</span>
                </a>

                <a
                  href="mailto:petr@aerisq.cz"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#d4d4d8",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    padding: "5px 12px",
                    borderRadius: 5,
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#34d399";
                    e.currentTarget.style.borderColor = "rgba(52, 211, 153, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#d4d4d8";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.14)";
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <span>petr@aerisq.cz</span>
                </a>
              </div>
            </div>

            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12.5, color: "#34d399", marginBottom: 12, fontWeight: 600 }}>
              {t.aboutFounderRole}
            </div>

            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, color: "#e4e4e7", lineHeight: 1.65, margin: "0 0 16px", maxWidth: 780 }}>
              {t.aboutFounderBio}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "3px 8px", borderRadius: 4 }}>
                ✓ {t.aboutFounderPill1}
              </span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "3px 8px", borderRadius: 4 }}>
                📍 {t.aboutFounderPill2}
              </span>
            </div>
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
                  AERISQ // CORE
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
