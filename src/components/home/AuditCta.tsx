"use client";

import { useEffect, useState, useRef } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import { attributionNote, captureUtm, onCalendlyBooked, postToApi, trackEvent } from "@/lib/auditFunnel";

const accent = "#34d399";

type SectorKey = "mfg" | "hospitality" | "ecommerce" | "realestate" | "marketing" | "general";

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
      label: "Hotelnictví & Gastro",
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
    marketing: {
      key: "marketing",
      label: "Reklama v AI vyhledávačích",
      badge: "REKLAMA PRO AI VYHLEDÁVAČE · GEO (PERPLEXITY & CHATGPT) · PŘIPRAVUJEME",
      dbSector: "ai_search_advertising",
      needQuestion: "Co chcete v AI vyhledávání řešit?",
      needs: [
        "Optimalizace doporučení značky v odpovědích AI (GEO)",
        "Sponzorované a placené formáty v AI vyhledávačích",
        "Příprava strukturovaných dat a webu pro AI indexaci",
        "Monitoring citací značky a produktů v LLM modelech",
      ],
      sizeQuestion: "V jaké fázi se v AI vyhledávání nacházíte?",
      sizes: ["Zatím se orientujeme", "Chceme pilotní test", "Hledáme strategického partnera"],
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
    marketing: {
      key: "marketing",
      label: "AI Search Advertising",
      badge: "AI SEARCH ADVERTISING · GENERATIVE ENGINE OPTIMIZATION (GEO) · IN PREPARATION",
      dbSector: "ai_search_advertising",
      needQuestion: "What is your primary goal in AI search?",
      needs: [
        "Brand recommendation optimization in AI responses (GEO)",
        "Sponsored and paid placements across AI search engines",
        "Structured data and schema infrastructure for AI indexing",
        "Monitoring brand and product citations across LLM models",
      ],
      sizeQuestion: "What is your current stage with AI search?",
      sizes: ["Exploring options", "Ready for a pilot test", "Looking for a strategic partner"],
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
  needs: NeedMetric[];
}

const SECTOR_METRICS: Record<SectorKey, SectorMetricConfig> = {
  mfg: {
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Příprava nabídek", en: "RFQ Quoting" },
        focusHighlight: {
          cs: "Návrh kalkulace běžného dílu ke kontrole technologem do 20 minut",
          en: "Cost draft of a typical part ready for engineer review in 20 minutes",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Čtení výkresů & CAD", en: "CAD/BOM OCR" },
        focusHighlight: {
          cs: "Kusovník z výkresu v PDF nebo DWG bez ručního přepisování",
          en: "Automated BOM extraction from PDF & DWG drawings",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Kalkulace z historie", en: "Historical costing" },
        focusHighlight: {
          cs: "Rychlé dohledání podobných dílů a jejich marží",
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
    needs: [
      {
        baseHours: 16,
        shortLabel: { cs: "Přímé rezervace", en: "Direct bookings" },
        focusHighlight: {
          cs: "Více přímých rezervací přes vlastní web",
          en: "More direct bookings through your own website",
        },
      },
      {
        baseHours: 22,
        shortLabel: { cs: "Odpovědi hostům", en: "Guest replies" },
        focusHighlight: {
          cs: "Návrhy odpovědí hostům v 5 jazycích (CS, EN, DE, PL, IT) do 3 s",
          en: "Guest reply drafts in 5 languages (EN, CS, DE, PL, IT) in under 3 s",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "OCR dodáků & sklad", en: "Delivery OCR" },
        focusHighlight: {
          cs: "Příjemka z papírového dodáku během několika sekund",
          en: "Stock receipt from a delivery note photo within seconds",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "Manažerský reporting", en: "Daily reporting" },
        focusHighlight: {
          cs: "Denní přehled tržeb pro vedení bez ručního skládání",
          en: "Automated daily night-audit and manager revenue dashboard",
        },
      },
    ],
  },
  ecommerce: {
    needs: [
      {
        baseHours: 20,
        shortLabel: { cs: "Vratky & reklamace", en: "Returns portal" },
        focusHighlight: {
          cs: "Samoobslužné nahlášení vratky s kontrolou personálu",
          en: "Self-service returns portal with human-in-the-loop review",
        },
      },
      {
        baseHours: 24,
        shortLabel: { cs: "Zákaznická podpora", en: "Customer care" },
        focusHighlight: {
          cs: "Návrhy odpovědí na stav zásilky a dostupnost zboží",
          en: "Reply drafts on order status and stock availability",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Predikce zásob", en: "Stock forecast" },
        focusHighlight: {
          cs: "Podklady pro nákup a přehled ležáků na skladě",
          en: "Purchasing input and an overview of slow-moving stock",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "ERP & e-shop synchro", en: "ERP integration" },
        focusHighlight: {
          cs: "Tisk štítků a synchronizace e-shopu se skladem a ERP",
          en: "Label printing and store, warehouse and ERP sync",
        },
      },
    ],
  },
  realestate: {
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Lustrace & akvizice", en: "Deal analysis" },
        focusHighlight: {
          cs: "První přehled o parcele z katastru a ISIR během několika minut",
          en: "First plot overview from the land registry and ISIR in minutes",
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
          cs: "Přehled čerpání úvěru a cash-flow projektu",
          en: "Loan drawdown schedule and real-time project cash-flow",
        },
      },
    ],
  },
  marketing: {
    needs: [
      {
        baseHours: 16,
        shortLabel: { cs: "GEO Optimalizace", en: "GEO Optimization" },
        focusHighlight: {
          cs: "Optimalizace obsahu a autority pro doporučování v ChatGPT Search a Perplexity",
          en: "Content and entity optimization for citations in ChatGPT Search and Perplexity",
        },
      },
      {
        baseHours: 18,
        shortLabel: { cs: "AI Reklama", en: "AI Ads" },
        focusHighlight: {
          cs: "Strategie a správa placených formátů v AI vyhledávačích",
          en: "Campaign architecture for sponsored placements inside AI search engines",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Strukturovaná data", en: "Structured Data" },
        focusHighlight: {
          cs: "Nasazení sémantických schémat a entitních grafů pro přesné čtení AI crawlery",
          en: "Deploying semantic schemas and entity graphs for deterministic AI crawler parsing",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "Monitoring citací", en: "LLM Monitoring" },
        focusHighlight: {
          cs: "Průběžné sledování, jak modely odpovídají na dotazy k vašemu oboru",
          en: "Continuous tracking of how LLM models answer buyer queries in your sector",
        },
      },
    ],
  },
  general: {
    needs: [
      {
        baseHours: 18,
        shortLabel: { cs: "Automatizace rutiny", en: "Workflow automation" },
        focusHighlight: {
          cs: "Méně ručního přepisování a tabulek",
          en: "Less manual data entry and fewer spreadsheets",
        },
      },
      {
        baseHours: 20,
        shortLabel: { cs: "AI firemní asistent", en: "Private RAG" },
        focusHighlight: {
          cs: "Vyhledávání nad interními smlouvami v privátním prostředí",
          en: "Private on-premise RAG assistant over company contracts",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Integrace systémů", en: "API integration" },
        focusHighlight: {
          cs: "Automatický přenos dat mezi vašimi systémy",
          en: "Enterprise API orchestration and automated data pipelines",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Zakázkový software", en: "Bespoke software" },
        focusHighlight: {
          cs: "Software na míru, doporučené SLA a 100% vlastnictví kódu po zaplacení milníků",
          en: "Custom-tailored software, recommended SLA, and 100% code ownership on milestone payment",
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

  const primaryIdx = selectedIndices[0];
  const primaryItem = cfg.needs[primaryIdx] || cfg.needs[0];
  const highlight = isCs ? primaryItem.focusHighlight.cs : primaryItem.focusHighlight.en;

  const hoursText = isCs ? `${minHours}–${maxHours} h / měs` : `${minHours}–${maxHours} hrs / mo`;

  return {
    hasSelection: true,
    hoursText,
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
      demo: "Čtení výkresů (PDF/DWG), návrh kalkulace materiálu a nabídka v PDF ke kontrole.",
      metric: "Probereme, kolik času dnes technologům zabere 1 nabídka a kolik z toho se dá ušetřit.",
      takeaway: "Doporučení architektury: napojení na vaše stávající podnikové ERP a pilotní harmonogram.",
    },
    hospitality: {
      demo: "Návrhy odpovědí hostům v jejich jazyce ke schválení recepcí a čtení papírových dodáků do pokladny.",
      metric: "Spočítáme čas recepce i restaurace strávený rutinní administrativou.",
      takeaway: "Návrh integrace na váš stávající PMS bez zásahu do každodenního provozu hostů.",
    },
    ecommerce: {
      demo: "Samoobslužný portál vratek, tisk štítků a návrhy odpovědí na stav objednávek.",
      metric: "Probereme, kde ve vratkách a expedici nejvíc ztrácíte čas a kde vznikají chyby.",
      takeaway: "Konkrétní plán propojení s vaším e-shopem, skladem a ERP a orientační odhad úspory času.",
    },
    realestate: {
      demo: "První přehled o parcele z ČÚZK, čtení faktur subdodavatelů a model cash-flow.",
      metric: "Spočítáme čas, který akviziční tým stráví dohledáváním podkladů.",
      takeaway: "Architektura jednotného systému pro stavby, nájemní smlouvy a reporting pro investory.",
    },
    marketing: {
      demo: "Ukázka, jak AI vyhledávače (Perplexity, ChatGPT, Gemini) dnes vnímají vaši značku a konkurenci.",
      metric: "Zanalyzujeme podíl citací vaší značky na klíčové nákupní a provozní dotazy.",
      takeaway: "Předběžná konzultace: ukážeme vám připravované GEO modely a možnosti včasného zapojení.",
    },
    general: {
      demo: "Privátní RAG asistent nad interními smlouvami/PDF a orchestrace manuálních tabulkových procesů.",
      metric: "Najdeme místo, kde administrativa zdržuje nejvíc, a odhadneme úsporu času.",
      takeaway: "Přesná specifikace pilotu, způsob ochrany dat (on-premise / privátní cloud) a doporučený model servisní podpory (SLA).",
    },
  },
  en: {
    mfg: {
      demo: "CAD/PDF drawing OCR, automated material cost calculation, and 1-click quotation PDF generation.",
      metric: "Review how long one quote takes your engineers today and how much of that can be saved.",
      takeaway: "Architecture roadmap: seamless integration with your existing enterprise ERP and pilot milestones.",
    },
    hospitality: {
      demo: "Guest reply drafts in their language for front-desk approval, and paper delivery note reading into POS.",
      metric: "Estimate staff hours spent on routine admin across reception and F&B.",
      takeaway: "PMS integration blueprint for your existing property system with zero disruption to daily guest experiences.",
    },
    ecommerce: {
      demo: "Self-service returns portal, label printing, and reply drafts on order status.",
      metric: "Review where returns and fulfillment lose the most time and where errors arise.",
      takeaway: "Direct API integration plan with your e-commerce store, WMS, and ERP, plus a rough time-saving estimate.",
    },
    realestate: {
      demo: "Automated Land Registry (CUZK) parcel due diligence, subcontractor invoice OCR, and cash-flow forecast.",
      metric: "Estimate the time your acquisition team spends gathering documents.",
      takeaway: "Unified operating architecture covering development, lease agreements, and investor reporting.",
    },
    marketing: {
      demo: "Walkthrough of how AI search engines (Perplexity, ChatGPT, Gemini) cite your brand and competitors today.",
      metric: "Audit your brand's citation share on high-intent buyer and commercial queries.",
      takeaway: "Early access consultation: preview our upcoming GEO frameworks and pilot onboarding roadmap.",
    },
    general: {
      demo: "Private on-premise RAG assistant over company contracts/PDFs and automated multi-system workflow pipelines.",
      metric: "Find where admin slows you down the most and estimate the time saved.",
      takeaway: "Concrete pilot scope, the data-protection setup (on-prem / enterprise cloud), and recommended support agreement (SLA) terms.",
    },
  },
};

/**
 * `compact` is the short ad-landing version (/pilot): contact first, then one tap for the
 * industry and an optional note. The full version qualifies the visitor before the contact.
 */
export default function AuditCta({ t, lang, compact = false }: { t: ReturnType<typeof getDictionary>; lang: Lang; compact?: boolean }) {
  const isCs = lang === "cs";
  const sectors = SECTOR_CONFIGS[lang];
  const sectorKeys: SectorKey[] = ["general", "marketing", "mfg", "hospitality", "ecommerce", "realestate"];
  const totalSteps = compact ? 2 : 3;

  const defaultSector: SectorKey = "general";
  const [activeSector, setActiveSector] = useState<SectorKey>(defaultSector);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    sectors[defaultSector].needs[0],
    sectors[defaultSector].needs[1],
  ]);
  const [selectedSize, setSelectedSize] = useState<string>(sectors[defaultSector].sizes[1]);
  const [selectedWhen, setSelectedWhen] = useState<string>(WHEN_OPTIONS[lang][0]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [note, setNote] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  // Phones walk through the form in steps (see .aqx-form[data-current] in globals.css); wider screens show it whole.
  const [step, setStep] = useState(1);
  const [sideOpen, setSideOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Restore contact profile from LocalStorage or URL parameters (Apple AutoFill / returning visitor)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlEmail = params.get("email") || "";
      const urlName = params.get("name") || "";
      const urlPhone = params.get("phone") || params.get("tel") || "";

      let stored: { name?: string; email?: string; phone?: string } = {};
      const saved = localStorage.getItem("aerisq_contact_profile");
      if (saved) {
        try {
          stored = JSON.parse(saved);
        } catch (_) { }
      }

      setName((prev) => prev || urlName || stored.name || "");
      setEmail((prev) => prev || urlEmail || stored.email || "");
      setPhone((prev) => prev || urlPhone || stored.phone || "");
    } catch (_) { }
  }, []);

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
    const trimmedPhone = phone.trim().replace(/[\s\-\(\)]/g, "");
    const okMail = /^\S+@\S+\.\S+$/.test(trimmedEmail);
    const okPhone = trimmedPhone.length >= 9;

    const missing: string[] = [];
    if (compact) {
      if (!trimmedName) missing.push(isCs ? "jméno" : "name");
      if (!okMail) missing.push(isCs ? "platný e-mail" : "valid email");
      if (!okPhone) missing.push(isCs ? "telefonní číslo" : "phone number");
    }
    if (!compact && !selectedNeeds.length) missing.push(isCs ? "co chcete řešit" : "primary need");
    if (!compact) {
      if (!selectedSize) missing.push(isCs ? "velikost provozu" : "operational scale");
      if (!selectedWhen) missing.push(isCs ? "kdy začít" : "timeline");
      if (!trimmedName) missing.push(isCs ? "jméno" : "name");
      if (!okMail) missing.push(isCs ? "platný e-mail" : "valid email");
      if (!okPhone) missing.push(isCs ? "telefonní číslo" : "phone number");
    }

    if (missing.length) {
      setStep(compact ? 1 : !selectedNeeds.length ? 1 : !selectedSize || !selectedWhen ? 2 : 3);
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
    const isLater = !compact && selectedWhen === (isCs ? "Zatím se rozhlížím" : "Just exploring for now");
    const details = (compact
      ? ["Formulář: /pilot (krátký)", `Sektor: ${currentCfg.label}`, note.trim() && `Brzdí: ${note.trim()}`, attributionNote(utm)]
      : [
        `Sektor: ${currentCfg.label}`,
        `Řeší: ${selectedNeeds.join(", ")}`,
        `Velikost: ${selectedSize}`,
        `Začátek: ${selectedWhen}`,
        attributionNote(utm),
      ]
    ).filter(Boolean).join(" | ");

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

      trackEvent("audit_lead_submitted", compact
        ? { sector: activeSector, form: "pilot_short" }
        : { sector: activeSector, needs: selectedNeeds.join(", "), size: selectedSize });

      try {
        localStorage.setItem(
          "aerisq_contact_profile",
          JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            phone: phone.trim(),
            company: "",
          })
        );
      } catch (_) { }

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

  useEffect(() => {
    if (!submitted) return;
    return onCalendlyBooked(() => trackEvent("consultation_booked", { sector: activeSector }));
  }, [submitted, activeSector]);

  const contactFields = (stepNo: number) => (
    <div className="aqx-grid" data-step={String(stepNo)}>
      <label className="aqx-f" htmlFor="aqx-name">
        <span>{isCs ? "Jméno" : "Full Name"}</span>
        <input
          id="aqx-name"
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          spellCheck={false}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrorMsg("");
          }}
          placeholder={isCs ? "Jan Novák" : "John Doe"}
        />
      </label>
      <label className="aqx-f" htmlFor="aqx-email">
        <span>{isCs ? "Pracovní e-mail" : "Work Email"}</span>
        <input
          id="aqx-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrorMsg("");
          }}
          placeholder={isCs ? "jan@firma.cz" : "john@company.com"}
        />
      </label>
      <label className="aqx-f" htmlFor="aqx-phone">
        <span>
          {isCs ? "Telefonní číslo " : "Phone number "}
          <small style={{ color: accent, fontWeight: 700 }}>*</small>
        </span>
        <input
          id="aqx-phone"
          name="tel"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setErrorMsg("");
          }}
          placeholder={isCs ? "+420 777 000 000" : "+1 555 0100"}
        />
      </label>
    </div>
  );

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
        padding: "clamp(48px,6vw,76px) clamp(20px,4vw,48px)",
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
          {isCs ? "ONLINE KONZULTACE · 30 MINUT" : "ONLINE CONSULTATION · 30 MINUTES"}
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
          {compact
            ? isCs ? "Kam vám máme zavolat?" : "Where should we reach you?"
            : isCs ? "Ukážeme vám to nad vaším provozem." : "See it modeled around your operations."}
        </h2>
        <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.55, margin: 0, maxWidth: 680 }}>
          {compact
            ? isCs
              ? "Nechte kontakt a jedním klepnutím vyberte obor. Hned potom si zvolíte termín 30minutové konzultace."
              : "Leave your contact and pick your industry in one tap. Right after, you choose a slot for the 30-minute consultation."
            : isCs
              ? "Tři klepnutí a kontakt, hned potom si vyberete termín 30minutové konzultace. Připravíme ji přesně na to, co řešíte vy."
              : "Answer three quick questions, leave your contact, and pick a calendar slot. We tailor the 30-minute consultation to your workflows."}
        </p>
      </div>

      {/* Sector Pill Switcher (STRV / Attio style) */}
      {!compact && (
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: "#8e8e98",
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
              const isMarketing = sKey === "marketing";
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
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                  }}
                >
                  <span>{sectors[sKey].label}</span>
                  {isMarketing && (
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 10,
                        fontWeight: 700,
                        color: "#a1a1aa",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: 4,
                        padding: "1px 5px",
                        letterSpacing: ".04em",
                        textTransform: "uppercase",
                      }}
                    >
                      {isCs ? "připravujeme" : "soon"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="form-side">
        {/* Exact Case Study Form (.aqx) */}
        <div className="aqx" data-sector={currentCfg.dbSector} data-later={isCs ? "Zatím se rozhlížím" : "Just exploring for now"}>
          {!submitted ? (
            <form ref={formRef} className="aqx-form" data-current={step} onSubmit={handleSubmit} autoComplete="on" noValidate>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className="aqx-time">
                  {compact ? (isCs ? "Zabere asi 20 vteřin" : "Takes about 20 seconds") : isCs ? "Zabere asi 30 vteřin" : "Takes about 30 seconds"}
                </span>
                <span className="aqx-progress">{isCs ? `Krok ${step} ze ${totalSteps}` : `Step ${step} of ${totalSteps}`}</span>
                {!compact && (
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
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
                )}
              </div>

              {compact && contactFields(1)}

              {compact && (
                <>
                  <fieldset className="aqx-q" data-step="2">
                    <legend>{isCs ? "Z jakého jste oboru?" : "What is your industry?"}</legend>
                    <div className="aqx-opts">
                      {sectorKeys.map((sKey) => (
                        <label key={sKey} className={`aqx-opt ${activeSector === sKey ? "active" : ""}`}>
                          <input type="radio" name="sector" value={sKey} checked={activeSector === sKey} onChange={() => setActiveSector(sKey)} />
                          <span>
                            {sectors[sKey].label}
                            {sKey === "marketing" ? (isCs ? " · připravujeme" : " · soon") : ""}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="aqx-f" htmlFor="aqx-note" data-step="2">
                    <span>
                      {isCs ? "Co vás nejvíc brzdí? " : "What slows you down the most? "}
                      <small>({isCs ? "nepovinné" : "optional"})</small>
                    </span>
                    <input
                      id="aqx-note"
                      name="note"
                      autoComplete="off"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={isCs ? "Např. ruční přepis faktur do ERP" : "E.g. retyping invoices into the ERP"}
                    />
                  </label>
                </>
              )}

              {!compact && (
                <>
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

                  {/* Apple & Mobile AutoFill Helper Badge */}
                  <div
                    data-step="3"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "5px 10px",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderRadius: 6,
                      fontSize: 11,
                      color: "#a1a1aa",
                      fontFamily: "'Geist Mono', monospace",
                      marginBottom: 10,
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.79 1.06-1.88.94-2.99-.97.04-2.12.65-2.8 1.44-.59.68-1.11 1.77-.97 2.85 1.07.08 2.19-.55 2.83-1.3" />
                    </svg>
                    <span>{isCs ? "Podpora Apple & Android 1-klik AutoFill" : "Apple & Android 1-Tap AutoFill supported"}</span>
                  </div>

                  {contactFields(3)}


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
                          {isCs ? "Orientační odhad úspory času" : "Rough time-saving estimate"}
                        </span>
                      </div>
                    </div>

                    {/* Focus highlight line */}
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.45 }}>
                      <strong style={{ color: "#ffffff", fontWeight: 600 }}>{isCs ? "Na co se zaměřit:" : "Focus:"}</strong>{" "}
                      {roiForecast.highlight}
                    </div>

                    {/* 3 Metric Cards Grid */}
                    <div
                      className="roi-metrics-grid"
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
                        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>
                          {isCs ? "Možná úspora času" : "Possible time saved"}
                        </div>
                        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 17, fontWeight: 800, color: "#34d399", letterSpacing: "-.02em" }}>
                          ~{roiForecast.hoursText}
                        </div>
                        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#8e8e98", marginTop: 2 }}>
                          {isCs ? "podle vašich odpovědí" : "based on your answers"}
                        </div>
                      </div>
                    </div>

                    {/* Itemized breakdown chips */}
                    {roiForecast.breakdowns.length > 0 && (
                      <div className="aqx-roi-chips" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98", textTransform: "uppercase", marginRight: 4 }}>
                          {isCs ? "Rozklad:" : "Breakdown:"}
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
                            +{b.hours} {isCs ? "h/měs" : "hrs/mo"} · {b.label}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Methodology footnote */}
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#8e8e98", lineHeight: 1.4 }}>
                      {isCs
                        ? "* Orientační model, ne závazek ani změřený výsledek. Skutečnou úsporu změříme na vašich datech."
                        : "* Rough model, not a commitment or a measured result. Actual savings are measured on your data."}
                    </div>
                  </div>

                </>
              )}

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

              <div className="aqx-stepnav">
                {step > 1 && (
                  <button type="button" className="aqx-stepback" onClick={() => goToStep(step - 1)}>
                    {isCs ? "← Zpět" : "← Back"}
                  </button>
                )}
                {step < totalSteps && (
                  <button
                    type="button"
                    className="aqx-btn"
                    onClick={() => {
                      const trimmedP = phone.trim().replace(/[\s\-\(\)]/g, "");
                      if (compact && step === 1 && (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()) || trimmedP.length < 9)) {
                        setErrorMsg(isCs ? "Doplňte prosím jméno, platný e-mail a telefonní číslo." : "Please enter your name, a valid email, and phone number.");
                        return;
                      }
                      if (!compact && step === 1 && !selectedNeeds.length) {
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
              {step < totalSteps && errorMsg && <p className="aqx-err aqx-err-step" role="alert">{errorMsg}</p>}

              <div className="aqx-foot" data-step={String(totalSteps)}>
                <button className="aqx-btn cta-glow" type="submit" disabled={submitting}>
                  {submitting
                    ? isCs
                      ? "Odesílám…"
                      : "Submitting…"
                    : isCs
                      ? "Domluvit 30 minut →"
                      : "Book 30 minutes →"}
                </button>
                {errorMsg && <p className="aqx-err" role="alert">{errorMsg}</p>}
              </div>

              <p className="aqx-guarantee" data-step={String(totalSteps)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "-2px", marginRight: 6 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {isCs
                  ? "30 minut, nezávazně · Podíváme se na 1 váš konkrétní proces a řekneme na rovinu, zda má smysl ho automatizovat a za kolik."
                  : "30 minutes, non-binding · We will review 1 of your specific processes and tell you upfront whether and for how much it makes sense to automate."}
              </p>
              <p className="aqx-note" data-step={String(totalSteps)}>
                {isCs ? (
                  <>
                    Odesláním souhlasíte se zpracováním údajů kvůli domluvě konzultace.{" "}
                    <Link href="/privacy">Zásady ochrany soukromí</Link>
                  </>
                ) : (
                  <>
                    By submitting, you agree to data processing for scheduling the consultation.{" "}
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
                  {isCs ? "KONTAKT ULOŽEN" : "CONTACT SAVED"}
                </span>
              </div>
              <h3>
                {isCs
                  ? `Díky, ${firstName}. Vyberte si termín.`
                  : `Thank you, ${firstName}. Select your calendar slot.`}
              </h3>
              <p>
                {isCs
                  ? `Hovor trvá 30 minut a připravíme ho na to, co jste vybrali. Potvrzení vám přijde na ${email}.`
                  : `The consultation takes 30 minutes and is strictly tailored to your selection. Confirmation has been sent to ${email}.`}
              </p>

              {roiForecast.hasSelection && (
                <div
                  style={{
                    margin: "16px 0 20px",
                    padding: "14px 18px",
                    background: "rgba(52, 211, 153, 0.08)",
                    border: "1px solid rgba(52, 211, 153, 0.25)",
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 12,
                  }}
                >
                  <div style={{ maxWidth: 360 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}>
                      {isCs ? "VÁŠ SPOČÍTANÝ POTENCIÁL ÚSPORY" : "YOUR CALCULATED TIME SAVINGS"}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#fafafa", fontWeight: 600, marginTop: 2 }}>
                      {currentCfg.label} · {selectedSize}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", marginTop: 2 }}>
                      {roiForecast.highlight}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 20, color: accent, fontWeight: 800, letterSpacing: "-.02em" }}>
                      {roiForecast.hoursText}
                    </div>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#8e8e98" }}>
                      {isCs ? "odhadovaná měsíční úspora" : "estimated monthly savings"}
                    </div>
                  </div>
                </div>
              )}

              <iframe
                className="aqx-cal"
                title={isCs ? "Výběr termínu hovoru" : "Select call time"}
                src={calUrl}
                loading="lazy"
              />

              <div style={{ marginTop: 12, textAlign: "center" }}>
                <a
                  href={calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: accent,
                    textDecoration: "underline",
                  }}
                >
                  {isCs
                    ? "Nezobrazuje se kalendář? Otevřít výběr termínu na nové záložce ↗"
                    : "Calendar not loading? Open slot picker in a new tab ↗"}
                </a>
              </div>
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
          <span>{isCs ? "Co na konzultaci probereme" : "What the consultation covers"}</span>
          <span aria-hidden="true">{sideOpen ? "−" : "+"}</span>
        </button>
        <aside className={sideOpen ? "side-card is-open" : "side-card"}>
          {compact || activeSector === "general" ? (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span className="eyebrow" style={{ margin: 0 }}>
                  {isCs ? "PRŮBĚH 30MIN HOVORU" : "30-MIN CALL AGENDA"}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#34d399",
                    background: "rgba(52,211,153,.1)",
                    border: "1px solid rgba(52,211,153,.25)",
                    padding: "2px 7px",
                    borderRadius: 4,
                  }}
                >
                  {isCs ? "PŘÍMO SE ZAKLADATELEM" : "WITH FOUNDER & LEAD ENGINEER"}
                </span>
              </div>

              <span>
                <b>{isCs ? "1. Analýza vašeho úzkého hrdla (10 min)" : "1. Bottleneck deep-dive (10 min)"}</b>
                <br />
                {isCs
                  ? "Projdeme 1 konkrétní proces, kde vaši lidé pálí nejvíc času — ruční přepisování dat, kalkulace nabídek, e-maily, faktury nebo rutinní zákaznická komunikace."
                  : "We map the exact process draining your team's time — manual retyping, quote calculation, emails, invoices, or routine customer support."}
              </span>

              <span>
                <b>{isCs ? "2. Technické napojení na vaše ERP (10 min)" : "2. ERP & data feasibility (10 min)"}</b>
                <br />
                {isCs
                  ? "Ukážeme, jak asistivní AI bezpečně napojit na vaše stávající systémy a data bez jejich výměny či nákladné migrace."
                  : "We verify how assistive AI connects to your current systems and data without software replacements or complex migrations."}
              </span>

              <span>
                <b>{isCs ? "3. Návrh 14denního pilotu na míru (10 min)" : "3. 14-day pilot proposal (10 min)"}</b>
                <br />
                {isCs
                  ? "Řekneme na rovinu, zda má pilot za 25 000 Kč u vašeho procesu smysl, jakou úsporu reálně přinese a jaké by byly kroky spuštění."
                  : "We evaluate whether the 25,000 CZK pilot makes sense, project measurable time savings, and outline exact launch milestones."}
              </span>
            </>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span className="eyebrow" style={{ margin: 0 }}>
                  {isCs ? "NA 30MIN KONZULTACI" : "ON THE 30-MIN CONSULTATION"}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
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
                <b>{isCs ? "2. Vaše data a možná úspora" : "2. Your data and possible savings"}</b>
                <br />
                {auditFocus.metric}
              </span>

              <span>
                <b>{isCs ? "3. Konkrétní doporučení" : "3. Actionable Roadmap"}</b>
                <br />
                {auditFocus.takeaway}
              </span>
            </>
          )}

          <span
            style={{
              marginTop: 6,
              paddingTop: 10,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              color: "#8e8e98",
              fontSize: 12.5,
              lineHeight: 1.45,
            }}
          >
            {isCs
              ? "Mluvíte přímo se zakladatelem a lead inženýrem Petrem, který řešení staví. Žádný juniorní obchodník."
              : "You talk directly with founder and lead engineer Petr, who builds the solution. No junior sales reps."}
          </span>
        </aside>
      </div>
    </section>
  );
}
