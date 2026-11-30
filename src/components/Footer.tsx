"use client";

import Link, { useLang } from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { getDictionary } from "@/lib/i18n";
import CookieSettingsTrigger from "@/components/ui/CookieSettingsTrigger";

const accent = "#34d399";

export default function Footer() {
  const lang = useLang();
  const isEn = lang === "en";
  const t = getDictionary(lang);

  return (
    <footer
      className="site-footer"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(48px, 6vw, 72px) clamp(20px, 4vw, 48px) 36px",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Top Footer Tier: Brand, System Status & Fast Nav */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 36,
          marginBottom: 44,
        }}
      >
        {/* Brand & Mission Column */}
        <div style={{ maxWidth: 380 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <img
              src="/logo.png"
              alt="AerisQ logo"
              width={26}
              height={26}
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                display: "block",
                flexShrink: 0,
                boxShadow: "0 0 14px rgba(52, 211, 153, 0.16)",
              }}
            />
            <span
              style={{
                fontFamily: "'Geist', -apple-system, sans-serif",
                fontWeight: 750,
                fontSize: 18,
                letterSpacing: "-.03em",
                color: "#fafafa",
              }}
            >
              Aeris<span style={{ color: accent }}>Q</span>
            </span>
          </div>

          <p
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: 13.5,
              lineHeight: 1.6,
              color: "#a1a1aa",
              margin: "0 0 16px",
            }}
          >
            {isEn
              ? "Autonomous AI agents and workflow automation. Seamless assistive integration with your existing ERP, accounting, and database software with zero migration risk."
              : "AI agenti a automatizace firemních procesů. Bezpečné asistivní napojení na stávající podnikový software a databáze bez nutnosti výměny systémů."}
          </p>

          {/* Cosmoframe Live Status Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 12px",
              borderRadius: 9999,
              background: "rgba(52, 211, 153, 0.08)",
              border: "1px solid rgba(52, 211, 153, 0.25)",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: accent,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: accent,
                boxShadow: `0 0 6px ${accent}`,
              }}
            />
            <span>{isEn ? "AERISQ // ENGINEERING STUDIO PRAGUE" : "AERISQ // INŽENÝRSKÉ STUDIO PRAHA"}</span>
          </div>
        </div>

        {/* Navigation Columns */}
        <div
          className="footer-nav-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "clamp(24px, 4vw, 48px)",
            minWidth: "min(540px, 100%)",
          }}
        >
          {/* Solutions Column */}
          <div>
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                marginBottom: 14,
                fontWeight: 700,
              }}
            >
              {isEn ? "SOLUTIONS" : "OBORY & ŘEŠENÍ"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Link href="/obory/hotelnictvi-restaurace" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Hotels & Restaurants" : "Hotelnictví & Gastro"}
              </Link>
              <Link href="/obory/reality-development" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Real Estate, Development & Construction" : "Reality, development & stavby"}
              </Link>
              <Link href="/obory/ecommerce-logistika" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "E-Commerce & Logistics" : "E-commerce & Logistika"}
              </Link>
              <span aria-disabled="true" style={{ color: "#8e8e98", fontSize: 13, fontFamily: "'Geist', sans-serif", display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {isEn ? "Manufacturing & CNC" : "Strojírenství & Výroba"}
                <LockedTag isEn={isEn} />
              </span>
              <Link href="/case-studies" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "All Showcases" : "Ukázky řešení"}
              </Link>
              <Link href="/blog" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Articles (Czech)" : "Články"}
              </Link>
            </div>
          </div>

          {/* Architecture Column */}
          <div>
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                marginBottom: 14,
                fontWeight: 700,
              }}
            >
              {isEn ? "ARCHITECTURE" : "INFRASTRUKTURA"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Link href={isEn ? "/services/enterprise?lang=en" : "/nabidka/enterprise-software"} style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Enterprise Software & Architecture" : "Podnikový software & architektura"}
              </Link>
              <Link href={isEn ? "/services/training?lang=en" : "/nabidka/trenink-a-prednasky"} style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Executive AI Keynotes & Workshops" : "AI Prezentace & Workshopy"}
              </Link>
              <Link href={isEn ? "/services/onprem?lang=en" : "/nabidka/on-premise-ai"} style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "On-Premise AI & Security" : "On-Premise AI & Bezpečnost"}
              </Link>
              <Link href="/pilot" style={{ color: "#34d399", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif", fontWeight: 600 }}>
                {isEn ? "14-Day Pilot" : "14denní pilot"} →
              </Link>
              <Link href="/#audit" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {isEn ? "Time-Saving Estimate" : "Odhad úspory času"}
              </Link>
              <Link href="/careers" style={{ color: "#d4d4d8", fontSize: 13, textDecoration: "none", fontFamily: "'Geist', sans-serif" }}>
                {t.navCareers}
              </Link>
            </div>
          </div>

          {/* Trust & Access Column */}
          <div>
            <div
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                marginBottom: 14,
                fontWeight: 700,
              }}
            >
              {isEn ? "CLIENT ACCESS" : "PŘÍSTUP KLIENTŮ"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Link
                href="/#audit"
                className="cta-glow"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 9999,
                  background: accent,
                  color: "#04140d",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  textDecoration: "none",
                  width: "fit-content",
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 10px rgba(52, 211, 153, 0.25)",
                }}
              >
                {t.navAudit}
              </Link>
              <a
                href="/clients"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 9999,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#d4d4d8",
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  textDecoration: "none",
                  width: "fit-content",
                }}
              >
                {t.clientPortal}
              </a>
              <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#fafafa", fontWeight: 600 }}>
                  Petr Žák
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98" }}>
                  {isEn ? "Lead Engineer & Founder" : "Zakladatel & Lead Engineer"}
                </span>
                <a
                  href="mailto:petr@aerisq.cz"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: accent,
                    textDecoration: "none",
                    marginTop: 2,
                  }}
                >
                  petr@aerisq.cz
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright, Socials, Legal Links */}
      <div
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#8e8e98" }}>
            AerisQ © 2026
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98" }}>
            {isEn ? "Petr Žák · ID: 24016926 · Registered office: Arneštovice 2, 395 01 Arneštovice, Czech Republic" : "Petr Žák · IČO: 24016926 · Sídlo: Arneštovice 2, 395 01 Arneštovice · Fyzická osoba zapsaná v ŽR"}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#52525b" }}>
            {t.footerEuBadge}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <a
            href="https://www.linkedin.com/company/aerisqtech/"
            target="_blank"
            rel="noopener"
            aria-label="AerisQ on LinkedIn"
            style={{ color: "#8e8e98", textDecoration: "none", display: "flex", transition: "color .15s" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/aerisq.tech/"
            target="_blank"
            rel="noopener"
            aria-label="AerisQ on Instagram"
            style={{ color: "#8e8e98", textDecoration: "none", display: "flex", transition: "color .15s" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <Link href="/privacy" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#8e8e98", textDecoration: "none" }}>
            {t.footerPrivacy}
          </Link>
          <Link href="/terms" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#8e8e98", textDecoration: "none" }}>
            {t.footerTerms}
          </Link>
          <Link href="/cookies" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#8e8e98", textDecoration: "none" }}>
            {t.footerCookies}
          </Link>
          <CookieSettingsTrigger style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#8e8e98", textDecoration: "none", cursor: "pointer" }}>
            {t.footerCookieSettings}
          </CookieSettingsTrigger>
        </div>
      </div>
    </footer>
  );
}
