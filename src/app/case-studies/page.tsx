import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { isLockedHref } from "@/lib/nav";
import { getDictionary, resolveLang } from "@/lib/i18n";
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

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "Návrh do 3 s", label: "Odpověď z PMS v jazyce hosta ke schválení recepcí", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Draft in 3 s", label: "PMS guest reply draft for 1-click desk sign-off", payback: "Payback calculated in the pilot" },
  },
  developer: {
    cs: { kpi: "Rizika před koupí", label: "Cíl: katastr, záplavy a terén v jednom přehledu", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Risks before purchase", label: "Target: cadastre, flood risk and terrain in one overview", payback: "Payback calculated in the pilot" },
  },
  ecommerce: {
    cs: { kpi: "Vratka do 3 min", label: "Prověrka nákupu, stavu a vystavení dobropisu v ERP", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Return in 3 min", label: "Purchase audit, condition check & ERP credit note", payback: "Payback calculated in the pilot" },
  },
  strojirenstvi: {
    cs: { kpi: "Návrh do 20 min", label: "Cíl: kalkulace běžného dílu ke kontrole", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Draft in 20 min", label: "Target: cost draft of a typical part for review", payback: "Payback calculated in the pilot" },
  },
  "renovace-povrchu": {
    cs: { kpi: "3D plocha do 10 s", label: "Cíl: přesný výpočet ze sklonu a GIS, týdenní plán tras", payback: "Návratnost do 2 měsíců" },
    en: { kpi: "3D area in 10 s", label: "Target: true 3D surface area from GIS & LiDAR, crew routing", payback: "Payback within 2 months" },
  },
  makleri: {
    cs: { kpi: "Prověření do 60 s", label: "Prověrka LV z ČÚZK, odhad tržní ceny a třídění zájemců", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Audit in 60 s", label: "Title deed audit, CMA valuation & buyer triage", payback: "Payback calculated in the pilot" },
  },
};

export default async function CaseStudiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  const isCs = lang === "cs";
  const items = t.homeCaseStudies.map((cs) => {
    const slug = cs.safeUrl?.split("?")[0]?.replace("/case-studies/", "") || "strojirenstvi";
    return { cs, metric: (CASE_METRICS[slug] || CASE_METRICS.strojirenstvi)[lang], locked: !cs.safeUrl || isLockedHref(cs.safeUrl as string) };
  });
  // Live systems first, concepts last
  items.sort((a, b) => Number(a.locked) - Number(b.locked));

  return (
    <LightPage lang={lang}>
      <main className="lx-sub">
        <header className="lx-wrap lx-sub-hero">
          <span className="lx-eyebrow">{isCs ? "Řešení" : "Solutions"}</span>
          <h1 className="lx-h1 is-left">{t.caseTitle}</h1>
          <p className="lx-lead is-left">{t.caseSub1}</p>
        </header>

        <section className="lx-wrap lx-cs-list" aria-label={isCs ? "Seznam řešení" : "Solutions list"}>
          {items.map(({ cs, metric, locked }) => (
            <article key={cs.title} className={`lx-cs-card${locked ? " is-locked" : ""}`}>
              <div className="lx-cs-top">
                <span className="lx-cs-kicker">{cs.kicker}</span>
                <span className="lx-cs-tag">{cs.tag}</span>
              </div>
              <h2>{cs.title}</h2>
              <p className="lx-cs-sub">{cs.subhead}</p>
              <div className="lx-cs-fact">
                <b>{metric.kpi}</b>
                <span>{metric.label}</span>
              </div>
              <dl className="lx-cs-ps">
                <div>
                  <dt>{t.problemLabel}</dt>
                  <dd>{cs.problem}</dd>
                </div>
                <div>
                  <dt>{t.solutionLabel}</dt>
                  <dd>{cs.solution}</dd>
                </div>
              </dl>
              <div className="lx-cs-foot">
                {cs.tagList.length > 0 && (
                  <ul className="lx-sl-sys">
                    {cs.tagList.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                {locked ? (
                  <LockedTag isEn={!isCs} />
                ) : (
                  <Link href={cs.safeUrl as string} className="lx-btn lx-btn-dark lx-btn-sm">
                    {t.readCaseStudyCta.replace(/\s*→\s*$/, "")} <i aria-hidden="true">→</i>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="lx-wrap lx-sub-cta">
          <div>
            <h2>{isCs ? "Chcete podobné řešení u sebe?" : "Want something similar for your company?"}</h2>
            <p>
              {isCs
                ? "Začneme jedním procesem. Za 14 pracovních dnů ho máte napojený na vlastní data."
                : "We start with one process. Within 14 business days it runs on your own data."}
            </p>
          </div>
          <div className="lx-ctas">
            <Link href="/#audit" className="lx-btn lx-btn-dark">
              {isCs ? "Domluvit 20 minut" : "Book 20 minutes"} <i aria-hidden="true">→</i>
            </Link>
            <Link href="/pilot" className="lx-btn lx-btn-light">
              {isCs ? "Jak funguje pilot" : "How the pilot works"}
            </Link>
          </div>
        </section>
      </main>
    </LightPage>
  );
}
