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
        ? ["CTU & Charles Univ", "Ex-Avast AI research", "Models on your server", "Data stays in the company"]
        : ["ČVUT & MFF UK", "Ex-Avast AI research", "Modely na vašem serveru", "Data zůstanou ve firmě"],
    },
    {
      title: t.aboutFinopsTitle,
      role: t.aboutFinopsRole,
      desc: t.aboutFinopsDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      tags: isEn
        ? ["Low monthly costs", "Only what the model needs", "Replies in seconds", "No surprise bills"]
        : ["Nízké měsíční náklady", "Modelu jen to podstatné", "Odpověď za pár sekund", "Žádné překvapivé faktury"],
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
        ? ["CZU geoinformatics", "PhasQ & Speaso founder", "Land registry (ČÚZK)", "Maps and terrain"]
        : ["ČZU geoinformatika", "Zakladatel PhasQ & Speaso", "Katastr nemovitostí (ČÚZK)", "Mapy a terén"],
    },
    {
      title: t.aboutSweTitle,
      role: t.aboutSweRole,
      desc: t.aboutSweDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      tags: isEn
        ? ["Ex-Avast cybersecurity", "STRV Design Academy", "GDPR by default", "Measurable savings"]
        : ["Ex-Avast kyberbezpečnost", "STRV Design Academy", "GDPR jako samozřejmost", "Měřitelná úspora"],
    },
    {
      title: t.aboutBizdevTitle,
      role: t.aboutBizdevRole,
      desc: t.aboutBizdevDesc,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <line x1="2" y1="13" x2="22" y2="13" />
        </svg>
      ),
      tags: isEn
        ? ["Business Developer", "Sales & Operations", "Process Mapping", "Team Adoption"]
        : ["Business developer", "Obchod & provoz", "Mapování procesů", "Zavedení do praxe"],
    },
  ];

  const trustItems = [t.aboutTrust1, t.aboutTrust2, t.aboutTrust3, t.aboutTrust4];

  return (
    <section
      id="about"
      data-parity="about"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(36px, 5vw, 60px) clamp(20px, 4vw, 48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase" }}>
          {t.aboutEyebrow}
        </div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "3px 10px", borderRadius: 9999, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)" }}>
          <span style={{ position: "relative", display: "inline-flex", width: 6, height: 6 }}>
            <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
            <span style={{ position: "relative", width: 6, height: 6, borderRadius: "50%", background: accent }} />
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, letterSpacing: ".05em", fontWeight: 700 }}>
            {isEn ? "PRAGUE · BRNO · ON-SITE DEPLOYMENTS" : "PRAHA · BRNO · ON-SITE V PROVOZECH"}
          </span>
        </div>
      </div>
      <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(24px, 2.8vw, 36px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 14px", maxWidth: 840, lineHeight: 1.2 }}>
        {t.aboutTitle}
      </h2>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(14.5px, 1.2vw, 16px)", color: "#a1a1aa", maxWidth: 820, lineHeight: 1.6, margin: "0 0 28px" }}>
        {t.aboutSub}
      </p>

      {/* Chief of Speed style tech pedigree strip */}
      <div
        style={{
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 14,
          padding: "16px 20px",
          background: "linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
          marginBottom: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
            {isEn ? "ENGINEERING BACKGROUND & PRODUCT ROOTS" : "ZKUŠENOSTI Z GLOBÁLNÍCH TECH FIREM A VLASTNÍCH AI STARTUPŮ"}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", padding: "2px 8px", borderRadius: 4 }}>
            {isEn ? "PROVEN TEAM PEDIGREE" : "OVĚŘENÝ INŽENÝRSKÝ TÝM"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {/* STRV */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 10, padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 14 }}>STRV</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>Design Academy</span>
            </div>
            <div style={{ fontSize: 11.5, color: "#71717a", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Design academy & product UX standards" : "Design academy, špičkové UX a produktový design"}
            </div>
          </div>
          {/* Avast AI */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 10, padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 14 }}>Avast</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>AI Research</span>
            </div>
            <div style={{ fontSize: 11.5, color: "#71717a", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Applied AI researcher & ML models" : "AI researcher, strojové učení a výzkum modelů"}
            </div>
          </div>
          {/* Avast Cybersec */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 10, padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 14 }}>Avast</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>Cyber Security</span>
            </div>
            <div style={{ fontSize: 11.5, color: "#71717a", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Enterprise cyber security & perimeter audit" : "Kybernetická bezpečnost, ochrana dat a perimetru"}
            </div>
          </div>
          {/* Speaso & PhasQ */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 10, padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, color: accent, fontFamily: "'Geist', sans-serif", fontSize: 14 }}>Speaso · PhasQ</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>AI Startups</span>
            </div>
            <div style={{ fontSize: 11.5, color: "#71717a", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Voice AI app & geospatial cadastral engine" : "Vlastní AI voice aplikace & geodatový engine"}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillar Spotlight Cards */}
      <div className="m-stack" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 18, marginBottom: 24, width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
        {cards.map((card, idx) => (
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
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {card.icon}
                  </div>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 800, color: accent, letterSpacing: ".04em" }}>
                    0{idx + 1} {"//"}
                  </span>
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
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Executive 4-Trust Banner Strip */}
      <div
        className="about-trust-strip"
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
