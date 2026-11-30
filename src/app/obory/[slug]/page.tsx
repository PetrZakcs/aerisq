import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { sectorMenuItems, SECTOR_SLUGS_CS, SECTOR_SLUGS_EN, LOCKED_CASE_STUDIES } from "@/lib/nav";
import { sectorPages } from "@/lib/pageContent";
import { caseStudyDetails } from "@/lib/caseStudiesContent";
import CaseStudyDetailTemplate from "@/components/pages/CaseStudyDetailTemplate";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";
import type { DemoSector } from "@/components/SectorDemo";
import { LightPage } from "@/components/light/LightChrome";
import {
  JsonLd,
  buildServiceSchema,
  buildFaqPageSchema,
  buildBreadcrumbSchema,
} from "@/components/seo/JsonLd";

const SECTOR_TO_CASE_STUDY: Record<string, string> = {
  manufacturing: "strojirenstvi",
  realestate: "developer",
  hospitality: "resort",
  ecommerce: "ecommerce",
};

const DEMO_FOR_SECTOR: Record<string, DemoSector> = {
  manufacturing: "mfg",
  hospitality: "hosp",
  ecommerce: "ecom",
  realestate: "real",
};

const SLUG_TO_KEY: Record<string, string> = {
  ...Object.fromEntries(Object.entries(SECTOR_SLUGS_CS).map(([k, v]) => [v, k])),
  ...Object.fromEntries(Object.entries(SECTOR_SLUGS_EN).map(([k, v]) => [v, k])),
  "strojirenstvi": "manufacturing",
  "strojirenstvi-vyroba": "manufacturing",
  "machining": "manufacturing",
  "machining-manufacturing": "manufacturing",
  "vyroba": "manufacturing",
  "reality-development": "realestate",
  "real-estate-development": "realestate",
  "stavebnictvi": "realestate",
  "realizace-stavby": "realestate",
  "construction": "realestate",
  "reality": "realestate",
  "realestate": "realestate",
  "hotelnictvi": "hospitality",
  "hotelnictvi-gastro": "hospitality",
  "hotelnictvi-restaurace": "hospitality",
  "hospitality": "hospitality",
  "hospitality-restaurants": "hospitality",
  "ecommerce": "ecommerce",
  "ecommerce-logistika": "ecommerce",
  "ecommerce-logistics": "ecommerce",
  "logistika": "ecommerce",
  "logistics": "ecommerce",
};

export async function generateStaticParams() {
  const slugs = Object.keys(SLUG_TO_KEY);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = resolveLang((await searchParams).lang);
  const key = SLUG_TO_KEY[slug];
  const data = key ? sectorPages[key] : undefined;
  if (!data) return {};

  const content = data[lang];
  const canonicalPath = lang === "cs"
    ? `/obory/${SECTOR_SLUGS_CS[key] || slug}`
    : `/industries/${SECTOR_SLUGS_EN[key] || slug}`;

  return {
    title: `${content.title} · ${lang === "cs" ? "Asistivní AI řešení" : "Assistive AI Solutions"} | AerisQ`,
    description: content.heroSub,
    alternates: {
      canonical: `https://aerisq.cz${canonicalPath}`,
      languages: {
        "cs": `https://aerisq.cz/obory/${SECTOR_SLUGS_CS[key] || slug}`,
        "en": `https://aerisq.cz/industries/${SECTOR_SLUGS_EN[key] || slug}`,
      },
    },
    openGraph: {
      title: `${content.title} · ${lang === "cs" ? "Asistivní AI řešení" : "Assistive AI Solutions"} | AerisQ`,
      description: content.heroSub,
      url: `https://aerisq.cz${canonicalPath}`,
      siteName: "AerisQ",
      type: "website",
      locale: lang === "cs" ? "cs_CZ" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.title} · ${lang === "cs" ? "Asistivní AI řešení" : "Assistive AI Solutions"} | AerisQ`,
      description: content.heroSub,
    },
  };
}

export default async function SectorDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  const key = SLUG_TO_KEY[slug];
  const data = key ? sectorPages[key] : undefined;
  if (!data) notFound();

  const content = data[lang];
  const relatedLinks = sectorMenuItems(t, lang).filter((i) => i.key !== key && !i.locked);

  const canonicalPath = lang === "cs"
    ? `/obory/${SECTOR_SLUGS_CS[key] || slug}`
    : `/industries/${SECTOR_SLUGS_EN[key] || slug}`;
  const canonicalUrl = `https://aerisq.cz${canonicalPath}`;

  const serviceSchema = buildServiceSchema({
    name: content.title,
    description: content.heroSub,
    url: canonicalUrl,
    serviceType: "Asistivní AI & Enterprise ERP Integrace",
  });
  const faqSchema = buildFaqPageSchema(content.faq);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "AerisQ", url: "https://aerisq.cz" },
    { name: lang === "en" ? "Industries" : "Obory", url: `https://aerisq.cz/${lang === "en" ? "industries" : "obory"}` },
    { name: content.title, url: canonicalUrl },
  ]);

  const pageSchemas = [serviceSchema, faqSchema, breadcrumbSchema].filter(Boolean) as Record<string, unknown>[];

  const caseStudyKey = SECTOR_TO_CASE_STUDY[key];
  const caseStudyItem = caseStudyKey ? caseStudyDetails[caseStudyKey] : undefined;

  if (caseStudyItem) {
    const detail = caseStudyItem[lang];
    const relatedCaseStudies = Object.keys(caseStudyDetails)
      .filter((k) => k !== caseStudyKey && !LOCKED_CASE_STUDIES.includes(k))
      .map((k) => {
        const d = caseStudyDetails[k][lang];
        return {
          slug: d.slug,
          title: d.title,
          sectorLabel: d.sectorLabel,
          kpi: d.kpi,
          kpiLabel: d.kpiLabel,
          href: `/case-studies/${d.slug}${lang === "en" ? "?lang=en" : ""}`,
        };
      });

    return (
      <LightPage lang={lang}>
      <>
        <JsonLd data={pageSchemas} />
        <CaseStudyDetailTemplate
          t={t}
          lang={lang}
          detail={detail}
          relatedCaseStudies={relatedCaseStudies}
          faq={content.faq}
          isFromSector={true}
        />
      </>
      </LightPage>
    );
  }

  return (
    <LightPage lang={lang}>
    <>
      <JsonLd data={pageSchemas} />
      <PgDetailTemplate
        t={t}
        lang={lang}
        content={content}
        relatedLabel={t.navSectors}
        relatedEyebrow={lang === "en" ? "03 · SECTORS" : "03 · ODVĚTVÍ"}
        relatedLinks={relatedLinks}
        auditHref="/#audit"
        demoSector={DEMO_FOR_SECTOR[key]}
      />
    </>
    </LightPage>
  );
}

