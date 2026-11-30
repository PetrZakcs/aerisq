import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import AuditCta from "@/components/home/AuditCta";
import PilotShowcaseRow from "@/components/pilot/PilotShowcaseRow";
import PilotStickyCta from "@/components/pilot/PilotStickyCta";
import { LightPage } from "@/components/light/LightChrome";
import { caseStudyDetails } from "@/lib/caseStudiesContent";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#047857";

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
  },
  twitter: {
    card: "summary_large_image",
    title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
    description:
      "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů. Když pokračujete, celou částku 100% odečteme z implementace.",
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
    <div className="pl-cta">
      <a href="#audit" className="pl-cta-btn">
        <span>{isEn ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </a>
      {note && (
        <span className="pl-cta-note">
          {isEn ? "Non-binding · direct with engineers · pilot fee 100% credited" : "Nezávazně · přímo s inženýry · cena pilotu 100% započitatelná"}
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
        "Přímé rozhraní do vašeho stávajícího ERP (Pohoda, Helios, Karl, POS, SQL). Bez výměny systémů, data zůstávají u vás.",
        "Direct interface to your current ERP (Helios, Pohoda, POS, SQL). Zero migration required; data stays inside your perimeter.",
      ),
      points: [
        tx("Běh na vašem serveru nebo v privátním cloudu", "Runs in private cloud or on-premise hardware"),
        tx("GDPR & zero-retention smlouva", "GDPR compliance & zero data retention agreement"),
      ],
    },
    {
      num: "02",
      tag: tx("OPTIMALIZACE", "OPTIMIZATION"),
      title: tx("Model vyladěný na 50–100 vašich dokladech", "Model tuned on 50–100 of your real documents"),
      desc: tx(
        "Model vyladíme na vašich reálných zakázkách a dokladech. Díky token-cachingu běží systém rychle a s minimálními náklady.",
        "Tuned on your actual historical jobs and invoices. FinOps prompt-caching delivers fast replies with minimal token costs.",
      ),
      points: [
        tx("Automatická validace čísel, schvaluje člověk", "Validation rules verify every number; your team approves"),
        tx("Token caching pro minimální provozní náklady", "Token caching for minimal monthly operating costs"),
      ],
    },
    {
      num: "03",
      tag: tx("KONTROLA & KÓD", "HITL & CODE"),
      title: tx("Schvalovací rozhraní na 1 klik & 100% váš kód", "1-Click human review UI & 100% code ownership"),
      desc: tx(
        "Asistent připraví podklad, váš člověk ho schválí jedním klikem. Kód i dokumentace jsou po úhradě vaše, bez licencí za uživatele.",
        "The assistant drafts records; your staff signs off in 1 click. Source code and docs are 100% yours with zero per-seat fees.",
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
      us: tx("20min konzultace, analýza je součástí pilotu", "20-min call, process analysis included in the pilot"),
    },
    {
      k: tx("První funkční verze", "First working software"),
      them: tx("3 až 6 měsíců nejistoty bez možnosti ověření v provozu", "3 to 6 months of waiting without live operational testing"),
      us: tx("Do 14 pracovních dnů v ostrém stínovém provozu", "Within 14 business days in live shadow operation"),
    },
    {
      k: tx("Cena & Investice", "Cost & Terms"),
      them: tx("200 000+ Kč bez garance a s častými vícepracemi", "200,000+ CZK with frequent scope creep and budget overruns"),
      us: tx("25 000 Kč fixně · 100% zápočet do implementace", "25,000 CZK fixed · 100% credited to full deployment"),
    },
    {
      k: tx("Dopad na vaše systémy", "Impact on existing systems"),
      them: tx("Často drahá migrace nebo nucená výměna ERP / WMS", "Often expensive migration or forced ERP / WMS overhaul"),
      us: tx("Vaše systémy zůstávají, napojíme se na ně", "Your systems stay as-is; we connect to them"),
    },
    {
      k: tx("Vlastnictví kódu a licencování", "Code ownership & Licences"),
      them: tx("Kód zůstává dodavateli, platíte licence za každého uživatele", "Vendor retains code; you pay perpetual per-user licences"),
      us: tx("Kód je 100% váš, žádné poplatky za uživatele", "Source code and docs are 100% yours; zero per-seat fees"),
    },
  ];

  // 14-day technical timeline
  const sprint = [
    {
      days: tx("Dny 1–3", "Days 1–3"),
      tag: tx("INFRASTRUKTURA", "INFRASTRUCTURE"),
      title: tx("Bezpečné napojení na stávající systémy", "Secure connection to your existing systems"),
      desc: tx(
        "Zřídíme zabezpečené rozhraní k vašemu ERP a nastavíme privátní prostředí s nulovým ukládáním dat.",
        "We set up a secure read-only interface to your ERP and configure an isolated zero-retention environment.",
      ),
    },
    {
      days: tx("Dny 4–9", "Days 4–9"),
      tag: tx("LADĚNÍ", "TUNING"),
      title: tx("Vyladění asistenta na 50–100 vašich dokladech", "Tuning the assistant on 50–100 historical records"),
      desc: tx(
        "Vyladíme model na vzorku vašich reálných dokladů a nastavíme schvalovací rozhraní.",
        "We tune models on your real historical documents, establishing validation rules and the review UI.",
      ),
    },
    {
      days: tx("Dny 10–13", "Days 10–13"),
      tag: tx("STÍNOVÝ PROVOZ", "SHADOW RUN"),
      title: tx("Testování v reálném provozu vedle vašeho týmu", "Live shadow testing alongside your operations team"),
      desc: tx(
        "Asistent zpracovává živé zakázky vedle vašeho týmu. Výstupy kontrolujete na 1 klik.",
        "The assistant processes incoming jobs in parallel; your staff approves outputs in 1 click.",
      ),
    },
    {
      days: tx("Den 14", "Day 14"),
      tag: tx("PŘEDÁNÍ", "HANDOVER"),
      title: tx("Vyhodnocení akceptačních kritérií & rozhodnutí", "Review against acceptance criteria & decision"),
      desc: tx(
        "Vyhodnotíme přesnost a ušetřený čas. Při pokračování se celých 25 000 Kč odečte z implementace.",
        "We review accuracy and saved hours. If you continue, the entire 25,000 CZK is credited toward implementation.",
      ),
    },
  ];

  // FAQ
  const faq = [
    {
      q: tx("Co přesně se dá za 14 pracovních dnů postavit?", "What can genuinely be built in 14 business days?"),
      a: tx(
        "Jeden konkrétní proces na vašich datech, např. vytěžování dodacích listů do skladu, prověrka parcel z katastru ČÚZK nebo automatizace vratek. Funkční software, žádné slidy.",
        "One specific business process on your real data: delivery note OCR into POS, cadastral screening via Czech cadastre, or return processing into ERP. Working software, not slides.",
      ),
    },
    {
      q: tx("Jak funguje cena 25 000 Kč a zápočet do implementace?", "How does the 25,000 CZK fee and implementation credit work?"),
      a: tx(
        "Fixních 25 000 Kč pokrývá analýzu, napojení systémů i 14 dní vývoje. Při navazující realizaci celou částku 100% odečteme. Pokud nepokračujete, nic dalšího neplatíte.",
        "The 25,000 CZK fee covers analysis, ERP connection, and 14 days of engineering. The full amount is credited if you continue; if you stop, you owe nothing more.",
      ),
    },
    {
      q: tx("Musíme kvůli pilotu měnit naše stávající ERP?", "Do we need to replace our current ERP or software?"),
      a: tx(
        "Ne. Napojujeme se přímo na rozhraní stávajícího softwaru (Pohoda, Helios, Karl, POS, SQL). Vaše osvědčené systémy i zvyklosti týmu zůstávají.",
        "No. We connect directly to your existing systems (Helios, Pohoda, POS, SQL). Your team's established workflows remain undisturbed.",
      ),
    },
    {
      q: tx("Jak jsou chráněna naše firemní data?", "How is our proprietary business data protected?"),
      a: tx(
        "Garantujeme nulové ukládání dat (Zero Data Retention) v souladu s GDPR. Modely se na vašich datech netrénují. Pro citlivá data provozujeme modely přímo na vašem serveru. Samozřejmostí je NDA.",
        "We guarantee Zero Data Retention under GDPR; your data is never used to train public models. For sensitive data, models run on your server. An NDA is standard.",
      ),
    },
  ];

  // Built production systems proof
  const PILOT_ORDER = ["resort", "developer", "renovace-povrchu", "makleri", "ecommerce"];
  const builtSystems = PILOT_ORDER
    .map((slug) => caseStudyDetails[slug]?.[lang])
    .filter(Boolean);

  return (
    <LightPage lang={lang}>
    <main className="pl-page" style={{ minHeight: "100vh", position: "relative" }}>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(36px, 5vw, 64px) clamp(16px, 4vw, 48px) clamp(32px, 4vw, 52px)" }}>
          {/* ── BLOCK 1: HERO ── */}
          <section
            className="pl-hero"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              margin: "0 auto clamp(52px, 6vw, 80px)",
              maxWidth: 960,
            }}
          >
            <div
              className="pl-hero-text"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                width: "100%",
                margin: "0 auto",
              }}
            >
              <Eyebrow>{tx("14denní pilot · 25 000 Kč · 100% zápočet do implementace", "14-day pilot · 25,000 CZK · 100% credited to build")}</Eyebrow>

              <h1 className="pl-h1" style={{ textAlign: "center", margin: "0 auto 18px", maxWidth: 920 }}>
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

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%", margin: "0 auto" }}>
                <ConsultCta isEn={isEn} />
              </div>

              {/* High-Impact Proof & Credibility Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                  gap: 10,
                  width: "100%",
                  maxWidth: 960,
                  margin: "24px auto 0",
                }}
              >
                <div
                  style={{
                    background: "rgba(12, 12, 13,0.025)",
                    border: "1px solid rgba(12, 12, 13,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: accent }}>
                    14 {tx("pracovních dnů", "business days")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#4b4b55", lineHeight: 1.4 }}>
                    {tx("Spuštění na vašich datech · jinak pracujeme bez navýšení ceny", "Launch on your real data · or we keep working at no extra cost")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(12, 12, 13,0.025)",
                    border: "1px solid rgba(12, 12, 13,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: "#0c0c0d" }}>
                    100% {tx("zápočet ceny", "credit guarantee")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#4b4b55", lineHeight: 1.4 }}>
                    {tx("25 000 Kč se odečte z implementace", "25,000 CZK credited to build")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(12, 12, 13,0.025)",
                    border: "1px solid rgba(12, 12, 13,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: "#0c0c0d" }}>
                    5 {tx("ostrých provozů", "live systems")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#4b4b55", lineHeight: 1.4 }}>
                    {tx("Resort, renovace povrchů, developer, makléři, e-shop", "Resort, surface restoration, developer, brokers, e-commerce")}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(12, 12, 13,0.025)",
                    border: "1px solid rgba(12, 12, 13,0.08)",
                    borderRadius: 12,
                    padding: "11px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 800, color: accent }}>
                    {tx("Praxe s vývojem produktů", "Product Experience")}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#4b4b55", lineHeight: 1.4 }}>
                    {tx("Reálná praxe z vlastních i klientských systémů", "Hands-on experience from proprietary & client systems")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── BLOCK 2: CO PŘESNĚ VZNIKNE ZA 14 DNÍ ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(36px, 4.5vw, 56px)" }}>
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
                    background: "#ffffff",
                    border: "1px solid rgba(12, 12, 13,0.08)",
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
                          background: "rgba(4, 120, 87,0.1)",
                          border: "1px solid rgba(4, 120, 87,0.3)",
                          padding: "2px 7px",
                          borderRadius: 4,
                          letterSpacing: ".06em",
                        }}
                      >
                        {d.tag}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#0c0c0d", margin: "0 0 8px", lineHeight: 1.35 }}>
                      {d.title}
                    </h3>
                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#4b4b55", lineHeight: 1.55, margin: 0 }}>
                      {d.desc}
                    </p>
                  </div>

                  <ul style={{ listStyle: "none", margin: 0, padding: "10px 0 0", borderTop: "1px solid rgba(12, 12, 13,0.06)", display: "flex", flexDirection: "column", gap: 6 }}>
                    {d.points.map((p) => (
                      <li key={p} style={{ display: "flex", gap: 7, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#4b4b55", lineHeight: 1.4 }}>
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
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(36px, 4.5vw, 56px)" }}>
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
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(36px, 4.5vw, 56px)" }}>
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
                    border: "1px solid rgba(12, 12, 13,0.08)",
                    borderRadius: 14,
                    background: "rgba(12, 12, 13,0.02)",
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
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, color: "#74747f", letterSpacing: ".06em" }}>
                        {s.tag}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#0c0c0d", margin: "0 0 6px", lineHeight: 1.35 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#4b4b55", lineHeight: 1.5, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── BLOCK 5: PROOFS & ŽIVÉ SYSTÉMY V PROVOZU ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(36px, 4.5vw, 56px)" }}>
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
          </section>

          {/* ── BLOCK 6: GARANCE & FAQ ── */}
          <section className="pl-section m-frame" style={{ marginBottom: "clamp(32px, 4vw, 52px)" }}>
            <div
              style={{
                border: "1px solid rgba(4, 120, 87,0.35)",
                borderRadius: 16,
                background: "linear-gradient(180deg, rgba(4, 120, 87,0.08) 0%, #ffffff 100%)",
                padding: "clamp(22px, 3.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginBottom: 36,
                boxShadow: "0 20px 50px -15px rgba(12, 12, 13, 0.16), inset 0 1px 0 rgba(4, 120, 87,0.25)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, fontWeight: 700, color: accent, letterSpacing: ".08em", textTransform: "uppercase" }}>
                  {tx("FÉROVÉ PODMÍNKY A 100% ZÁPOČET", "FAIR TERMS & 100% CREDIT GUARANTEE")}
                </span>
              </div>

              <h3 style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(18px, 2.2vw, 24px)", fontWeight: 800, color: "#0c0c0d", margin: 0, lineHeight: 1.3 }}>
                {tx(
                  "Při pokračování celých 25 000 Kč odečteme z ceny navazující implementace.",
                  "If you proceed, the entire 25,000 CZK is credited against follow-up implementation.",
                )}
              </h3>

              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#4b4b55", lineHeight: 1.6, margin: 0, maxWidth: 840 }}>
                {tx(
                  "Když pokračujete, pilot vás nestojí nic navíc: celá částka se započte jako záloha. Pokud se rozhodnete nepokračovat, máte hotovou analýzu, přesná měření a nulové další závazky. Kód je po úhradě milníků váš.",
                  "When you proceed, the pilot costs you nothing extra: the full fee is credited against implementation. If you decide not to proceed, you retain the analysis, operational metrics, and zero further commitments. Source code is yours upon settlement.",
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
    </LightPage>
  );
}
