"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";

const accent = "#34d399";

type SectorTab = "field" | "mfg" | "hotel" | "ecom";

export default function WorkshopShowcase({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const [activeTab, setActiveTab] = useState<SectorTab>("field");
  const [extracted, setExtracted] = useState(false);

  return (
    <div
      style={{
        marginTop: 36,
        marginBottom: 48,
        border: "1px solid rgba(52,211,153,0.3)",
        borderRadius: 22,
        background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,0.06) 0%, rgba(10,14,12,0.95) 60%, #060807 100%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        padding: "clamp(24px, 4vw, 40px)",
        boxShadow: "0 24px 60px -20px rgba(0,0,0,0.85), 0 0 50px rgba(52,211,153,0.12), inset 0 1px 0 rgba(52,211,153,0.25)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Ambient Highlight */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "20%",
          right: "20%",
          height: 1,
          background: "linear-gradient(90deg, transparent 0%, rgba(52,211,153,0.6) 50%, transparent 100%)",
        }}
      />

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ position: "relative", display: "inline-flex", width: 7, height: 7 }}>
            <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
            <span style={{ position: "relative", width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
            {isEn ? "INTERACTIVE LAB · 4 SECTORS, 4 EXAMPLE MICRO-AUTOMATIONS" : "ŽIVÁ LABORATOŘ · 4 OBORY, 4 UKÁZKOVÉ MIKRO-AUTOMATIZACE"}
          </span>
        </div>
        <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 800, color: "#fafafa", margin: "0 0 10px", lineHeight: 1.25, letterSpacing: "-.02em" }}>
          {isEn
            ? "Build Micro-Automations on the Workshop. Scale to Full Autonomy."
            : "Na workshopu postavíme mikro-automatizace. A navnadíme na plnou automatizaci podniku."}
        </h2>
        <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, color: "#a1a1aa", lineHeight: 1.6, margin: 0, maxWidth: 820 }}>
          {isEn
            ? "We never start with risky multi-million IT overhauls. During the session, we test and build 1–2 practical micro-automations directly on your proprietary data. Your team gains immediate confidence, and we naturally transition into full enterprise deployment with the workshop fee 100% credited."
            : "Nezačínáme megalomanskými IT projekty za miliony. Přímo na workshopu s vašimi lidmi postavíme 1–2 funkční mikro-automatizace nad vašimi reálnými daty. Tým zažije okamžitý úspěch, zbaví se obav z AI a přirozeně navážeme na plnou automatizaci podniku – přičemž 100 % ceny workshopu vám odečteme."}
        </p>
      </div>

      {/* 4 Sector Tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24, borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 12 }}>
        {[
          { key: "field" as const, label: isEn ? "1. Real Estate & Field Services (Voice Memo → ERP)" : "1. Stavby & Terénní služby (Hlasovka → ERP úkol)" },
          { key: "mfg" as const, label: isEn ? "2. Manufacturing (CAD Blueprint → CNC Costing)" : "2. Výroba & Strojírenství (Výkres → Kalkulace dílu)" },
          { key: "hotel" as const, label: isEn ? "3. Hospitality & Resorts (Multilingual Guest Inbox)" : "3. Hotelnictví & Gastro (vícejazyčná pošta hostů)" },
          { key: "ecom" as const, label: isEn ? "4. E-commerce & Logistics (Return → Credit Note)" : "4. E-commerce & Logistika (Vratka → Dobropis a WMS)" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => {
              setActiveTab(tab.key);
              setExtracted(false);
            }}
            style={{
              padding: "8px 14px",
              borderRadius: 8,
              border: activeTab === tab.key ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.1)",
              background: activeTab === tab.key ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.03)",
              color: activeTab === tab.key ? "#ffffff" : "#a1a1aa",
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              fontWeight: activeTab === tab.key ? 700 : 500,
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Field Service / Real Estate */}
      {activeTab === "field" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 20 }}>
          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase" }}>
                {isEn ? "RAW INPUT · JOBSITE VOICE MEMO" : "SUROVÝ VSTUP · HLASOVKA ZE STAVBY"}
              </span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a" }}>0:18 min</span>
            </div>
            <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: 12, padding: "14px 16px", border: "1px solid rgba(255,255,255,0.05)", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8" }}>
                  {isEn ? "Foreman voice memo (Brno jobsite)" : "Záznam: Stavbyvedoucí Martin K. (Zakázka Brno RD)"}
                </span>
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.55, margin: 0, fontStyle: "italic" }}>
                {isEn
                  ? "„Hi team, on the Brno warehouse job we found a rotten roof eave. We need 18 meters of anthracite flashing gutter and two extra installers for Thursday morning 8 AM. Please book it in ERP and order the sheet metal from the warehouse.“"
                  : "„Ahoj Jirko, na stavbě v Brně jsme narazili na špatný okap nad garáží. Budeme potřebovat 18 metrů závětrné lišty v barvě antracit a 2 lidi navíc na čtvrtek ráno na osmou. Zadej to do plánu a objednej materiál ze skladu.“"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExtracted(true)}
              style={{
                width: "100%",
                padding: "11px 18px",
                background: extracted ? "rgba(52,211,153,0.15)" : accent,
                color: extracted ? accent : "#050505",
                border: extracted ? `1px solid ${accent}` : "none",
                borderRadius: 10,
                fontFamily: "'Geist', sans-serif",
                fontSize: 13.5,
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transition: "all 0.2s ease",
              }}
            >
              <span>{extracted ? (isEn ? "✓ Extracted to ERP below" : "✓ Přepsáno a spárováno v ERP") : (isEn ? "Run AI Extraction Pipeline →" : "Spustit extrakci do podnikového ERP →")}</span>
            </button>
          </div>

          <div style={{ background: "rgba(14,16,20,0.85)", border: `1px solid ${extracted ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)"}`, borderRadius: 16, padding: "20px 22px", transition: "all 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, textTransform: "uppercase" }}>
                {isEn ? "AUTOMATED ERP RECORD CREATION" : "STRUKTUROVANÝ ZÁZNAM PRO ERP / DISPEČINK"}
              </span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, background: "rgba(52,211,153,0.1)", padding: "2px 6px", borderRadius: 4 }}>
                {isEn ? "TIME: 3 SECONDS" : "ČAS: 3 VTEŘINY"}
              </span>
            </div>
            {extracted ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)" }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>
                    {isEn ? "MATCHED PROJECT & CADASTRE" : "SPÁROVANÁ ZAKÁZKA"}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#ffffff", fontWeight: 700 }}>
                    RD Brno-venkov (#2026-01) · St. parcela 412/1
                  </div>
                </div>
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>
                    {isEn ? "MATERIAL REQUISITION" : "VYGENEROVANÁ VÝDEJKA ZE SKLADU"}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#ffffff" }}>
                    Závětrná lišta okapová (antracit RAL 7016) · <strong>18 bm</strong>
                  </div>
                </div>
                <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>
                    {isEn ? "DISPATCH & CREW ALLOCATION" : "ALOKACE MONTÁŽNÍ PART"}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#ffffff" }}>
                    Čtvrtek 08:00 · <strong>Parta A (+2 technici pro výškové práce)</strong>
                  </div>
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginTop: 4 }}>
                  ✓ {isEn ? "Target: no retyping or phone tag for the dispatcher on each job" : "Cíl: bez přepisování a telefonování dispečera u každé zakázky"}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "40px 20px", color: "#71717a", fontFamily: "'Geist', sans-serif", fontSize: 13 }}>
                {isEn ? "Click „Run AI Extraction Pipeline“ on the left to see live structured output." : "Klikněte vlevo na tlačítko a sledujte, jak systém hlasovku za 3 sekundy převede do ERP."}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Manufacturing */}
      {activeTab === "mfg" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 20 }}>
          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "INPUT · 2D TECHNICAL PDF BLUEPRINT" : "VSTUP · PDF VÝKRES STROJNÍ SOUČÁSTI"}
            </span>
            <div style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "16px", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#ffffff", fontWeight: 700, marginBottom: 6 }}>
                Výkres: Hřídel převodovky #H-2024-B (Ocel 16MnCr5)
              </div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.5 }}>
                {isEn
                  ? "Standard engineering PDF drawing with 14 critical dimensions, H7 diameter tolerances, induction hardening and Ra 0.8 surface finish requirements."
                  : "Technický výkres s 14 kótami, lícováním průměrů H7, požadavkem na cementování a broušení povrchu na Ra 0,8."}
              </div>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>
              {isEn
                ? "On the workshop, we construct a model that parses engineering PDFs and maps operations directly to machine hourly rates."
                : "Přímo na workshopu s vašimi technology nastavíme model, který výkres analyzuje a namapuje operace na vaše hodinové sazby CNC strojů."}
            </div>
          </div>

          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(52,211,153,0.3)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "AUTOMATED COST & ROUTING SHEET" : "VÝSTUP · KALKULACE A STROJNÍ OPERACE"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 6, fontSize: 13, fontFamily: "'Geist', sans-serif" }}>
                <span style={{ color: "#a1a1aa" }}>Soustružení CNC (hrubování + dokončení)</span>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>24 min (420 Kč)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 6, fontSize: 13, fontFamily: "'Geist', sans-serif" }}>
                <span style={{ color: "#a1a1aa" }}>Tepelné zpracování (cementování 0.8mm)</span>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>Kooperace (180 Kč)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 6, fontSize: 13, fontFamily: "'Geist', sans-serif" }}>
                <span style={{ color: "#a1a1aa" }}>Broušení na kulato (tolerance H7)</span>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>12 min (290 Kč)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 8, fontSize: 14, fontFamily: "'Geist', sans-serif", marginTop: 4 }}>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>{isEn ? "Calculated Unit Price:" : "Vypočtená kusová cena:"}</span>
                <span style={{ color: accent, fontWeight: 800 }}>1 280 Kč / ks (s marží 28 %)</span>
              </div>
            </div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginTop: 12 }}>
              ✓ {isEn ? "Target: a quote draft in minutes instead of days" : "Cíl: podklad nabídky za minuty místo dnů"}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Hospitality */}
      {activeTab === "hotel" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 20 }}>
          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "RAW INCOMING GUEST EMAIL (GERMAN)" : "PŘÍCHOZÍ DOTAZ HOSTA (NĚMČINA)"}
            </span>
            <div style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "16px", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#ffffff", fontWeight: 700, marginBottom: 6 }}>
                Host: Thomas Weber (Booking.com #98412)
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#e4e4e7", lineHeight: 1.55, margin: 0, fontStyle: "italic" }}>
                „Guten Tag, wir reisen am Freitag um 20:30 Uhr an. Haben Sie noch zwei Plätze für das Private Wellness um 21:00 Uhr frei? Und bieten Sie glutenfreies Frühstück an? Danke, Thomas.“
              </p>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>
              {isEn
                ? "Without AI: front desk manually checks spa capacity, kitchen menu, and drafts German email (takes 15 minutes or sits in inbox)."
                : "Běžný stav: recepce musí zkontrolovat obsazenost wellness v PMS, ověřit kuchyni a lámat němčinu (trvá 15 minut nebo leží v inboxu hodiny)."}
            </div>
          </div>

          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(52,211,153,0.3)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "DRAFT READY FOR 1-CLICK APPROVAL" : "NÁVRH PŘIPRAVENÝ K 1-KLIK SCHVÁLENÍ RECEPCÍ"}
            </span>
            <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: 10, padding: "14px", border: "1px solid rgba(52,211,153,0.2)", marginBottom: 10 }}>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#fafafa", lineHeight: 1.55 }}>
                „Sehr geehrter Herr Weber, vielen Dank für Ihre Nachricht. Das Private Wellness haben wir für Sie am Freitag um 21:00 Uhr provisorisch reserviert. Glutenfreie Optionen stehen beim Frühstücksbuffet selbstverständlich bereit. Wir freuen uns auf Ihren Besuch!“
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" style={{ padding: "6px 14px", background: accent, color: "#04140d", border: "none", borderRadius: 6, fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                {isEn ? "✓ Send Reply to Guest" : "✓ Odeslat hostovi"}
              </button>
              <button type="button" style={{ padding: "6px 12px", background: "rgba(255,255,255,0.05)", color: "#d4d4d8", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, fontFamily: "'Geist', sans-serif", fontSize: 12, cursor: "pointer" }}>
                {isEn ? "Edit Draft" : "Upravit"}
              </button>
            </div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginTop: 12 }}>
              ✓ {isEn ? "Target: PMS capacity checked and a reply drafted in 3 s" : "Cíl: kapacita ověřená v PMS a návrh odpovědi do 3 s"}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: E-commerce */}
      {activeTab === "ecom" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 20 }}>
          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "INPUT · CUSTOMER RETURN WITH DAMAGED BOX PHOTO" : "VSTUP · VRATKA OD ZÁKAZNÍKA S FOTKOU OBALU"}
            </span>
            <div style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "16px", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#ffffff", fontWeight: 700, marginBottom: 6 }}>
                Vratka #VR-84920 · Objednávka #OBJ-2024-9182
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#e4e4e7", lineHeight: 1.55, margin: 0 }}>
                Zákazník vrátil zboží (Aku vrtačka DeWalt) s poznámkou: „Nevyhovuje velikost, nerozbaleno, jen poškozená vnější papírová krabice.“
              </p>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>
              {isEn
                ? "AI inspects the return reason, verifies policy rules, and checks whether the returned item can be restocked as B-grade."
                : "Asistivní AI ověří reklamační lhůtu, posoudí fotku obalu a navrhne automatické zařazení do kategorie B-grade se slevou 10 %."}
            </div>
          </div>

          <div style={{ background: "rgba(14,16,20,0.85)", border: "1px solid rgba(52,211,153,0.3)", borderRadius: 16, padding: "20px 22px" }}>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              {isEn ? "OUTPUT · WMS RESTOCK & CREDIT NOTE IN ERP" : "VÝSTUP · NASKLADNĚNÍ A DOBROPIS V ERP"}
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 6, fontSize: 13, fontFamily: "'Geist', sans-serif" }}>
                <span style={{ color: "#a1a1aa" }}>Klasifikace zboží</span>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>Nerozbaleno · Zlevněný obal (-10 %)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 6, fontSize: 13, fontFamily: "'Geist', sans-serif" }}>
                <span style={{ color: "#a1a1aa" }}>Automatické naskladnění v WMS</span>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>Lokace Sklad B-04-12</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 8, fontSize: 14, fontFamily: "'Geist', sans-serif", marginTop: 4 }}>
                <span style={{ color: "#ffffff", fontWeight: 700 }}>{isEn ? "Credit Note Draft:" : "Návrh dobropisu v ERP:"}</span>
                <span style={{ color: accent, fontWeight: 800 }}>3 490 Kč (připraveno k proplacení)</span>
              </div>
            </div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginTop: 12 }}>
              ✓ {isEn ? "Target: a return handled in minutes instead of days" : "Cíl: vratka vyřízená za minuty místo dnů"}
            </div>
          </div>
        </div>
      )}

      {/* Bridge: Micro-automations to Full Enterprise Automation */}
      <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
            {isEn ? "THE BRIDGE · FROM WORKSHOP TO FULL ENTERPRISE AUTONOMY" : "LOGICKÝ MOST · OD MIKRO-AUTOMATIZACE K PLNÉ AUTOMATIZACI PODNIKU"}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
          <div style={{ padding: "18px 20px", borderRadius: 14, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
              {isEn ? "STEP 1: THE DISCOVERY WORKSHOP" : "1. KROK: DISCOVERY WORKSHOP (PŮLDEN)"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", marginBottom: 6 }}>
              {isEn ? "Build 1–2 Micro-Automations Live" : "Postavíme 1–2 mikro-automatizace na vašich datech"}
            </div>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.5, margin: 0 }}>
              {isEn
                ? "Your team sees a first working result on its own files. We demystify AI, estimate the unit economics and check accuracy without touching live systems."
                : "Váš tým uvidí první funkční výsledek na vlastních souborech. Zbavíme lidi obav z AI, odhadneme návratnost a ověříme přesnost bez zásahu do ostrých systémů."}
            </p>
          </div>

          <div style={{ padding: "18px 20px", borderRadius: 14, background: "rgba(52,211,153,0.05)", border: "1px solid rgba(52,211,153,0.25)" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
              {isEn ? "STEP 2: FULL AUTOMATION PILOT" : "2. KROK: PLNÁ AUTOMATIZACE (14DENNÍ PILOT)"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", marginBottom: 6 }}>
              {isEn ? "Scale to End-to-End Autonomous Systems" : "Přechod na plně integrované agenty v ERP"}
            </div>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5, margin: 0 }}>
              {isEn
                ? "With verified demand, we turn the prototype into a working assistant connected to your ERP, databases and billing, without replacing any system."
                : "Z otestovaného prototypu plynule přejdeme do 14denního pilotu s napojením na vaše ERP, sklady či účetnictví – bez výměny stávajícího softwaru."}
            </p>
          </div>

          <div style={{ padding: "18px 20px", borderRadius: 14, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fbbf24", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
              {isEn ? "STEP 3: 100% FINANCIAL CREDIT" : "3. KROK: 100% ZÁRUKA KREDITU"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", marginBottom: 6 }}>
              {isEn ? "The Workshop Fee Counts Toward the Pilot" : "Cena workshopu se odečítá z implementace"}
            </div>
            <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", lineHeight: 1.5, margin: 0 }}>
              {isEn
                ? "100% of the workshop fee is credited in full against the invoice for the follow-up 14-day pilot if you decide to continue."
                : "100 % částky za workshop vám v plné výši odečteme z ceny navazujícího 14denního pilotu, pokud se rozhodnete pokračovat."}
            </p>
          </div>
        </div>
      </div>

      {/* Program 100% Custom Tailored Notice */}
      <div
        style={{
          marginTop: 26,
          padding: "16px 20px",
          background: "linear-gradient(90deg, rgba(52,211,153,0.12) 0%, rgba(14,16,20,0.9) 100%)",
          border: "1px solid rgba(52,211,153,0.35)",
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(52,211,153,0.2)", border: `1px solid ${accent}`, display: "flex", alignItems: "center", justifyContent: "center", color: accent, fontWeight: 800, flexShrink: 0 }}>
            ⚡
          </span>
          <div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 700, color: "#ffffff" }}>
              {isEn
                ? "Program and curriculum are 100% custom-tailored to who attends"
                : "Program a osnova se staví 100% na míru podle toho, pro koho se přednáší"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#d4d4d8" }}>
              {isEn
                ? "Executive Board & Leadership (Unit Economics & AI Act) · Operations & Technologists (Hands-on Prototyping) · IT & Security (LAN GPU Sovereignty)."
                : "Vedení firem & Board (Ekonomika AI & AI Act) · Provozní týmy & Technologové (Hands-on stavba prototypu) · IT & Bezpečnost (Lokální GPU v racku)."}
            </div>
          </div>
        </div>

        <a
          href="#audit"
          className="attio-btn-primary"
          style={{
            padding: "9px 20px",
            fontSize: 13,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <span>{isEn ? "Consult Tailored Format →" : "Domluvit formát na míru →"}</span>
        </a>
      </div>
    </div>
  );
}
