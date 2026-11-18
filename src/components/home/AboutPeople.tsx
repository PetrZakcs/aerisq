"use client";

import { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function AboutPeople({ t }: { t: ReturnType<typeof getDictionary> }) {
  const isEn = useLang() === "en";

  const cards = [
    {
      role: isEn ? "AI ARCHITECTURE & FINOPS" : "AI ARCHITEKTURA & FINOPS",
      title: isEn ? "Tailored Models & Token Cost Caching" : "Architektura modelů & Tokenová ekonomika",
      desc: isEn
        ? "Architecture optimized for low monthly operating costs. We feed models only the necessary data, utilizing prompt-caching to return fast responses with predictable expenses."
        : "Architektura optimalizovaná pro minimální měsíční náklady. Modelům předáváme pouze podstatná data a díky prompt-cachingu vracíme odpovědi během sekund s minimálními provozními náklady.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        ? ["Engineering Design", "Token Caching", "Fast Responses", "Low Monthly Costs"]
        : ["Inženýrský vývoj", "Token Caching", "Rychlá odezva", "Nízké měsíční náklady"],
    },
    {
      role: isEn ? "STARTUP ROOTS & PRODUCT PRAXIS" : "PRODUKTOVÁ PRAXE & VÝVOJ",
      title: isEn ? "Team with Startup & Product Roots" : "Tým se zkušeností ze startupů a produktového vývoje",
      desc: isEn
        ? "We have hands-on experience building software products from scratch, from the Speaso speech-therapy mobile application to the partner geodata platform PhasQ. We work directly with business leadership, deploy rapidly, and focus on measurable financial return."
        : "Máme reálnou zkušenost se stavbou softwarových produktů od nuly – od mobilní logopedické aplikace Speaso až po partnerský geodatový projekt PhasQ. S vedením firem pracujeme napřímo, nasazujeme v řádu dnů a soustředíme se na měřitelnou finanční návratnost.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
      tags: isEn
        ? ["Product Roots", "Direct Delivery", "Tested in Production", "Measurable ROI"]
        : ["Produktové zázemí", "Přímá dodávka", "Ověřeno v praxi", "Měřitelná úspora"],
    },
    {
      role: isEn ? "SECURITY & ERP INTEGRATION" : "BEZPEČNOST & INTEGRACE",
      title: isEn ? "Enterprise Perimeter & Non-Invasive ERP Sync" : "Zabezpečení dat & Napojení do ERP",
      desc: isEn
        ? "Secure connection to existing systems (Pohoda, Helios, Karl, POS, SQL). Enterprise perimeter defense, Zero Data Retention agreements, and strict GDPR adherence."
        : "Zabezpečené propojení do stávajících systémů (Pohoda, Helios, Karl, POS, SQL). Ochrana podnikového perimetru, nulové ukládání dat a plný soulad s GDPR.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      tags: isEn
        ? ["Enterprise Perimeter", "Non-Invasive Connectors", "Zero Data Retention", "GDPR Compliant"]
        : ["Ochrana perimetru", "Bezpečné konektory", "Nulové ukládání dat", "Soulad s GDPR"],
    },
    {
      role: isEn ? "DESIGN & TEAM ADOPTION" : "DESIGN & ADOPCE V PROVOZU",
      title: isEn ? "Interfaces Built for Staff Adoption" : "Rozhraní pro personál & Schvalování na 1 klik",
      desc: isEn
        ? "Product standards from STRV Design Academy focused on intuitive, fast review interfaces. Staff approve actions in 1 click, minimizing training friction across field and office teams."
        : "Standardy ze STRV Design Academy zaměřené na intuitivní schvalování. Pracovníci autorizují výstupy na 1 klik, což odstraňuje bariéry při zaškolení personálu v provozu.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <line x1="2" y1="13" x2="22" y2="13" />
        </svg>
      ),
      tags: isEn
        ? ["STRV Design Academy", "1-Click Approvals", "Workflow Mapping", "Seamless Onboarding"]
        : ["STRV Design Academy", "Schvalování na 1 klik", "Mapování procesů", "Rychlé zaškolení"],
    },
  ];

  return (
    <section
      id="about"
      data-parity="about"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(48px, 6vw, 76px) clamp(20px, 4vw, 48px)",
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
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".05em", fontWeight: 700 }}>
            {isEn ? "PRAGUE HQ · ON-SITE DEPLOYMENTS" : "KANCELÁŘ PRAHA · ON-SITE V PROVOZECH"}
          </span>
        </div>
      </div>
      <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(24px, 2.8vw, 36px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 14px", maxWidth: 840, lineHeight: 1.2 }}>
        {t.aboutTitle}
      </h2>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(14.5px, 1.2vw, 16px)", color: "#a1a1aa", maxWidth: 820, lineHeight: 1.6, margin: "0 0 28px" }}>
        {t.aboutSub}
      </p>

      {/* Tech pedigree strip */}
      <div
        style={{
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 14,
          padding: "14px 18px",
          background: "linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
            {isEn ? "ENGINEERING BACKGROUND & PRODUCT ROOTS" : "ODBORNÉ ZÁZEMÍ A ZKUŠENOSTI Z VÝVOJE"}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", padding: "2px 7px", borderRadius: 4 }}>
            {isEn ? "ENGINEERING TEAM" : "INŽENÝRSKÝ TÝM"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 8 }}>
          {/* STRV */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 2 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 13 }}>Produktový design</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>Absolvent STRV Academy</span>
            </div>
            <div style={{ fontSize: 11, color: "#8e8e98", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Intuitive interfaces and rapid employee adoption in operations" : "Přehledné rozhraní, promyšlené UX a rychlá adopce v provozu"}
            </div>
          </div>
          {/* Geoinformatika */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 2 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 13 }}>Geoinformatika & GIS</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>ČZU Praha</span>
            </div>
            <div style={{ fontSize: 11, color: "#8e8e98", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Spatial data, remote sensing, Czech Cadastre (ČÚZK) and 3D surface models" : "Zázemí v prostorových datech, dálkovém průzkumu, datech ČÚZK a 3D modelech"}
            </div>
          </div>
          {/* Cybersec */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 2 }}>
              <span style={{ fontWeight: 800, color: "#fff", fontFamily: "'Geist', sans-serif", fontSize: 13 }}>Bezpečnost systémů</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>Praxe v kyberbezpečnosti</span>
            </div>
            <div style={{ fontSize: 11, color: "#8e8e98", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Perimeter defense, private inference and zero data retention" : "Ochrana perimetru, privátní běh a nulové ukládání citlivých dat"}
            </div>
          </div>
          {/* Speaso & PhasQ */}
          <div style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 2 }}>
              <span style={{ fontWeight: 800, color: accent, fontFamily: "'Geist', sans-serif", fontSize: 13 }}>Speaso · PhasQ</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "1px 5px", borderRadius: 3 }}>Vlastní vývoj</span>
            </div>
            <div style={{ fontSize: 11, color: "#8e8e98", fontFamily: "'Geist', sans-serif" }}>
              {isEn ? "Experience building Speaso app and partner geodata platform PhasQ" : "Zkušenosti se stavbou aplikace Speaso a partnerského geodatového projektu PhasQ"}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillar Spotlight Cards */}
      <div className="m-stack" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 16, marginBottom: 24, width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
        {cards.map((card, idx) => (
          <SpotlightCard
            key={card.role}
            style={{
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: 16,
              padding: "20px 20px 18px",
              background: "linear-gradient(180deg, rgba(20,20,26,0.6) 0%, rgba(10,10,14,0.96) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 260,
              boxShadow: "0 16px 36px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
              transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {card.icon}
                  </div>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, fontWeight: 800, color: accent, letterSpacing: ".04em" }}>
                    0{idx + 1} {"//"}
                  </span>
                </div>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#d4d4d8", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", padding: "2px 7px", borderRadius: 4, letterSpacing: ".04em", textAlign: "right" }}>
                  {card.role}
                </span>
              </div>

              <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 15.5, fontWeight: 750, letterSpacing: "-.02em", color: "#fafafa", margin: "0 0 8px", lineHeight: 1.35 }}>
                {card.title}
              </h3>

              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55, marginBottom: 14 }}>
                {card.desc}
              </div>
            </div>

            <div style={{ paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexWrap: "wrap", gap: 5 }}>
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10.5,
                    color: "#d4d4d8",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 4,
                    padding: "2px 7px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
