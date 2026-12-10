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
    title: isCs ? "Případové studie: systémy, které běží u klientů | AerisQ" : "Case studies: systems running at our clients | AerisQ",
    description: isCs
      ? "Systémy, které běží u našich klientů: hotel, developer, realitní kancelář, firma na renovace a e-shop. U každého problém, řešení a ukázka na vyzkoušení."
      : "Systems running at our clients: a hotel, a developer, an estate agency, a restoration company and an online store. Each with the problem, the solution and a demo to try.",
    alternates: {
      canonical: isCs ? "https://aerisq.cz/case-studies" : "https://aerisq.cz/case-studies?lang=en",
      languages: {
        "cs": "https://aerisq.cz/case-studies",
        "en": "https://aerisq.cz/case-studies?lang=en",
      },
    },
    openGraph: {
      title: isCs ? "Případové studie: systémy, které běží u klientů | AerisQ" : "Case studies: systems running at our clients | AerisQ",
      description: isCs
        ? "Systémy, které běží u našich klientů, s ukázkou na vyzkoušení."
        : "Systems running at our clients, each with a demo to try.",
      url: "https://aerisq.cz/case-studies",
      siteName: "AerisQ",
      type: "website",
      images: [
        {
          url: "https://aerisq.cz/og-image.png",
          width: 1200,
          height: 630,
          alt: "Případové studie AerisQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isCs ? "Případové studie: systémy, které běží u klientů | AerisQ" : "Case studies: systems running at our clients | AerisQ",
      description: isCs
        ? "Systémy, které běží u našich klientů, s ukázkou na vyzkoušení."
        : "Assistive AI systems: live production deployments and interactive showcases.",
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

const CASE_METRICS: Record<string, Record<"cs" | "en", { kpi: string; label: string; payback: string }>> = {
  resort: {
    cs: { kpi: "35–45 h měsíčně", label: "Ušetřeno malému týmu na recepci a v administrativě", payback: "Z ostrého provozu hotelu" },
    en: { kpi: "35–45 h a month", label: "Saved by a small front-desk and back-office team", payback: "From the hotel's live operation" },
  },
  developer: {
    cs: { kpi: "Prověrka do 2 min", label: "Sedm okruhů rizik u každé parcely, 3D stav stavby do 60 s", payback: "Naměřené časy systému" },
    en: { kpi: "Check in 2 min", label: "Seven risk areas per parcel, a 3D site view within 60 s", payback: "Measured system times" },
  },
  ecommerce: {
    cs: { kpi: "Vratka do 3 min", label: "Cíl: prověrka nákupu, stavu a vystavení dobropisu v ERP", payback: "Výsledky po sezóně" },
    en: { kpi: "Return in 3 min", label: "Target: purchase audit, condition check & ERP credit note", payback: "Results after the season" },
  },
  strojirenstvi: {
    cs: { kpi: "Návrh do 20 min", label: "Cíl: kalkulace běžného dílu ke kontrole", payback: "Návratnost spočítáme v pilotu" },
    en: { kpi: "Draft in 20 min", label: "Target: cost draft of a typical part for review", payback: "Payback calculated in the pilot" },
  },
  "renovace-povrchu": {
    cs: { kpi: "3D plocha do 10 s", label: "Cíl: přesný výpočet ze sklonu a GIS, týdenní plán tras", payback: "Sezónu právě vyhodnocujeme" },
    en: { kpi: "3D area in 10 s", label: "Target: true 3D surface area from GIS & LiDAR, crew routing", payback: "Evaluating the season now" },
  },
  makleri: {
    cs: { kpi: "Zájemci podle vhodnosti", label: "Cíl: financování, shoda s nemovitostí a vážnost zájmu u každého zájemce", payback: "Úsporu spočítáme v pilotu" },
    en: { kpi: "Buyers ranked by fit", label: "Target: financing, fit with the property and seriousness for every enquirer", payback: "Savings calculated in the pilot" },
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
  // Machining is hidden from Řešení (Petr, 10 Dec 2026); nothing locked is listed here any more.
  const visible = items.filter((i) => !i.locked && !i.cs.safeUrl?.includes("strojirenstvi"));

  return (
    <LightPage lang={lang}>
      <main className="lx-sub">
        <header className="lx-wrap lx-sub-hero">
          <span className="lx-eyebrow">{isCs ? "Řešení" : "Solutions"}</span>
          <h1 className="lx-h1 is-left">{t.caseTitle}</h1>
          <p className="lx-lead is-left">{t.caseSub1}</p>
        </header>

        <section className="lx-wrap lx-cs-list" aria-label={isCs ? "Seznam řešení" : "Solutions list"}>
          {visible.map(({ cs, metric, locked }) => (
            <article key={cs.title} className={`lx-cs-card${locked ? " is-locked" : " lx-card-link"}`}>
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
                  <Link href={cs.safeUrl as string} className="lx-btn lx-btn-dark lx-btn-sm lx-stretch">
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
