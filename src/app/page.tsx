import type { Metadata } from "next";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { JsonLd, buildFaqPageSchema } from "@/components/seo/JsonLd";
import LightHome from "@/components/light/LightHome";

const META = {
  cs: {
    title: "AerisQ · Asistivní AI pro firemní provoz & Integrace do ERP",
    description:
      "AI automatizace firemních procesů bez výměny vašeho ERP. Asistivní AI pro hotely, developery a e-commerce s funkčním pilotem do 14 pracovních dnů.",
  },
  en: {
    title: "AerisQ · Assistive AI for Company Operations & ERP Integration",
    description:
      "Operational AI automation without replacing your ERP. Assistive AI for hotels, developers, and e-commerce with a working pilot within 14 business days.",
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const { title, description } = META[lang];
  return {
    title,
    description,
    alternates: {
      canonical: lang === "en" ? "https://aerisq.cz/?lang=en" : "https://aerisq.cz",
      languages: {
        cs: "https://aerisq.cz",
        en: "https://aerisq.cz/?lang=en",
      },
    },
    openGraph: {
      title,
      description,
      url: lang === "en" ? "https://aerisq.cz/?lang=en" : "https://aerisq.cz",
      siteName: "AerisQ",
      type: "website",
      locale: lang === "en" ? "en_US" : "cs_CZ",
      images: [{ url: "https://aerisq.cz/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}


export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);
  const faqSchema = buildFaqPageSchema(t.homeFaqItems);

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}
      <LightHome t={t} lang={lang} />
    </>
  );
}
