"use client";

import { useState, useEffect } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import type { PgDetailContent } from "@/lib/pageContent";
import AuditModal from "@/components/ui/AuditModal";
import FloatingMobileCta from "@/components/ui/FloatingMobileCta";
import SectorDemo, { type DemoSector } from "@/components/SectorDemo";
import SectorIntegratedShowcase from "@/components/pages/SectorIntegratedShowcase";
import WorkshopShowcase from "@/components/pages/WorkshopShowcase";

const accent = "#34d399";

export default function PgDetailTemplate({
  t,
  lang,
  content,
  relatedLabel,
  relatedEyebrow,
  relatedLinks,
  auditHref,
  demoSector,
  isTraining,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  content: PgDetailContent;
  relatedLabel: string;
  relatedEyebrow: string;
  relatedLinks: { key: string; label: string; href: string }[];
  auditHref: string;
  demoSector?: DemoSector;
  isTraining?: boolean;
}) {
  const isCs = lang === "cs";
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
          {demoSector && (
            <div className="pg-demo" id="demo">
              <SectorIntegratedShowcase sector={demoSector} lang={lang} />
            </div>
          )}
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
                <div className="k" style={{ fontFamily: "'Geist Mono', monospace", color: accent, fontSize: 11, letterSpacing: ".06em" }}>{item.k}</div>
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
                    className="pg-kpi"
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
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", marginTop: 4, letterSpacing: ".04em", textTransform: "uppercase" }}>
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
                        borderLeft: "2px solid #8e8e98",
                        background: "rgba(255, 255, 255, 0.02)",
                        borderRadius: "0 12px 12px 0",
                        padding: "16px 18px",
                      }}
                    >
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700 }}>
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
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700 }}>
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
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                    {content.caseStudy.demoText || (lang === "en" ? "Test live demo above ↑" : "Vyzkoušet živé demo výše ↑")}
                  </a>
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

          {(isTraining || content.title.toLowerCase().includes("workshopy") || content.title.toLowerCase().includes("workshops")) && (
            <WorkshopShowcase lang={lang} />
          )}

          <section className="pg-section">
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

          <section className="pg-section">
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

          <section className="pg-section">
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

          <section className="pg-section">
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

      {/* Floating Sticky Conversion Bar for Mobile Traffic (Social Ads) */}
      <FloatingMobileCta
        lang={lang}
        onOpenAudit={() => setAuditModalOpen(true)}
        badge={isCs ? "KONZULTACE ZDARMA · 30 MIN" : "FREE 30-MIN CONSULTATION"}
        title={content.title.length > 32 ? (isCs ? "Přímo s lidmi, kteří rozumí provozu" : "Straight with people who understand operations") : content.title}
      />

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
