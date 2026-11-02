import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { sectorMenuItems, SECTOR_SLUGS_CS, SECTOR_SLUGS_EN } from "@/lib/nav";
import { sectorPages } from "@/lib/pageContent";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";

const SLUG_TO_KEY: Record<string, string> = {
  ...Object.fromEntries(Object.entries(SECTOR_SLUGS_CS).map(([k, v]) => [v, k])),
  ...Object.fromEntries(Object.entries(SECTOR_SLUGS_EN).map(([k, v]) => [v, k])),
  "strojirenstvi-vyroba": "manufacturing",
  "machining-manufacturing": "manufacturing",
  "reality-development": "realestate",
  "real-estate-development": "realestate",
  "stavebnictvi": "construction",
  "reality": "realestate",
  "hotelnictvi-gastro": "hospitality",
  "vyroba": "manufacturing",
  "ecommerce-logistika": "ecommerce",
  "ecommerce-logistics": "ecommerce",
  "hotelnictvi-restaurace": "hospitality",
  "hospitality-restaurants": "hospitality",
};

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
  const relatedLinks = sectorMenuItems(t, lang).filter((i) => i.key !== key);

  return (
    <PgDetailTemplate
      t={t}
      lang={lang}
      content={content}
      relatedLabel={t.navSectors}
      relatedEyebrow={lang === "en" ? "03 · SECTORS" : "03 · ODVĚTVÍ"}
      relatedLinks={relatedLinks}
      auditHref="/#audit"
    />
  );
}

