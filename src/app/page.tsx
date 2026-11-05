import type { Metadata } from "next";
import { getDictionary, resolveLang } from "@/lib/i18n";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import SectorsPreview from "@/components/home/SectorsPreview";
import AboutPeople from "@/components/home/AboutPeople";
import CompareTable from "@/components/home/CompareTable";
import AuditCta from "@/components/home/AuditCta";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://aerisq.cz",
    languages: {
      cs: "https://aerisq.cz",
      en: "https://aerisq.cz/?lang=en",
    },
  },
};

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

  return (
    <main className="attio-grid-bg">
      <StatusBar t={t} />
      {/* 01 // Hlavní message: Hero & interaktivní 3-kroková pipeline pro 4 obory */}
      <Hero t={t} />
      <SectionDivider />
      {/* 02 // Důvěryhodné integrace do podnikového software stacku (ERP, WMS, PMS, e-commerce, SQL databáze) */}
      <TechMarquee t={t} lang={lang} />
      <SectionDivider />
      {/* 03 // 4 specializované obory & měřitelný přínos s proklikem do ukázek */}
      <SectorsPreview t={t} />
      <SectionDivider />
      {/* Inženýrský přístup, specializace na aplikované AI a propojení s byznysem */}
      <AboutPeople t={t} />
      <SectionDivider />
      {/* 05 // Pozice vůči trhu & Kdy pro vás nejsme vhodný partner */}
      <CompareTable t={t} />
      <SectionDivider />
      {/* 06 // Konverzní blok: domluvení hovoru / technický audit */}
      <AuditCta t={t} lang={lang} />
    </main>
  );
}
