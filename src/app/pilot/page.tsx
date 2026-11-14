import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import AuditCta from "@/components/home/AuditCta";
import PilotShowcaseRow from "@/components/pilot/PilotShowcaseRow";
import PilotStickyCta from "@/components/pilot/PilotStickyCta";
import PilotVideo from "@/components/pilot/PilotVideo";
import { caseStudyDetails } from "@/lib/caseStudiesContent";

const accent = "#34d399";

/**
 * Hero video. Drop the file into public/video/ and set src (and an optional poster image);
 * until then the hero shows the 14-day board instead.
 */
const PILOT_VIDEO: { src: string | null; poster: string | null } = { src: null, poster: null };

export const metadata: Metadata = {
  title: "Funkční AI pilot do 14 pracovních dnů | AerisQ",
  description:
    "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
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
      "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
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
      "Funkční asistivní AI na vašich datech do 14 pracovních dnů za 25 000 Kč. Napojení na vaše ERP bez migrace systémů a garance na implementační část.",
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

function SectionTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <>
      <h2 className="pl-h2">{children}</h2>
      {sub && <p className="pl-sub">{sub}</p>}
    </>
  );
}

function ConsultCta({ isEn, note = true, wide = false }: { isEn: boolean; note?: boolean; wide?: boolean }) {
  return (
    <div className={`pl-cta${wide ? " is-wide" : ""}`}>
      <a href="#audit" className="pl-cta-btn">
        <span>{isEn ? "Book a free 30-min consultation" : "Domluvit konzultaci zdarma"}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
        <span className="pl-sticker" aria-hidden="true">{isEn ? "30 MIN · FREE" : "30 MIN · ZDARMA"}</span>
      </a>
      {note && (
        <span className="pl-cta-note">
          {isEn ? "Non-binding · you talk directly to the engineer" : "Nezávazně · mluvíte přímo s inženýrem, který to staví"}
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

  const compareRows = [
    {
      k: tx("Začátek", "Start"),
      them: tx("Týdny analýz a dlouhé zadání", "Weeks of analysis and a long brief"),
      us: tx("30min hovor a 1–3 dny posouzení", "A 30-min call and a 1–3 day review"),
    },
    {
      k: tx("První funkční verze", "First working version"),
      them: tx("Za měsíce", "In months"),
      us: tx("Do 14 pracovních dnů", "Within 14 business days"),
    },
    {
      k: tx("Cena", "Price"),
      them: tx("Odhad, který se často navyšuje", "An estimate that often grows"),
      us: tx("25 000 Kč, odečteme z implementace", "25,000 CZK, credited to the build"),
    },
    {
      k: tx("Když to nefunguje", "If it does not work"),
      them: tx("Platíte stejně", "You pay anyway"),
      us: tx("Implementační poplatek neplatíte", "No implementation fee"),
    },
    {
      k: tx("Vaše systémy", "Your systems"),
      them: tx("Často výměna nebo migrace", "Often replaced or migrated"),
      us: tx("Zůstávají, napojíme se na ně", "They stay, we connect to them"),
    },
    {
      k: tx("Kód", "Code"),
      them: tx("Často zůstává dodavateli", "Often stays with the vendor"),
      us: tx("Po úhradě milníků je váš", "Yours after milestone payment"),
    },
  ];

  const benefits = [
    {
      title: tx("Méně ručního přepisování", "Less manual retyping"),
      desc: tx(
        "Co dnes lidé přepisují mezi e-maily, PDF, Excelem a ERP, připraví asistent za ně. Člověk jen zkontroluje a schválí.",
        "What people retype today between emails, PDFs, spreadsheets and the ERP, the assistant prepares for them. A person only checks and approves.",
      ),
    },
    {
      title: tx("Méně chyb a rychlejší odpověď", "Fewer errors, faster replies"),
      desc: tx(
        "Každá zakázka, dotaz nebo doklad projde stejnou cestou podle vašich pravidel. Zákazník nečeká, až se někdo k poště dostane.",
        "Every job, inquiry or document follows the same path under your rules. Customers no longer wait until someone gets to the inbox.",
      ),
    },
    {
      title: tx("Stejný tým zvládne víc", "The same team handles more"),
      desc: tx(
        "Bez nabírání lidí na rutinu. A protože kód je po úhradě milníků váš, neplatíte licenci za každého uživatele.",
        "No hiring for routine work. And because the code is yours after milestone payment, you pay no per-user licence.",
      ),
    },
  ];

  const offer = [
    {
      title: tx("Funkční asistivní AI pro jeden proces do 14 pracovních dnů", "Working assistive AI for one process within 14 business days"),
      desc: tx("Ne prezentace a ne klikací maketa. Běží na vašich datech a napojený na vaše systémy.", "Not a slide deck or a clickable mock-up. It runs on your data, connected to your systems."),
    },
    {
      title: tx("Pilot za 25 000 Kč, celá částka se odečte z implementace", "A 25,000 CZK pilot, fully credited to the implementation"),
      desc: tx("Zahrnuje analýzu vašich potřeb i první automatizaci. Když pokračujete, celých 25 000 Kč odečteme z ceny navazující implementace. Nejsme plátci DPH.", "It covers the analysis of your needs and the first automation. If you continue, the full 25,000 CZK is deducted from the follow-up implementation. We are not VAT registered."),
    },
    {
      title: tx("Každý výstup schvaluje váš člověk", "Your person approves every output"),
      desc: tx("Asistent připravuje, rozhoduje člověk. Sporné případy jdou rovnou vašim lidem.", "The assistant prepares, a person decides. Unclear cases go straight to your staff."),
    },
    {
      title: tx("Kód a dokumentace jsou vaše", "The code and documentation are yours"),
      desc: tx("Po úhradě dohodnutých milníků přechází vše do vašeho vlastnictví. Žádný vendor lock-in.", "After the agreed milestones are paid, everything becomes your property. No vendor lock-in."),
    },
  ];

  const steps = [
    {
      n: "1",
      title: tx("Vyplníte krátký formulář", "You fill in a short form"),
      desc: tx("Tři klepnutí a kontakt. Hotové zadání nepotřebujete, stačí vědět, co vás ve firmě brzdí.", "Three taps and your contact. No finished brief needed, just what slows your company down."),
    },
    {
      n: "2",
      title: tx("30 minut s inženýrem, zdarma", "30 minutes with the engineer, free"),
      desc: tx("Popíšete, jak to dnes běží, a spolu vybereme proces, který má smysl postavit jako první.", "You describe how things run today and together we pick the process worth building first."),
    },
    {
      n: "3",
      title: tx("Pilot za 25 000 Kč", "The pilot for 25,000 CZK"),
      desc: tx("Zanalyzujeme vaše potřeby, prověříme data a napojení a písemně se domluvíme, podle čeho pilot převezmete.", "We analyse your needs, check the data and connections and agree in writing how you will accept the pilot."),
    },
    {
      n: "4",
      title: tx("První automatizace do 14 pracovních dnů", "First automation within 14 business days"),
      desc: tx("Postavíme a ověříme ji na vašich zakázkách. Pokračujete, jen když splní, co jsme si dohodli, a 25 000 Kč se vám odečte z implementace.", "We build and test it on your real jobs. You continue only if it meets what we agreed, and the 25,000 CZK is credited to the implementation."),
    },
  ];

  const sprint = [
    {
      days: tx("Dny 1–3", "Days 1–3"),
      title: tx("Napojení na vaše systémy", "Connecting to your systems"),
      desc: tx("Napojíme read-only rozhraní vašeho ERP a nastavíme zabezpečené prostředí v cloudu nebo na vašem hardwaru.", "We connect read-only to your ERP and set up a secure environment in the cloud or on your hardware."),
    },
    {
      days: tx("Dny 4–9", "Days 4–9"),
      title: tx("Vyladění na vašich datech", "Tuning on your data"),
      desc: tx("Nastavíme asistenta na vzorku 50–100 vašich historických zakázek či dokladů a zprovozníme kontrolu na 1 klik.", "We tune the assistant on 50–100 of your past jobs or documents and set up one-click review."),
    },
    {
      days: tx("Dny 10–13", "Days 10–13"),
      title: tx("Ostrý provoz vedle vašeho týmu", "Live use next to your team"),
      desc: tx("Asistent běží na skutečných zakázkách, každá operace se loguje a sporné případy jdou lidem.", "The assistant runs on real jobs, every action is logged and unclear cases go to people."),
    },
    {
      days: tx("Den 14", "Day 14"),
      title: tx("Vyhodnocení a rozhodnutí", "Results and decision"),
      desc: tx("Projdeme výsledky proti akceptačním kritériím. Rozhodnete se, zda pokračovat, nebo skončit bez dalších závazků.", "We review results against the acceptance criteria. You decide to continue or stop with no further commitment."),
    },
  ];

  const notFor = [
    tx("potřebujete celý velký systém hotový za 14 dní", "you need a whole large system finished in 14 days"),
    tx("nikdo z vašeho týmu nemá 20–30 minut týdně na kontrolu výstupů", "nobody on your team has 20–30 minutes a week to check outputs"),
    tx("hledáte nejlevnější obecný chatbot ze šablony", "you are after the cheapest template chatbot"),
  ];

  const faq = [
    {
      q: tx("Co se dá za 14 pracovních dnů opravdu postavit?", "What can really be built in 14 business days?"),
      a: tx(
        "Jeden proces: například naceňování z výkresů, třídění pošty recepce, vytěžení dodacích listů nebo prověrka parcely. Funkční asistent na vašich datech, ne celý podnikový systém.",
        "One process: for example quoting from drawings, sorting the front-desk inbox, extracting delivery notes or vetting a parcel. A working assistant on your data, not a whole enterprise system.",
      ),
    },
    {
      q: tx("Kolik pilot stojí?", "How much does the pilot cost?"),
      a: tx(
        "25 000 Kč. V ceně je analýza vašich potřeb, napojení na vaše systémy a první funkční automatizace jednoho procesu. Když se rozhodnete pokračovat, celých 25 000 Kč odečteme z ceny navazující implementace. Nejsme plátci DPH, cena je konečná.",
        "25,000 CZK. It covers the analysis of your needs, the connection to your systems and the first working automation of one process. If you decide to continue, the full 25,000 CZK is deducted from the follow-up implementation. We are not VAT registered, so the price is final.",
      ),
    },
    {
      q: tx("Co přesně znamená garance?", "What exactly does the guarantee mean?"),
      a: tx(
        "Pokud pilot do 14 pracovních dnů nesplní písemně dohodnutá a měřitelná akceptační kritéria, implementační poplatek neplatíte. Podrobné podmínky najdete v obchodních podmínkách.",
        "If the pilot does not meet the written, measurable acceptance criteria within 14 business days, you do not pay the implementation fee. The full conditions are in our Terms.",
      ),
    },
    {
      q: tx("Nemám hotové zadání, jen vím, co nás brzdí. Stačí to?", "I have no brief, only a sense of what slows us down. Is that enough?"),
      a: tx("Ano. Právě na to je 30minutová konzultace: společně vybereme proces, který má smysl automatizovat jako první.", "Yes. That is what the 30-minute consultation is for: together we pick the process worth automating first."),
    },
    {
      q: tx("Musíme kvůli tomu měnit ERP nebo jiný software?", "Do we have to replace our ERP or other software?"),
      a: tx("Ne. Asistenta napojíme na systémy, které už používáte. Vaše konkrétní ERP prověříme na konzultaci.", "No. We connect the assistant to the systems you already use. We check your specific ERP in the consultation."),
    },
    {
      q: tx("Co se děje s našimi daty?", "What happens to our data?"),
      a: tx(
        "Vaše data se nepoužívají k trénování veřejných modelů. Nasazujeme v zabezpečeném cloudu s dohodnutým nulovým ukládáním dat, nebo přímo na vašem hardwaru. NDA podepíšeme ještě před předáním podkladů.",
        "Your data is never used to train public models. We deploy in a secure cloud with agreed zero data retention, or on your own hardware. We sign an NDA before you share any files.",
      ),
    },
    {
      q: tx("Kolik času to zabere našim lidem?", "How much of our people's time does it take?"),
      a: tx("Na začátku 30 minut na vyjasnění priorit a vzorky dat, během pilotu 20–30 minut týdně s jedním člověkem z provozu.", "30 minutes at the start for priorities and data samples, then 20–30 minutes a week with one person from operations during the pilot."),
    },
    {
      q: tx("Co když budeme chtít pokračovat?", "What if we want to continue?"),
      a: tx("Zaškolíme lidi a podle vašeho rozhodnutí přidáme další proces. Servisní smlouva (SLA) je volitelná.", "We train your people and, if you decide so, add the next process. A support contract (SLA) is optional."),
    },
  ];

  const team = [
    { title: t.aboutBizdevTitle, role: t.aboutBizdevRole, desc: t.aboutBizdevDesc, highlight: true },
    { title: t.aboutBizTitle, role: t.aboutBizRole },
    { title: t.aboutAiTitle, role: t.aboutAiRole },
    { title: t.aboutSweTitle, role: t.aboutSweRole },
  ];

  // Ordered per spec: hotový systém, developeři, hotely, ecommerce, strojírny
  const PILOT_ORDER = ["renovace-povrchu", "developer", "resort", "ecommerce"];
  const builtSystems = PILOT_ORDER
    .map((slug) => caseStudyDetails[slug]?.[lang])
    .filter(Boolean);

  return (
    <main className="attio-grid-bg pl-page" style={{ minHeight: "100vh", position: "relative" }}>
      <div className="attio-mesh-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <a href="#audit" className="pl-announce">
          <span>{tx("Konzultace 30 minut zdarma: na rovinu řekneme, jestli se vám to vyplatí", "Free 30-minute consultation: we tell you straight whether it pays off")}</span>
          <span className="pl-announce-btn">{tx("Chci termín →", "Get a slot →")}</span>
        </a>

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(24px, 3.5vw, 44px) clamp(20px, 4vw, 48px)" }}>
          {/* Hero: one promise, one visual, one action */}
          <section className="pl-hero">
            <div className="pl-hero-text">
            <Eyebrow>{tx("14denní pilot · 25 000 Kč · garance na implementaci", "14-day pilot · 25,000 CZK · implementation guarantee")}</Eyebrow>

            <h1 className="pl-h1">
              {isEn ? (
                <>
                  A working AI assistant in your company <span className="pl-hl">within 14 business days.</span>{" "}
                  <span className="pl-hl-soft">If it fails the agreed criteria, you pay no implementation fee.</span>
                </>
              ) : (
                <>
                  Funkční asistivní AI ve vaší firmě <span className="pl-hl">do 14 pracovních dnů.</span>{" "}
                  <span className="pl-hl-soft">Když nesplní dohodnutá kritéria, implementaci neplatíte.</span>
                </>
              )}
            </h1>

            <p className="pl-lead">
              {tx(
                "Jeden proces, vaše data, vaše stávající systémy. Žádné měsíce analýz ani výměna ERP: asistent připravuje, váš člověk schvaluje.",
                "One process, your data, your existing systems. No months of analysis and no ERP replacement: the assistant prepares, your person approves.",
              )}
            </p>

            <ConsultCta isEn={isEn} />

            <ul className="pl-trust">
              <li>{tx("ČVUT · MFF UK · ČZU", "CTU · Charles Univ · CZU")}</li>
              <li>{tx("Zkušenosti z Avastu a STRV", "Background from Avast and STRV")}</li>
              <li>{tx("Vlastní produkty PhasQ a Speaso", "Own products PhasQ and Speaso")}</li>
              <li>{tx("Systémy v ostrém provozu", "Systems in live operation")}</li>
            </ul>
            </div>

            <div className="pl-hero-visual">
              {PILOT_VIDEO.src ? (
                <PilotVideo src={PILOT_VIDEO.src} poster={PILOT_VIDEO.poster ?? undefined} isEn={isEn} />
              ) : (
                <div className="pl-board" role="img" aria-label={tx("Průběh 14denního pilotu", "Progress of the 14-day pilot")}>
                  <span className="pl-ribbon" aria-hidden="true">{tx("14 DNÍ", "14 DAYS")}</span>
                  <div className="pl-board-head">
                    <span className="pl-board-dot" />
                    <span>{tx("PILOT · JEDEN PROCES · VAŠE DATA", "PILOT · ONE PROCESS · YOUR DATA")}</span>
                    <span className="pl-board-day">{tx("DEN 14 / 14", "DAY 14 / 14")}</span>
                  </div>
                  <div className="pl-board-bar">
                    <span />
                  </div>
                  <ol className="pl-board-list">
                    {sprint.map((s, idx) => (
                      <li key={s.days} style={{ animationDelay: `${0.35 + idx * 0.45}s` }}>
                        <span className="pl-board-check" aria-hidden="true">✓</span>
                        <span className="pl-board-days">{s.days}</span>
                        <span className="pl-board-title">{s.title}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pl-board-foot">
                    {tx("Výstup: funkční asistent, výsledky proti akceptačním kritériím a vaše rozhodnutí, zda pokračovat.", "Outcome: a working assistant, results against the acceptance criteria, and your decision whether to continue.")}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Comparison: the usual way vs the 14-day pilot */}
          <section className="pl-section m-frame">
            <div className="pl-head">
              <Eyebrow>{tx("SROVNÁNÍ", "COMPARISON")}</Eyebrow>
              <SectionTitle>
                {isEn ? (
                  <>
                    Typical custom development vs. <span className="pl-hl">the 14-day pilot</span>
                  </>
                ) : (
                  <>
                    Běžný vývoj na zakázku vs. <span className="pl-hl">14denní pilot</span>
                  </>
                )}
              </SectionTitle>
            </div>

            <div className="pl-compare">
              <div className="pl-compare-row pl-compare-headrow">
                <span />
                <span>{tx("BĚŽNÝ VÝVOJ", "TYPICAL DEVELOPMENT")}</span>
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

            <ConsultCta isEn={isEn} note={false} wide />
          </section>

          {/* Proof: systems that already exist */}
          <section className="pl-section m-frame">
            <div className="pl-head">
              <Eyebrow>{tx("SKUTEČNÉ PROJEKTY", "REAL PROJECTS")}</Eyebrow>
              <SectionTitle
                sub={tx(
                  "U každého uvidíte problém, jak systém funguje a co dál rozhoduje člověk. Ukázky si můžete proklikat ještě před hovorem.",
                  "For each you see the problem, how the system works and what a person still decides. You can click through the demos before we talk.",
                )}
              >
                {isEn ? (
                  <>
                    What we have <span className="pl-hl">already built</span>
                  </>
                ) : (
                  <>
                    Tohle už jsme <span className="pl-hl">postavili</span>
                  </>
                )}
              </SectionTitle>
            </div>

            <PilotShowcaseRow systems={builtSystems} lang={lang} />
          </section>

          {/* Savings: one big card */}
          <section className="pl-section m-frame">
            <div className="pl-savings">
              <div className="pl-head">
                <Eyebrow>{tx("Úspora", "Savings")}</Eyebrow>
                <SectionTitle>
                  {isEn ? (
                    <>
                      Less routine. <span className="pl-hl">More done by the same team.</span>
                    </>
                  ) : (
                    <>
                      Méně rutiny. <span className="pl-hl">Víc práce se stejným týmem.</span>
                    </>
                  )}
                </SectionTitle>
              </div>
              <ul className="pl-checks">
                {benefits.map((b) => (
                  <li key={b.title}>
                    <span className="pl-check" aria-hidden="true">✓</span>
                    <div>
                      <strong>{b.title}</strong>
                      <p>{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <ConsultCta isEn={isEn} note={false} />
            </div>
          </section>

          {/* Offer + guarantee */}
          <section className="pl-section m-frame">
            <div className="pl-head">
              <Eyebrow>{tx("NABÍDKA", "THE OFFER")}</Eyebrow>
              <SectionTitle>
                {isEn ? (
                  <>
                    What <span className="pl-hl">exactly</span> you get
                  </>
                ) : (
                  <>
                    Co <span className="pl-hl">přesně</span> dostanete
                  </>
                )}
              </SectionTitle>
            </div>

            <div className="pl-offer">
              <ol className="pl-offer-list">
                {offer.map((o, idx) => (
                  <li key={o.title}>
                    <span className="pl-offer-n">0{idx + 1}</span>
                    <div>
                      <strong>{o.title}</strong>
                      <p>{o.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="pl-guarantee">
                <div className="pl-guarantee-badge">{tx("GARANCE", "GUARANTEE")}</div>
                <p className="pl-guarantee-main">
                  {tx(
                    "Když pilot do 14 pracovních dnů nesplní písemně dohodnutá akceptační kritéria, implementační poplatek neplatíte.",
                    "If the pilot does not meet the written acceptance criteria within 14 business days, you pay no implementation fee.",
                  )}
                </p>
                <p className="pl-guarantee-note">
                  {tx("Poplatek za přípravu infrastruktury je nevratný. Celé podmínky jsou v ", "The setup fee is non-refundable. Full conditions are in the ")}
                  <Link href="/terms" style={{ color: accent }}>
                    {tx("obchodních podmínkách", "Terms")}
                  </Link>
                  .
                </p>
              </div>
            </div>

            <ConsultCta isEn={isEn} />
          </section>

          {/* Team */}
          <section className="pl-section m-frame">
            <div className="pl-head">
              <Eyebrow>{tx("Tým", "Team")}</Eyebrow>
              <SectionTitle sub={tx("Žádní obchodníci ani prostředníci. S kým mluvíte na konzultaci, ten systém navrhuje a staví.", "No sales reps or middlemen. The person you talk to in the consultation designs and builds the system.")}>
                {isEn ? (
                  <>
                    Engineers who <span className="pl-hl">understand your business</span>
                  </>
                ) : (
                  <>
                    Inženýři, kteří <span className="pl-hl">rozumí vašemu byznysu</span>
                  </>
                )}
              </SectionTitle>
            </div>
            <div className="pl-team-grid">
              {team.map((m) => (
                <div key={m.title} className={`pl-team${m.highlight ? " is-highlight" : ""}`}>
                  <div className="pl-team-role">{m.role}</div>
                  <div className="pl-team-title">{m.title}</div>
                  {m.desc && <p className="pl-team-desc">{m.desc}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section id="harmonogram" className="pl-section m-frame" style={{ scrollMarginTop: 80 }}>
            <div className="pl-head">
              <Eyebrow>{tx("PRŮBĚH", "HOW IT WORKS")}</Eyebrow>
              <SectionTitle>{tx("Jak to funguje", "How it works")}</SectionTitle>
            </div>

            <ol className="pl-steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="pl-step-n">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <details className="pl-sprint">
              <summary>{tx("Jak vypadá 14 pracovních dnů den po dni", "What the 14 business days look like, day by day")}</summary>
              <div className="pl-grid-4 m-stack">
                {sprint.map((s) => (
                  <div key={s.days} className="pl-sprint-item">
                    <span className="pl-sprint-days">{s.days}</span>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </details>
          </section>

          {/* Honest fit */}
          <section className="pl-section m-frame">
            <div className="pl-notfor">
              <Eyebrow>{tx("UPŘÍMNĚ", "HONESTLY")}</Eyebrow>
              <h2 className="pl-notfor-title">{tx("Není to pro vás, pokud…", "This is not for you if…")}</h2>
              <ul>
                {notFor.map((n) => (
                  <li key={n}>
                    <span aria-hidden="true">✕</span> {n}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Summary */}
          <section className="pl-section m-frame">
            <div className="pl-summary">
              <h2 className="pl-h2">{tx("Jak to tedy stavíme?", "So how do we build it?")}</h2>
              <p>
                {tx(
                  "Na 30minutovém hovoru zdarma najdeme proces, který vás dnes stojí nejvíc času a peněz. Pak jedeme pilot za 25 000 Kč: zanalyzujeme potřeby, domluvíme akceptační kritéria a do 14 pracovních dnů máte první funkční automatizaci na vašich datech. Když pokračujete, celou částku odečteme z implementace.",
                  "In a free 30-minute call we find the process that costs you the most time and money today. Then the 25,000 CZK pilot: we analyse your needs, agree acceptance criteria, and within 14 business days you have the first working automation on your data. If you continue, the full amount is credited to the implementation.",
                )}
              </p>
              <ConsultCta isEn={isEn} />
            </div>
          </section>

          {/* FAQ */}
          <section className="pl-section m-frame">
            <div className="pl-head">
              <Eyebrow>{tx("OTÁZKY", "QUESTIONS")}</Eyebrow>
              <SectionTitle>{tx("Časté otázky", "Frequently asked questions")}</SectionTitle>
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

        {/* Booking form */}
        <AuditCta t={t} lang={lang} compact />
      </div>

      <PilotStickyCta isEn={isEn} />
    </main>
  );
}
