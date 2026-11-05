import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems, OFFERING_SLUGS_CS, OFFERING_SLUGS_EN } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";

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
    title: `${content.title} · Nabídka služeb | AerisQ`,
    description: content.heroSub,
    alternates: {
      canonical: `https://aerisq.cz${canonicalPath}`,
      languages: {
        "cs": `https://aerisq.cz/nabidka/${OFFERING_SLUGS_CS[key] || slug}`,
        "en": `https://aerisq.cz/services/${OFFERING_SLUGS_EN[key] || slug}`,
      },
    },
    openGraph: {
      title: `${content.title} · Nabídka služeb | AerisQ`,
      description: content.heroSub,
      url: `https://aerisq.cz${canonicalPath}`,
      siteName: "AerisQ",
      type: "website",
      locale: lang === "cs" ? "cs_CZ" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.title} · Nabídka služeb | AerisQ`,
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

  return (
    <PgDetailTemplate
      t={t}
      lang={lang}
      content={content}
      relatedLabel={t.navOffering}
      relatedEyebrow={t.pgRelatedOfferingEyebrow}
      relatedLinks={relatedLinks}
      auditHref="/#audit"
    />
  );
}
