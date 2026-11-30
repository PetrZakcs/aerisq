import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems, OFFERING_SLUGS_CS, OFFERING_SLUGS_EN } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";
import { LightPage } from "@/components/light/LightChrome";
import {
  JsonLd,
  buildServiceSchema,
  buildFaqPageSchema,
  buildBreadcrumbSchema,
} from "@/components/seo/JsonLd";

const SLUG_TO_KEY: Record<string, string> = {
  ...Object.fromEntries(Object.entries(OFFERING_SLUGS_CS).map(([k, v]) => [v, k])),
  ...Object.fromEntries(Object.entries(OFFERING_SLUGS_EN).map(([k, v]) => [v, k])),
  "enterprise": "enterprise",
  "enterprise-software": "enterprise",
  "training": "training",
  "trenink-a-prednasky": "training",
  "team-training": "training",
  "onprem": "onprem",
  "on-premise": "onprem",
  "on-premise-ai": "onprem",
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
  const data = key ? offeringPages[key] : undefined;
  if (!data) return {};

  const content = data[lang];
  const canonicalPath = lang === "cs"
    ? `/nabidka/${OFFERING_SLUGS_CS[key] || slug}`
    : `/services/${OFFERING_SLUGS_EN[key] || slug}`;

  return {
    title: `${content.title} · ${lang === "cs" ? "Nabídka služeb" : "Services"} | AerisQ`,
    description: content.heroSub,
    alternates: {
      canonical: `https://aerisq.cz${canonicalPath}`,
      languages: {
        "cs": `https://aerisq.cz/nabidka/${OFFERING_SLUGS_CS[key] || slug}`,
        "en": `https://aerisq.cz/services/${OFFERING_SLUGS_EN[key] || slug}`,
      },
    },
    openGraph: {
      title: `${content.title} · ${lang === "cs" ? "Nabídka služeb" : "Services"} | AerisQ`,
      description: content.heroSub,
      url: `https://aerisq.cz${canonicalPath}`,
      siteName: "AerisQ",
      type: "website",
      locale: lang === "cs" ? "cs_CZ" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.title} · ${lang === "cs" ? "Nabídka služeb" : "Services"} | AerisQ`,
      description: content.heroSub,
    },
  };
}

export default async function OfferingDetailPage({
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
  const data = key ? offeringPages[key] : undefined;
  if (!data) notFound();

  const content = data[lang];
  const relatedLinks = offeringMenuItems(t, lang).filter((i) => i.key !== key);

  const canonicalPath = lang === "cs"
    ? `/nabidka/${OFFERING_SLUGS_CS[key] || slug}`
    : `/services/${OFFERING_SLUGS_EN[key] || slug}`;
  const canonicalUrl = `https://aerisq.cz${canonicalPath}`;

  const serviceSchema = buildServiceSchema({
    name: content.title,
    description: content.heroSub,
    url: canonicalUrl,
    serviceType: "Podnikový software, AI architektura & konzultace",
  });
  const faqSchema = buildFaqPageSchema(content.faq);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "AerisQ", url: "https://aerisq.cz" },
    { name: lang === "en" ? "Services" : "Nabídka", url: `https://aerisq.cz/${lang === "en" ? "services" : "nabidka"}` },
    { name: content.title, url: canonicalUrl },
  ]);

  const pageSchemas = [serviceSchema, faqSchema, breadcrumbSchema].filter(Boolean) as Record<string, unknown>[];

  return (
    <LightPage lang={lang}>
    <>
      <JsonLd data={pageSchemas} />
      <PgDetailTemplate
        t={t}
        lang={lang}
        content={content}
        relatedLabel={t.navOffering}
        relatedEyebrow={t.pgRelatedOfferingEyebrow}
        relatedLinks={relatedLinks}
        auditHref="/#audit"
        isTraining={key === "training"}
      />
    </>
    </LightPage>
  );
}
