"use client";

import { useState, useEffect } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import type { CaseStudyDetail } from "@/lib/caseStudiesContent";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import AuditModal from "@/components/ui/AuditModal";
import FloatingMobileCta from "@/components/ui/FloatingMobileCta";
import SectorIntegratedShowcase, { type ShowcaseSector } from "@/components/pages/SectorIntegratedShowcase";
import type { PgFaqItem } from "@/lib/pageContent";

const DEMO_BY_SLUG: Record<string, ShowcaseSector> = {
  strojirenstvi: "mfg",
  resort: "hosp",
  ecommerce: "ecom",
  developer: "real",
  "renovace-povrchu": "dispatch",
};

const accent = "#34d399";

export default function CaseStudyDetailTemplate({
  t,
  lang,
  detail,
  relatedCaseStudies,
  faq,
  isFromSector,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  detail: CaseStudyDetail;
  relatedCaseStudies: {
    slug: string;
    title: string;
    sectorLabel: string;
    kpi: string;
    kpiLabel: string;
    href: string;
  }[];
  faq?: PgFaqItem[];
  isFromSector?: boolean;
}) {
  const isCs = lang === "cs";
  // Optional sections shift the numbering of everything after the architecture
  let nextSection = 3;
  const sectionNo = () => String(nextSection++).padStart(2, "0");
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  // Opened after hydration, so a deep link to #audit or #hovor shows the booking modal
  useEffect(() => {
    const hash = window.location.hash;
    if (hash !== "#audit" && hash !== "#hovor") return;
    const frame = requestAnimationFrame(() => setAuditModalOpen(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="attio-grid-bg" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1240, margin: "0 auto", padding: "clamp(36px, 5vw, 60px) clamp(20px, 4vw, 48px) clamp(48px, 6vw, 80px)" }}>
        {/* Breadcrumb Navigation */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <Link
            href={isFromSector ? "/obory" : "/case-studies"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              color: "#a1a1aa",
              textDecoration: "none",
              letterSpacing: ".04em",
              transition: "color .15s ease",
            }}
          >
            ← {isFromSector ? (isCs ? "Všechny obory" : "All Sectors") : (isCs ? "Všechny projekty" : "All Projects")}
          </Link>
          <span style={{ color: "#52525b" }}>/</span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent }}>
            {detail.sectorLabel}
          </span>
        </div>

        {/* Hero Section */}
        <section style={{ marginBottom: "clamp(44px, 5.5vw, 68px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ position: "relative", display: "inline-flex", width: 7, height: 7 }}>
              <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
              <span style={{ position: "relative", width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: accent,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              {detail.kicker}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: "clamp(28px, 4.2vw, 50px)",
              fontWeight: 800,
              letterSpacing: "-.03em",
              lineHeight: 1.15,
              color: "#fafafa",
              margin: "0 0 16px",
              maxWidth: 960,
            }}
          >
            {detail.title}
          </h1>

          {/* Note block only for surface restoration case study */}
          {detail.slug === "renovace-povrchu" && (
            <p
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 12,
                lineHeight: 1.55,
                color: "#a1a1aa",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                background: "rgba(255,255,255,0.02)",
                padding: "10px 14px",
                margin: "0 0 16px",
                maxWidth: 820,
              }}
            >
              {isCs
                ? "Systém je nasazený v ostrém každodenním provozu u klienta pro čištění povrchů a koordinaci montážní techniky, jehož jméno nezveřejňujeme (ochrana obchodního tajemství). Řešení běží na reálných datech zakázek po celé ČR."
                : "The system is deployed in daily live production at a surface restoration and equipment coordination client we do not disclose by name (protecting commercial privacy), operating on live business data across the Czech Republic."}
            </p>
          )}

          <p
            style={{
              color: "#a1a1aa",
              fontSize: 16.5,
              lineHeight: 1.65,
              fontFamily: "'Geist', sans-serif",
              margin: "0 0 32px",
              maxWidth: 780,
            }}
          >
            {detail.subhead}
          </p>

          {/* High-Impact 4-Column KPI Strip */}
          <div
            className="cs-kpi-strip"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))",
              gap: 14,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                border: "1px solid rgba(52,211,153,0.35)",
                borderRadius: 14,
                background: "linear-gradient(180deg, rgba(52,211,153,0.1) 0%, rgba(10,16,13,0.8) 100%)",
                padding: "16px 20px",
                backdropFilter: "blur(14px)",
                boxShadow: "0 0 30px rgba(52,211,153,0.12)",
              }}
            >
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: "clamp(22px, 2.5vw, 30px)", fontWeight: 800, color: accent, letterSpacing: "-.02em", lineHeight: 1.1, marginBottom: 4 }}>
                {detail.kpi}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", letterSpacing: ".04em", textTransform: "uppercase" }}>
                {detail.kpiLabel}
              </div>
            </div>

            <div
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14,
                background: "rgba(255,255,255,0.02)",
                padding: "16px 20px",
                backdropFilter: "blur(14px)",
              }}
            >
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 18, fontWeight: 750, color: "#fafafa", lineHeight: 1.2, marginBottom: 6 }}>
                {detail.payback}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", letterSpacing: ".04em", textTransform: "uppercase" }}>
                {isCs ? "Návratnost" : "Payback"}
              </div>
            </div>

            <div
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14,
                background: "rgba(255,255,255,0.02)",
                padding: "16px 20px",
                backdropFilter: "blur(14px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 700, color: "#fafafa" }}>
                  {detail.status}
                </span>
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", letterSpacing: ".04em", textTransform: "uppercase" }}>
                {isCs ? "Stav" : "Status"}
              </div>
            </div>

            <div
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14,
                background: "rgba(255,255,255,0.02)",
                padding: "16px 20px",
                backdropFilter: "blur(14px)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 14,
                  fontWeight: 700,
                  color: accent,
                  marginBottom: 6,
                }}
              >
                {detail.sectorLabel}
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", letterSpacing: ".04em", textTransform: "uppercase" }}>
                {isCs ? "Cílové odvětví" : "Target Industry"}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setAuditModalOpen(true)}
              className="attio-btn-primary"
              style={{
                padding: "12px 24px",
                fontSize: 14,
                cursor: "pointer",
                border: "none",
              }}
            >
              <span>{t.bookCallBtn}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <a
              href="#demo"
              onClick={(e) => {
                const el = document.getElementById("demo");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 20px",
                border: "1px solid rgba(52,211,153,.4)",
                color: accent,
                fontWeight: 700,
                fontSize: 13.5,
                borderRadius: 9999,
                textDecoration: "none",
                background: "rgba(52,211,153,.08)",
                fontFamily: "'Geist', sans-serif",
                boxShadow: "0 0 16px rgba(52,211,153,.15)",
                cursor: "pointer",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
              <span>{isCs ? "Ukázka na stránce ↓" : "In-Page Demo ↓"}</span>
            </a>

            {detail.demo2dUrl && (
              <a
                href={detail.demo2dUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 20px",
                  border: "1px solid rgba(52,211,153,.6)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: 13.5,
                  borderRadius: 9999,
                  textDecoration: "none",
                  background: "linear-gradient(135deg, rgba(52,211,153,0.22) 0%, rgba(16,185,129,0.1) 100%)",
                  fontFamily: "'Geist', sans-serif",
                  boxShadow: "0 0 20px rgba(52,211,153,.25)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>{detail.demo2dTitle || (isCs ? "Otevřít celou aplikaci dema ↗" : "Open Full Demo App ↗")}</span>
              </a>
            )}

            {detail.demo3dUrl && (
              <Link
                href={detail.demo3dUrl}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 20px",
                  border: "1px solid rgba(52,211,153,.6)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: 13.5,
                  borderRadius: 9999,
                  textDecoration: "none",
                  background: "linear-gradient(135deg, rgba(52,211,153,0.24) 0%, rgba(16,185,129,0.12) 100%)",
                  fontFamily: "'Geist', sans-serif",
                  boxShadow: "0 0 24px rgba(52,211,153,.3)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
                <span>{detail.demo3dTitle || (isCs ? "3D digitální dvojče (WebGL) →" : "3D Digital Twin (WebGL) →")}</span>
              </Link>
            )}
          </div>
        </section>

        {DEMO_BY_SLUG[detail.slug] && (
          <div className="pg-demo" id="demo">
            <SectorIntegratedShowcase sector={DEMO_BY_SLUG[detail.slug]} lang={lang} />
          </div>
        )}

        {/* Section Divider with Crosshairs */}
        <div className="attio-divider-wrap" style={{ margin: "clamp(48px, 6vw, 76px) auto" }} aria-hidden="true">
          <span className="attio-crosshair-mark left">+</span>
          <div className="attio-section-divider" />
          <span className="attio-crosshair-mark right">+</span>
        </div>

        {/* Problem vs Solution Comparison */}
        <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
          <div
            className="m-stack"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
              gap: 20,
            }}
          >
            {/* Problem Card */}
            <SpotlightCard
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderLeft: "3px solid #8e8e98",
                borderRadius: 16,
                background: "rgba(12, 12, 16, 0.7)",
                padding: "clamp(24px, 3vw, 32px)",
              }}
            >
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>
                {detail.problemTitle}
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, color: "#a1a1aa", lineHeight: 1.65, margin: "0 0 20px" }}>
                {detail.problemDesc}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {detail.problemPoints.map((point, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ color: "#8e8e98", fontFamily: "'Geist Mono', monospace", fontSize: 12, flexShrink: 0, marginTop: 1 }}>×</span>
                    <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#d4d4d8", lineHeight: 1.5 }}>{point}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Solution Card */}
            <SpotlightCard
              style={{
                border: "1px solid rgba(52,211,153,0.3)",
                borderLeft: `3px solid ${accent}`,
                borderRadius: 16,
                background: "linear-gradient(180deg, rgba(52,211,153,0.06) 0%, rgba(10,14,12,0.85) 100%)",
                padding: "clamp(24px, 3vw, 32px)",
                boxShadow: "0 0 30px rgba(52,211,153,0.08)",
              }}
            >
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700, marginBottom: 8 }}>
                {detail.solutionTitle}
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, color: "#e4e4e7", lineHeight: 1.65, margin: "0 0 20px" }}>
                {detail.solutionDesc}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {detail.solutionPoints.map((point, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#fafafa", lineHeight: 1.5 }}>{point}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* Step-by-Step Architecture Pipeline */}
        <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
              {isCs ? "02 · TECHNICKÁ ARCHITEKTURA" : "02 · TECHNICAL ARCHITECTURE"}
            </div>
            <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 800, letterSpacing: "-.02em", color: "#fafafa", margin: 0 }}>
              {detail.architectureTitle}
            </h2>
          </div>

          <div
            className="m-stack cs-arch-grid"
            style={{
              gap: 16,
            }}
          >
            {detail.architectureSteps.map((s, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.02)",
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", fontWeight: 700 }}>
                      {s.step}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 11,
                        color: accent,
                        background: `${accent}12`,
                        border: `1px solid ${accent}33`,
                        padding: "2px 7px",
                        borderRadius: 3,
                        fontWeight: 700,
                      }}
                    >
                      {s.tag}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", margin: "0 0 8px", lineHeight: 1.3 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.6, margin: 0 }}>
                    {s.desc}
                  </p>
                  {s.checks && (
                    <ul style={{ listStyle: "none", margin: "14px 0 0", padding: "12px 0 0", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 6 }}>
                      {s.checks.map((check) => (
                        <li key={check} style={{ display: "flex", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#d4d4d8", lineHeight: 1.45 }}>
                          <span style={{ color: accent }} aria-hidden="true">→</span>
                          {check}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {s.status && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".04em", textTransform: "uppercase" }}>
                    <span className="cs-live-dot" aria-hidden="true" />
                    {s.status}
                  </div>
                )}
              </div>
            ))}
          </div>
          {detail.architectureNote && (
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6, margin: "16px 0 0", maxWidth: 820 }}>
              {detail.architectureNote}
            </p>
          )}
        </section>

        {detail.beforeAfter && (
          <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
                {sectionNo()} · {isCs ? "DŘÍV A TEĎ" : "BEFORE AND NOW"}
              </div>
              <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 800, letterSpacing: "-.02em", color: "#fafafa", margin: "0 0 8px" }}>
                {detail.beforeAfter.title}
              </h2>
              {detail.beforeAfter.sub && (
                <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, color: "#a1a1aa", lineHeight: 1.6, margin: 0, maxWidth: 760 }}>
                  {detail.beforeAfter.sub}
                </p>
              )}
            </div>
            <div className="cs-ba">
              <div className="cs-ba-head" aria-hidden="true">
                <span />
                <span>{isCs ? "Dřív" : "Before"}</span>
                <span style={{ color: accent }}>{isCs ? "S AerisQ" : "With AerisQ"}</span>
              </div>
              {detail.beforeAfter.rows.map((row) => (
                <div key={row.area} className="cs-ba-row">
                  <div className="cs-ba-area">{row.area}</div>
                  <div className="cs-ba-before">
                    <span className="cs-ba-label">{isCs ? "Dřív" : "Before"}</span>
                    <span className="cs-ba-mark" aria-hidden="true">×</span>
                    {row.before}
                  </div>
                  <div className="cs-ba-after">
                    <span className="cs-ba-label">{isCs ? "S AerisQ" : "With AerisQ"}</span>
                    <span className="cs-ba-mark" aria-hidden="true">✓</span>
                    {row.after}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Business Impact Metrics */}
        {detail.impactMetrics.length > 0 && (
          <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
                {sectionNo()} · {detail.live ? (isCs ? "ZAZNAMENANÉ VÝSLEDKY ŘEŠENÍ" : "MEASURED OPERATIONAL IMPACT") : (isCs ? "CÍLOVÉ PARAMETRY ŘEŠENÍ" : "TARGET PARAMETERS")}
              </div>
              <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 800, letterSpacing: "-.02em", color: "#fafafa", margin: 0 }}>
                {detail.live
                  ? (isCs ? "Dopad nasazení a provozní metriky v ostrém běhu" : "Operational impact and measured production metrics")
                  : (isCs ? "Modelové hodnoty, skutečný dopad změříme na vašich datech v pilotu" : "Modelled values; actual impact is measured on your data in the pilot")}
              </h2>
            </div>

            <div
              className="m-stack"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
                gap: 16,
                width: "100%",
                maxWidth: "100%",
                boxSizing: "border-box",
              }}
            >
              {detail.impactMetrics.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    background: "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,0.03) 0%, rgba(8,8,10,0.9) 100%)",
                    padding: "24px 22px",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: accent, letterSpacing: "-.02em", lineHeight: 1.1, marginBottom: 8 }}>
                    {m.value}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 700, color: "#ffffff", marginBottom: 4 }}>
                    {m.label}
                  </div>
                  {m.sub && (
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#8e8e98" }}>
                      {m.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Testimonial & Client Reference Card (if provided) */}
        {detail.testimonial && (
          <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
            <SpotlightCard
              style={{
                border: "1px solid rgba(52,211,153,0.35)",
                borderRadius: 18,
                background: "linear-gradient(180deg, rgba(52,211,153,0.08) 0%, rgba(12,18,14,0.92) 100%)",
                padding: "clamp(24px, 3.5vw, 36px)",
                boxShadow: "0 20px 45px -15px rgba(0,0,0,0.8), inset 0 1px 0 rgba(52,211,153,0.2)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                  {isCs ? "REFERENCE KLIENTA" : "CLIENT REFERENCE"}
                </span>
                {detail.clientName && (
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", padding: "2px 8px", borderRadius: 4 }}>
                    {detail.clientName}
                  </span>
                )}
              </div>
              <blockquote style={{ margin: "0 0 18px", padding: 0, border: "none" }}>
                <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(15.5px, 1.4vw, 18px)", lineHeight: 1.65, color: "#fafafa", fontStyle: "italic", margin: 0 }}>
                  &ldquo;{detail.testimonial.quote}&rdquo;
                </p>
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 700, color: accent, flexShrink: 0 }}>
                  {detail.clientName ? detail.clientName.charAt(0) : "R"}
                </div>
                <div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 700, color: "#ffffff" }}>
                    {detail.testimonial.author}
                  </div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#a1a1aa" }}>
                    {detail.testimonial.role} {detail.clientType ? `· ${detail.clientType}` : ""}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </section>
        )}

        {/* Tech Stack Chips */}
        <section style={{ marginBottom: "clamp(48px, 5.5vw, 68px)", padding: "22px 26px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, background: "rgba(255,255,255,0.02)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}>
              {isCs ? "TECHNOLOGICKÝ STACK:" : "TECH STACK:"}
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {detail.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#d4d4d8",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 9999,
                    padding: "4px 11px",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Sector FAQ Accordion */}
        {faq && faq.length > 0 && (
          <section className="m-frame" style={{ marginBottom: "clamp(56px, 6vw, 80px)" }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
                {sectionNo()} · {isCs ? "ČASTÉ DOTAZY K ZAVEDENÍ" : "FREQUENTLY ASKED QUESTIONS"}
              </div>
              <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 800, letterSpacing: "-.02em", color: "#fafafa", margin: 0 }}>
                {isCs ? "Vše, co potřebujete vědět před pilotem" : "Everything to know before the pilot"}
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {faq.map((item) => (
                <details className="pg-faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <span className="plus">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Final Audit Booking CTA */}
        <section
          id="audit"
          style={{
            marginBottom: "clamp(56px, 6vw, 80px)",
            border: "1px solid rgba(52,211,153,0.3)",
            borderRadius: 18,
            background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,0.08) 0%, rgba(10,14,12,0.95) 70%, #060807 100%)",
            padding: "clamp(28px, 4vw, 44px)",
            textAlign: "center",
            boxShadow: "0 24px 60px -20px rgba(0,0,0,0.85), 0 0 40px rgba(52,211,153,0.12)",
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
              {isCs ? "OVĚŘTE PROVEDITELNOST VE VAŠEM PROVOZU" : "VERIFY FEASIBILITY IN YOUR OPERATIONS"}
            </span>
          </div>
          <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(24px, 3.2vw, 36px)", fontWeight: 800, color: "#fafafa", margin: "0 0 12px", lineHeight: 1.25 }}>
            {isCs ? "Chcete podobné řešení nasadit i ve vaší firmě?" : "Want to deploy a similar system in your company?"}
          </h2>
          <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: "#a1a1aa", lineHeight: 1.6, maxWidth: 640, margin: "0 auto 24px" }}>
            {isCs
              ? "Během 20minutové konzultace zmapujeme 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik."
              : "In a 20-minute consultation, we review 1 of your specific processes and tell you upfront whether and for how much it makes sense to automate."}
          </p>
          <button
            type="button"
            onClick={() => setAuditModalOpen(true)}
            className="attio-btn-primary"
            style={{
              padding: "13px 28px",
              fontSize: 14.5,
              display: "inline-flex",
              cursor: "pointer",
              border: "none",
            }}
          >
            <span>{isCs ? "Domluvit 20 minut →" : "Book 20 minutes →"}</span>
          </button>
        </section>
        {/* Related Case Studies */}
        <section className="m-frame" style={{ marginBottom: "clamp(48px, 5.5vw, 72px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
            <div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 4 }}>
                {sectionNo()} · {isCs ? "DALŠÍ UKÁZKOVÁ ŘEŠENÍ" : "OTHER SHOWCASES"}
              </div>
              <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 22, fontWeight: 800, color: "#fafafa", margin: 0 }}>
                {isCs ? "Co umíme postavit v dalších oborech" : "What we can build in other sectors"}
              </h2>
            </div>
            <Link
              href="/case-studies"
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                color: accent,
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              {isCs ? "Všechny projekty →" : "All Projects →"}
            </Link>
          </div>

          <div
            className="m-stack"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
              gap: 16,
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box",
            }}
          >
            {relatedCaseStudies.map((rc) => (
              <Link
                key={rc.slug}
                href={rc.href}
                style={{
                  display: "block",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.02)",
                  padding: "18px 20px",
                  transition: "all .15s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textTransform: "uppercase", fontWeight: 700 }}>
                    {rc.sectorLabel}
                  </span>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 750, color: "#fafafa" }}>
                    {rc.kpi}
                  </span>
                </div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 700, color: "#ffffff", lineHeight: 1.35, marginBottom: 8 }}>
                  {rc.title}
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent }}>
                  {isCs ? "Prozkoumat ukázku →" : "Explore showcase →"}
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>

      {/* Floating Sticky Conversion Bar for Mobile Traffic (Social Ads) */}
      <FloatingMobileCta
        lang={lang}
        onOpenAudit={() => setAuditModalOpen(true)}
        badge={isCs ? "KONZULTACE · 20 MIN" : "20-MIN CONSULTATION"}
        title={detail.title.length > 32 ? (isCs ? "Na hovoru mluvíte přímo s architektem" : "Talk directly with the engineer") : detail.title}
      />

      {/* In-Place Audit & Calendly Modal */}
      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        lang={lang}
        serviceTitle={detail.title}
        sourceContext="case_study_detail"
      />
    </main>
  );
}

