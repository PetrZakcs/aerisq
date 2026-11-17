import type { Metadata } from "next";
import { getDictionary, resolveLang } from "@/lib/i18n";
import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import SectorsPreview from "@/components/home/SectorsPreview";
import ProcessPhases from "@/components/home/ProcessPhases";
import CompareTable from "@/components/home/CompareTable";
import HomeFaq from "@/components/home/HomeFaq";
import AboutPeople from "@/components/home/AboutPeople";
import AuditCta from "@/components/home/AuditCta";
import { JsonLd, buildFaqPageSchema } from "@/components/seo/JsonLd";

const META = {
  cs: {
    title: "AerisQ — Asistivní AI pro firemní provoz & Integrace do ERP",
    description:
      "AI automatizace firemních procesů bez výměny vašeho ERP. Asistivní AI pro hotely, developery, e-commerce, výrobu i reklamu s funkčním pilotem do 14 pracovních dnů.",
  },
  en: {
    title: "AerisQ — Assistive AI for Company Operations & ERP Integration",
    description:
      "Operational AI automation without replacing your ERP. Assistive AI for hotels, developers, e-commerce, manufacturing and advertising with a working pilot within 14 business days.",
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

function SectionDivider() {
  return (
    <div className="attio-divider-wrap" aria-hidden="true">
      <span className="attio-crosshair-mark left">+</span>
      <div className="attio-section-divider" />
      <span className="attio-crosshair-mark right">+</span>
    </div>
  );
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
    <main className="attio-grid-bg">
      {faqSchema && <JsonLd data={faqSchema} />}
      {/* 01 // Hlavní message: Hero & interaktivní 3-kroková pipeline pro 4 obory */}
      <Hero t={t} />
      <SectionDivider />
      {/* 02 // Důvěryhodné integrace do podnikového software stacku (ERP, WMS, PMS, e-commerce, SQL databáze) */}
      <TechMarquee t={t} lang={lang} />
      <SectionDivider />
      {/* 03 // 4 specializované obory & měřitelný přínos s proklikem do ukázek */}
      <SectorsPreview t={t} />
      <SectionDivider />
      {/* 04 // Jak pracujeme: 4 kroky od konzultace po provoz */}
      <ProcessPhases />
      <SectionDivider />
      {/* 05 // Inženýrská expertíza & provozní praxe */}
      <AboutPeople t={t} />
      <SectionDivider />
      {/* 06 // Pozice vůči trhu & Kdy pro vás nejsme vhodný partner */}
      <CompareTable t={t} />
      <SectionDivider />
      {/* FAQPage JSON-LD above must match what visitors can read */}
      <HomeFaq t={t} />
      <SectionDivider />
      {/* 07 // Konverzní blok: domluvení hovoru / technický audit */}
      <AuditCta t={t} lang={lang} />
    </main>
  );
}
