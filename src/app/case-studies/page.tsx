import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { isLockedHref } from "@/lib/nav";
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
    title: isCs ? "Případové studie & Ukázková řešení | AerisQ" : "Case Studies & Solution Showcases | AerisQ",
    description: isCs
      ? "Systémy asistivní AI nad podnikovými ERP, WMS a katastrem nemovitostí: řešení nasazená v ostrém provozu u klientů i interaktivní ukázky."
      : "Assistive AI systems over enterprise ERP, WMS, and cadastral data: live production client deployments and interactive showcases.",
    alternates: {
      canonical: isCs ? "https://aerisq.cz/case-studies" : "https://aerisq.cz/case-studies?lang=en",
      languages: {
        "cs": "https://aerisq.cz/case-studies",
        "en": "https://aerisq.cz/case-studies?lang=en",
      },
    },
    openGraph: {
      title: isCs ? "Případové studie & Ukázková řešení | AerisQ" : "Case Studies & Solution Showcases | AerisQ",
      description: isCs
        ? "Systémy asistivní AI nad podnikovými ERP, WMS a katastrem: řešení nasazená v ostrém provozu i interaktivní ukázky."
        : "Assistive AI systems over enterprise ERP, WMS, and cadastre: live production client deployments and interactive showcases.",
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
      title: isCs ? "Případové studie & Ukázková řešení | AerisQ" : "Case Studies & Solution Showcases | AerisQ",
      description: isCs
        ? "Systémy asistivní AI: řešení nasazená v ostrém provozu i interaktivní ukázky."
        : "Assistive AI systems: live production deployments and interactive showcases.",
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

const accent = "#34d399";

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "NÁVRH DO 3 S", label: "Cíl: odpověď hostovi ke schválení recepcí", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "DRAFT IN 3 S", label: "Target: guest reply for front-desk approval", payback: "Payback calculated in the pilot" },
  },
  developer: {
    cs: { kpi: "RIZIKA PŘED KOUPÍ", label: "Cíl: katastr, záplavy a terén v jednom přehledu", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "RISKS BEFORE PURCHASE", label: "Target: cadastre, flood risk and terrain in one overview", payback: "Payback calculated in the pilot" },
  },
  ecommerce: {
    cs: { kpi: "VRATKA KE SCHVÁLENÍ", label: "Cíl: vratka zkontrolovaná, dobropis připravený", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "RETURN FOR APPROVAL", label: "Target: return checked, credit note prepared", payback: "Payback calculated in the pilot" },
  },
  strojirenstvi: {
    cs: { kpi: "NÁVRH DO 20 MIN", label: "Cíl: kalkulace běžného dílu ke kontrole", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "DRAFT IN 20 MIN", label: "Target: cost draft of a typical part for review", payback: "Payback calculated in the pilot" },
  },
  "renovace-povrchu": {
    cs: { kpi: "3D PLOCHA DO 10 S", label: "Cíl: přesný výpočet ze sklonu a GIS, týdenní plán tras", payback: "Návratnost do 2 měsíců" },
    en: { kpi: "3D AREA IN 10 S", label: "Target: true 3D surface area from GIS & LiDAR, crew routing", payback: "Payback within 2 months" },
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

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(48px,6vw,72px)" }}>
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
          <div className="m-stack" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 16, width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
          {t.homeCaseStudies.map((cs) => {
            const slug = cs.safeUrl?.split("?")[0]?.replace("/case-studies/", "") || "strojirenstvi";
            const metric = (CASE_METRICS[slug] || CASE_METRICS.strojirenstvi)[lang];

            return (
              <SpotlightCard
                key={cs.title}
                className="case-study-card"
                style={{
                  border: "1px solid rgba(255,255,255,.09)",
                  borderRadius: 18,
                  background: "linear-gradient(180deg, rgba(20,20,25,0.6) 0%, rgba(8,8,10,0.95) 100%)",
                  padding: 20,
                }}
                contentStyle={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}
              >
                <div>
                  {/* Top Bar: Sector & Operational KPI */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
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
                        }}
                      >
                        {cs.kicker}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a", letterSpacing: ".04em" }}>
                        {cs.tag}
                      </span>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 700, color: "#fafafa" }}>
                        {metric.kpi}
                      </div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
                        {metric.label}
                      </div>
                    </div>
                  </div>

                  <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.35, letterSpacing: "-.02em", color: "#fafafa" }}>
                    {cs.title}
                  </h2>
                  <div style={{ fontSize: 12, color: accent, fontFamily: "'Geist Mono', monospace", marginBottom: 18, lineHeight: 1.5 }}>
                    {cs.subhead}
                  </div>

                  {/* Problem & Solution Comparison */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                    <div style={{ borderLeft: "2px solid #3f3f46", paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.problemLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.55 }}>
                        {cs.problem}
                      </div>
                    </div>
                    <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.solutionLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#e4e4e7", lineHeight: 1.55 }}>
                        {cs.solution}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  {cs.tagList.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)" }}>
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

                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    {isLockedHref(cs.safeUrl as string) && <LockedTag isEn={lang === "en"} />}
                    {"safeUrl" in cs && cs.safeUrl && !isLockedHref(cs.safeUrl as string) && (
                      <Link
                        href={cs.safeUrl as string}
                        className="card-link"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "9px 12px",
                          borderRadius: 6,
                          background: accent,
                          color: "#04261b",
                          fontWeight: 700,
                          fontSize: 12.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 2px 14px rgba(52,211,153,.25)",
                        }}
                      >
                        {t.readCaseStudyCta}
                      </Link>
                    )}
                    {"demoUrl" in cs && cs.demoUrl && !isLockedHref(cs.demoUrl as string) && (
                      <Link
                        href={cs.demoUrl as string}
                        className="card-link-above"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "9px 12px",
                          borderRadius: 6,
                          background: "rgba(52,211,153,.08)",
                          border: "1px solid rgba(52,211,153,.35)",
                          color: accent,
                          fontWeight: 700,
                          fontSize: 12.5,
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
