"use client";

import { useState, useRef } from "react";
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
      needQuestion: "Co chcete vyřešit jako první?",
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
      label: "Hotelnictví & Restaurace",
      badge: "HOTELNICTVÍ & REZORTY · PROVOZNÍ AUTOMATIZACE",
      dbSector: "hospitality_case_study",
      needQuestion: "Co chcete vyřešit jako první?",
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
      needQuestion: "Co chcete vyřešit jako první?",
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
      needQuestion: "Co chcete vyřešit jako první?",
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
      label: "Jiné odvětví / Firemní procesy",
      badge: "ENTERPRISE AUTOMATION · DIGITÁLNÍ ARCHITEKTURA",
      dbSector: "enterprise_audit",
      needQuestion: "Co chcete vyřešit jako první?",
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
      needQuestion: "What is your primary bottleneck?",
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
      label: "Hotels & Restaurants",
      badge: "HOSPITALITY & RESORTS · OPERATIONS COPILOT",
      dbSector: "hospitality_case_study",
      needQuestion: "What is your primary bottleneck?",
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
      needQuestion: "What is your primary bottleneck?",
      needs: [
        "Automated return and refund management",
        "24/7 AI customer service copilot",
        "Stock forecasting & automated purchasing",
        "ERP, e-commerce & warehouse synchronization",
      ],
      sizeQuestion: "Monthly order volume?",
      sizes: ["Up to 500 orders", "500–3,000 orders", "3,000+ orders"],
    },
    realestate: {
      key: "realestate",
      label: "Real Estate & Development",
      badge: "REAL ESTATE & DEVELOPMENT · OPERATING SYSTEM",
      dbSector: "developer_case_study",
      needQuestion: "What is your primary bottleneck?",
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
      label: "Other Sector / Internal Operations",
      badge: "ENTERPRISE AUTOMATION · SYSTEM ARCHITECTURE",
      dbSector: "enterprise_audit",
      needQuestion: "What is your primary bottleneck?",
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

interface NeedMetric {
  baseHours: number;
  shortLabel: { cs: string; en: string };
  focusHighlight: { cs: string; en: string };
}

interface SectorMetricConfig {
  hourlyRateCzk: number;
  hourlyRateEur: number;
  pilotCostCzk: [number, number, number];
  pilotCostEur: [number, number, number];
  needs: NeedMetric[];
}

const SECTOR_METRICS: Record<SectorKey, SectorMetricConfig> = {
  mfg: {
    hourlyRateCzk: 550,
    hourlyRateEur: 22,
    pilotCostCzk: [45000, 65000, 95000],
    pilotCostEur: [1800, 2600, 3800],
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Příprava nabídek", en: "RFQ Quoting" },
        focusHighlight: {
          cs: "Kalkulace výkresu do 20 min místo 3 dnů",
          en: "Quote drawings in 20 min instead of 3 days",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Čtení výkresů & CAD", en: "CAD/BOM OCR" },
        focusHighlight: {
          cs: "Automatická extrakce kusovníku (BOM) z PDF a DWG",
          en: "Automated BOM extraction from PDF & DWG drawings",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Kalkulace z historie", en: "Historical costing" },
        focusHighlight: {
          cs: "Okamžité dohledání podobných dílů a reálných marží",
          en: "Instant lookup of similar parts and past production margins",
        },
      },
      {
        baseHours: 10,
        shortLabel: { cs: "Přehled zakázek", en: "Job tracking" },
        focusHighlight: {
          cs: "Jednotná fronta poptávek a automatický směnný přehled",
          en: "Unified RFQ queue and automated shift scheduling",
        },
      },
    ],
  },
  hospitality: {
    hourlyRateCzk: 420,
    hourlyRateEur: 17,
    pilotCostCzk: [39000, 59000, 85000],
    pilotCostEur: [1600, 2400, 3400],
    needs: [
      {
        baseHours: 16,
        shortLabel: { cs: "Přímé rezervace", en: "Direct bookings" },
        focusHighlight: {
          cs: "Rezervace na webu bez 18% provize Bookingu",
          en: "Direct bookings eliminating 18% OTA commission fees",
        },
      },
      {
        baseHours: 22,
        shortLabel: { cs: "24/7 AI concierge", en: "Guest concierge" },
        focusHighlight: {
          cs: "Návrhy odpovědí hostům ve 20+ jazycích do 30 sekund",
          en: "Guest reply drafts in 20+ languages in under 30 seconds",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "OCR dodáků & sklad", en: "Delivery OCR" },
        focusHighlight: {
          cs: "Příjemka z papírového dodáku do pokladny za 4 sekundy",
          en: "Delivery note photo parsed into POS inventory in 4s",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "Manažerský reporting", en: "Daily reporting" },
        focusHighlight: {
          cs: "Automatický denní night-audit a manažerský reporting",
          en: "Automated daily night-audit and manager revenue dashboard",
        },
      },
    ],
  },
  ecommerce: {
    hourlyRateCzk: 460,
    hourlyRateEur: 18,
    pilotCostCzk: [42000, 62000, 89000],
    pilotCostEur: [1700, 2500, 3600],
    needs: [
      {
        baseHours: 20,
        shortLabel: { cs: "Vratky & reklamace", en: "Returns portal" },
        focusHighlight: {
          cs: "Samoobslužné nahlášení vratky s kontrolou personálu (HITL)",
          en: "Self-service returns portal with human-in-the-loop review",
        },
      },
      {
        baseHours: 24,
        shortLabel: { cs: "24/7 AI podpora", en: "Customer care" },
        focusHighlight: {
          cs: "Okamžité odpovědi na stav zásilky, sklad a tracking",
          en: "Instant answers on order status, stock availability & tracking",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Predikce zásob", en: "Stock forecast" },
        focusHighlight: {
          cs: "Prediktivní nákup a eliminace ležáků na skladě",
          en: "Predictive purchasing and elimination of dead inventory stock",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "ERP & e-shop synchro", en: "ERP integration" },
        focusHighlight: {
          cs: "Okamžitý ZPL tisk štítků do 1.2 s a obousměrná synchronizace",
          en: "1.2s Zebra ZPL label print & real-time bidirectional sync",
        },
      },
    ],
  },
  realestate: {
    hourlyRateCzk: 600,
    hourlyRateEur: 24,
    pilotCostCzk: [48000, 68000, 98000],
    pilotCostEur: [1900, 2700, 3900],
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Lustrace & akvizice", en: "Deal analysis" },
        focusHighlight: {
          cs: "Prověření katastru (ČÚZK) a bezdlužnosti do 3 minut",
          en: "Land Registry (CUZK) due diligence & title check in 3 minutes",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Rozpočet & stavby", en: "Construction OCR" },
        focusHighlight: {
          cs: "Párování faktur subdodavatelů proti položkovému rozpočtu",
          en: "Subcontractor invoice OCR reconciled against project budget",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Správa nájemníků", en: "Tenant billing" },
        focusHighlight: {
          cs: "Automatické párování nájmů a vyúčtování energií",
          en: "Automated rent matching and annual utility reconciliation",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "Cash-flow & banka", en: "Bank cashflow" },
        focusHighlight: {
          cs: "Prediktivní model čerpání úvěrů a projektové cash-flow",
          en: "Loan drawdown schedule and real-time project cash-flow",
        },
      },
    ],
  },
  general: {
    hourlyRateCzk: 500,
    hourlyRateEur: 20,
    pilotCostCzk: [45000, 65000, 95000],
    pilotCostEur: [1800, 2600, 3800],
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Automatizace rutiny", en: "Workflow automation" },
        focusHighlight: {
          cs: "Konec mechanického přepisování a ručních tabulek",
          en: "End of manual spreadsheets and repetitive data entry",
        },
      },
      {
        baseHours: 20,
        shortLabel: { cs: "AI firemní asistent", en: "Private RAG" },
        focusHighlight: {
          cs: "Vlastní privátní RAG agent nad interními smlouvami",
          en: "Private on-premise RAG assistant over company contracts",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Integrace systémů", en: "API integration" },
        focusHighlight: {
          cs: "Komplexní API orchestrace a automatický přenos dat",
          en: "Enterprise API orchestration and automated data pipelines",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Zakázkový software", en: "Bespoke software" },
        focusHighlight: {
          cs: "Software na míru, volitelné SLA a 100% vlastnictví kódu po zaplacení milníků",
          en: "Custom-tailored software, optional SLA, and 100% code ownership on milestone payment",
        },
      },
    ],
  },
};

const SIZE_MULTIPLIERS = [1.0, 2.2, 4.6];

function computeForecast(
  sector: SectorKey,
  selectedIndices: number[],
  sizeIdx: number,
  isCs: boolean
) {
  const cfg = SECTOR_METRICS[sector];
  const safeSize = Math.max(0, Math.min(2, sizeIdx));
  const multiplier = SIZE_MULTIPLIERS[safeSize];

  if (!selectedIndices.length) {
    return {
      hasSelection: false,
      hoursText: isCs ? "0 h / měs" : "0 hrs / mo",
      monthlyFinancialText: isCs ? "0 Kč / měs" : "€0 / mo",
      annualFinancialText: isCs ? "0 Kč / rok" : "€0 / yr",
      paybackText: "—",
      highlight: isCs
        ? "Zaškrtněte alespoň jednu oblast výše pro výpočet odhadu"
        : "Check at least one focus area above to compute forecast",
      breakdowns: [] as Array<{ label: string; hours: number }>,
      totalHours: 0,
    };
  }

  let totalBaseHours = 0;
  const breakdowns: Array<{ label: string; hours: number }> = [];

  selectedIndices.forEach((idx) => {
    const item = cfg.needs[idx];
    if (item) {
      const moduleHours = Math.round(item.baseHours * multiplier);
      totalBaseHours += item.baseHours;
      breakdowns.push({
        label: isCs ? item.shortLabel.cs : item.shortLabel.en,
        hours: moduleHours,
      });
    }
  });

  const totalHours = Math.round(totalBaseHours * multiplier);
  const minHours = Math.round(totalHours * 0.88);
  const maxHours = Math.round(totalHours * 1.15);

  const hourlyRate = isCs ? cfg.hourlyRateCzk : cfg.hourlyRateEur;
  const monthlySavings = totalHours * hourlyRate;
  const annualSavings = monthlySavings * 12;

  const pilotCost = isCs ? cfg.pilotCostCzk[safeSize] : cfg.pilotCostEur[safeSize];
  const dailySavings = monthlySavings / 30.5;
  const paybackDays = Math.round(pilotCost / dailySavings);

  const primaryIdx = selectedIndices[0];
  const primaryItem = cfg.needs[primaryIdx] || cfg.needs[0];
  const highlight = isCs ? primaryItem.focusHighlight.cs : primaryItem.focusHighlight.en;

  const hoursText = isCs ? `${minHours}–${maxHours} h / měs` : `${minHours}–${maxHours} hrs / mo`;
  const monthlyFinancialText = isCs
    ? `~${monthlySavings.toLocaleString("cs-CZ")} Kč / měs`
    : `~€${monthlySavings.toLocaleString("en-US")} / mo`;
  const annualFinancialText = isCs
    ? `~${Math.round(annualSavings / 1000).toLocaleString("cs-CZ")} tis. Kč / rok`
    : `~€${Math.round(annualSavings).toLocaleString("en-US")} / yr`;
  const paybackText = isCs ? `~${paybackDays} dní` : `~${paybackDays} days`;

  return {
    hasSelection: true,
    hoursText,
    monthlyFinancialText,
    annualFinancialText,
    paybackDays,
    paybackText,
    highlight,
    breakdowns,
    totalHours,
  };
}

const SECTOR_AUDIT_FOCUS: Record<
  Lang,
  Record<SectorKey, { demo: string; metric: string; takeaway: string }>
> = {
  cs: {
    mfg: {
      demo: "OCR výkresů (PDF/DWG), automatická kalkulace materiálu a export hotové cenové nabídky do PDF.",
      metric: "Změříme přesný čas vašich technologů na 1 nabídku a ukážeme potenciál zkrácení z dnů na 20 minut.",
      takeaway: "Doporučení architektury: napojení na vaše stávající podnikové ERP a pilotní harmonogram.",
    },
    hospitality: {
      demo: "24/7 vícejazyčný AI concierge pro hosty na WhatsAppu, čtení papírových dodáků do POS a synchro obsazenosti.",
      metric: "Spočítáme úsporu na OTA provizích a čas personálu recepce i restaurace strávený rutinní administrativou.",
      takeaway: "Návrh integrace na váš stávající PMS bez zásahu do každodenního provozu hostů.",
    },
    ecommerce: {
      demo: "Samoobslužný vratkový portál, tisk ZPL štítků do 1.2 s a AI operátor řešící stav objednávek a sklad.",
      metric: "Vyčíslíme eliminaci chyb ve vratkách a úsporu nachozených tras skladníků při expedici.",
      takeaway: "Konkrétní plán API propojení s vaším e-shopem, skladem a ERP a modelový výpočet návratnosti.",
    },
    realestate: {
      demo: "Automatická lustrace parcely na ČÚZK, čtení faktur subdodavatelů staveb a investiční cash-flow model.",
      metric: "Spočítáme ušetřený čas akvizičních analytiků a eliminaci prodlení v bankovním čerpání.",
      takeaway: "Architektura jednotného systému pro stavby, nájemní smlouvy a reporting pro investory.",
    },
    general: {
      demo: "Privátní RAG asistent nad interními smlouvami/PDF a orchestrace manuálních tabulkových procesů.",
      metric: "Zmapujeme 1 vaše největší administrativní úzké hrdlo a přesnou finanční úsporu týmu.",
      takeaway: "Přesná specifikace pilotu, způsob ochrany dat (on-premise / privátní cloud) a možnosti servisní smlouvy (SLA).",
    },
  },
  en: {
    mfg: {
      demo: "CAD/PDF drawing OCR, automated material cost calculation, and 1-click quotation PDF generation.",
      metric: "Measure technologist hours spent per quote and demonstrate time reduction from 3 days to 20 minutes.",
      takeaway: "Architecture roadmap: seamless integration with your existing enterprise ERP and pilot milestones.",
    },
    hospitality: {
      demo: "24/7 multilingual guest concierge on WhatsApp, paper delivery note OCR to POS, and direct booking engine.",
      metric: "Quantify commission savings bypassing OTAs and staff hours saved across reception and F&B operations.",
      takeaway: "PMS integration blueprint for your existing property system with zero disruption to daily guest experiences.",
    },
    ecommerce: {
      demo: "Self-service returns portal, 1.2s Zebra ZPL shipping label printing, and 24/7 AI tracking & customer copilot.",
      metric: "Measure error rate reduction in returns and warehouse walking distance saved during order fulfillment.",
      takeaway: "Direct API integration plan with your e-commerce store, WMS, and ERP, plus a modelled payback calculation.",
    },
    realestate: {
      demo: "Automated Land Registry (CUZK) parcel due diligence, subcontractor invoice OCR, and cash-flow forecast.",
      metric: "Calculate hours saved by acquisition analysts and risk reduction in milestone-based bank drawdowns.",
      takeaway: "Unified operating architecture covering development, lease agreements, and investor reporting.",
    },
    general: {
      demo: "Private on-premise RAG assistant over company contracts/PDFs and automated multi-system workflow pipelines.",
      metric: "Identify and quantify your primary administrative bottleneck with a clear team cost-reduction model.",
      takeaway: "Concrete pilot scope, the data-protection setup (on-prem / enterprise cloud), and optional support agreement (SLA) terms.",
    },
  },
};

export default function AuditCta({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const isCs = lang === "cs";
  const sectors = SECTOR_CONFIGS[lang];
  const sectorKeys: SectorKey[] = ["mfg", "hospitality", "ecommerce", "realestate", "general"];

  const [activeSector, setActiveSector] = useState<SectorKey>("mfg");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    sectors.mfg.needs[0],
    sectors.mfg.needs[1],
  ]);
  const [selectedSize, setSelectedSize] = useState<string>(sectors.mfg.sizes[1]);
  const [selectedWhen, setSelectedWhen] = useState<string>(WHEN_OPTIONS[lang][0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  // Phones walk through the form in steps (see .aqx-form[data-current] in globals.css); wider screens show it whole.
  const [step, setStep] = useState(1);
  const [sideOpen, setSideOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const goToStep = (next: number) => {
    setStep(next);
    setErrorMsg("");
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ block: "start" }));
  };

  const currentCfg = sectors[activeSector];
  const sizeIdx = currentCfg.sizes.indexOf(selectedSize);
  const selectedIndices = selectedNeeds
    .map((need) => currentCfg.needs.indexOf(need))
    .filter((idx) => idx >= 0);

  const roiForecast = computeForecast(
    activeSector,
    selectedIndices,
    sizeIdx >= 0 ? sizeIdx : 1,
    isCs
  );
  const auditFocus = SECTOR_AUDIT_FOCUS[lang][activeSector];

  const handleSectorChange = (sKey: SectorKey) => {
    setActiveSector(sKey);
    const cfg = sectors[sKey];
    setSelectedNeeds([cfg.needs[0], cfg.needs[1]]);
    setSelectedSize(cfg.sizes[1] || cfg.sizes[0]);
    setErrorMsg("");
    setStep(1);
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
      setStep(!selectedNeeds.length ? 1 : !selectedSize || !selectedWhen ? 2 : 3);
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
        padding: "clamp(30px,4vw,48px) clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        scrollMarginTop: 80,
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: 840, marginBottom: 18 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11.5,
            color: accent,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
          {isCs ? "ONLINE AUDIT · 60 MINUT" : "60-MINUTE TECHNICAL AUDIT"}
        </div>
        <h2
          style={{
            fontFamily: "'Geist', -apple-system, sans-serif",
            fontSize: "clamp(22px,2.6vw,30px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            margin: "0 0 10px",
            lineHeight: 1.25,
            color: "#fafafa",
          }}
        >
          {isCs ? "Ukážeme vám to nad vaším provozem." : "See it modeled around your operations."}
        </h2>
        <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.55, margin: 0, maxWidth: 680 }}>
          {isCs
            ? "Tři klepnutí a kontakt, hned potom si vyberete termín 60minutového auditu. Připravíme ho přesně na to, co řešíte vy."
            : "Answer three quick questions, leave your contact, and pick a calendar slot. We tailor the 60-minute audit strictly to your workflows."}
        </p>
      </div>

      {/* Sector Pill Switcher (STRV / Attio style) */}
      <div style={{ marginBottom: 18 }}>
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
        <div className="aqx-sectors" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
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
                  borderRadius: 9999,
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
            <form ref={formRef} className="aqx-form" data-current={step} onSubmit={handleSubmit} noValidate>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className="aqx-time">{isCs ? "Zabere asi 30 vteřin" : "Takes about 30 seconds"}</span>
                <span className="aqx-progress">{isCs ? `Krok ${step} ze 3` : `Step ${step} of 3`}</span>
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
              <fieldset className="aqx-q" data-step="1">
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
              <fieldset className="aqx-q" data-step="2">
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
              <fieldset className="aqx-q" data-step="2">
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
              <div className="aqx-grid" data-step="3">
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
                style={{ display: "none", position: "absolute", left: -9999, width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
              />

              {/* Dynamic Real-time Predictive ROI Calculation Card */}
              <div
                data-step="3"
                style={{
                  margin: "18px 0 10px",
                  border: "1px solid rgba(52, 211, 153, 0.3)",
                  borderRadius: 14,
                  background: "linear-gradient(180deg, rgba(52, 211, 153, 0.08) 0%, rgba(10, 14, 12, 0.75) 100%)",
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 13,
                  boxShadow: "0 0 32px rgba(52, 211, 153, 0.08)",
                }}
              >
                {/* Header row: Live indicator + Focus Highlight */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 10px #34d399" }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                      {isCs ? "Dynamická kalkulace návratnosti pro váš provoz" : "Live Predictive ROI Calculation"}
                    </span>
                  </div>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", textTransform: "uppercase", letterSpacing: ".04em" }}>
                    {isCs ? "Přepočet v reálném čase" : "Real-time interactive forecast"}
                  </span>
                </div>

                {/* Focus highlight line */}
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.45 }}>
                  <strong style={{ color: "#ffffff", fontWeight: 600 }}>{isCs ? "Klíčový dopad:" : "Primary impact:"}</strong>{" "}
                  {roiForecast.highlight}
                </div>

                {/* 3 Metric Cards Grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                    gap: 12,
                    padding: "12px 0",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {/* Metric 1: Capacity Hours */}
                  <div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>
                      {isCs ? "Úspora kapacity" : "Capacity Saved"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#34d399", letterSpacing: "-.02em" }}>
                      ~{roiForecast.hoursText}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#71717a", marginTop: 2 }}>
                      {isCs ? "kapacita klíčových lidí" : "specialist hours unlocked"}
                    </div>
                  </div>

                  {/* Metric 2: Financial EBITDA impact */}
                  <div style={{ borderLeft: "1px solid rgba(255,255,255,0.08)", paddingLeft: 12 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>
                      {isCs ? "Finanční přínos" : "Financial Impact"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#ffffff", letterSpacing: "-.02em" }}>
                      {roiForecast.monthlyFinancialText}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#34d399", marginTop: 2 }}>
                      {roiForecast.annualFinancialText}
                    </div>
                  </div>

                  {/* Metric 3: Payback period */}
                  <div style={{ borderLeft: "1px solid rgba(255,255,255,0.08)", paddingLeft: 12 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>
                      {isCs ? "Modelová návratnost" : "Modelled Payback"}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#38bdf8", letterSpacing: "-.02em" }}>
                      {roiForecast.paybackText}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#71717a", marginTop: 2 }}>
                      {isCs ? "ceny pilotu, ne garance" : "of pilot cost, not guaranteed"}
                    </div>
                  </div>
                </div>

                {/* Itemized breakdown chips */}
                {roiForecast.breakdowns.length > 0 && (
                  <div className="aqx-roi-chips" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase", marginRight: 4 }}>
                      {isCs ? "Položkový rozklad:" : "Breakdown:"}
                    </span>
                    {roiForecast.breakdowns.map((b, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 11,
                          color: "#d4d4d8",
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          padding: "2px 8px",
                          borderRadius: 6,
                        }}
                      >
                        +{b.hours} h/měs · {b.label}
                      </span>
                    ))}
                  </div>
                )}

                {/* Methodology footnote */}
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#71717a", lineHeight: 1.4 }}>
                  {isCs
                    ? "* Modelový odhad, přesné číslo spočítáme na auditu."
                    : "* Model estimate; exact figures are calculated during the audit."}
                </div>
              </div>

              <div className="aqx-stepnav">
                {step > 1 && (
                  <button type="button" className="aqx-stepback" onClick={() => goToStep(step - 1)}>
                    {isCs ? "← Zpět" : "← Back"}
                  </button>
                )}
                {step < 3 && (
                  <button
                    type="button"
                    className="aqx-btn"
                    onClick={() => {
                      if (step === 1 && !selectedNeeds.length) {
                        setErrorMsg(isCs ? "Vyberte prosím alespoň jednu možnost." : "Please select at least one option.");
                        return;
                      }
                      goToStep(step + 1);
                    }}
                  >
                    {isCs ? "Pokračovat →" : "Continue →"}
                  </button>
                )}
              </div>
              {step < 3 && errorMsg && <p className="aqx-err aqx-err-step" role="alert">{errorMsg}</p>}

              <div className="aqx-foot" data-step="3">
                <button className="aqx-btn" type="submit" disabled={submitting}>
                  {submitting
                    ? isCs
                      ? "Odesílám…"
                      : "Submitting…"
                    : isCs
                      ? "Rezervovat 60min technický audit →"
                      : "Book 60-Min Technical Audit →"}
                </button>
                {errorMsg && <p className="aqx-err" role="alert">{errorMsg}</p>}
              </div>

              <p className="aqx-guarantee" data-step="3">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "-2px", marginRight: 6 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {isCs
                  ? "60 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik."
                  : "60 minutes, non-binding · We will review 1 of your specific processes and tell you upfront whether and for how much it makes sense to automate."}
              </p>
              <p className="aqx-note" data-step="3">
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
                  ? `Hovor trvá 60 minut a připravíme ho na to, co jste vybrali. Potvrzení vám přijde na ${email}.`
                  : `The consultation takes 60 minutes and is strictly tailored to your selection. Confirmation has been sent to ${email}.`}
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

        {/* Dynamic Sector Side Card */}
        <button
          type="button"
          className="side-card-toggle"
          aria-expanded={sideOpen}
          onClick={() => setSideOpen((open) => !open)}
        >
          <span>{isCs ? "Co na auditu probereme" : "What the audit covers"}</span>
          <span aria-hidden="true">{sideOpen ? "−" : "+"}</span>
        </button>
        <aside className={sideOpen ? "side-card is-open" : "side-card"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
            <span className="eyebrow" style={{ margin: 0 }}>
              {isCs ? "NA 60MIN AUDITU" : "ON THE 60-MIN AUDIT"}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10,
                color: "#34d399",
                background: "rgba(52,211,153,.1)",
                border: "1px solid rgba(52,211,153,.25)",
                padding: "2px 7px",
                borderRadius: 4,
              }}
            >
              {currentCfg.label}
            </span>
          </div>

          <span>
            <b>{isCs ? "1. Živá ukázka řešení" : "1. Live Interactive Walkthrough"}</b>
            <br />
            {auditFocus.demo}
          </span>

          <span>
            <b>{isCs ? "2. Audit vašich dat & ROI" : "2. Real ROI Quantification"}</b>
            <br />
            {auditFocus.metric}
          </span>

          <span>
            <b>{isCs ? "3. Konkrétní doporučení" : "3. Actionable Roadmap"}</b>
            <br />
            {auditFocus.takeaway}
          </span>

          <span
            style={{
              marginTop: 6,
              paddingTop: 10,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              color: "#71717a",
              fontSize: 12.5,
              lineHeight: 1.45,
            }}
          >
            {isCs
              ? "Mluvíte přímo s inženýrem, který řešení staví — žádný obchodní nátlak."
              : "You talk directly with the engineer who designs and builds the system — zero sales pressure."}
          </span>
        </aside>
      </div>
    </section>
  );
}
