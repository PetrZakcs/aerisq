import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const isCs = lang === "cs";

  return {
    title: isCs ? "Ukázková řešení · Interaktivní dema AerisQ" : "Solution Showcases · AerisQ Interactive Demos",
    description: isCs
      ? "Čtyři ukázky asistivních AI systémů nad ERP, WMS, PMS a katastrem, s interaktivními dema na fiktivních datech."
      : "Four showcases of assistive AI systems over ERP, WMS, and PMS, with interactive demos on fictional data.",
    alternates: {
      canonical: isCs ? "https://aerisq.cz/case-studies" : "https://aerisq.cz/case-studies?lang=en",
      languages: {
        "cs": "https://aerisq.cz/case-studies",
        "en": "https://aerisq.cz/case-studies?lang=en",
      },
    },
    openGraph: {
      title: isCs ? "Ukázková řešení · Interaktivní dema AerisQ" : "Solution Showcases · AerisQ Interactive Demos",
      description: isCs
        ? "Čtyři ukázky asistivních AI systémů s interaktivními dema na fiktivních datech."
        : "Four showcases of assistive AI systems with interactive demos on fictional data.",
      url: "https://aerisq.cz/case-studies",
      siteName: "AerisQ",
      type: "website",
      images: [
        {
          url: "https://aerisq.cz/og-image.png",
          width: 1200,
          height: 630,
          alt: "Ukázková řešení AerisQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isCs ? "Ukázková řešení · Interaktivní dema AerisQ" : "Solution Showcases · AerisQ Interactive Demos",
      description: isCs
        ? "Čtyři ukázky asistivních AI systémů s interaktivními dema na fiktivních datech."
        : "Four showcases of assistive AI systems with interactive demos on fictional data.",
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

const accent = "#34d399";

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "-4 HOD / DEN", label: "Cíl: úspora času recepce", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "-4 H / DAY", label: "Target: front-desk time saved", payback: "Payback calculated in the pilot" },
  },
  developer: {
    cs: { kpi: "1 TÝDEN → 3 MIN", label: "Cíl: due-diligence katastru", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "1 WEEK → 3 MIN", label: "Target: Land Registry due diligence", payback: "Payback calculated in the pilot" },
  },
  ecommerce: {
    cs: { kpi: "DO 3 S / VRATKA", label: "Cíl: příjem vratky v portálu", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "UNDER 3 S / RETURN", label: "Target: return intake in portal", payback: "Payback calculated in the pilot" },
  },
  strojirenstvi: {
    cs: { kpi: "3 DNY → 20 MIN", label: "Cíl: kalkulace výkresu do nabídky", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "3 DAYS → 20 MIN", label: "Target: drawing costed into a quote", payback: "Payback calculated in the pilot" },
  },
};

export default async function CaseStudiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  return (
    <main className="attio-grid-bg" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1240, margin: "0 auto", padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(48px,6vw,72px)" }}>
        {/* Header section */}
        <section style={{ marginBottom: 36, maxWidth: 840 }}>
          <div style={{ display: "inline-flex", marginBottom: 14 }}>
            <Badge variant="live">
              {t.caseEyebrow}
            </Badge>
          </div>
          <h1 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-.03em", margin: "0 0 16px", color: "#fafafa" }}>
            {t.caseTitle}
          </h1>
          <p style={{ color: "#a1a1aa", fontSize: 15, lineHeight: 1.6, maxWidth: 680, margin: 0, fontFamily: "'Geist', sans-serif" }}>
            {t.caseSub1}
          </p>
        </section>

        {/* Grid of Case Studies */}
        <section>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(360px,100%),1fr))", gap: 24 }}>
          {t.homeCaseStudies.map((cs) => {
            const slug = cs.safeUrl?.split("?")[0]?.replace("/case-studies/", "") || "strojirenstvi";
            const metric = (CASE_METRICS[slug] || CASE_METRICS.strojirenstvi)[lang];

            return (
              <SpotlightCard
                key={cs.title}
                className="case-study-card"
                style={{
                  border: "1px solid rgba(255,255,255,.09)",
                  borderRadius: 12,
                  background: "linear-gradient(180deg, rgba(20,20,25,0.6) 0%, rgba(8,8,10,0.95) 100%)",
                  padding: "clamp(24px,3vw,36px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 22,
                }}
              >
                <div>
                  {/* Top Bar: Sector & Operational KPI */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: ".06em",
                          color: accent,
                          background: `${accent}14`,
                          border: `1px solid ${accent}44`,
                          borderRadius: 3,
                          padding: "2px 7px",
                          textTransform: "uppercase",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {cs.kicker}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a", letterSpacing: ".04em" }}>
                        {cs.tag}
                      </span>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 700, color: "#fafafa" }}>
                        {metric.kpi}
                      </div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#71717a" }}>
                        {metric.label}
                      </div>
                    </div>
                  </div>

                  <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 19, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.35, letterSpacing: "-.01em", color: "#fafafa" }}>
                    {cs.title}
                  </h2>
                  <div style={{ fontSize: 13.5, color: accent, fontFamily: "'Geist Mono', monospace", marginBottom: 22, lineHeight: 1.45 }}>
                    {cs.subhead}
                  </div>

                  {/* Problem & Solution Comparison */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                    <div style={{ borderLeft: "2px solid #3f3f46", paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.problemLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>
                        {cs.problem}
                      </div>
                    </div>
                    <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.solutionLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.6 }}>
                        {cs.solution}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  {cs.tagList.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 22, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.06)" }}>
                      {cs.tagList.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            border: "1px solid rgba(255,255,255,.08)",
                            borderRadius: 4,
                            padding: "4px 8px",
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: 10.5,
                            color: "#d4d4d8",
                            background: "rgba(255,255,255,0.02)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    {"safeUrl" in cs && cs.safeUrl && (
                      <Link
                        href={cs.safeUrl as string}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "11px 18px",
                          borderRadius: 6,
                          background: accent,
                          color: "#04261b",
                          fontWeight: 700,
                          fontSize: 13.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 2px 14px rgba(52,211,153,.25)",
                        }}
                      >
                        {t.readCaseStudyCta}
                      </Link>
                    )}
                    {"demoUrl" in cs && cs.demoUrl && (
                      <Link
                        href={cs.demoUrl as string}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "11px 18px",
                          borderRadius: 6,
                          background: "rgba(52,211,153,.08)",
                          border: "1px solid rgba(52,211,153,.35)",
                          color: accent,
                          fontWeight: 700,
                          fontSize: 13.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 0 16px rgba(52,211,153,.15)",
                          transition: "all .15s ease",
                        }}
                      >
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                        <span>{t.liveDemoCta}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
      </div>
    </main>
  );
}
