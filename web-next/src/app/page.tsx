import { getDictionary, resolveLang } from "@/lib/i18n";
import { RoiProvider } from "@/lib/RoiContext";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/home/Hero";
import RoiCalculator from "@/components/home/RoiCalculator";
import Manifesto from "@/components/home/Manifesto";
import Services from "@/components/home/Services";
import SectorsPreview from "@/components/home/SectorsPreview";
import TechMarquee from "@/components/home/TechMarquee";
import AboutPeople from "@/components/home/AboutPeople";
import CaseStudiesCarousel from "@/components/home/CaseStudiesCarousel";
import Roadmap from "@/components/home/Roadmap";
import CompareTable from "@/components/home/CompareTable";
import SecurityGuarantees from "@/components/home/SecurityGuarantees";
import HomeFaq from "@/components/home/HomeFaq";
import AuditCta from "@/components/home/AuditCta";
import OpenWork from "@/components/home/OpenWork";
import MapSection from "@/components/home/MapSection";
import Newsletter from "@/components/home/Newsletter";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  return (
    <main>
      <RoiProvider>
        <StatusBar t={t} />
        <Hero t={t} />
        <RoiCalculator t={t} lang={lang} />
        <Manifesto t={t} />
        <Services t={t} />
        <SectorsPreview t={t} />
        <TechMarquee t={t} />
        <AboutPeople t={t} />
        <CaseStudiesCarousel t={t} />
        <Roadmap t={t} />
        <CompareTable t={t} />
        <SecurityGuarantees t={t} />
        <HomeFaq t={t} />
        <AuditCta t={t} lang={lang} />
        <OpenWork t={t} />
        <MapSection t={t} />
        <Newsletter t={t} lang={lang} />
      </RoiProvider>
    </main>
  );
}
