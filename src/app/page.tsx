import { getDictionary, resolveLang } from "@/lib/i18n";
import { RoiProvider } from "@/lib/RoiContext";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/home/Hero";
import ImpactMetrics from "@/components/home/ImpactMetrics";
import TechMarquee from "@/components/home/TechMarquee";
import Services from "@/components/home/Services";
import SectorsPreview from "@/components/home/SectorsPreview";
import RoiCalculator from "@/components/home/RoiCalculator";
import CaseStudiesCarousel from "@/components/home/CaseStudiesCarousel";
import Roadmap from "@/components/home/Roadmap";
import SecurityGuarantees from "@/components/home/SecurityGuarantees";
import CompareTable from "@/components/home/CompareTable";
import Manifesto from "@/components/home/Manifesto";
import AboutPeople from "@/components/home/AboutPeople";
import HomeFaq from "@/components/home/HomeFaq";
import AuditCta from "@/components/home/AuditCta";
import OpenWork from "@/components/home/OpenWork";
import MapSection from "@/components/home/MapSection";
import Newsletter from "@/components/home/Newsletter";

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
      <RoiProvider>
        <StatusBar t={t} />
        {/* 01 // Grand Monumental Hero + Interactive 4-Vertical Canvas */}
        <Hero t={t} />
        <SectionDivider />
        {/* 02 // Verified Production Outcomes & Editorial Proof (CzechCrunch & Cosmoframe standard) */}
        <ImpactMetrics lang={lang} />
        <SectionDivider />
        {/* 03 // Enterprise Stack Social Proof (Helios, SAP, Mews, Shoptet, ČÚZK) */}
        <TechMarquee t={t} lang={lang} />
        <SectionDivider />
        {/* 03 // Real-Time Autonomous Workflow Engine & Living Bento Grid */}
        <Services t={t} lang={lang} />
        <SectionDivider />
        {/* 04 // 4 Specialized Industry Verticals */}
        <SectorsPreview t={t} />
        <SectionDivider />
        {/* 05 // Interactive EBITDA & FTE Financial Payback Model */}
        <RoiCalculator t={t} lang={lang} />
        <SectionDivider />
        {/* 06 // Production Case Studies & Live Interactive Demos */}
        <CaseStudiesCarousel t={t} />
        <SectionDivider />
        {/* 07 // 5-Phase Deployment Methodology (14-Day Working Pilot) */}
        <Roadmap t={t} />
        <SectionDivider />
        {/* 08 // Enterprise Security & Compliance Guarantees (Zero Data Retention) */}
        <SecurityGuarantees t={t} />
        <SectionDivider />
        {/* 09 // Market Comparison: AerisQ vs. Big 4 vs. Freelancers vs. Internal IT */}
        <CompareTable t={t} />
        <SectionDivider />
        {/* 10 // Executive Principles & Accountability */}
        <Manifesto t={t} />
        <SectionDivider />
        {/* 11 // Senior Engineering Team (Zero Account Managers) */}
        <AboutPeople t={t} />
        <SectionDivider />
        {/* 12 // Executive C-Suite FAQ */}
        <HomeFaq t={t} />
        <SectionDivider />
        {/* 13 // High-Converting Discovery Audit Funnel */}
        <AuditCta t={t} lang={lang} />
        <SectionDivider />
        {/* 14 // Trust Anchors & Footer Connections */}
        <OpenWork t={t} />
        <MapSection t={t} />
        <Newsletter t={t} lang={lang} />
      </RoiProvider>
    </main>
  );
}
