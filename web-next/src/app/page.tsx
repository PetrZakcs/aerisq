import { getDictionary, resolveLang } from "@/lib/i18n";
import { RoiProvider } from "@/lib/RoiContext";
import StatusBar from "@/components/StatusBar";
import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import WorkflowEngine from "@/components/home/WorkflowEngine";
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
        {/* 01 // Grand Monumental Hero + Interactive 4-Vertical Canvas */}
        <Hero t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 02 // Enterprise Stack Social Proof (Helios, SAP, Mews, Shoptet, ČÚZK) */}
        <TechMarquee t={t} lang={lang} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 03 // Real-Time Autonomous Workflow Engine (Interactive Live Node Canvas) */}
        <WorkflowEngine lang={lang} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 04 // Three Architectural Pillars Bento Grid */}
        <Services t={t} lang={lang} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 04 // 4 Specialized Industry Verticals */}
        <SectorsPreview t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 05 // Interactive EBITDA & FTE Financial Payback Model */}
        <RoiCalculator t={t} lang={lang} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 06 // Production Case Studies & Live Interactive Demos */}
        <CaseStudiesCarousel t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 07 // 5-Phase Deployment Methodology (14-Day Working Pilot) */}
        <Roadmap t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 08 // Enterprise Security & Compliance Guarantees (Zero Data Retention) */}
        <SecurityGuarantees t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 09 // Market Comparison: AerisQ vs. Big 4 vs. Freelancers vs. Internal IT */}
        <CompareTable t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 10 // Executive Principles & Accountability */}
        <Manifesto t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 11 // Senior Engineering Team (Zero Account Managers) */}
        <AboutPeople t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 12 // Executive C-Suite FAQ */}
        <HomeFaq t={t} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 13 // High-Converting Discovery Audit Funnel */}
        <AuditCta t={t} lang={lang} />
        <div className="attio-section-divider" aria-hidden="true" />
        {/* 14 // Trust Anchors & Footer Connections */}
        <OpenWork t={t} />
        <MapSection t={t} />
        <Newsletter t={t} lang={lang} />
      </RoiProvider>
    </main>
  );
}
