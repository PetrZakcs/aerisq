"use client";

import { useState } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import { captureUtm, postToApi, trackEvent } from "@/lib/auditFunnel";

const accent = "#34d399";

type SectorKey = "mfg" | "hospitality" | "ecommerce" | "realestate" | "general";

interface SectorConfig {
  key: SectorKey;
  label: string;
  badge: string;
  dbSector: string;
  needQuestion: string;
  needs: string[];
  sizeQuestion: string;
  sizes: string[];
}

const SECTOR_CONFIGS: Record<Lang, Record<SectorKey, SectorConfig>> = {
  cs: {
    mfg: {
      key: "mfg",
      label: "Strojírenství & Výroba",
      badge: "STROJÍRENSTVÍ · VÝROBNÍ OPERACE",
      dbSector: "manufacturing_case_study",
      needQuestion: "Co chcete vyřešit jako první? (můžete vybrat víc)",
      needs: [
        "Rychlejší cenové nabídky",
        "Čtení výkresů a materiálu",
        "Předkalkulace z historie zakázek",
        "Přehled poptávek na jednom místě",
      ],
      sizeQuestion: "Kolik poptávek měsíčně naceňujete?",
      sizes: ["Do 20", "20–60", "Víc než 60"],
    },
    hospitality: {
      key: "hospitality",
      label: "Hotelnictví & Rezorty",
      badge: "HOTELNICTVÍ & REZORTY · PROVOZNÍ AUTOMATIZACE",
      dbSector: "hospitality_case_study",
      needQuestion: "Co chcete vyřešit jako první? (můžete vybrat víc)",
      needs: [
        "Rezervace a obsazenost bez OTAs",
        "Automatická komunikace s hosty",
        "Obsluha restaurace a sklad",
        "Manažerský reporting tržeb",
      ],
      sizeQuestion: "Jak velký je váš hotel či rezort?",
      sizes: ["Do 15 pokojů", "15–50 pokojů", "50+ pokojů / řetězec"],
    },
    ecommerce: {
      key: "ecommerce",
      label: "E-commerce & Logistika",
      badge: "E-COMMERCE & LOGISTIKA · AUTOMATIZACE SKLADU",
      dbSector: "ecommerce_case_study",
      needQuestion: "Co chcete vyřešit jako první? (můžete vybrat víc)",
      needs: [
        "Automatizace vratek a reklamací",
        "24/7 AI zákaznická podpora",
        "Předpověď zásob a nákup",
        "Integrace ERP a e-shopu",
      ],
      sizeQuestion: "Měsíční objem objednávek?",
      sizes: ["Do 500 objednávek", "500–3 000 objednávek", "3 000+ objednávek"],
    },
    realestate: {
      key: "realestate",
      label: "Reality & Development",
      badge: "REALITY & DEVELOPMENT · INVESTIČNÍ SYSTÉM",
      dbSector: "developer_case_study",
      needQuestion: "Co chcete vyřešit jako první? (můžete vybrat víc)",
      needs: [
        "Hledání nabídek a výpočet marže",
        "Náklady a průběh staveb",
        "Nájemníci a platby",
        "Financování a banka",
      ],
      sizeQuestion: "Kolik projektů vedete najednou?",
      sizes: ["1–2 projekty", "3–5 projektů", "6 a více"],
    },
    general: {
      key: "general",
      label: "Back-office & Finance",
      badge: "ENTERPRISE AUTOMATION · DIGITÁLNÍ ARCHITEKTURA",
      dbSector: "enterprise_audit",
      needQuestion: "Co chcete vyřešit jako první? (můžete vybrat víc)",
      needs: [
        "Automatizace manuální rutiny a přepisů",
        "AI asistenti a automatizace podpory",
        "Integrace interních systémů a ERP",
        "Vlastní zakázkový AI software",
      ],
      sizeQuestion: "Velikost vašeho týmu / firmy?",
      sizes: ["Do 10 lidí", "10–50 lidí", "50+ lidí"],
    },
  },
  en: {
    mfg: {
      key: "mfg",
      label: "Manufacturing & CNC",
      badge: "MANUFACTURING · PRODUCTION OPERATIONS",
      dbSector: "manufacturing_case_study",
      needQuestion: "What is your primary bottleneck? (select all that apply)",
      needs: [
        "Faster quote generation & RFQ analysis",
        "CAD/PDF drawing & material extraction",
        "Pre-calculation from order history",
        "Centralized quote tracking in one queue",
      ],
      sizeQuestion: "How many RFQs do you price monthly?",
      sizes: ["Up to 20", "20–60", "60+ per month"],
    },
    hospitality: {
      key: "hospitality",
      label: "Hospitality & Resorts",
      badge: "HOSPITALITY & RESORTS · OPERATIONS COPILOT",
      dbSector: "hospitality_case_study",
      needQuestion: "What is your primary bottleneck? (select all that apply)",
      needs: [
        "Guest messaging & multilingual inquiries",
        "Direct bookings without OTA fees",
        "Dining, delivery notes OCR & inventory",
        "Seasonal shift rostering & staff coordination",
      ],
      sizeQuestion: "What is the scale of your property?",
      sizes: ["Up to 15 rooms", "15–50 rooms", "50+ rooms / chain"],
    },
    ecommerce: {
      key: "ecommerce",
      label: "E-Commerce & Logistics",
      badge: "E-COMMERCE & WAREHOUSE · LOGISTICS AUTOMATION",
      dbSector: "ecommerce_case_study",
      needQuestion: "What is your primary bottleneck? (select all that apply)",
      needs: [
        "Automated return and refund management",
        "24/7 AI customer service copilot",
        "Stock forecasting & automated purchasing",
        "ERP, Shoptet / Shopify synchronization",
      ],
      sizeQuestion: "Monthly order volume?",
      sizes: ["Up to 500 orders", "500–3,000 orders", "3,000+ orders"],
    },
    realestate: {
      key: "realestate",
      label: "Real Estate & Development",
      badge: "REAL ESTATE & DEVELOPMENT · OPERATING SYSTEM",
      dbSector: "developer_case_study",
      needQuestion: "What is your primary bottleneck? (select all that apply)",
      needs: [
        "Deal sourcing & automated margin calculation",
        "Construction cost tracking & receipt OCR",
        "Tenant messaging & rent reconciliation",
        "Bank financing & cash-flow forecasting",
      ],
      sizeQuestion: "How many projects do you run concurrently?",
      sizes: ["1–2 projects", "3–5 projects", "6+ projects"],
    },
    general: {
      key: "general",
      label: "Back-office & Finance",
      badge: "ENTERPRISE AUTOMATION · SYSTEM ARCHITECTURE",
      dbSector: "enterprise_audit",
      needQuestion: "What is your primary bottleneck? (select all that apply)",
      needs: [
        "Automating manual administrative routines",
        "AI customer and operations copilots",
        "Custom ERP and legacy API integrations",
        "Bespoke internal software engineering",
      ],
      sizeQuestion: "Team / company size?",
      sizes: ["Up to 10 people", "10–50 people", "50+ people"],
    },
  },
};

const WHEN_OPTIONS: Record<Lang, string[]> = {
  cs: ["Hned", "Do 3 měsíců", "Zatím se rozhlížím"],
  en: ["Immediately", "Within 3 months", "Just exploring for now"],
};

export default function AuditCta({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const isCs = lang === "cs";
  const sectors = SECTOR_CONFIGS[lang];
  const sectorKeys: SectorKey[] = ["mfg", "hospitality", "ecommerce", "realestate", "general"];

  const [activeSector, setActiveSector] = useState<SectorKey>("mfg");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([sectors.mfg.needs[0]]);
  const [selectedSize, setSelectedSize] = useState<string>(sectors.mfg.sizes[1]);
  const [selectedWhen, setSelectedWhen] = useState<string>(WHEN_OPTIONS[lang][0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const currentCfg = sectors[activeSector];

  const handleSectorChange = (sKey: SectorKey) => {
    setActiveSector(sKey);
    const cfg = sectors[sKey];
    setSelectedNeeds([cfg.needs[0]]);
    setSelectedSize(cfg.sizes[1] || cfg.sizes[0]);
    setErrorMsg("");
  };

  const toggleNeed = (need: string) => {
    setErrorMsg("");
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const okMail = /^\S+@\S+\.\S+$/.test(trimmedEmail);

    const missing: string[] = [];
    if (!selectedNeeds.length) missing.push(isCs ? "co chcete řešit" : "primary need");
    if (!selectedSize) missing.push(isCs ? "velikost provozu" : "operational scale");
    if (!selectedWhen) missing.push(isCs ? "kdy začít" : "timeline");
    if (!trimmedName) missing.push(isCs ? "jméno" : "name");
    if (!okMail) missing.push(isCs ? "platný e-mail" : "valid email");

    if (missing.length) {
      setErrorMsg(
        isCs
          ? `Doplňte prosím: ${missing.join(", ")}.`
          : `Please fill in: ${missing.join(", ")}.`
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    const utm = captureUtm();
    const isLater = selectedWhen === (isCs ? "Zatím se rozhlížím" : "Just exploring for now");
    const details = [
      `Sektor: ${currentCfg.label}`,
      `Řeší: ${selectedNeeds.join(", ")}`,
      `Velikost: ${selectedSize}`,
      `Začátek: ${selectedWhen}`,
    ].join(" | ");

    try {
      const res = await postToApi("/api/submit-demo-lead", {
        name: trimmedName,
        email: trimmedEmail,
        phone: phone.trim(),
        company: "",
        sector: currentCfg.dbSector,
        scenario: `case_study_${isLater ? "later" : "call"}`,
        lang,
        utmSource: utm.source || "",
        utmMedium: utm.medium || "",
        utmCampaign: utm.campaign || "",
        details,
        demoHp: hp,
      });
      // postToApi never throws, so a failed save (429, 5xx, offline) must not look like a sent lead
      if (!res.ok) throw new Error(`submit failed: ${res.status}`);

      trackEvent("audit_lead_submitted", {
        sector: activeSector,
        needs: selectedNeeds,
        size: selectedSize,
      });

      setSubmitted(true);
    } catch {
      setErrorMsg(
        isCs
          ? "Odeslání se nepovedlo. Zkuste to prosím znovu nebo napište na petr@aerisq.cz"
          : "Submission failed. Please try again or email us at petr@aerisq.cz"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const firstName = name.trim().split(" ")[0] || name.trim();
  const host = typeof window !== "undefined" ? window.location.hostname : "aerisq.cz";
  const calUrl = `https://calendly.com/petr-aerisq/aerisq?embed_domain=${encodeURIComponent(host)}&embed_type=Inline&hide_gdpr_banner=1&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`;

  return (
    <section
      id="audit"
      data-parity="audit"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(48px,7vw,96px) clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        scrollMarginTop: 80,
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: 840, marginBottom: 36 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
            color: accent,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
          {isCs ? "11 · ONLINE AUDIT · 20 MINUT" : "11 · 20-MINUTE TECHNICAL AUDIT"}
        </div>
        <h2
          style={{
            fontFamily: "'Unbounded', sans-serif",
            fontSize: "clamp(26px,3.2vw,36px)",
            fontWeight: 800,
            letterSpacing: "-.02em",
            margin: "0 0 14px",
            lineHeight: 1.25,
            color: "#fafafa",
          }}
        >
          {isCs ? "Ukážeme vám to nad vaším provozem." : "See it modeled around your operations."}
        </h2>
        <p style={{ color: "#a1a1aa", fontSize: 15, lineHeight: 1.6, margin: 0, maxWidth: 680 }}>
          {isCs
            ? "Tři klepnutí a kontakt, hned potom si vyberete termín 20minutového auditu. Připravíme ho přesně na to, co řešíte vy."
            : "Answer three quick questions, leave your contact, and pick a calendar slot. We tailor the 20-minute audit strictly to your workflows."}
        </p>
      </div>

      {/* Sector Pill Switcher (STRV / Attio style) */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: "#71717a",
            letterSpacing: ".06em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {isCs ? "Vyberte odvětví vašeho provozu:" : "Select your industry:"}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {sectorKeys.map((sKey) => {
            const isActive = activeSector === sKey;
            return (
              <button
                key={sKey}
                type="button"
                onClick={() => handleSectorChange(sKey)}
                style={{
                  padding: "8px 16px",
                  border: isActive ? `1px solid ${accent}` : "1px solid rgba(255,255,255,.14)",
                  borderRadius: 6,
                  background: isActive ? "rgba(52,211,153,.12)" : "rgba(255,255,255,.03)",
                  color: isActive ? "#fafafa" : "#a1a1aa",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 13.5,
                  fontWeight: isActive ? 600 : 500,
                  cursor: "pointer",
                  transition: "all .15s ease",
                }}
              >
                {sectors[sKey].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-side">
        {/* Exact Case Study Form (.aqx) */}
        <div className="aqx" data-sector={currentCfg.dbSector} data-later={isCs ? "Zatím se rozhlížím" : "Just exploring for now"}>
          {!submitted ? (
            <form className="aqx-form" onSubmit={handleSubmit} noValidate>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className="aqx-time">{isCs ? "Zabere asi 30 vteřin" : "Takes about 30 seconds"}</span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10.5,
                    color: accent,
                    letterSpacing: ".04em",
                    background: "rgba(52,211,153,.08)",
                    border: "1px solid rgba(52,211,153,.25)",
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  {currentCfg.badge}
                </span>
              </div>

              {/* Question 1: Needs (Multi-select) */}
              <fieldset className="aqx-q">
                <legend>
                  {currentCfg.needQuestion} <small>({isCs ? "můžete víc" : "select all that apply"})</small>
                </legend>
                <div className="aqx-opts">
                  {currentCfg.needs.map((item) => {
                    const isChecked = selectedNeeds.includes(item);
                    return (
                      <label key={item} className={`aqx-opt ${isChecked ? "active" : ""}`}>
                        <input
                          type="checkbox"
                          name="need"
                          value={item}
                          checked={isChecked}
                          onChange={() => toggleNeed(item)}
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Question 2: Size (Single-select) */}
              <fieldset className="aqx-q">
                <legend>{currentCfg.sizeQuestion}</legend>
                <div className="aqx-opts">
                  {currentCfg.sizes.map((sz) => {
                    const isChecked = selectedSize === sz;
                    return (
                      <label key={sz} className={`aqx-opt ${isChecked ? "active" : ""}`}>
                        <input
                          type="radio"
                          name="size"
                          value={sz}
                          checked={isChecked}
                          onChange={() => {
                            setSelectedSize(sz);
                            setErrorMsg("");
                          }}
                        />
                        <span>{sz}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Question 3: Timeline (Single-select) */}
              <fieldset className="aqx-q">
                <legend>{isCs ? "Kdy byste chtěli začít?" : "When would you like to start?"}</legend>
                <div className="aqx-opts">
                  {WHEN_OPTIONS[lang].map((opt) => {
                    const isChecked = selectedWhen === opt;
                    return (
                      <label key={opt} className={`aqx-opt ${isChecked ? "active" : ""}`}>
                        <input
                          type="radio"
                          name="when"
                          value={opt}
                          checked={isChecked}
                          onChange={() => {
                            setSelectedWhen(opt);
                            setErrorMsg("");
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Contact Grid: Name, Work Email, Phone */}
              <div className="aqx-grid">
                <label className="aqx-f">
                  <span>{isCs ? "Jméno" : "Full Name"}</span>
                  <input
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrorMsg("");
                    }}
                    placeholder={isCs ? "Jan Novák" : "John Doe"}
                  />
                </label>
                <label className="aqx-f">
                  <span>{isCs ? "Pracovní e-mail" : "Work Email"}</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg("");
                    }}
                    placeholder={isCs ? "jan@firma.cz" : "john@company.com"}
                  />
                </label>
                <label className="aqx-f">
                  <span>
                    {isCs ? "Telefon " : "Phone "}
                    <small>({isCs ? "nepovinné" : "optional"})</small>
                  </span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={isCs ? "+420 777 000 000" : "+1 555 0100"}
                  />
                </label>
              </div>

              {/* Hidden honeypot for bot protection */}
              <input
                className="aqx-hp"
                name="website_hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
              />

              <div className="aqx-foot">
                <button className="aqx-btn" type="submit" disabled={submitting}>
                  {submitting
                    ? isCs
                      ? "Odesílám…"
                      : "Submitting…"
                    : isCs
                    ? "Rezervovat 20min technický audit →"
                    : "Book 20-Min Technical Audit →"}
                </button>
                {errorMsg && <p className="aqx-err" role="alert">{errorMsg}</p>}
              </div>

              <p className="aqx-guarantee">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "-2px", marginRight: 6 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {isCs
                  ? "20 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik."
                  : "20 minutes, non-binding · We will review 1 of your specific processes and tell you upfront whether and for how much it makes sense to automate."}
              </p>
              <p className="aqx-note">
                {isCs ? (
                  <>
                    Odesláním souhlasíte se zpracováním údajů kvůli domluvě auditu.{" "}
                    <Link href="/privacy">Zásady ochrany soukromí</Link>
                  </>
                ) : (
                  <>
                    By submitting, you agree to data processing for scheduling the audit.{" "}
                    <Link href="/privacy">Privacy Policy</Link>
                  </>
                )}
              </p>
            </form>
          ) : (
            <div className="aqx-done">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(52,211,153,.15)",
                    color: accent,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: accent,
                    letterSpacing: ".06em",
                    textTransform: "uppercase",
                  }}
                >
                  {isCs ? "AUDIT POTVRZEN" : "AUDIT CONFIRMED"}
                </span>
              </div>
              <h3>
                {isCs
                  ? `Díky, ${firstName}. Vyberte si termín.`
                  : `Thank you, ${firstName}. Select your calendar slot.`}
              </h3>
              <p>
                {isCs
                  ? `Hovor trvá 20 minut a připravíme ho na to, co jste vybrali. Potvrzení vám přijde na ${email}.`
                  : `The consultation takes 20 minutes and is strictly tailored to your selection. Confirmation has been sent to ${email}.`}
              </p>
              <iframe
                className="aqx-cal"
                title={isCs ? "Výběr termínu hovoru" : "Select call time"}
                src={calUrl}
                loading="lazy"
              />
            </div>
          )}
        </div>

        {/* Side Card (Exact same as in case study) */}
        <aside className="side-card">
          <span className="eyebrow">{isCs ? "NA AUDITU" : "ON THE AUDIT CALL"}</span>
          <span>
            <b>{isCs ? "Ukážeme plnou verzi" : "Live interactive walkthrough"}</b>{" "}
            {isCs
              ? "nad tím, co vás v provozu pálí nejvíc."
              : "modeled directly on your active operational bottlenecks."}
          </span>
          <span>
            <b>{isCs ? "Spočítáme" : "Calculate real ROI"}</b>,{" "}
            {isCs
              ? "kolik vám dnes uniká na jednom vašem konkrétním procesu."
              : "measuring hours and margin currently lost in manual routines."}
          </span>
          <span>
            <b>{isCs ? "Řekneme na rovinu" : "Candid technical advice"}</b>,{" "}
            {isCs
              ? "jestli to pro vás má smysl a jaká je návratnost."
              : "whether automation makes sense and what the exact payback is."}
          </span>
          <span style={{ color: "#71717a", fontSize: 12.5, marginTop: 4 }}>
            {isCs
              ? "Mluvíte přímo se systémovými inženýry, kteří řešení staví."
              : "You talk directly with senior engineers who design and build the system."}
          </span>
        </aside>
      </div>
    </section>
  );
}
