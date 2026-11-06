"use client";

import Link from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";
import SectorDemo from "@/components/SectorDemo";

const accent = "#34d399";

export default function Hero({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      data-parity="hero"
      style={{
        position: "relative",
        maxWidth: 1320,
        margin: "0 auto",
        padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(32px,4vw,48px)",
      }}
    >
      {/* Ambient Radial Aura Mesh */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -80,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1280px, 96vw)",
          height: 480,
          background: "radial-gradient(ellipse 65% 55% at 50% 20%, rgba(52, 211, 153, 0.11) 0%, rgba(52, 211, 153, 0.02) 50%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 0,
          animation: "ambientAura 9s ease-in-out infinite alternate",
        }}
      />

      {/* Top Header & Executive Value Proposition */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto 32px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", marginBottom: 14 }}>
          <Link href="/pilot" style={{ textDecoration: "none" }}>
            <Badge variant="live" style={{ cursor: "pointer" }}>
              {t.heroBadge}
            </Badge>
          </Link>
        </div>

        <h1
          style={{
            fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: "clamp(26px, 4.1vw, 52px)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.035em",
            margin: "0 0 16px",
            color: "#ffffff",
          }}
        >
          <span style={{ display: "block" }}>{t.heroTitle1}</span>
          <span
            style={{
              display: "block",
              marginTop: 8,
              background: "linear-gradient(180deg, #ffffff 30%, #94a3b8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t.heroTitle2}
          </span>
        </h1>

        <p
          style={{
            fontFamily: "'Geist', sans-serif",
            fontSize: "clamp(15px, 1.15vw, 17px)",
            lineHeight: 1.55,
            color: "#a1a1aa",
            maxWidth: 720,
            margin: "0 auto 24px",
            fontWeight: 400,
          }}
        >
          {t.heroSub}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", alignItems: "center", flexWrap: "wrap", marginBottom: 24 }}>
          <a
            href="#audit"
            className="attio-btn-primary"
            style={{
              padding: "13px 28px",
              fontSize: 14,
            }}
          >
            <span>{t.ctaDeployAI}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a
            href="#obory"
            className="attio-btn-secondary"
            style={{
              padding: "13px 24px",
              fontSize: 14,
            }}
          >
            {t.ctaBuildMVP}
          </a>
        </div>

        {/* 4 Executive Trust Guarantees */}
        <div
          className="m-swipe m-swipe-page hero-trust" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {[t.heroTrust1, t.heroTrust2, t.heroTrust3, t.heroTrust4].map((trust, idx) => {
            if (idx === 0) {
              return (
                <Link
                  key={trust}
                  href="/pilot"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 12px",
                    background: "rgba(52,211,153,.1)",
                    border: "1px solid rgba(52,211,153,.3)",
                    borderRadius: 9999,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#ffffff",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                  <span>{trust}</span>
                  <span style={{ color: accent, fontSize: 11, marginLeft: 2, fontWeight: 700 }}>→</span>
                </Link>
              );
            }
            return (
              <div
                key={trust}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 11px",
                  background: "rgba(255,255,255,.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 9999,
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  color: "#d4d4d8",
                }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{trust}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Self-playing sector demo */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1220,
          margin: "0 auto",
        }}
      >
        <SectorDemo />
      </div>
    </section>
  );
}
