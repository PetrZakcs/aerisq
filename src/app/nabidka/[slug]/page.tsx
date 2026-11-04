import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems, OFFERING_SLUGS_CS, OFFERING_SLUGS_EN } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";

const SLUG_TO_KEY: Record<string, string> = {
  ...Object.fromEntries(Object.entries(OFFERING_SLUGS_CS).map(([k, v]) => [v, k])),
  ...Object.fromEntries(Object.entries(OFFERING_SLUGS_EN).map(([k, v]) => [v, k])),
  "ai": "ai",
  "ai-integrace": "ai",
  "ai-integration": "ai",
  "mvp": "mvp",
  "mvp-engineering": "mvp",
  "rychle-prototypovani": "mvp",
  "rapid-prototyping": "mvp",
  "enterprise": "enterprise",
  "enterprise-software": "enterprise",
  "training": "training",
  "trenink-a-prednasky": "training",
  "team-training": "training",
  "onprem": "onprem",
  "on-premise": "onprem",
  "on-premise-ai": "onprem",
};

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
  const relatedLinks = offeringMenuItems(t).filter((i) => i.key !== key);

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
