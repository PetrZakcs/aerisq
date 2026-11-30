import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { isLockedHref } from "@/lib/nav";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { LightPage } from "@/components/light/LightChrome";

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

const accent = "#047857";

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "NÁVRH DO 3 S", label: "Odpověď z PMS v jazyce hosta ke schválení recepcí", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "DRAFT IN 3 S", label: "PMS guest reply draft for 1-click desk sign-off", payback: "Payback calculated in the pilot" },
  },
  developer: {
    cs: { kpi: "RIZIKA PŘED KOUPÍ", label: "Cíl: katastr, záplavy a terén v jednom přehledu", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "RISKS BEFORE PURCHASE", label: "Target: cadastre, flood risk and terrain in one overview", payback: "Payback calculated in the pilot" },
  },
  ecommerce: {
    cs: { kpi: "VRATKA DO 3 MIN", label: "Prověrka nákupu, stavu a vystavení dobropisu v ERP", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "RETURN IN 3 MIN", label: "Purchase audit, condition check & ERP credit note", payback: "Payback calculated in the pilot" },
  },
  strojirenstvi: {
    cs: { kpi: "NÁVRH DO 20 MIN", label: "Cíl: kalkulace běžného dílu ke kontrole", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "DRAFT IN 20 MIN", label: "Target: cost draft of a typical part for review", payback: "Payback calculated in the pilot" },
  },
  "renovace-povrchu": {
    cs: { kpi: "3D PLOCHA DO 10 S", label: "Cíl: přesný výpočet ze sklonu a GIS, týdenní plán tras", payback: "Návratnost do 2 měsíců" },
    en: { kpi: "3D AREA IN 10 S", label: "Target: true 3D surface area from GIS & LiDAR, crew routing", payback: "Payback within 2 months" },
  },
  makleri: {
    cs: { kpi: "PROVĚŘENÍ DO 60 S", label: "Prověrka LV z ČÚZK, odhad tržní ceny a třídění zájemců", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "AUDIT IN 60 SEC", label: "Title deed audit, CMA valuation & buyer triage", payback: "Payback calculated in the pilot" },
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
    <LightPage lang={lang}>
    <main style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(48px,6vw,72px)" }}>
        {/* Header section */}
        <section style={{ marginBottom: 36, maxWidth: 840 }}>
          <div style={{ display: "inline-flex", marginBottom: 14 }}>
            <Badge variant="live">
              {t.caseEyebrow}
            </Badge>
          </div>
          <h1 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-.03em", margin: "0 0 16px", color: "#0c0c0d" }}>
            {t.caseTitle}
          </h1>
          <p style={{ color: "#4b4b55", fontSize: 15, lineHeight: 1.6, maxWidth: 680, margin: 0, fontFamily: "'Geist', sans-serif" }}>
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
                  border: "1px solid rgba(12, 12, 13,.09)",
                  borderRadius: 18,
                  background: "linear-gradient(180deg, #ffffff 0%, #ffffff 100%)",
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
                          fontSize: 11,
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
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f", letterSpacing: ".04em" }}>
                        {cs.tag}
                      </span>
                    </div>

                    <div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 700, color: "#0c0c0d" }}>
                        {metric.kpi}
                      </div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f" }}>
                        {metric.label}
                      </div>
                    </div>
                  </div>

                  <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.35, letterSpacing: "-.02em", color: "#0c0c0d" }}>
                    {cs.title}
                  </h2>
                  <div style={{ fontSize: 12, color: accent, fontFamily: "'Geist Mono', monospace", marginBottom: 18, lineHeight: 1.5 }}>
                    {cs.subhead}
                  </div>

                  {/* Problem & Solution Comparison */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                    <div style={{ borderLeft: "2px solid #3f3f46", paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.problemLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#4b4b55", lineHeight: 1.55 }}>
                        {cs.problem}
                      </div>
                    </div>
                    <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 14 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                        {t.solutionLabel}
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#4b4b55", lineHeight: 1.55 }}>
                        {cs.solution}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  {cs.tagList.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18, paddingTop: 14, borderTop: "1px solid rgba(12, 12, 13,.06)" }}>
                      {cs.tagList.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            border: "1px solid rgba(12, 12, 13,.08)",
                            borderRadius: 4,
                            padding: "4px 8px",
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: 11,
                            color: "#4b4b55",
                            background: "rgba(12, 12, 13,0.02)",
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
                          color: "#ffffff",
                          fontWeight: 700,
                          fontSize: 12.5,
                          textDecoration: "none",
                          fontFamily: "'Geist', sans-serif",
                          boxShadow: "0 2px 14px rgba(4, 120, 87,.25)",
                        }}
                      >
                        {t.readCaseStudyCta}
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
    </LightPage>
  );
}
