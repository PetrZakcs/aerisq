"use client";

import { useState } from "react";
import Link, { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

interface ProjectCase {
  id: string;
  badge: { cs: string; en: string };
  metric: { cs: string; en: string };
  metricLabel: { cs: string; en: string };
  title: { cs: string; en: string };
  before: { cs: string; en: string };
  after: { cs: string; en: string };
  systems: string[];
  href: string;
  ui: {
    windowTitle: string;
    fileTag: string;
    rows: { label: { cs: string; en: string }; value: string; highlight?: boolean }[];
    actionBtn: { cs: string; en: string };
    statusText: { cs: string; en: string };
  };
}

const PROJECTS: ProjectCase[] = [
  {
    id: "hospitality",
    badge: {
      cs: "ANONYMIZOVANÁ REALIZACE // BUTIKOVÝ HOTEL & WELLNESS (30 POKOJŮ)",
      en: "ANONYMIZED CASE // BOUTIQUE HOTEL & WELLNESS RESORT (30 ROOMS)",
    },
    metric: {
      cs: "3 sekundy",
      en: "3 seconds",
    },
    metricLabel: {
      cs: "Reakce hostovi ve 4 jazycích a automatické naskladnění gastro dodáků",
      en: "Multilingual guest response and kitchen delivery receipt entry",
    },
    title: {
      cs: "Asistivní recepce & automatické zpracování dodacích listů do skladu",
      en: "Assistive Reception Inbox & Automated Delivery Note Processing",
    },
    before: {
      cs: "Recepce nestíhala ve špičce odpovídat zahraničním hostům. Papírové dodací listy z kuchyně se přepisovaly po večerech.",
      en: "Front desk fell behind answering foreign inquiries during rush hours. Paper kitchen delivery notes piled up for late-night entry.",
    },
    after: {
      cs: "Model připraví personalizovanou odpověď z PMS v němčině včetně PINu. Papírový dodák vyfotí a za 5 sekund je v pokladním skladu.",
      en: "AI drafts tailored German/English replies with door PINs from the PMS. Snapped paper delivery notes post into stock in 5 seconds.",
    },
    systems: ["Hotelový PMS", "Gastro POS Sklad", "Booking.com API", "OCR dodacích listů"],
    href: "/obory/hotelnictvi",
    ui: {
      windowTitle: "Recepční inbox // Pokoj #302 (Deluxe)",
      fileTag: "Rezervace: Booking.com · Jazyk: Němčina",
      rows: [
        { label: { cs: "Příjezd hosta & přístup", en: "Arrival & night access" }, value: "Dnes po 22:00 · PIN ke dveřím: 4892#" },
        { label: { cs: "Doplňková služba", en: "Upsell reservation" }, value: "Wellness zítra v 8:30 (+1 800 Kč)" },
        { label: { cs: "Gastro sklad (OCR dodák)", en: "Kitchen stock (OCR)" }, value: "4 položky z dodacího listu spárovány" },
        { label: { cs: "Kontrola recepce", en: "Front desk sign-off" }, value: "Ověřit volné lehátko ve wellness na 8:30", highlight: true },
      ],
      actionBtn: { cs: "✓ Odeslat v němčině & Zaúčtovat do skladu", en: "✓ Send in German & Post to stock" },
      statusText: { cs: "● Koncept připraven do 3 s · Recepce schvaluje", en: "● Draft ready in 3s · Awaiting desk confirmation" },
    },
  },
  {
    id: "realestate",
    badge: {
      cs: "ANONYMIZOVANÁ REALIZACE // INVESTICE DO POZEMKŮ & STAVBY (ČR)",
      en: "ANONYMIZED CASE // LAND INVESTMENTS & DEVELOPMENT (CZ)",
    },
    metric: {
      cs: "90 sekund",
      en: "90 seconds",
    },
    metricLabel: {
      cs: "Kompletní prověrka stavební parcely z katastru a 3D LiDARu místo 3 dnů",
      en: "Comprehensive parcel due-diligence report in 90 seconds instead of 3 days",
    },
    title: {
      cs: "Okamžitá due-diligence pozemků z katastru ČÚZK a 3D laserového skenování",
      en: "Instant Land Due-Diligence from Cadastre and 3D LiDAR Elevation",
    },
    before: {
      cs: "Analytik ručně procházel nahlížení do katastru, zkoumal záplavové mapy, věcná břemena a odhadoval sklonitost terénu z vrstevnic.",
      en: "Analysts spent days toggling cadastre maps, flood zones, utility easements, and manually estimating terrain slope.",
    },
    after: {
      cs: "Zadáním parcelního čísla systém automaticky vyčte LV, spočítá reálný sklon terénu z LiDARu DMP 1G a prověří inženýrské sítě a břemena.",
      en: "Entering a parcel number triggers automated title deed extraction, true terrain slope from LiDAR DMP 1G, and utility setback checks.",
    },
    systems: ["ČÚZK Katastr API", "LiDAR DMP 1G (ČÚZK)", "Územní plán & DIBAVOD", "Export PDF auditu"],
    href: "/obory/reality-development",
    ui: {
      windowTitle: "Pozemková prověrka // Parcela 2215/4",
      fileTag: "K.ú. 612841 · LV 882 · Výměra: 1 420 m²",
      rows: [
        { label: { cs: "Vlastnictví & Břemena", en: "Title & Easements" }, value: "Výhradní vlastnictví · Bez exekucí a zástav ✓" },
        { label: { cs: "Sklonitost terénu (LiDAR)", en: "Terrain slope (LiDAR)" }, value: "Průměrný sklon 4,8° · Bez nutnosti pilotáže" },
        { label: { cs: "Povodňové riziko (DIBAVOD)", en: "Flood risk (DIBAVOD)" }, value: "Zóna 1 (zanedbatelné nebezpečí 50leté vody)" },
        { label: { cs: "Ochranné pásmo sítí", en: "Utility buffer" }, value: "Vodovodní řad 3 m od jižní hranice (vyznačeno v mapě)", highlight: true },
      ],
      actionBtn: { cs: "✓ Exportovat kompletní PDF due-diligence", en: "✓ Export complete PDF due-diligence report" },
      statusText: { cs: "● Hotovo za 84 sekund · 100% ověřená data", en: "● Completed in 84 seconds · Verified public records" },
    },
  },
  {
    id: "surface",
    badge: {
      cs: "REÁLNÁ REFERENCE // RENOVACE POVRCHŮ & PRŮMYSLOVÝ SERVIS (ČR)",
      en: "LIVE DEPLOYMENT // SURFACE RESTORATION & FIELD SERVICES (CZ)",
    },
    metric: {
      cs: "10 sekund",
      en: "10 seconds",
    },
    metricLabel: {
      cs: "3D výpočet skutečné plochy krytiny z laserového skenování ČÚZK",
      en: "3D roof area calculated from LiDAR elevation point cloud",
    },
    title: {
      cs: "3D LiDAR analýza skutečné plochy střechy, kalkulace & dispečink posádek",
      en: "3D LiDAR True Roof Area Calculation, Costing & Crew Dispatch",
    },
    before: {
      cs: "Obchodníci měřili střechy ve 2D mapách, které ignorovaly sklon – plocha byla podseknutá o 20–40 %, materiál chyběl a přejezdy se řešily v tabulkách.",
      en: "Sales reps measured roofs in 2D map tools that ignored pitch – area was underestimated by 20–40%, materials ran short, and crew transit was tracked in spreadsheets.",
    },
    after: {
      cs: "Systém z adresy vyčte 3D bodové mračno (LiDAR DMP 1G), spočítá reálnou 3D plochu za 10 s, naplánuje týdenní trasu s ubytováním a vystaví zálohovou fakturu.",
      en: "From address, AI pulls 3D point cloud (LiDAR DMP 1G), calculates true 3D area in 10s, plans weekly crew routing with lodging, and issues advance billing in ERP.",
    },
    systems: ["ČÚZK Katastr & 3D LiDAR (DMP 1G)", "GIS Geodata", "Pohoda ERP (Faktury)", "Dispečink techniky & Servisní vozy"],
    href: "/case-studies/surface-dispatch",
    ui: {
      windowTitle: "Dispečink povrchů // RD Brno-venkov (Bramac Classic)",
      fileTag: "Katastr ČÚZK: st. parcela 412/1 · 3D LiDAR DMP 1G",
      rows: [
        { label: { cs: "2D průmět vs. Reálná 3D plocha", en: "2D footprint vs. True 3D area" }, value: "184 m² 2D ➔ 225 m² celkem (čelní 118 m² + zadní 107 m²)" },
        { label: { cs: "Krytina & Znečištění", en: "Roofing & Contamination" }, value: "Betonová taška Bramac · Mech a lišejníky 40 %" },
        { label: { cs: "Alokace techniky & posádka", en: "Equipment allocated & Crew" }, value: "Parta A · Iveco Daily se servisní soupravou" },
        { label: { cs: "Optimalizace přejezdu", en: "Transit route saving" }, value: "Trasa Kuřim ➔ Rosice (úspora 190 km / 3 800 Kč)", highlight: true },
      ],
      actionBtn: { cs: "✓ Schválit trasu & Vystavit zálohu v Pohodě", en: "✓ Sign-off route & Issue invoice in Pohoda" },
      statusText: { cs: "● Hotovo za 10 sekund · Sklon 35° ověřen z LiDARu", en: "● Completed in 10 seconds · 35° pitch verified from LiDAR" },
    },
  },
  {
    id: "ecommerce",
    badge: {
      cs: "ANONYMIZOVANÁ REALIZACE // E-COMMERCE & LOGISTIKA (TEXTIL A SPORT)",
      en: "ANONYMIZED CASE // E-COMMERCE & LOGISTICS (OUTDOOR APPAREL)",
    },
    metric: {
      cs: "140 hod/měs",
      en: "140 hrs/mo",
    },
    metricLabel: {
      cs: "Ušetřený čas podpory a skladu při zpracování vratek a reklamací",
      en: "Support and warehouse hours saved monthly on return processing",
    },
    title: {
      cs: "Samoobslužná kontrola vratek & automatické dobropisy v ERP",
      en: "Self-Service Return Auditing & Automated Credit Notes in ERP",
    },
    before: {
      cs: "Zákaznická podpora ručně dohledávala objednávky, ověřovala lhůtu 14 dní a po kontrole skladu ručně vystavovala dobropisy v účetnictví.",
      en: "Customer support hunted through orders, calculated the 14-day window, and hand-typed credit notes into the accounting system.",
    },
    after: {
      cs: "Zákazník zadá číslo zásilky, skladník čtečkou potvrdí stav položky a systém vystaví dobropis a odešle platbu do banky na 1 klik.",
      en: "Customer enters tracking, warehouse scans barcode condition, and the system drafts the credit note and refund for 1-click execution.",
    },
    systems: ["Shoptet / WooCommerce", "Pohoda / Helios ERP", "WMS Sklad", "Zásilkovna / PPL"],
    href: "/obory/ecommerce",
    ui: {
      windowTitle: "WMS Vratky // Objednávka OBJ-88219",
      fileTag: "Zákazník: M. Dvořák · Zásilkovna #Z77192",
      rows: [
        { label: { cs: "Vrácená položka", en: "Returned item" }, value: "Bunda Softshell vel. M (žádá výměnu za L)" },
        { label: { cs: "Ověření lhůty", en: "Return window check" }, value: "Den 6 ze 14 · Splňuje obchodní podmínky ✓" },
        { label: { cs: "Skladová kontrola", en: "Warehouse check" }, value: "Čárový kód sedí · Zboží nepoškozeno, visačka OK" },
        { label: { cs: "Účetní akce", en: "Accounting action" }, value: "Dobropis předvyplněn v ERP · Výměnný kus rezervován", highlight: true },
      ],
      actionBtn: { cs: "✓ Vystavit dobropis & Expedovat vel. L", en: "✓ Issue credit note & Dispatch size L" },
      statusText: { cs: "● Zkontrolováno za 4 minuty · Čeká na potvrzení", en: "● Verified in 4 minutes · Awaiting final click" },
    },
  },
];

export default function SectorsPreview({ t }: { t: ReturnType<typeof getDictionary> }) {
  const lang = useLang();
  const isEn = lang === "en";
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section
      id="obory"
      data-parity="sectors-preview"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(36px, 4vw, 56px) clamp(20px, 4vw, 48px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Section Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: accent,
              letterSpacing: ".08em",
              marginBottom: 8,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            {t.sectorsHomeEyebrow}
          </div>
          <h2
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: "clamp(22px, 2.6vw, 30px)",
              fontWeight: 800,
              letterSpacing: "-.035em",
              margin: 0,
              maxWidth: 780,
              lineHeight: 1.2,
              color: "#fafafa",
            }}
          >
            {t.sectorsHomeTitle}
          </h2>
          <p
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: 14,
              color: "#a1a1aa",
              maxWidth: 720,
              margin: "8px 0 0",
              lineHeight: 1.5,
            }}
          >
            {isEn
              ? "Real-world implementations delivered for Czech companies. To protect proprietary workflows, client company names and internal formulas are anonymized."
              : "Ukázky skutečných systémů nasazených u českých firem. Z důvodu ochrany interního know-how klientů jsou názvy společností a neveřejné postupy anonymizovány."}
          </p>
        </div>

        <Link
          href="/obory"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(255,255,255,.05)",
            border: "1px solid rgba(255,255,255,.14)",
            color: "#fafafa",
            padding: "7px 15px",
            borderRadius: 9999,
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
            fontWeight: 600,
            cursor: "pointer",
            textDecoration: "none",
            transition: "all .15s ease",
          }}
        >
          <span>{isEn ? "All industry solutions" : "Všechny obory a řešení"}</span>
          <span>→</span>
        </Link>
      </div>

      {/* Cosmoframe-Style Project Showcase Cards (Compact & Refined) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {visibleProjects.map((project) => (
          <div
            key={project.id}
            style={{
              borderRadius: 16,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              background: "linear-gradient(180deg, rgba(16, 17, 23, 0.85) 0%, rgba(9, 10, 14, 0.98) 100%)",
              boxShadow: "0 16px 40px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
              padding: "clamp(18px, 2.2vw, 24px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "clamp(16px, 2vw, 28px)",
              alignItems: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Left Column: Business Story, Big Stat & ROI */}
            <div>
              {/* Kicker badge */}
              <div style={{ display: "inline-flex", marginBottom: 10 }}>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 9.5,
                    letterSpacing: ".06em",
                    color: accent,
                    padding: "3px 8px",
                    borderRadius: 4,
                    background: "rgba(52, 211, 153, 0.08)",
                    border: "1px solid rgba(52, 211, 153, 0.2)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  {project.badge[isEn ? "en" : "cs"]}
                </span>
              </div>

              {/* Big Stat Callout */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
                <span
                  style={{
                    fontFamily: "'Geist', -apple-system, sans-serif",
                    fontSize: "clamp(24px, 2.8vw, 32px)",
                    fontWeight: 800,
                    letterSpacing: "-.035em",
                    color: "#ffffff",
                    lineHeight: 1,
                  }}
                >
                  {project.metric[isEn ? "en" : "cs"]}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: "#a1a1aa",
                    fontWeight: 600,
                    maxWidth: 320,
                    lineHeight: 1.3,
                  }}
                >
                  {project.metricLabel[isEn ? "en" : "cs"]}
                </span>
              </div>

              {/* Project Headline */}
              <h3
                style={{
                  fontFamily: "'Geist', -apple-system, sans-serif",
                  fontSize: "clamp(16px, 1.4vw, 19px)",
                  fontWeight: 750,
                  letterSpacing: "-.02em",
                  color: "#fafafa",
                  lineHeight: 1.3,
                  margin: "0 0 12px",
                }}
              >
                {project.title[isEn ? "en" : "cs"]}
              </h3>

              {/* Before vs. After comparison box */}
              <div
                style={{
                  background: "rgba(0, 0, 0, 0.3)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderRadius: 10,
                  padding: "10px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  marginBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 9,
                      fontWeight: 800,
                      color: "#f87171",
                      background: "rgba(239, 68, 68, 0.12)",
                      border: "1px solid rgba(239, 68, 68, 0.25)",
                      padding: "1.5px 5px",
                      borderRadius: 3,
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    {isEn ? "BEFORE" : "DŘÍVE"}
                  </span>
                  <p style={{ margin: 0, fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", lineHeight: 1.45 }}>
                    {project.before[isEn ? "en" : "cs"]}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 9,
                      fontWeight: 800,
                      color: accent,
                      background: "rgba(52, 211, 153, 0.12)",
                      border: "1px solid rgba(52, 211, 153, 0.25)",
                      padding: "1.5px 5px",
                      borderRadius: 3,
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    {isEn ? "WITH AERISQ" : "S AERISQ"}
                  </span>
                  <p style={{ margin: 0, fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#f4f4f5", lineHeight: 1.45, fontWeight: 500 }}>
                    {project.after[isEn ? "en" : "cs"]}
                  </p>
                </div>
              </div>

              {/* Integrated Systems & CTA Row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                {project.systems.map((sys) => (
                  <span
                    key={sys}
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 9.5,
                      color: "#d4d4d8",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.07)",
                      borderRadius: 9999,
                      padding: "2px 8px",
                    }}
                  >
                    {sys}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <a
                  href="#audit"
                  className="attio-btn-primary"
                  style={{
                    padding: "7px 16px",
                    fontSize: 12,
                  }}
                >
                  <span>{isEn ? "Discuss on a 20-min call →" : "Předvedeme na 20min konzultaci →"}</span>
                </a>
                <Link
                  href={project.href}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: "#a1a1aa",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color .15s ease",
                  }}
                >
                  {isEn ? "Industry details ↗" : "Detail oboru ↗"}
                </Link>
              </div>
            </div>

            {/* Right Column: Tangible Software Cockpit UI Mockup */}
            <div>
              <div
                style={{
                  borderRadius: 12,
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  background: "#08090c",
                  boxShadow: "0 14px 32px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
                  overflow: "hidden",
                }}
              >
                {/* Window Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "7px 12px",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                    background: "rgba(255, 255, 255, 0.02)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#ff5f56", opacity: 0.8 }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#ffbd2e", opacity: 0.8 }} />
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#27c93f", opacity: 0.8 }} />
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10,
                        color: "#8e8e98",
                        marginLeft: 6,
                      }}
                    >
                      {project.ui.windowTitle}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 8.5,
                      color: accent,
                      background: "rgba(52, 211, 153, 0.1)",
                      border: "1px solid rgba(52, 211, 153, 0.2)",
                      padding: "1.5px 5px",
                      borderRadius: 3,
                    }}
                  >
                    {isEn ? "READ-ONLY ERP" : "READ-ONLY ERP"}
                  </span>
                </div>

                {/* Subheader / File tag */}
                <div
                  style={{
                    padding: "6px 12px",
                    background: "rgba(255, 255, 255, 0.015)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10,
                    color: "#a1a1aa",
                  }}
                >
                  {project.ui.fileTag}
                </div>

                {/* Rows data layout */}
                <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
                  {project.ui.rows.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        padding: "6px 10px",
                        borderRadius: 6,
                        background: row.highlight ? "rgba(52, 211, 153, 0.07)" : "rgba(255, 255, 255, 0.02)",
                        border: row.highlight ? "1px solid rgba(52, 211, 153, 0.22)" : "1px solid rgba(255, 255, 255, 0.04)",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 9,
                          color: row.highlight ? accent : "#71717a",
                          textTransform: "uppercase",
                          letterSpacing: ".04em",
                          marginBottom: 2,
                          fontWeight: 600,
                        }}
                      >
                        {row.label[isEn ? "en" : "cs"]}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 11,
                          color: row.highlight ? "#ffffff" : "#d4d4d8",
                          fontWeight: row.highlight ? 600 : 400,
                        }}
                      >
                        {row.value}
                      </div>
                    </div>
                  ))}

                  {/* Action button inside mockup */}
                  <div style={{ marginTop: 4, paddingTop: 8, borderTop: "1px solid rgba(255, 255, 255, 0.05)" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 9.5,
                          color: "#8e8e98",
                        }}
                      >
                        {project.ui.statusText[isEn ? "en" : "cs"]}
                      </span>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "5px 11px",
                          borderRadius: 6,
                          background: "rgba(52, 211, 153, 0.15)",
                          border: "1px solid rgba(52, 211, 153, 0.3)",
                          color: "#ffffff",
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10,
                          fontWeight: 750,
                        }}
                      >
                        {project.ui.actionBtn[isEn ? "en" : "cs"]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Expand / Collapse or Explore all */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 22 }}>
        {!showAll ? (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#d4d4d8",
              padding: "7px 16px",
              borderRadius: 9999,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s ease",
            }}
          >
            <span>{isEn ? "+ Show 4th project (Land & Development Due-Diligence)" : "+ Zobrazit 4. realizaci (Investice do pozemků & Katastr)"}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowAll(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#a1a1aa",
              padding: "7px 16px",
              borderRadius: 9999,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .15s ease",
            }}
          >
            <span>{isEn ? "− Collapse to top 3 showcases" : "− Zmenšit zpět na 3 ukázky"}</span>
          </button>
        )}
      </div>
    </section>
  );
}
