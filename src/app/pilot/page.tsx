import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import AuditCta from "@/components/home/AuditCta";
import PilotShowcaseRow from "@/components/pilot/PilotShowcaseRow";
import PilotStickyCta from "@/components/pilot/PilotStickyCta";
import { caseStudyDetails } from "@/lib/caseStudiesContent";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export const metadata: Metadata = {
  title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
  description:
    "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů. Když pokračujete, celou částku 100% odečteme z implementace.",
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
      "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů. Když pokračujete, celou částku 100% odečteme z implementace.",
    url: "https://aerisq.cz/pilot",
    siteName: "AerisQ",
    type: "website",
    images: [{ url: "https://aerisq.cz/og-image.png", width: 1200, height: 630, alt: "Funkční AI pilot do 14 pracovních dnů | AerisQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
    description:
      "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů. Když pokračujete, celou částku 100% odečteme z implementace.",
    images: ["https://aerisq.cz/og-image.png"],
  },
};

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="pl-pill">
      <span className="pl-pill-dot" aria-hidden="true" />
      {children}
    </div>
  );
}

function ConsultCta({ isEn, note = true }: { isEn: boolean; note?: boolean }) {
  return (
    <div className="pl-cta" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <a href="#audit" className="pl-cta-btn">
        <span>{isEn ? "Book 30 minutes" : "Domluvit 30 minut"}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </a>
      {note && (
        <span className="pl-cta-note" style={{ textAlign: "center" }}>
          {isEn ? "Non-binding · direct with founder Petr · pilot fee 100% credited" : "Nezávazně · přímo se zakladatelem Petrem · cena pilotu 100% započitatelná"}
        </span>
      )}
    </div>
  );
}

export default async function PilotPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const lang = resolveLang(resolvedParams.lang);
  const isEn = lang === "en";
  const t = getDictionary(lang);
  const tx = (cs: string, en: string) => (isEn ? en : cs);

  // Deliverables (What is built during the 14-day pilot)
  const deliverables = [
    {
      num: "01",
      tag: tx("KONEKTIVITA", "CONNECTIVITY"),
      title: tx("Bezpečné napojení na vaše ERP", "Secure connector to your ERP"),
      desc: tx(
        "Žádná výměna softwaru ani migrace dat. Vytvoříme zabezpečené read-only rozhraní do vašeho stávajícího ERP (Pohoda, Helios, Karl, Gastro POS či interní SQL databáze). Data zůstávají plně pod vaší kontrolou.",
        "No software replacement or data migration. We build a secure read-only interface to your existing ERP (Helios, Pohoda, POS or internal SQL). Your data remains strictly within your enterprise perimeter.",
      ),
      points: [
        tx("Běh v privátním cloudu nebo na vašem serveru", "Runs in private cloud or on-premise hardware"),
        tx("GDPR & zero-retention smlouva", "GDPR compliance & zero data retention agreement"),
      ],
    },
    {
      num: "02",
      tag: tx("OPTIMALIZACE", "OPTIMIZATION"),
      title: tx("Model vyladěný na vašich datech", "Model tuned on your real data"),
      desc: tx(
        "Žádný obecný chatbot. AI asistenta natrénujeme na vašich reálných historických zakázkách, e-mailech nebo datech. Každé číslo a cenu kontrolují validační pravidla a schvaluje váš člověk.",
        "Not a generic bot. The assistant is tuned on your actual historical jobs, inquiries or documents. Every number and price is verified by deterministic validation rules and human sign-off.",
      ),
      points: [
        tx("Každé číslo a cenu kontrolují validační pravidla a schvaluje váš člověk", "Every number and price is verified by validation rules and human sign-off"),
        tx("Token caching pro minimální měsíční náklady", "Token caching for minimal monthly operating costs"),
      ],
    },
    {
      num: "03",
      tag: tx("KONTROLA & KÓD", "HITL & CODE"),
      title: tx("Schvalovací rozhraní na 1 klik & 100% váš kód", "1-Click human review UI & 100% code ownership"),
      desc: tx(
        "Člověk má vždy poslední slovo. Asistent připraví kompletní strukturovaný podklad a váš zaměstnanec ho jedním klikem autorizuje k zápisu do ERP. Po úhradě milníků přechází 100 % zdrojového kódu a dokumentace do vašeho vlastnictví bez licenčních poplatků za uživatele.",
        "A person always keeps final authority. The assistant drafts the structured record and your staff signs off with a single click. After milestone settlement, 100% of source code and docs are yours.",
      ),
      points: [
        tx("Human-in-the-loop (HITL) architektura", "Human-in-the-loop (HITL) control plane"),
        tx("Žádný vendor lock-in ani licence za uživatele", "No vendor lock-in and zero per-seat licensing fees"),
      ],
    },
  ];

  // Comparison matrix
  const compareRows = [
    {
      k: tx("Začátek", "Kickoff"),
      them: tx("Týdny placených analýz a složité zadávací řízení", "Weeks of paid analysis and complex specification briefs"),
      us: tx("30min úvodní hovor se zakladatelem Petrem, analýza je součástí pilotu", "30-min scoping call with founder Petr, process analysis included in the pilot"),
    },
    {
      k: tx("První funkční verze", "First working software"),
      them: tx("3 až 6 měsíců nejistoty bez možnosti ověření v provozu", "3 to 6 months of waiting without live operational testing"),
      us: tx("Do 14 pracovních dnů v ostrém stínovém provozu", "Within 14 business days in live shadow operation"),
    },
    {
      k: tx("Cena & Investice", "Cost & Terms"),
      them: tx("200 000+ Kč bez garance a s častými vícepracemi", "200,000+ CZK with frequent scope creep and budget overruns"),
      us: tx("25 000 Kč fixně · 100% částky se odečte z implementace", "25,000 CZK fixed · 100% credited to full deployment"),
    },
    {
      k: tx("Dopad na vaše systémy", "Impact on existing systems"),
      them: tx("Často drahá migrace nebo nucená výměna ERP / WMS", "Often expensive migration or forced ERP / WMS overhaul"),
      us: tx("Vaše systémy zůstávají, napojíme se na ně", "Your systems stay as-is; we connect to them"),
    },
    {
      k: tx("Vlastnictví kódu a licencování", "Code ownership & Licences"),
      them: tx("Kód zůstává dodavateli, platíte licence za každého uživatele", "Vendor retains code; you pay perpetual per-user licences"),
      us: tx("Kód i dokumentace jsou 100% vaše, žádné poplatky za uživatele", "Source code and docs are 100% yours; zero per-seat fees"),
    },
  ];

  // 14-day technical timeline
  const sprint = [
    {
      days: tx("Dny 1–3", "Days 1–3"),
      tag: tx("INFRASTRUKTURA", "INFRASTRUCTURE"),
      title: tx("Bezpečné napojení na stávající systémy", "Secure connection to your existing systems"),
      desc: tx(
        "Zřídíme zabezpečené read-only rozhraní k vašemu ERP / databázi a nastavíme privátní prostředí s nulovým ukládáním dat.",
        "We set up a secure read-only interface to your ERP/database and configure an isolated zero-retention environment.",
      ),
    },
    {
      days: tx("Dny 4–9", "Days 4–9"),
      tag: tx("LADĚNÍ", "TUNING"),
      title: tx("Vyladění asistenta na vašich datech", "Tuning the assistant on your real data"),
      desc: tx(
        "Zprocesujeme vzorek vašich skutečných historických zakázek či dokladů a nastavíme validační pravidla a schvalovací UI.",
        "We benchmark on your real historical orders or documents, establishing deterministic validation rules and the review UI.",
      ),
    },
    {
      days: tx("Dny 10–13", "Days 10–13"),
      tag: tx("STÍNOVÝ PROVOZ", "SHADOW RUN"),
      title: tx("Testování v reálném provozu vedle vašeho týmu", "Live shadow testing alongside your operations team"),
      desc: tx(
        "Asistent paralelně zpracovává živé zakázky, každá operace má auditní stopu a váš člověk kontroluje výstupy na 1 klik.",
        "The assistant processes incoming jobs in parallel; every step has an audit log and your staff approves outputs in 1 click.",
      ),
    },
    {
      days: tx("Den 14", "Day 14"),
      tag: tx("PŘEDÁNÍ", "HANDOVER"),
      title: tx("Vyhodnocení akceptačních kritérií & rozhodnutí", "Review against acceptance criteria & decision"),
      desc: tx(
        "Projdeme přesnost a ušetřený čas. Pokud pokračujete, celých 25 000 Kč se odečte z ceny finální implementace.",
        "We review accuracy and saved hours. If you continue, the entire 25,000 CZK is credited toward full implementation.",
      ),
    },
  ];

  // FAQ
  const faq = [
    {
      q: tx("Co přesně se dá za 14 pracovních dnů postavit?", "What can genuinely be built in 14 business days?"),
      a: tx(
        "Jeden konkrétní provozní proces: například vytěžování dodacích listů do Gastro POS, automatická kontrola katastrální parcely přes ČÚZK, odbavení vratek do ERP nebo kalkulace nabídky ze strojírenského výkresu. Výsledkem je funkční software na vašich datech, ne prezentace.",
        "One specific business process: for example delivery note OCR into POS, automated cadastral screening via Czech land registry, customer return processing into ERP, or drawing quoting. The outcome is working production software on your data, not a presentation.",
      ),
    },
    {
      q: tx("Jak funguje cena 25 000 Kč a zápočet do implementace?", "How does the 25,000 CZK fee and implementation credit work?"),
      a: tx(
        "Cena 25 000 Kč pokrývá analýzu vašich potřeb, napojení systémů a 14 dní vývoje. Pokud se po vyhodnocení rozhodnete systém nasadit trvale, celých 25 000 Kč vám 100% odečteme z ceny navazující implementace. Pokud nepokračujete, nemáte žádné další závazky.",
        "The 25,000 CZK fee covers process mapping, ERP connection and 14 days of engineering. If you decide to roll out permanently, the full 25,000 CZK is credited against full implementation. If you stop, you have zero further obligation.",
      ),
    },
    {
      q: tx("Musíme kvůli pilotu měnit naše stávající ERP?", "Do we need to replace our current ERP or software?"),
      a: tx(
        "Nikoli. Asistivní AI stavíme na principech non-invasive integrace — napojujeme se na rozhraní stávajících systémů (Pohoda, Helios, Karl, Gastro POS, webové API či SQL). Vaše osvědčené procesy a zvyklosti týmu zůstávají.",
        "No. We build assistive AI on non-invasive integration principles—connecting to existing APIs, databases, or exports (Helios, Pohoda, POS, SQL). Your team's established workflows remain undisturbed.",
      ),
    },
    {
      q: tx("Jak jsou chráněna naše firemní data?", "How is our proprietary business data protected?"),
      a: tx(
        "Vaše data se nikdy nepoužívají k trénování veřejných jazykových modelů. Nasazujeme v privátním zabezpečeném prostředí s přísnou smlouvou o nulovém ukládání (zero-retention), případně přímo na vaší interní infrastruktuře. Podpis NDA před předáním jakýchkoliv podkladů je samozřejmostí.",
        "Your data is never used to train public foundation models. We deploy in secure private environments with zero-retention guarantees, or directly on your own infrastructure. A bilateral NDA is signed before any data is shared.",
      ),
    },
  ];

  // Built production systems proof
  const PILOT_ORDER = [
    "strojirenstvi",
    "developer",
    "resort",
    "renovace-povrchu",
    "realitni-kancelar",
    "ecommerce",
  ];
  const builtSystems = PILOT_ORDER
    .map((slug) => caseStudyDetails[slug]?.[lang])
    .filter(Boolean);

  return (
    <main className="attio-grid-bg pl-page" style={{ minHeight: "100vh", position: "relative" }}>
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(36px, 5vw, 92px) clamp(16px, 4vw, 48px) clamp(40px, 5vw, 72px)" }}>
          {/* ── BLOCK 1: HERO & CORE VALUE ── */}
          <section className="pl-hero" style={{ maxWidth: 880, margin: "0 auto clamp(36px, 4.5vw, 68px)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <div className="pl-hero-text" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%", maxWidth: 880 }}>
              <Eyebrow>{tx("14denní pilot · 25 000 Kč · 100% zápočet do implementace", "14-day pilot · 25,000 CZK · 100% credited to build")}</Eyebrow>

              <h1 className="pl-h1" style={{ textAlign: "center" }}>
                {isEn ? (
                  <>
                    Working assistive AI in your operations <span className="pl-hl">within 14 business days.</span>{" "}
                    <span className="pl-hl-soft">Fixed 25,000 CZK, 100% credited if you continue.</span>
                  </>
                ) : (
                  <>
                    Funkční asistivní AI ve vaší firmě <span className="pl-hl">do 14 pracovních dnů.</span>{" "}
                    <span className="pl-hl-soft">Za 25 000 Kč, které při pokračování celé odečteme.</span>
                  </>
                )}
              </h1>

              <p className="pl-lead" style={{ textAlign: "center", margin: "0 auto 28px", maxWidth: 680 }}>
                {tx(
                  "Jeden proces, vaše data, vaše stávající systémy bez výměny ERP. Asistent připravuje strukturované podklady a váš člověk autorizuje každý krok jedním klikem.",
                  "One process, your real data, your existing systems without ERP replacement. The assistant drafts structured records and your staff approves each step in one click.",
                )}
              </p>

              <ConsultCta isEn={isEn} />

              {/* High-Impact Proof & Credibility Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))",
                  gap: 10,
                  width: "100%",
                  maxWidth: 860,
                  margin: "24px auto 0",
                }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: accent }}>
                    14 {tx("pracovních dnů", "business days")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#a1a1aa", lineHeight: 1.4 }}>
                    {tx("Spuštění na vašich datech · jinak pracujeme bez navýšení ceny", "Live on your data · or we keep working at no extra cost")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: "#fafafa" }}>
                    100% {tx("zápočet ceny", "credit guarantee")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#a1a1aa", lineHeight: 1.4 }}>
                    {tx("25 000 Kč se odečte z implementace", "25,000 CZK credited to build")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: "#fafafa" }}>
                    {tx("Dodané systémy", "Delivered systems")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#a1a1aa", lineHeight: 1.4 }}>
                    {tx("Strojírenství, reklama, hotely, developer, reality, e-commerce", "Machining, advertising, hotels, developer, reality, e-commerce")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: accent }}>
                    100% {tx("váš kód i data", "your code & data")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#a1a1aa", lineHeight: 1.4 }}>
                    {tx("Bez licencí za uživatele a bez vendor lock-in", "Zero per-seat licences, zero vendor lock-in")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── VIDEO SHOWCASE BLOCK (UNDER HERO) ── */}
          <section
            style={{
              maxWidth: 960,
              margin: "0 auto clamp(40px, 5vw, 68px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ marginBottom: 12 }}>
              <Eyebrow>{tx("VIDEO UKÁZKA · 3 MINUTY", "VIDEO WALKTHROUGH · 3 MINUTES")}</Eyebrow>
            </div>

            <h2
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: "clamp(22px, 2.6vw, 32px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                margin: "0 0 10px",
                color: "#fafafa",
              }}
            >
              {tx("Jak asistivní AI funguje v reálném provozu firmy", "How assistive AI operates in real company workflows")}
            </h2>

            <p style={{ color: "#a1a1aa", fontSize: 14.5, lineHeight: 1.55, margin: "0 auto 24px", maxWidth: 640 }}>
              {tx(
                "Žádná teorie ani generické sliby. Krátká ukázka toho, jak asistent připraví strukturovaný podklad z e-mailu či technického výkresu a váš člověk ho autorizuje jedním klikem.",
                "No theory. A concise walkthrough showing how the assistant structures data from emails or drawings and your staff approves each step in one click.",
              )}
            </p>

            {/* Video Player Frame with Instant Autoplay */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 9",
                borderRadius: 18,
                overflow: "hidden",
                position: "relative",
                background: "#080b09",
                border: "1px solid rgba(52,211,153,0.3)",
                boxShadow: "0 25px 60px -20px rgba(0,0,0,0.8), 0 0 40px rgba(52,211,153,0.08)",
              }}
            >
              <video
                id="pilot-video"
                autoPlay
                muted
                playsInline
                loop
                controls
                preload="auto"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
                poster="/assets/case-studies/strojirenstvi.jpg"
              >
                <source src="/assets/pilot-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Subtle Quick-Action Below Video */}
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <a
                href="#audit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 22px",
                  borderRadius: 9999,
                  background: "rgba(52,211,153,0.12)",
                  border: "1px solid rgba(52,211,153,0.35)",
                  color: "#34d399",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "all .15s ease",
                }}
              >
                <span>{tx("Chci ověřit náš proces (30 min) →", "Review our workflow (30 min) →")}</span>
              </a>
              <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#8e8e98" }}>
                {tx("Nezávazně · přímo se zakladatelem Petrem", "Non-binding · direct with founder Petr")}
              </span>
            </div>
          </section>

          {/* ── BLOCK 2: CO PŘESNĚ VZNIKNE ZA 14 DNÍ ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(56px, 6vw, 84px)" }}>
            <div className="pl-head" style={{ marginBottom: 24 }}>
              <Eyebrow>{tx("HMATATELNÝ VÝSTUP", "TANGIBLE DELIVERABLES")}</Eyebrow>
              <h2 className="pl-h2" style={{ margin: "10px 0 6px" }}>
                {isEn ? (
                  <>What <span className="pl-hl">exactly</span> is built during the 14 days</>
                ) : (
                  <>Co <span className="pl-hl">přesně</span> vznikne během 14 pracovních dnů</>
                )}
              </h2>
              <p className="pl-sub" style={{ maxWidth: 740, margin: "0 auto" }}>
                {tx(
                  "Žádné wireframy ani prezentace. Dostanete funkční software napojený na vaše systémy, který řeší reálnou práci.",
                  "No wireframes or slide decks. You receive working software integrated with your systems, handling real workloads.",
                )}
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
                gap: 16,
              }}
            >
              {deliverables.map((d) => (
                <SpotlightCard
                  key={d.num}
                  style={{
                    borderRadius: 14,
                    background: "rgba(14, 14, 18, 0.75)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "20px 20px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 20, fontWeight: 800, color: accent }}>
                        {d.num}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          fontWeight: 700,
                          color: accent,
                          background: "rgba(52,211,153,0.1)",
                          border: "1px solid rgba(52,211,153,0.3)",
                          padding: "2px 7px",
                          borderRadius: 4,
                          letterSpacing: ".06em",
                        }}
                      >
                        {d.tag}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#ffffff", margin: "0 0 8px", lineHeight: 1.35 }}>
                      {d.title}
                    </h3>
                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55, margin: 0 }}>
                      {d.desc}
                    </p>
                  </div>

                  <ul style={{ listStyle: "none", margin: 0, padding: "10px 0 0", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 6 }}>
                    {d.points.map((p) => (
                      <li key={p} style={{ display: "flex", gap: 7, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", lineHeight: 1.4 }}>
                        <span style={{ color: accent }} aria-hidden="true">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* ── BLOCK 3: SROVNÁNÍ BĚŽNÝ VÝVOJ VS. 14DENNÍ PILOT ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(56px, 6vw, 84px)" }}>
            <div className="pl-head" style={{ marginBottom: 24 }}>
              <Eyebrow>{tx("SROVNÁNÍ", "COMPARISON")}</Eyebrow>
              <h2 className="pl-h2" style={{ margin: "10px 0 6px" }}>
                {isEn ? (
                  <>Traditional development vs. <span className="pl-hl">the 14-day pilot</span></>
                ) : (
                  <>Běžný vývoj na zakázku vs. <span className="pl-hl">14denní pilot</span></>
                )}
              </h2>
            </div>

            <div className="pl-compare">
              <div className="pl-compare-row pl-compare-headrow">
                <span />
                <span>{tx("BĚŽNÝ ZAKÁZKOVÝ VÝVOJ", "TRADITIONAL CUSTOM DEVELOPMENT")}</span>
                <span className="is-us">AERISQ · 14DENNÍ PILOT</span>
              </div>
              {compareRows.map((r) => (
                <div className="pl-compare-row" key={r.k}>
                  <span className="pl-compare-k">{r.k}</span>
                  <span className="pl-compare-them">
                    <span aria-hidden="true">✕</span> {r.them}
                  </span>
                  <span className="pl-compare-us">
                    <span aria-hidden="true">✓</span> {r.us}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ── BLOCK 4: TECHNICKÝ SPRINT DEN PO DNI ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(56px, 6vw, 84px)" }}>
            <div className="pl-head" style={{ marginBottom: 24 }}>
              <Eyebrow>{tx("HARMONOGRAM", "TIMELINE")}</Eyebrow>
              <h2 className="pl-h2" style={{ margin: "10px 0 6px" }}>
                {isEn ? (
                  <>14 business days <span className="pl-hl">step by step</span></>
                ) : (
                  <>14 pracovních dnů <span className="pl-hl">krok za krokem</span></>
                )}
              </h2>
              <p className="pl-sub" style={{ maxWidth: 700, margin: "0 auto" }}>
                {tx(
                  "Přesně víte, co se v který den děje. Od napojení na stávající rozhraní až po vyhodnocení akceptačních kritérií.",
                  "You know precisely what occurs each day. From connecting existing interfaces to verifying acceptance criteria.",
                )}
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
                gap: 14,
              }}
            >
              {sprint.map((s) => (
                <div
                  key={s.days}
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.02)",
                    padding: "18px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, fontWeight: 800, color: accent }}>
                        {s.days}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#8e8e98", letterSpacing: ".06em" }}>
                        {s.tag}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", margin: "0 0 6px", lineHeight: 1.35 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── BLOCK 5: PROOFS & ŽIVÉ SYSTÉMY V PROVOZU ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(56px, 6vw, 84px)" }}>
            <div className="pl-head" style={{ marginBottom: 20 }}>
              <Eyebrow>{tx("DODANÉ PROJEKTY", "DELIVERED SYSTEMS")}</Eyebrow>
              <h2 className="pl-h2" style={{ margin: "10px 0 6px" }}>
                {isEn ? (
                  <>Systems already running in <span className="pl-hl">daily production</span></>
                ) : (
                  <>Co už běží v <span className="pl-hl">každodenním provozu</span></>
                )}
              </h2>
              <p className="pl-sub" style={{ maxWidth: 740, margin: "0 auto" }}>
                {tx(
                  "Prohlédněte si skutečné nasazené projekty a vyzkoušejte interaktivní dema ještě před úvodní konzultací.",
                  "Review live deployed systems and test interactive demos before our initial consultation.",
                )}
              </p>
            </div>

            <PilotShowcaseRow systems={builtSystems} lang={lang} />

            {/* Chief of Speed Style Conversion Bridge */}
            <div className="pl-speed-bridge">
              <div className="pl-speed-badge">
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                <span>{tx("VÁŠ PROVOZ NA MÍRU", "TAILORED TO YOUR OPERATIONS")}</span>
              </div>

              <h3 className="pl-speed-h3">
                {isEn
                  ? "Want a similar system built for yourself or your company?"
                  : "Chcete podobný systém postavit i pro sebe či svou firmu?"}
              </h3>

              <p className="pl-speed-p">
                {tx(
                  "Využijte 14denní pilot za 25 000 Kč: na vašich reálných datech ověříme proveditelnost a funkčnost v ostrém chodu. Pokud se rozhodnete pokračovat, celou částku 100% odečteme z navazující implementace.",
                  "Start with the 14-day pilot for 25,000 CZK: we verify feasibility and real-world execution directly on your data. If you proceed, the full fee is 100% credited against full implementation.",
                )}
              </p>

              <ul className="pl-speed-points">
                <li>
                  <span style={{ color: accent }}>✓</span>
                  {tx("Funkční software do 14 pracovních dnů", "Working software in 14 business days")}
                </li>
                <li>
                  <span style={{ color: accent }}>✓</span>
                  {tx("100% zápočet ceny pilotu do implementace", "100% pilot fee credited to deployment")}
                </li>
                <li>
                  <span style={{ color: accent }}>✓</span>
                  {tx("Kód i data zůstávají 100% vaše", "Code and data remain 100% yours")}
                </li>
              </ul>

              <a href="#audit" className="pl-speed-btn">
                <span>{tx("Domluvit 30 minut", "Book 30 minutes")}</span>
                <span aria-hidden="true">→</span>
              </a>

              <span className="pl-speed-sub">
                {tx(
                  "Nezávazně · přímo se zakladatelem Petrem · termín do 48 hodin",
                  "Non-binding · direct with founder Petr · slots within 48h",
                )}
              </span>
            </div>
          </section>

          {/* ── BLOCK 6: GARANCE & FAQ ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(48px, 5vw, 68px)" }}>
            <div
              style={{
                border: "1px solid rgba(52,211,153,0.35)",
                borderRadius: 16,
                background: "linear-gradient(180deg, rgba(52,211,153,0.08) 0%, rgba(10,14,12,0.92) 100%)",
                padding: "clamp(22px, 3.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginBottom: 36,
                boxShadow: "0 20px 50px -15px rgba(0,0,0,0.8), inset 0 1px 0 rgba(52,211,153,0.25)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, fontWeight: 700, color: accent, letterSpacing: ".08em", textTransform: "uppercase" }}>
                  {tx("FÉROVÉ PODMÍNKY A 100% ZÁPOČET", "FAIR TERMS & 100% CREDIT GUARANTEE")}
                </span>
              </div>

              <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(18px, 2.2vw, 24px)", fontWeight: 800, color: "#fafafa", margin: 0, lineHeight: 1.3 }}>
                {tx(
                  "Při pokračování celých 25 000 Kč odečteme z ceny navazující implementace.",
                  "If you proceed, the entire 25,000 CZK is credited against follow-up implementation.",
                )}
              </h3>

              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#d4d4d8", lineHeight: 1.6, margin: 0, maxWidth: 840 }}>
                {tx(
                  "Když pokračujete, pilot vás nestojí nic navíc: celá částka 25 000 Kč se 100% započte jako záloha do implementace. Pokud se rozhodnete nepokračovat, máte hotovou analýzu, přesná měření a nulové další závazky. Kód je po úhradě milníků váš.",
                  "If you continue, the pilot costs you nothing extra: the entire 25,000 CZK fee is 100% credited against full implementation. If you decide not to proceed, you retain the analysis, operational metrics, and zero further commitments. Source code is yours upon settlement.",
                )}
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="pl-head" style={{ marginBottom: 20 }}>
              <Eyebrow>{tx("ČASTÉ DOTAZY", "FAQS")}</Eyebrow>
              <h2 className="pl-h2" style={{ margin: "10px 0 6px" }}>{tx("Časté otázky před pilotem", "Frequently asked questions")}</h2>
            </div>
            <div className="pl-faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Final Consultation Booking Form */}
        <AuditCta t={t} lang={lang} compact />
      </div>

      <PilotStickyCta isEn={isEn} />
    </main>
  );
}
