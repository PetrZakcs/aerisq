import { notFound } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { sectorPages } from "@/lib/pageContent";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";

const SLUG_TO_SECTOR: Record<string, string> = {
  strojirenstvi: "manufacturing",
  "strojirenstvi-vyroba": "manufacturing",
  machining: "manufacturing",
  resort: "hospitality",
  "hotelnictvi-restaurace": "hospitality",
  hospitality: "hospitality",
  developer: "realestate",
  "reality-development": "realestate",
  realestate: "realestate",
  ecommerce: "ecommerce",
  "ecommerce-logistika": "ecommerce",
};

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

  const sectorKey = SLUG_TO_SECTOR[slug];
  const data = sectorKey ? sectorPages[sectorKey] : undefined;
  if (!data) notFound();

  const content = data[lang];
  const relatedLinks = [
    { key: "mfg", label: "Strojírenství & CNC Výroba", href: "/case-studies/strojirenstvi", active: slug.includes("strojiren") },
    { key: "hosp", label: "Hotelnictví & Rezorty", href: "/case-studies/resort", active: slug.includes("resort") },
    { key: "ecom", label: "E-Commerce & Logistika", href: "/case-studies/ecommerce", active: slug.includes("ecommerce") },
    { key: "real", label: "Reality & Development", href: "/case-studies/developer", active: slug.includes("developer") },
  ]
    .filter((item) => !item.active)
    .map(({ key, label, href }) => ({ key, label, href }));

  return (
    <PgDetailTemplate
      t={t}
      lang={lang}
      content={content}
      relatedLabel={t.navCaseStudies}
      relatedEyebrow={"04 · PŘÍPADOVÉ STUDIE"}
      relatedLinks={relatedLinks}
      auditHref="/#audit"
    />
  );
}
