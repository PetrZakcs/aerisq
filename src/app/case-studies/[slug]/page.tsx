import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { caseStudyDetails } from "@/lib/caseStudiesContent";
import CaseStudyDetailTemplate from "@/components/pages/CaseStudyDetailTemplate";
import {
  JsonLd,
  buildCaseStudySchema,
  buildBreadcrumbSchema,
} from "@/components/seo/JsonLd";

const SLUG_ALIASES: Record<string, string> = {
  strojirenstvi: "strojirenstvi",
  "strojirenstvi-vyroba": "strojirenstvi",
  machining: "strojirenstvi",
  resort: "resort",
  "hotelnictvi-restaurace": "resort",
  hospitality: "resort",
  developer: "developer",
  "reality-development": "developer",
  realestate: "developer",
  ecommerce: "ecommerce",
  "ecommerce-logistika": "ecommerce",
  "renovace-povrchu": "renovace-povrchu",
  renovace: "renovace-povrchu",
  "cisteni-povrchu": "renovace-povrchu",
  "dispecink-a-mechanizace": "renovace-povrchu",
};

export async function generateStaticParams() {
  const slugs = Object.keys(SLUG_ALIASES);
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
  const key = SLUG_ALIASES[slug];
  const item = key ? caseStudyDetails[key] : undefined;
  if (!item) return {};

  const detail = item[lang];
  const canonicalPath = `/case-studies/${detail.slug}`;
  const kind = detail.live
    ? (lang === "cs" ? "Případová studie" : "Case Study")
    : (lang === "cs" ? "Ukázkové řešení" : "Solution Showcase");
  const pageTitle = `${detail.title} · ${kind} | AerisQ`;

  return {
    title: pageTitle,
    description: detail.subhead,
    alternates: {
      canonical: `https://aerisq.cz${canonicalPath}`,
      languages: {
        "cs": `https://aerisq.cz/case-studies/${detail.slug}`,
        "en": `https://aerisq.cz/case-studies/${detail.slug}?lang=en`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: detail.subhead,
      url: `https://aerisq.cz${canonicalPath}`,
      siteName: "AerisQ",
      type: "article",
      locale: lang === "cs" ? "cs_CZ" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: detail.subhead,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  const key = SLUG_ALIASES[slug];
  const item = key ? caseStudyDetails[key] : undefined;
  if (!item) notFound();

  const detail = item[lang];

  const related = Object.keys(caseStudyDetails)
    .filter((k) => k !== key)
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

  const canonicalUrl = `https://aerisq.cz/case-studies/${detail.slug}`;
  const caseStudySchema = buildCaseStudySchema({
    title: detail.title,
    description: detail.subhead,
    url: canonicalUrl,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "AerisQ", url: "https://aerisq.cz" },
    { name: lang === "en" ? "Showcases" : "Ukázková řešení", url: "https://aerisq.cz/case-studies" },
    { name: detail.title, url: canonicalUrl },
  ]);

  return (
    <>
      <JsonLd data={[caseStudySchema, breadcrumbSchema]} />
      <CaseStudyDetailTemplate
        t={t}
        lang={lang}
        detail={detail}
        relatedCaseStudies={related}
      />
    </>
  );
}
