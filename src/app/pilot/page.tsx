import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import AuditCta from "@/components/home/AuditCta";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { caseStudyDetails } from "@/lib/caseStudiesContent";

const accent = "#34d399";

export const metadata: Metadata = {
  title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
  description:
    "Funkční AI asistent na vašich datech do 14 pracovních dnů. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
  alternates: {
    canonical: "https://aerisq.cz/pilot",
    languages: {
      cs: "https://aerisq.cz/pilot",
      en: "https://aerisq.cz/pilot?lang=en",
    },
  },
  openGraph: {
    title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
    description:
      "Funkční AI asistent na vašich datech do 14 pracovních dnů. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
    url: "https://aerisq.cz/pilot",
    siteName: "AerisQ",
    type: "website",
    images: [
      {
        url: "https://aerisq.cz/og-image.png",
        width: 1200,
        height: 630,
        alt: "Funkční AI pilot AerisQ do 14 pracovních dnů",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
    description:
      "Funkční AI asistent na vašich datech do 14 pracovních dnů. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
    images: ["https://aerisq.cz/og-image.png"],
  },
};

export default async function PilotPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const lang = resolveLang(resolvedParams.lang);
  const isEn = lang === "en";
  const t = getDictionary(lang);

  const steps = [
    {
      step: "01",
      days: isEn ? "Days 1–3" : "Dny 1–3",
      title: isEn ? "Technical Setup & API Connectors" : "Technická příprava & napojení rozhraní",
      badge: isEn ? "INTEGRATION" : "ARCHITEKTURA & DATA",
      desc: isEn
        ? "We start on the 1 process agreed during the free feasibility review (RFQ quoting, CAD drawings, delivery notes, or cadastral analysis). We establish read-only API connectors to your ERP and configure secure enterprise cloud or on-premise execution."
        : "Začínáme na 1 procesu dohodnutém při bezplatném posouzení proveditelnosti (naceňování výkresů, vratky, digitalizace dodacích listů nebo katastrální prověrka). Napojíme read-only API vašeho ERP a nastavíme zabezpečenou podnikovou infrastrukturu (cloud nebo on-premise).",
      deliverable: isEn
        ? "Deliverable: Working read-only connector & active secure data pipeline."
        : "Výstup: Funkční read-only konektor a zabezpečený datový tok.",
    },
    {
      step: "02",
      days: isEn ? "Days 4–9" : "Dny 4–9",
      title: isEn ? "Pipeline Configuration & Calibration on Real Samples" : "Nastavení a vyladění na vašich datech",
      badge: isEn ? "CALIBRATION" : "NASTAVENÍ A OVĚŘENÍ",
      desc: isEn
        ? "We calibrate the extraction and reasoning pipeline against 50–100 samples of your real historical files. We encode company-specific validation rules and tolerances, and spin up an internal operator dashboard for 1-click approvals."
        : "Nastavíme AI a vyladíme ji na vzorku 50–100 vašich historických zakázek, smluv či dokladů. Nastavíme validační pravidla podle vašich norem a zprovozníme interní webové rozhraní pro kontrolu operátorem na 1 klik.",
      deliverable: isEn
        ? "Deliverable: Working assistant and an operator review interface."
        : "Výstup: Funkční asistent a rozhraní pro kontrolu operátorem.",
    },
    {
      step: "03",
      days: isEn ? "Days 10–13" : "Dny 10–13",
      title: isEn ? "Live Production Testing Alongside Your Team" : "Ostrý zkušební provoz po boku vašeho týmu",
      badge: isEn ? "LIVE VERIFICATION" : "OVĚŘENÍ V PROVOZU",
      desc: isEn
        ? "The AI agent runs live on active incoming jobs alongside your key technologist or dispatcher. Every decision is logged, edge cases escalate cleanly to human operators, and we tune parameters daily."
        : "AI asistent běží na živých zakázkách po boku vašeho klíčového technologa, dispečera nebo operátora. Systém loguje každou operaci, sporné případy bezpečně předává lidem a hraniční stavy průběžně ladíme.",
      deliverable: isEn
        ? "Deliverable: Verified operations on live production jobs with zero downtime."
        : "Výstup: Ověřený provoz na reálných zakázkách bez zásahu do stávajícího chodu firmy.",
    },
    {
      step: "04",
      days: isEn ? "Day 14" : "Den 14",
      title: isEn ? "Results & Decision on Next Steps" : "Vyhodnocení výsledků a rozhodnutí",
      badge: isEn ? "RESULTS" : "VYHODNOCENÍ",
      desc: isEn
        ? "We review the measured results against the acceptance criteria: time per task and output quality on the sample. From that we estimate the payback. You decide whether to continue into production, or conclude with no further commitments."
        : "Společně projdeme naměřené výsledky proti akceptačním kritériím: čas na úkol a kvalitu výstupů na vzorku. Z nich odhadneme návratnost. Potom se rozhodnete, zda pokračovat do trvalého provozu, nebo spolupráci ukončit bez dalších závazků.",
      deliverable: isEn
        ? "Deliverable: Results report, architecture documentation & payback estimate."
        : "Výstup: Zpráva s výsledky, dokumentace architektury a odhad návratnosti.",
    },
  ];

  const guarantees = [
    {
      title: isEn ? "Zero Operational Disruption" : "Nulové narušení běžného provozu",
      desc: isEn
        ? "The pilot runs in parallel as an assistive layer. Your existing ERP, accounting, and staff workflows continue unchanged with zero downtime risk."
        : "Pilot běží paralelně jako asistivní vrstva. Vaše stávající ERP, účetnictví i denní práce lidí pokračují beze změny a bez rizika výpadku provozu.",
    },
    {
      title: isEn ? "Secure Infrastructure & Data Privacy" : "Bezpečná infrastruktura a ochrana dat",
      desc: isEn
        ? "Your operational data is never used to train public models. We deploy on secure enterprise cloud infrastructure with agreed zero data retention, or on-premise on your own hardware."
        : "Vaše firemní data se nepoužívají k trénování veřejných modelů. Nasazujeme v zabezpečeném cloudu s dohodnutým nulovým ukládáním, nebo přímo na vašem hardwaru.",
    },
    {
      title: isEn ? "Full Code & IP Ownership" : "Plné vlastnictví kódu",
      desc: isEn
        ? "Once the agreed milestones are paid, all connectors, system documentation, and prompt architectures become your exclusive property. Zero proprietary vendor lock-in."
        : "Po zaplacení dohodnutých milníků přechází veškeré konektory, integrační skripty a promptní šablony do vašeho výhradního vlastnictví. Žádný vendor lock-in.",
    },
    {
      title: isEn ? "Direct Access to the Engineer" : "Přímé jednání s inženýrem",
      desc: isEn
        ? "You work directly with the engineer building your solution — no sales reps, account middlemen, or abstract slides."
        : "Jednáte přímo s inženýrem, který software staví a nasazuje. Žádní obchodníci ani zprostředkovatelé.",
    },
  ];

  // Every case study, live ones first, so a new one shows up here without touching this page
  const builtSystems = Object.values(caseStudyDetails)
    .map((item) => item[lang])
    .sort((a, b) => Number(Boolean(b.live)) - Number(Boolean(a.live)));

  return (
    <main className="attio-grid-bg" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(30px, 4.5vw, 64px) clamp(20px, 4vw, 48px)" }}>
          {/* Back Link */}
          <Link
            href="/"
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 12,
              color: "#34d399",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 20,
              fontWeight: 600,
            }}
          >
            ← {isEn ? "Back to Homepage" : "Zpět na hlavní stranu"}
          </Link>

          {/* Hero Section */}
          <div style={{ maxWidth: 880, marginBottom: 40 }}>
            <div style={{ display: "inline-flex", marginBottom: 14 }}>
              <Badge variant="live">
                {isEn ? "14-BUSINESS-DAY PILOT · TRANSPARENT TERMS" : "PILOT NA 14 PRACOVNÍCH DNŮ · SMLUVNÍ PODMÍNKY"}
              </Badge>
            </div>

            <h1
              style={{
                fontFamily: "'Geist', -apple-system, sans-serif",
                fontSize: "clamp(30px, 4.4vw, 54px)",
                fontWeight: 800,
                letterSpacing: "-.035em",
                lineHeight: 1.1,
                color: "#ffffff",
                margin: "0 0 18px",
              }}
            >
              {isEn ? (
                <>
                  Working AI Pilot in Your Operations Within 14 Business Days.
                </>
              ) : (
                <>
                  Funkční pilot ve vaší firmě do 14 pracovních dnů.
                </>
              )}
            </h1>

            <p
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: "clamp(15.5px, 1.25vw, 18px)",
                lineHeight: 1.6,
                color: "#a1a1aa",
                margin: "0 0 28px",
                maxWidth: 760,
              }}
            >
              {isEn
                ? "We don't start with endless workshops or ERP overhauls. Within 14 business days, we deploy one working AI assistant on your real data and measure time per task and output quality."
                : "Nezačínáme měsíčními workshopy ani výměnou stávajících systémů. Do 14 pracovních dnů nasadíme 1 funkčního AI asistenta na vaše skutečná data a změříme čas na úkol i kvalitu výstupů."}
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <a
                href="#audit"
                className="attio-btn-primary"
                style={{
                  padding: "13px 28px",
                  fontSize: 14.5,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span>{isEn ? "Book a 60-min consultation" : "Domluvit 60min konzultaci"}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a
                href="#harmonogram"
                className="attio-btn-secondary"
                style={{
                  padding: "13px 24px",
                  fontSize: 14.5,
                  textDecoration: "none",
                }}
              >
                {isEn ? "View 14-Business-Day Timeline ↓" : "Harmonogram sprintu (14 prac. dnů) ↓"}
              </a>
            </div>
          </div>

          {/* 4 Big Numbers Metric Strip */}
          <div
            className="m-swipe m-swipe-page"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
              marginBottom: 56,
            }}
          >
            {[
              {
                val: "14 prac. dnů",
                valEn: "14 Work Days",
                lbl: isEn ? "TIME TO A WORKING PILOT" : "ČAS DO FUNKČNÍHO PILOTU",
                desc: isEn ? "From kickoff (with acceptance criteria signed) to a live test on your data" : "Od kickoffu (s podepsanými akceptačními kritérii) k ostrému testu na vašich datech",
              },
              {
                val: "0 změn",
                valEn: "0 Changes",
                lbl: isEn ? "NO SYSTEM REPLACEMENT" : "BEZ VÝMĚNY STÁVAJÍCÍCH SYSTÉMŮ",
                desc: isEn ? "Runs over your current ERP, CRM, and databases" : "Napojení na vaše stávající ERP, CRM i databáze",
              },
              {
                val: "Asistivní AI",
                valEn: "Assistive AI",
                lbl: isEn ? "A PERSON APPROVES" : "SCHVALUJE ČLOVĚK",
                desc: isEn ? "Accuracy measured on your data in the pilot; unclear cases go to your staff" : "Přesnost změříme na vašich datech v pilotu, sporné případy rozhoduje váš člověk",
              },
              {
                val: "Garance",
                valEn: "Guarantee",
                lbl: isEn ? "ON THE IMPLEMENTATION FEE" : "NA IMPLEMENTAČNÍ POPLATEK",
                desc: isEn ? "The implementation fee is billed only if the pre-agreed acceptance criteria are met. The setup fee is non-refundable." : "Implementační poplatek hradíte pouze při splnění dohodnutých akceptačních kritérií. Poplatek za přípravu infrastruktury je nevratný.",
              },
            ].map((m, idx) => (
              <SpotlightCard
                key={idx}
                style={{
                  padding: "22px 24px",
                  background: "rgba(14, 14, 18, 0.75)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 28,
                    fontWeight: 800,
                    color: accent,
                    letterSpacing: "-.02em",
                    marginBottom: 6,
                  }}
                >
                  {isEn ? m.valEn : m.val}
                </div>
                <div
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10.5,
                    color: "#d4d4d8",
                    textTransform: "uppercase",
                    letterSpacing: ".06em",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {m.lbl}
                </div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.45 }}>
                  {m.desc}
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* What we have built: one card per case study */}
          <section className="m-frame" style={{ marginBottom: 64 }}>
            <div style={{ maxWidth: 780, marginBottom: 24 }}>
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11.5,
                  color: accent,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                {isEn ? "WHAT WE HAVE BUILT" : "CO JSME UŽ POSTAVILI"}
              </div>
              <h2
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "clamp(24px, 3.2vw, 36px)",
                  fontWeight: 800,
                  letterSpacing: "-.03em",
                  color: "#fafafa",
                  margin: "0 0 12px",
                }}
              >
                {isEn ? "Systems you can open and try before we talk" : "Systémy, které si můžete prohlédnout ještě před hovorem"}
              </h2>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: "#a1a1aa", lineHeight: 1.55, margin: 0 }}>
                {isEn
                  ? "Each one shows the problem, how the system works and what a person still decides. A system marked live runs at a client on real data; the others are working showcases on fictional data that you can try right away."
                  : "U každého uvidíte problém, jak systém funguje a co dál rozhoduje člověk. Systém označený jako spuštěný běží u klienta na ostrých datech, ostatní jsou funkční ukázky na fiktivních datech, které si hned vyzkoušíte."}
              </p>
            </div>

            <div className="m-swipe" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: 16 }}>
              {builtSystems.map((cs) => (
                <SpotlightCard
                  key={cs.slug}
                  style={{
                    padding: "22px 22px 20px",
                    background: cs.live ? "linear-gradient(180deg, rgba(52,211,153,0.07) 0%, rgba(10,14,12,0.85) 100%)" : "rgba(14, 14, 18, 0.75)",
                    border: cs.live ? "1px solid rgba(52,211,153,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 16,
                  }}
                  contentStyle={{ display: "flex", flexDirection: "column", gap: 14 }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 10.5, letterSpacing: ".05em", textTransform: "uppercase", color: cs.live ? accent : "#71717a" }}>
                    {cs.live ? <span className="cs-live-dot" aria-hidden="true" /> : <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", border: "1px solid #71717a" }} />}
                    {cs.status}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, textTransform: "uppercase", letterSpacing: ".05em", fontWeight: 700, marginBottom: 6 }}>
                      {cs.sectorLabel}
                    </div>
                    <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", margin: 0, lineHeight: 1.35 }}>
                      {cs.title}
                    </h3>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: 10, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 800, color: accent, marginBottom: 2 }}>{cs.kpi}</div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", lineHeight: 1.4 }}>{cs.kpiLabel}</div>
                  </div>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 7, flex: 1 }}>
                    {cs.solutionPoints.slice(0, 3).map((point) => (
                      <li key={point} style={{ display: "flex", gap: 8, fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.45 }}>
                        <span style={{ color: accent, flexShrink: 0 }} aria-hidden="true">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Geist Mono', monospace", fontSize: 11.5, fontWeight: 700 }}>
                    <Link href={`/case-studies/${cs.slug}`} style={{ color: "#fafafa", textDecoration: "none" }}>
                      {isEn ? "See the solution →" : "Prohlédnout řešení →"}
                    </Link>
                    {cs.demo2dUrl && (
                      <Link href={cs.demo2dUrl} style={{ color: accent, textDecoration: "none" }}>
                        {isEn ? "Try the demo →" : "Vyzkoušet demo →"}
                      </Link>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* 14-Day Timeline Section */}
          <section id="harmonogram" className="m-frame" style={{ marginBottom: 64, scrollMarginTop: 80 }}>
            <div style={{ maxWidth: 780, marginBottom: 28 }}>
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11.5,
                  color: accent,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                {isEn ? "SPRINT TIMELINE · DAY BY DAY" : "HARMONOGRAM SPRINTU · DEN PO DNI"}
              </div>
              <h2
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "clamp(24px, 3.2vw, 36px)",
                  fontWeight: 800,
                  letterSpacing: "-.03em",
                  color: "#fafafa",
                  margin: "0 0 12px",
                }}
              >
                {isEn ? "What happens during the 14 business days" : "Jak probíhá pilot během 14 pracovních dnů"}
              </h2>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: "#a1a1aa", lineHeight: 1.55, margin: 0 }}>
                {isEn
                  ? "A structured, transparent engineering sprint. No hidden black boxes. Every milestone has a concrete deliverable verified by your team."
                  : "Každá fáze má jasný výstup, který si můžete ověřit."}
              </p>
            </div>

            <div className="m-swipe" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 18 }}>
              {steps.map((st) => (
                <SpotlightCard
                  key={st.step}
                  style={{
                    padding: "24px 22px",
                    background: "rgba(14, 14, 18, 0.78)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 18,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 12,
                          fontWeight: 800,
                          color: accent,
                          background: "rgba(52,211,153,.1)",
                          border: "1px solid rgba(52,211,153,.25)",
                          padding: "3px 8px",
                          borderRadius: 6,
                        }}
                      >
                        {st.days}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          color: "#71717a",
                          textTransform: "uppercase",
                          letterSpacing: ".05em",
                        }}
                      >
                        {st.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "'Geist', sans-serif",
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#ffffff",
                        margin: "0 0 10px",
                        lineHeight: 1.3,
                      }}
                    >
                      {st.title}
                    </h3>

                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.55, margin: "0 0 16px" }}>
                      {st.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: 12,
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      color: "#34d399",
                      lineHeight: 1.4,
                    }}
                  >
                    {st.deliverable}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* 4 Guarantees Grid */}
          <section className="m-frame" style={{ marginBottom: 64 }}>
            <div style={{ maxWidth: 780, marginBottom: 24 }}>
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11.5,
                  color: accent,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                {isEn ? "SECURITY & DE-RISKING" : "BEZPEČNOST & ZÁRUKY"}
              </div>
              <h2
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "clamp(22px, 2.8vw, 32px)",
                  fontWeight: 800,
                  letterSpacing: "-.03em",
                  color: "#fafafa",
                  margin: "0 0 10px",
                }}
              >
                {isEn ? "How the 14-business-day pilot limits your risk" : "Jak pilot na 14 pracovních dnů omezuje vaše riziko"}
              </h2>
            </div>

            <div className="m-swipe" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              {guarantees.map((g, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "20px 22px",
                    background: "rgba(14, 14, 18, 0.6)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff" }}>
                      {g.title}
                    </span>
                  </div>
                  <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.5, margin: 0 }}>
                    {g.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Embedded Interactive Audit & Calendly Section */}
        <AuditCta t={t} lang={lang} />
      </div>
    </main>
  );
}

