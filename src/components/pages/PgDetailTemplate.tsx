"use client";

import { useState, useEffect } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import type { PgDetailContent } from "@/lib/pageContent";
import AuditModal from "@/components/ui/AuditModal";

const accent = "#34d399";

export default function PgDetailTemplate({
  t,
  lang,
  content,
  relatedLabel,
  relatedEyebrow,
  relatedLinks,
  auditHref,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  content: PgDetailContent;
  relatedLabel: string;
  relatedEyebrow: string;
  relatedLinks: { key: string; label: string; href: string }[];
  auditHref: string;
}) {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash === "#audit" || hash === "#hovor") {
        setAuditModalOpen(true);
      }
    }
  }, []);

  return (
    <main className="attio-grid-bg" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="pg-wrap">
          <section className="pg-hero">
            <div
              className="pg-eyebrow"
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                color: accent,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
              {content.eyebrow}
            </div>
            <h1
              style={{
                fontFamily: "'Geist', -apple-system, sans-serif",
                fontSize: "clamp(30px, 4.4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-.03em",
                lineHeight: 1.12,
                color: "#fafafa",
                margin: "0 0 16px",
              }}
            >
              {content.title}
            </h1>
            <p style={{ color: "#a1a1aa", fontSize: 15.5, lineHeight: 1.65, fontFamily: "'Geist', sans-serif", margin: "0 0 24px", maxWidth: 640 }}>
              {content.heroSub}
            </p>
            <div className="pg-hero-ctas">
              <button
                type="button"
                onClick={() => setAuditModalOpen(true)}
                className="attio-btn-primary"
                style={{
                  padding: "12px 26px",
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
            </div>
          </section>
        </div>

        <div className="attio-divider-wrap" aria-hidden="true">
          <span className="attio-crosshair-mark left">+</span>
          <div className="attio-section-divider" />
          <span className="attio-crosshair-mark right">+</span>
        </div>

        <div className="pg-strip">
          <div className="pg-strip-inner">
            {content.strip.map((item) => (
              <div className="pg-strip-item" key={item.k}>
                <div className="k" style={{ fontFamily: "'Geist Mono', monospace", color: accent, fontSize: 10.5, letterSpacing: ".06em" }}>{item.k}</div>
                <div className="v" style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#d4d4d8" }}>
                  {item.pre}
                  <span className="bold" style={{ color: "#ffffff", fontWeight: 700, marginLeft: item.pre ? 4 : 0 }}>{item.bold}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pg-wrap">
          {content.metrics && content.metrics.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))",
                gap: 12,
                marginTop: 28,
                marginBottom: 24,
              }}
            >
              {content.metrics.map((m) => (
                <div
                  key={m.lbl}
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 16,
                    background: "radial-gradient(100% 100% at 50% 0%, rgba(52,211,153,0.06) 0%, rgba(14, 16, 20, 0.7) 100%)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    padding: "clamp(14px, 2.5vw, 22px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "15%",
                      right: "15%",
                      height: 1,
                      background: `linear-gradient(90deg, transparent 0%, ${accent}55 50%, transparent 100%)`,
                    }}
                  />
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: "clamp(26px, 2.8vw, 36px)", fontWeight: 800, color: accent, letterSpacing: "-.03em", lineHeight: 1.1 }}>
                    {m.val}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, fontWeight: 700, color: "#fafafa", letterSpacing: "-.01em" }}>
                    {m.lbl}
                  </div>
                  {m.sub && (
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>
                      {m.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {content.caseStudy && (
            <div
              style={{
                marginTop: 32,
                marginBottom: 32,
                border: "1px solid rgba(52,211,153,.3)",
                borderRadius: 20,
                background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,0.06) 0%, rgba(10,14,12,0.95) 60%, #060807 100%)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                padding: "clamp(24px, 3.5vw, 40px)",
                boxShadow: "0 24px 60px -20px rgba(0,0,0,0.85), 0 0 50px rgba(52,211,153,0.12), inset 0 1px 0 rgba(52,211,153,0.25)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Subtle top light ray */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "20%",
                  right: "20%",
                  height: 1,
                  background: "linear-gradient(90deg, transparent 0%, rgba(52,211,153,0.6) 50%, transparent 100%)",
                }}
              />

              {/* Top Bar: Kicker + Title + KPI Metric */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ position: "relative", display: "inline-flex", width: 7, height: 7 }}>
                      <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                      <span style={{ position: "relative", width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                    </span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                      {content.caseStudy.kicker}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Geist', -apple-system, sans-serif",
                      fontSize: "clamp(22px, 2.5vw, 32px)",
                      fontWeight: 800,
                      color: "#fafafa",
                      margin: "0 0 10px",
                      lineHeight: 1.25,
                      letterSpacing: "-.02em",
                      maxWidth: 780,
                    }}
                  >
                    {content.caseStudy.title}
                  </h2>
                  <p style={{ fontSize: 14.5, color: "#a1a1aa", lineHeight: 1.65, fontFamily: "'Geist', sans-serif", margin: 0, maxWidth: 740 }}>
                    {content.caseStudy.desc}
                  </p>
                </div>

                {content.caseStudy.kpi && (
                  <div
                    style={{
                      border: "1px solid rgba(52,211,153,0.35)",
                      background: "rgba(52,211,153,0.06)",
                      borderRadius: 14,
                      padding: "12px 18px",
                      textAlign: "right",
                      alignSelf: "flex-start",
                      flexShrink: 0,
                      backdropFilter: "blur(12px)",
                      boxShadow: "0 0 24px rgba(52,211,153,0.12)",
                    }}
                  >
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: "clamp(20px, 2.2vw, 28px)", fontWeight: 800, color: accent, letterSpacing: "-.02em", lineHeight: 1.1 }}>
                      {content.caseStudy.kpi}
                    </div>
                    {content.caseStudy.kpiLabel && (
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", marginTop: 4, letterSpacing: ".04em", textTransform: "uppercase" }}>
                        {content.caseStudy.kpiLabel}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Problem vs Solution Comparison Panels */}
              {(content.caseStudy.problem || content.caseStudy.solution) && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                    gap: 16,
                    marginTop: 24,
                    marginBottom: 24,
                  }}
                >
                  {content.caseStudy.problem && (
                    <div
                      style={{
                        borderLeft: "2px solid #71717a",
                        background: "rgba(255, 255, 255, 0.02)",
                        borderRadius: "0 12px 12px 0",
                        padding: "16px 18px",
                      }}
                    >
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700 }}>
                        {t.problemLabel || "PROBLÉM V BĚŽNÉM PROVOZU"}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>
                        {content.caseStudy.problem}
                      </div>
                    </div>
                  )}
                  {content.caseStudy.solution && (
                    <div
                      style={{
                        borderLeft: `2px solid ${accent}`,
                        background: "rgba(52, 211, 153, 0.04)",
                        borderRadius: "0 12px 12px 0",
                        padding: "16px 18px",
                      }}
                    >
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700 }}>
                        {t.solutionLabel || "ŘEŠENÍ S AERISQ"}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.6 }}>
                        {content.caseStudy.solution}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Architecture & Integration Tags */}
              {content.caseStudy.tags && content.caseStudy.tags.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 26, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  {content.caseStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        border: "1px solid rgba(255,255,255,0.09)",
                        borderRadius: 9999,
                        padding: "4px 11px",
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 11,
                        color: "#d4d4d8",
                        background: "rgba(255,255,255,0.02)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons: Case study read, 2D interactive demo, 3D digital twin */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", paddingTop: 10 }}>
                <Link
                  href={content.caseStudy.ctaUrl}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "11px 20px",
                    background: accent,
                    color: "#04140d",
                    fontWeight: 700,
                    fontSize: 13.5,
                    borderRadius: 9999,
                    textDecoration: "none",
                    fontFamily: "'Geist', sans-serif",
                    boxShadow: "0 2px 16px rgba(52,211,153,.35)",
                  }}
                >
                  {content.caseStudy.ctaText}
                </Link>

                {content.caseStudy.demoUrl && (
                  <Link
                    href={content.caseStudy.demoUrl}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "11px 18px",
                      border: "1px solid rgba(52,211,153,.4)",
                      color: accent,
                      fontWeight: 700,
                      fontSize: 13.5,
                      borderRadius: 9999,
                      textDecoration: "none",
                      background: "rgba(52,211,153,.08)",
                      fontFamily: "'Geist', sans-serif",
                      boxShadow: "0 0 16px rgba(52,211,153,.15)",
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                    {content.caseStudy.demoText || "Spustit 2D demo →"}
                  </Link>
                )}

                {content.caseStudy.demo3dUrl && (
                  <Link
                    href={content.caseStudy.demo3dUrl}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "11px 18px",
                      border: "1px solid rgba(52,211,153,.6)",
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: 13.5,
                      borderRadius: 9999,
                      textDecoration: "none",
                      background: "linear-gradient(135deg, rgba(52,211,153,0.22) 0%, rgba(16,185,129,0.12) 100%)",
                      fontFamily: "'Geist', sans-serif",
                      boxShadow: "0 0 22px rgba(52,211,153,.3)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                    {content.caseStudy.demo3dText || "3D digitální dvojče (WebGL) →"}
                  </Link>
                )}
              </div>
            </div>
          )}

          {content.caseStudyHighlights && content.caseStudyHighlights.length > 0 && (
            <div style={{ marginTop: 32, marginBottom: 40 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ position: "relative", display: "inline-flex", width: 6, height: 6 }}>
                    <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                    <span style={{ position: "relative", width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                  </span>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                    {lang === "en" ? "VERIFIED ACROSS INDUSTRIES · CASE STUDIES & NUMBERS" : "OVĚŘENO V PRAXI · PŘÍPADOVÉ STUDIE S ČÍSLY"}
                  </span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Geist', -apple-system, sans-serif",
                    fontSize: "clamp(22px, 2.5vw, 30px)",
                    fontWeight: 800,
                    letterSpacing: "-.02em",
                    color: "#fafafa",
                    margin: "0 0 8px",
                    lineHeight: 1.25,
                  }}
                >
                  {lang === "en"
                    ? "Operational Results: Hotel, Manufacturing, E-Commerce, Real Estate"
                    : "Reálné výsledky v hotelnictví, strojírenství, e-commerce a realitách"}
                </h2>
                <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 740, fontFamily: "'Geist', sans-serif" }}>
                  {lang === "en"
                    ? "Hard business metrics achieved in active production across key verticals. Zero theoretical estimates."
                    : "Konkrétní byznysové metriky a tvrdá čísla z ostrého provozu. Žádné teoretické odhady."}
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
                  gap: 16,
                }}
              >
                {content.caseStudyHighlights.map((cs) => (
                  <div
                    key={cs.sector}
                    style={{
                      border: "1px solid rgba(255, 255, 255, 0.09)",
                      borderRadius: 18,
                      background: "linear-gradient(180deg, rgba(18, 20, 24, 0.75) 0%, rgba(10, 11, 14, 0.96) 100%)",
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                      padding: "clamp(18px, 2.8vw, 26px)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      position: "relative",
                      overflow: "hidden",
                      boxShadow: "0 16px 40px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                  >
                    {/* Top ambient ray */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: "15%",
                        right: "15%",
                        height: 1,
                        background: `linear-gradient(90deg, transparent 0%, ${accent}44 50%, transparent 100%)`,
                      }}
                    />

                    <div>
                      {/* Top Bar: Kicker + Primary KPI badge */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          gap: 12,
                          marginBottom: 14,
                          flexWrap: "wrap",
                        }}
                      >
                        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", letterSpacing: ".06em", textTransform: "uppercase" }}>
                            {cs.kicker}
                          </span>
                          <span
                            style={{
                              fontFamily: "'Geist Mono', monospace",
                              fontSize: 10.5,
                              color: accent,
                              letterSpacing: ".04em",
                              textTransform: "uppercase",
                              fontWeight: 700,
                              background: `${accent}12`,
                              border: `1px solid ${accent}33`,
                              padding: "2px 7px",
                              borderRadius: 4,
                              alignSelf: "flex-start",
                            }}
                          >
                            {cs.badge}
                          </span>
                        </div>

                        <div
                          style={{
                            textAlign: "right",
                            background: "rgba(0,0,0,0.55)",
                            border: `1px solid ${accent}44`,
                            padding: "6px 12px",
                            borderRadius: 10,
                            boxShadow: `0 0 16px ${accent}14`,
                          }}
                        >
                          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 16, fontWeight: 800, color: accent, lineHeight: 1.1 }}>
                            {cs.primaryKpi}
                          </div>
                          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#a1a1aa", marginTop: 2 }}>
                            {cs.primaryKpiLabel}
                          </div>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h3
                        style={{
                          fontFamily: "'Geist', -apple-system, sans-serif",
                          fontSize: 17,
                          fontWeight: 750,
                          color: "#ffffff",
                          margin: "0 0 8px",
                          lineHeight: 1.35,
                          letterSpacing: "-.02em",
                        }}
                      >
                        {cs.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: "'Geist', sans-serif",
                          fontSize: 13.5,
                          color: "#a1a1aa",
                          lineHeight: 1.6,
                          margin: "0 0 16px",
                        }}
                      >
                        {cs.desc}
                      </p>

                      {/* Tech Stack Pills */}
                      {cs.techStack && cs.techStack.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                          {cs.techStack.map((tech) => (
                            <span
                              key={tech}
                              style={{
                                fontFamily: "'Geist Mono', monospace",
                                fontSize: 10,
                                color: "#d4d4d8",
                                background: "rgba(255, 255, 255, 0.04)",
                                border: "1px solid rgba(255, 255, 255, 0.08)",
                                padding: "2px 7px",
                                borderRadius: 4,
                                letterSpacing: ".02em",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* 4 Quantitative Metrics Strip */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(2, 1fr)",
                          gap: 8,
                          background: "rgba(0,0,0,0.4)",
                          border: "1px solid rgba(255,255,255,0.06)",
                          borderRadius: 10,
                          padding: "10px 12px",
                          marginBottom: 16,
                        }}
                      >
                        {cs.metrics.map((m) => (
                          <div key={m.lbl}>
                            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 800, color: accent }}>
                              {m.val}
                            </div>
                            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#a1a1aa", lineHeight: 1.3 }}>
                              {m.lbl}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Before & After Operational Comparison */}
                      {cs.beforeAfter && cs.beforeAfter.length > 0 ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                            {lang === "en" ? "BEFORE & AFTER OPERATIONAL PIPELINE" : "SROVNÁNÍ: VÝCHOZÍ STAV VS. PO NASAZENÍ"}
                          </div>
                          {cs.beforeAfter.map((ba, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                                gap: 10,
                                background: "rgba(0, 0, 0, 0.35)",
                                border: "1px solid rgba(255, 255, 255, 0.05)",
                                borderRadius: 8,
                                padding: "9px 12px",
                                fontSize: 12,
                                lineHeight: 1.45,
                              }}
                            >
                              <div style={{ color: "#a1a1aa" }}>
                                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#f87171", fontWeight: 700, display: "block", marginBottom: 3 }}>
                                  {lang === "en" ? "BEFORE:" : "PŘED:"}
                                </span>
                                {ba.before}
                              </div>
                              <div style={{ color: "#e4e4e7" }}>
                                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: accent, fontWeight: 700, display: "block", marginBottom: 3 }}>
                                  {lang === "en" ? "AFTER AERISQ:" : "PO NASAZENÍ:"}
                                </span>
                                {ba.after}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 18, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                          <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", flexShrink: 0, fontWeight: 700 }}>
                              {lang === "en" ? "ISSUE:" : "PROBLÉM:"}
                            </span>
                            <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.45 }}>
                              {cs.problemPill}
                            </span>
                          </div>
                          <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, flexShrink: 0, fontWeight: 700 }}>
                              {lang === "en" ? "SOLVED:" : "ŘEŠENÍ:"}
                            </span>
                            <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#e4e4e7", lineHeight: 1.45 }}>
                              {cs.solutionPill}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      <Link
                        href={cs.ctaUrl}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          padding: "8px 15px",
                          background: accent,
                          color: "#04140d",
                          fontWeight: 700,
                          fontSize: 12.5,
                          borderRadius: 9999,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 2px 12px rgba(52,211,153,.3)",
                        }}
                      >
                        {lang === "en" ? "Read case study →" : "Přečíst studii →"}
                      </Link>

                      {cs.demoUrl && (
                        <Link
                          href={cs.demoUrl}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "8px 13px",
                            border: "1px solid rgba(52,211,153,.35)",
                            color: accent,
                            fontWeight: 600,
                            fontSize: 12,
                            borderRadius: 9999,
                            textDecoration: "none",
                            background: "rgba(52,211,153,.06)",
                            fontFamily: "'Geist', sans-serif",
                          }}
                        >
                          <span style={{ width: 5, height: 5, borderRadius: "50%", background: accent }} />
                          {lang === "en" ? "2D Demo →" : "2D Demo →"}
                        </Link>
                      )}

                      {cs.demo3dUrl && (
                        <Link
                          href={cs.demo3dUrl}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "8px 13px",
                            border: "1px solid rgba(52,211,153,.5)",
                            color: "#ffffff",
                            fontWeight: 600,
                            fontSize: 12,
                            borderRadius: 9999,
                            textDecoration: "none",
                            background: "linear-gradient(135deg, rgba(52,211,153,0.18) 0%, rgba(16,185,129,0.08) 100%)",
                            fontFamily: "'Geist', sans-serif",
                          }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                            <line x1="12" y1="22.08" x2="12" y2="12" />
                          </svg>
                          {lang === "en" ? "3D Twin →" : "3D Dvojče →"}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <section id="audit" className="pg-section">
            <div className="pg-section-head">
              <div className="pg-eyebrow" style={{ color: accent }}>
                {t.pgApproachEyebrow}
              </div>
              <h2>{t.pgApproachTitle}</h2>
              <p>{t.pgApproachSub}</p>
            </div>
            <div className="pg-pillars">
              {content.pillars.map((p) => (
                <div className="pg-pillar" key={p.tag}>
                  <div className="tag">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="pg-pillar-list">
                    {p.items.map((it) => (
                      <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 4 }}>
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                        <span>{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="audit" className="pg-section">
            <div className="pg-section-head">
              <div className="pg-eyebrow" style={{ color: accent }}>
                {t.pgProcessEyebrow}
              </div>
              <h2>{t.pgProcessTitle}</h2>
            </div>
            <div className="pg-process">
              {content.process.map((step) => (
                <div className="pg-pstep" key={step.phase}>
                  <div>
                    <div className="ph">{step.phase}</div>
                    <div className="ph" style={{ color: accent, marginTop: 4 }}>
                      {step.time}
                    </div>
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  <div className="pill">{step.pill}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="audit" className="pg-section">
            <div className="pg-section-head">
              <div className="pg-eyebrow" style={{ color: accent }}>
                {t.pgDelivEyebrow}
              </div>
              <h2>{t.pgDelivTitle}</h2>
            </div>
            <div className="pg-deliv">
              <div className="pg-deliv-grid">
                {content.deliverables.map((d) => (
                  <div className="pg-deliv-item" key={d.title}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <b>{d.title}</b>
                      <span>{d.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="pg-section">
            <div className="pg-section-head">
              <div className="pg-eyebrow" style={{ color: accent }}>
                {t.pgFaqEyebrow}
              </div>
              <h2>{t.pgFaqTitle}</h2>
            </div>
            <div>
              {content.faq.map((item) => (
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

          <section id="audit" className="pg-section">
            <div className="pg-closing">
              <div>
                <h2>{t.pgClosingTitle}</h2>
                <p>{t.pgClosingSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setAuditModalOpen(true)}
                className="attio-btn-primary"
                style={{
                  padding: "13px 26px",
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
            </div>
          </section>

          <section className="pg-section" style={{ paddingTop: 0 }}>
            <div className="pg-section-head" style={{ marginBottom: 20 }}>
              <div className="pg-eyebrow" style={{ color: accent }}>
                {relatedEyebrow}
              </div>
            </div>
            <div className="pg-related">
              {relatedLinks.map((l) => (
                <Link href={l.href} key={l.key}>
                  <span className="pg-related-eyebrow">{relatedLabel}</span>
                  <span className="pg-related-label">{l.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* In-Place Audit & Calendly Modal */}
      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        lang={lang}
        serviceTitle={content.title}
        sourceContext="service_detail"
      />
    </main>
  );
}
