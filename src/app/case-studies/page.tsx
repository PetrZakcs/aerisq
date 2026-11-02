import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";

const accent = "#34d399";

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "-4 HOD / DEN", label: "Úspora času recepce", payback: "Návratnost: 2.1 měsíce" },
    en: { kpi: "-4 H / DAY", label: "Front-desk time saved", payback: "Payback: 2.1 months" },
  },
  developer: {
    cs: { kpi: "1 TÝDEN → 3 MIN", label: "Due-diligence katastru", payback: "První nabídka před konkurencí" },
    en: { kpi: "1 WEEK → 3 MIN", label: "Land Registry due diligence", payback: "First offer ahead of competitors" },
  },
  ecommerce: {
    cs: { kpi: "30 SEKUND", label: "Automatické odbavení vratky", payback: "0 ručních přepisů do ERP" },
    en: { kpi: "30 SECONDS", label: "Automatic return handling", payback: "0 manual re-entries into the ERP" },
  },
  strojirenstvi: {
    cs: { kpi: "3 DNY → 20 MIN", label: "Kalkulace výkresu do nabídky", payback: "Návratnost: 2.4 měsíce" },
    en: { kpi: "3 DAYS → 20 MIN", label: "Drawing costed into a quote", payback: "Payback: 2.4 months" },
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
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(56px,8vw,96px) clamp(20px,4vw,48px) clamp(64px,8vw,96px)" }}>
      {/* Header section */}
      <section style={{ marginBottom: 48 }}>
        <div style={{ display: "inline-flex", marginBottom: 16 }}>
          <Badge variant="live">
            {t.caseEyebrow}
          </Badge>
        </div>
        <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(28px,4.4vw,48px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-.02em", margin: "0 0 20px", maxWidth: 880, color: "#fafafa" }}>
          {t.caseTitle}
        </h1>
        <p style={{ color: "#a1a1aa", fontSize: 16, lineHeight: 1.7, maxWidth: 720, margin: 0, fontFamily: "'Geist', sans-serif" }}>
          {t.caseSub1}
        </p>
      </section>

      {/* Grid of Case Studies */}
      <section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(380px,100%),1fr))", gap: 28 }}>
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
                        {t.readCaseStudyCta || "Přečíst případovou studii →"}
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
                          background: "rgba(255,255,255,.05)",
                          border: "1px solid rgba(255,255,255,.12)",
                          color: "#e4e4e7",
                          fontWeight: 600,
                          fontSize: 13.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          transition: "background .15s ease",
                        }}
                      >
                        {t.liveDemoCta || "Živá ukázka (Demo)"}
                      </Link>
                    )}
                    {"demo3dUrl" in cs && Boolean((cs as Record<string, unknown>).demo3dUrl) && (
                      <Link
                        href={(cs as Record<string, unknown>).demo3dUrl as string}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 7,
                          padding: "11px 18px",
                          borderRadius: 6,
                          background: "rgba(52,211,153,.08)",
                          border: "1px solid rgba(52,211,153,.35)",
                          color: "#34d399",
                          fontWeight: 700,
                          fontSize: 13.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 0 18px rgba(52,211,153,.15)",
                        }}
                      >
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 6px #34d399" }} />
                        {((cs as Record<string, unknown>).demo3dText as string) || "3D Simulátor skladu"}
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
  );
}
