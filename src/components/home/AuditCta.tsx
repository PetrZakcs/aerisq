"use client";

import { useEffect, useState, useRef } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import { attributionNote, captureUtm, currentVariant, onCalendlyBooked, postToApi, trackEvent } from "@/lib/auditFunnel";

const accent = "#047857";

type SectorKey = "mfg" | "hospitality" | "ecommerce" | "realestate" | "brokers" | "surface" | "general";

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
      badge: "Hotelnictví & Resorty · 20min konzultace",
      dbSector: "hospitality_case_study",
      needQuestion: "Co chcete v hotelu vyřešit jako první?",
      needs: [
        "Rychlé odpovědi hostům v 5 jazycích",
        "Svatby a akce (hovory a e-maily v jedné kartě akce)",
        "Přehled půjčeného majetku a skladu",
        "Dodací listy z fotky a plán směn",
      ],
      sizeQuestion: "Jak velký je váš hotel či resort?",
      sizes: ["Do 15 pokojů", "15–35 pokojů", "35+ pokojů / řetězec"],
    },
    ecommerce: {
      key: "ecommerce",
      label: "E-commerce & Logistika",
      badge: "E-commerce & Sklady · 20min konzultace",
      dbSector: "ecommerce_case_study",
      needQuestion: "Co chcete na e-shopu vyřešit jako první?",
      needs: [
        "Samoobslužné vratky a dobropisy",
        "Popisy a fotky z ceníků dodavatelů",
        "Párování plateb a fakturace",
        "Expedice a štítky dopravců",
      ],
      sizeQuestion: "Měsíční objem objednávek?",
      sizes: ["Do 500 objednávek", "500–3 000 objednávek", "3 000+ objednávek"],
    },
    realestate: {
      key: "realestate",
      label: "Reality & Development",
      badge: "Reality & Development · 20min konzultace",
      dbSector: "developer_case_study",
      needQuestion: "Co chcete v developmentu vyřešit jako první?",
      needs: [
        "Prověrka pozemků před koupí do 2 min",
        "Stav stavby ve 3D z fotek z mobilu",
        "Akviziční list a semafor rizik",
        "Rozpočty, faktury a stavební deník",
      ],
      sizeQuestion: "Kolik projektů nebo obchodů vedete najednou?",
      sizes: ["1–2 projekty", "3–5 projektů", "6 a více"],
    },
    brokers: {
      key: "brokers",
      label: "Realitní kanceláře & makléři",
      badge: "Realitní kanceláře · 20min konzultace",
      // Same DB sector as developers so existing admin labels and filters keep working.
      dbSector: "developer_case_study",
      needQuestion: "Co chcete v realitní kanceláři vyřešit jako první?",
      needs: [
        "Výběr vhodných zájemců",
        "Prověrka listu vlastnictví před náběrem",
        "Odhad ceny ze skutečných prodejů",
        "Inzeráty, prohlídky a rezervace",
      ],
      sizeQuestion: "Kolik makléřů u vás pracuje?",
      sizes: ["1–3 makléři", "4–15 makléřů", "16+ makléřů"],
    },
    surface: {
      key: "surface",
      label: "Renovace povrchů & Terén",
      badge: "Renovace povrchů & Terén · 20min konzultace",
      dbSector: "surface_dispatch_case_study",
      needQuestion: "Co chcete v terénním provozu vyřešit jako první?",
      needs: [
        "Přesná 3D výměra střechy do 10 s",
        "Rychlé cenové nabídky bez výjezdu",
        "Plánování tras part a příjezdu techniky",
        "Automatické zálohy a faktury v Pohodě",
      ],
      sizeQuestion: "Kolik zakázek měsíčně realizujete?",
      sizes: ["Do 20 zakázek", "20–60 zakázek", "60+ zakázek"],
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
        "Propojení firemních systémů a účetnictví",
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
      badge: "Hotels & Resorts · 20-min consultation",
      dbSector: "hospitality_case_study",
      needQuestion: "What would you like to solve first?",
      needs: [
        "Fast guest replies in 5 languages",
        "Weddings & events (calls turned into tasks)",
        "Equipment lending, maintenance & stock",
        "Photo stock intake & shift planning",
      ],
      sizeQuestion: "What is the scale of your property?",
      sizes: ["Up to 15 rooms", "15–35 rooms", "35+ rooms / chain"],
    },
    ecommerce: {
      key: "ecommerce",
      label: "E-Commerce & Logistics",
      badge: "Online Retail & Stock · 20-min consultation",
      dbSector: "ecommerce_case_study",
      needQuestion: "What is your primary bottleneck?",
      needs: [
        "Self-service returns & credit notes",
        "Catalogue copy & photos from supplier sheets",
        "Payment matching & invoicing",
        "Dispatch & carrier labels",
      ],
      sizeQuestion: "Monthly order volume?",
      sizes: ["Up to 500 orders", "500–3,000 orders", "3,000+ orders"],
    },
    realestate: {
      key: "realestate",
      label: "Real Estate & Development",
      badge: "Real Estate & Dev · 20-min consultation",
      dbSector: "developer_case_study",
      needQuestion: "What do you want to solve first?",
      needs: [
        "Plot checks before buying in 2 min",
        "Live 3D build views from phone photos",
        "Acquisition memo & risk traffic light",
        "Budgets, invoices & site diary",
      ],
      sizeQuestion: "How many projects or deals do you run?",
      sizes: ["1–2 projects", "3–5 projects", "6+ projects"],
    },
    brokers: {
      key: "brokers",
      label: "Estate agencies & agents",
      badge: "Estate agencies · 20-min consultation",
      dbSector: "developer_case_study",
      needQuestion: "What do you want to solve first?",
      needs: [
        "Picking suitable enquirers",
        "Title deed check before listing",
        "Price estimate from real sales",
        "Listings, viewings & reservations",
      ],
      sizeQuestion: "How many agents work with you?",
      sizes: ["1–3 agents", "4–15 agents", "16+ agents"],
    },
    surface: {
      key: "surface",
      label: "Surface Restoration & Field",
      badge: "Surface Restoration · 20-min consultation",
      dbSector: "surface_dispatch_case_study",
      needQuestion: "What do you want to speed up in field operations?",
      needs: [
        "Exact 3D roof sizing within 10 s",
        "Fast price quotes without a site visit",
        "Regional crew routing & truck access checks",
        "Automated deposits & invoicing in accounting",
      ],
      sizeQuestion: "Monthly field jobs?",
      sizes: ["Up to 20 jobs", "20–60 jobs", "60+ jobs"],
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
        baseHours: 20,
        shortLabel: { cs: "Recepce v 5 jazycích", en: "5-lang reception" },
        focusHighlight: {
          cs: "Návrhy odpovědí hostům z rezervačního systému (CS, EN, DE, PL, IT) do 3 s jedním klikem",
          en: "PMS-checked guest reply drafts (EN, CS, DE, PL, IT) in 3 s",
        },
      },
      {
        baseHours: 18,
        shortLabel: { cs: "Svatby & akce", en: "Weddings & events" },
        focusHighlight: {
          cs: "Přepisy hovorů a zpráv rovnou do to-do listů podle lidí a akcí",
          en: "Call and email transcripts sorted into per-person event to-do lists",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Majetek & sklad", en: "Assets & stock" },
        focusHighlight: {
          cs: "Evidence půjčeného majetku, údržby a stavu zásob bez výmluv",
          en: "Clear borrowing log, maintenance tracking and inventory visibility",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Kuchyně, dodací listy & směny", en: "Kitchen OCR & shifts" },
        focusHighlight: {
          cs: "Příjemka z dodacího listu za 5 s a rozpis směn podle obsazenosti",
          en: "5 s delivery-note OCR into POS stock and occupancy-driven shift plans",
        },
      },
    ],
  },
  ecommerce: {
    needs: [
      {
        baseHours: 20,
        shortLabel: { cs: "Vratky & dobropisy", en: "Returns & ERP" },
        focusHighlight: {
          cs: "Samoobslužné vratky s kódem pro dopravce a dobropisem ke schválení",
          en: "Self-service returns with a carrier code and a credit note for approval",
        },
      },
      {
        baseHours: 22,
        shortLabel: { cs: "Katalog & feedy", en: "Catalogue & feeds" },
        focusHighlight: {
          cs: "Popisy, parametry a fotky z ceníků dodavatelů ke schválení",
          en: "Copy, attributes and photos from supplier price lists for sign-off",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Platby & faktury", en: "Payments & invoices" },
        focusHighlight: {
          cs: "Párování plateb z banky s objednávkami a faktury bez přepisování",
          en: "Bank payments matched to orders and invoices without retyping",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Expedice", en: "Dispatch" },
        focusHighlight: {
          cs: "Návrh: štítky dopravců a plánování expedice",
          en: "Design: carrier labels and dispatch planning",
        },
      },
    ],
  },
  realestate: {
    needs: [
      {
        baseHours: 22,
        shortLabel: { cs: "Prověrka parcel", en: "Parcel checks" },
        focusHighlight: {
          cs: "ČÚZK, ISIR, záplavy, reliéf, územní plán, sítě a bezpečnost do 2 minut",
          en: "ČÚZK, ISIR, floods, terrain, zoning, utilities & risk under 2 minutes",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Stavby ve 3D", en: "3D site views" },
        focusHighlight: {
          cs: "Fotky z mobilu proměněné ve 3D pohled aktuální lokality do minuty",
          en: "Phone photos rendered as an up-to-date 3D site view within 1 minute",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Akviziční list", en: "Deal memo" },
        focusHighlight: {
          cs: "Stavebně-inženýrské posouzení a výnosový model připravený pro investory",
          en: "Civil engineering review and yield model compiled automatically",
        },
      },
      {
        baseHours: 14,
        shortLabel: { cs: "Rozpočty a faktury", en: "Budgets & invoices" },
        focusHighlight: {
          cs: "Nabídky subdodavatelů položku po položce, faktury ke stavbě a hlídání lhůt",
          en: "Subcontractor quotes line by line, invoices to the site and deadline tracking",
        },
      },
    ],
  },
  brokers: {
    needs: [
      {
        baseHours: 14,
        shortLabel: { cs: "Výběr zájemců", en: "Enquirer ranking" },
        focusHighlight: {
          cs: "Každý zájemce vyhodnocený podle financování, shody s nemovitostí a vážnosti zájmu",
          en: "Every enquirer assessed for financing, fit with the property and seriousness",
        },
      },
      {
        baseHours: 10,
        shortLabel: { cs: "Prověrka LV", en: "Title deed check" },
        focusHighlight: {
          cs: "Vlastníci, zástavy, břemena a exekuce do 60 s před náběrem",
          en: "Owners, liens, easements and enforcement within 60 s before the meeting",
        },
      },
      {
        baseHours: 8,
        shortLabel: { cs: "Odhad ceny", en: "Price estimate" },
        focusHighlight: {
          cs: "Rozpětí ceny ze zapsaných prodejů v okolí, ne z inzerátů",
          en: "A price range from recorded sales nearby, not from listings",
        },
      },
      {
        baseHours: 10,
        shortLabel: { cs: "Inzerát a prohlídky", en: "Listing & viewings" },
        focusHighlight: {
          cs: "Text inzerátu ke schválení, prohlídkový den a předvyplněná smlouva",
          en: "Listing copy for approval, a viewing day and a pre-filled agreement",
        },
      },
    ],
  },
  surface: {
    needs: [
      {
        baseHours: 20,
        shortLabel: { cs: "3D výměra LiDAR", en: "3D LiDAR sizing" },
        focusHighlight: {
          cs: "Plocha střechy i se sklonem do 10 s bez měření na místě",
          en: "True 3D roof surface from ČÚZK & DMP 1G in 10 s without a site visit",
        },
      },
      {
        baseHours: 18,
        shortLabel: { cs: "Nabídky na místě", en: "Instant quotes" },
        focusHighlight: {
          cs: "Obchodník volá zákazníkovi rovnou s přesnou cenou místo odhadů",
          en: "Sales reps call clients back immediately with exact 3D-based pricing",
        },
      },
      {
        baseHours: 16,
        shortLabel: { cs: "Dispečink & trasy", en: "Crew routing" },
        focusHighlight: {
          cs: "Shlukování zakázek po regionech a ověření příjezdu techniky",
          en: "Regional job batching and rig access checks before dispatch",
        },
      },
      {
        baseHours: 12,
        shortLabel: { cs: "Zálohy v Pohodě", en: "ERP invoicing" },
        focusHighlight: {
          cs: "Vystavení zálohové faktury a předání protokolů po schválení dispečera",
          en: "Advance invoices and job sign-off synced to accounting on approval",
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
          en: "Search across internal contracts in a private environment",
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
          cs: "Software na míru, servisní smlouva podle potřeby a kód patří vám po zaplacení milníků",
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
  Record<SectorKey, { analysis: string; demo: string; takeaway: string }>
> = {
  cs: {
    mfg: {
      analysis: "Probereme, kolik času dnes technologové a obchodníci tráví naceněním z výkresů a ručním přepisováním do firemního systému.",
      demo: "Ukážeme, jak v praxi funguje vytěžování PDF výkresů, vyhledávání v historických zakázkách a návrh kalkulace materiálu.",
      takeaway: "Posouzení proveditelnosti pro vaše výkresy a výrobní postupy a návrh 14denního pilotu s jasnými parametry úspěchu.",
    },
    hospitality: {
      analysis: "Zmapujeme recepci, domlouvání akcí a svateb i evidenci majetku a skladu, kde dnes ztrácíte čas ručním přepisováním.",
      demo: "Ukážeme systém, který běží v butikovém hotelu: odpovědi v 5 jazycích z rezervačního systému, kartu akce poskládanou z hovorů a e-mailů i příjemku z fotky dodacího listu.",
      takeaway: "Návrh napojení na váš rezervační systém (HotelTime, Previo, Mews) a jasné zadání 14denního pilotu na jednom provozním úseku.",
    },
    ecommerce: {
      analysis: "Probereme, kde ve vratkách, platbách a katalogu vzniká nejvíc ručního přepisování.",
      demo: "Ukážeme, co jsme v e-shopu spustili: samoobslužné vratky s dobropisem ke schválení, párování plateb a popisy a fotky produktů z ceníků dodavatelů.",
      takeaway: "Konkrétní plán propojení s vaším e-shopem, skladem a účetnictvím a návrh pilotu na vybrané agendě.",
    },
    realestate: {
      analysis: "Zmapujeme, kolik hodin trávíte prověřováním parcel (ČÚZK, ISIR, záplavy, sítě) a dohledem nad rozpracovanými stavbami.",
      demo: "Ukážeme systém, který developer používá: prověrku pozemku v sedmi okruzích do 2 minut a 3D pohled na stavbu z běžných fotek z mobilu.",
      takeaway: "Návrh napojení na vaše rozpočty, účetnictví a podklady a výběr jedné části pro 14denní pilot.",
    },
    brokers: {
      analysis: "Projdeme, kolik času makléři tráví odpovídáním zájemcům, prověrkou listu vlastnictví, odhadem ceny a domlouváním prohlídek.",
      demo: "Ukážeme systém, který běží v realitní kanceláři: zájemce seřazené podle vhodnosti, prověrku nemovitosti do minuty a odhad ceny ze skutečných prodejů.",
      takeaway: "Návrh napojení na vaše portály a systém pro klienty a výběr jedné části pro 14denní pilot.",
    },
    surface: {
      analysis: "Probereme, jak dnes měříte plochy střech a fasád, nacenění pro zákazníky a plánování tras montážních part.",
      demo: "Ukážeme systém, který běžel celou sezónu: výměru střechy z 3D dat do 10 s, týdenní plán part a zakázku od zálohy po doplatek.",
      takeaway: "Ověříme přesnost výpočtů na vašich zakázkách a připravíme rozsah 14denního pilotu pro dispečink.",
    },
    general: {
      analysis: "Zmapujeme administrativní procesy, kde vaši lidé tráví hodiny ručním přepisováním dat mezi tabulkami, e-maily a dokumenty.",
      demo: "Ukážeme reálná řešení z provozu: asistenty nad firemními dokumenty, čtení smluv a automatickou kontrolu dat.",
      takeaway: "Řekneme na rovinu, zda má AI smysl, jak ochránit vaše data, a navrhneme rozsah 14denního pilotu.",
    },
  },
  en: {
    mfg: {
      analysis: "We review how much time your engineers spend quoting from drawings and manually entering items into ERP.",
      demo: "We showcase live drawing extraction, historical order retrieval, and automated quote generation from production.",
      takeaway: "Feasibility assessment for your drawing formats and workflows, plus a 14-day pilot proposal with clear acceptance criteria.",
    },
    hospitality: {
      analysis: "We map front-desk messaging, wedding & event coordination, and asset/stock workflows where hours disappear into manual notes.",
      demo: "We walk through our live resort system: 5-language PMS reply drafts, call-to-todo event lists, and delivery-note OCR.",
      takeaway: "PMS integration blueprint for your existing property software with zero guest disruption, plus a focused 14-day pilot scope.",
    },
    ecommerce: {
      analysis: "We review where returns, payments and the catalogue cause the most manual retyping.",
      demo: "We show what we launched at an online store: self-service returns with credit notes for approval, payment matching, and product copy and photos from supplier price lists.",
      takeaway: "Direct API integration plan with your store, warehouse, and ERP, plus a 14-day pilot proposal.",
    },
    realestate: {
      analysis: "We map how your team screens parcels across ČÚZK, ISIR, floods & utilities and tracks active builds across regions.",
      demo: "We show the system a developer uses: a seven-part parcel check under 2 minutes and a 3D site view from ordinary phone photos.",
      takeaway: "CRM & data-source integration plan plus 1 high-impact module selected for the 14-day pilot.",
    },
    brokers: {
      analysis: "We go through how much time your agents spend answering enquirers, checking title deeds, estimating prices and arranging viewings.",
      demo: "We show the system running at an estate agency: enquirers ranked by fit, a property check within a minute and a price estimate from real sales.",
      takeaway: "A plan to connect your portals and client system, and one part picked for the 14-day pilot.",
    },
    surface: {
      analysis: "We review how your team currently measures roofs & facades, prepares quotes, and schedules regional field crews.",
      demo: "We show the system that ran all season: roof area from 3D data within 10 s, a weekly crew plan and every job from deposit to final bill.",
      takeaway: "Measurement accuracy check on your real jobs and a clear 14-day dispatch pilot plan.",
    },
    general: {
      analysis: "We map operational workflows where your team spends hours manually syncing data across spreadsheets, emails, and PDFs.",
      demo: "We showcase live production systems: private document assistants, contract parsing, and automated validation pipelines.",
      takeaway: "We candidly evaluate whether AI makes sense, how to protect your data, and outline the 14-day pilot.",
    },
  },
};

function defaultNeedsForFocus(needs: string[], focus?: string): string[] {
  if (!focus) return [needs[0], needs[1]].filter(Boolean);
  const map: Record<string, number[]> = {
    reception: [0],
    events: [1, 2],
    ops: [3],
    parcels: [0, 2],
    site3d: [1],
    build: [3],
    buyers: [0],
    deed: [1, 2],
    listing: [3],
    lidar: [0, 1],
    dispatch: [2],
    jobs: [3],
    returns: [0],
    catalog: [1],
    payments: [2],
  };
  const idxs = map[focus];
  if (!idxs) return [needs[0], needs[1]].filter(Boolean);
  return idxs.map((i) => needs[i]).filter(Boolean);
}

/**
 * `compact` is the short ad-landing version (/pilot): contact first, then one tap for the
 * industry and an optional note. The full version qualifies the visitor before the contact.
 */
export default function AuditCta({
  t,
  lang,
  compact = false,
  preferredSector,
  preferredFocus,
  lockSector = false,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  compact?: boolean;
  preferredSector?: SectorKey;
  preferredFocus?: string;
  lockSector?: boolean;
}) {
  const isCs = lang === "cs";
  const sectors = SECTOR_CONFIGS[lang];
  const sectorKeys: SectorKey[] = compact
    ? ["hospitality", "realestate", "brokers", "surface", "ecommerce", "general"]
    : ["hospitality", "realestate", "brokers", "surface", "ecommerce", "general"];
  const totalSteps = compact ? 2 : 3;

  const initialKey: SectorKey = preferredSector && sectors[preferredSector] && preferredSector !== "mfg" ? preferredSector : "hospitality";
  const [activeSector, setActiveSector] = useState<SectorKey>(initialKey);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(() =>
    defaultNeedsForFocus(sectors[initialKey].needs, preferredFocus),
  );
  const [selectedSize, setSelectedSize] = useState<string>(sectors[initialKey].sizes[1] || sectors[initialKey].sizes[0]);
  const [selectedWhen, setSelectedWhen] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [booked, setBooked] = useState(false);
  const [hp, setHp] = useState("");
  const [note, setNote] = useState("");
  // "Something else" in the needs picker: the visitor writes their own problem.
  const [otherOn, setOtherOn] = useState(false);
  const [otherText, setOtherText] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  // Phones walk through the form in steps (see .aqx-form[data-current] in globals.css); wider screens show it whole.
  const [step, setStep] = useState(1);
  const [sideOpen, setSideOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const phoneTracked = useRef(false);

  // Funnel: count each visitor who actually sees the form once, so step drop-off can be measured.
  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        trackEvent("audit_form_view", { form: compact ? "pilot_short" : "full" });
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [compact]);

  useEffect(() => {
    if (!preferredSector || !sectors[preferredSector]) return;
    setActiveSector(preferredSector);
    const cfg = sectors[preferredSector];
    setSelectedNeeds(defaultNeedsForFocus(cfg.needs, preferredFocus));
    setSelectedSize(cfg.sizes[1] || cfg.sizes[0]);
  }, [preferredSector, preferredFocus, sectors]);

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
    trackEvent("audit_step_view", { sector: activeSector, step: next, form: compact ? "pilot_short" : "full" });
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

  const otherNeed = otherOn ? otherText.trim() : "";
  const needsForLead = otherNeed ? [...selectedNeeds, `${isCs ? "Jiné" : "Other"}: ${otherNeed}`] : selectedNeeds;
  const hasNeed = needsForLead.length > 0;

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
    const trimmedPhone = phone.trim().replace(/\D/g, "");
    // Phone is required (10 Dec 2026): we call every inquiry back, so a full number is needed.
    const okPhone = trimmedPhone.length >= 9;

    const missing: string[] = [];
    if (compact) {
      if (!trimmedName) missing.push(isCs ? "jméno" : "name");
      if (!okMail) missing.push(isCs ? "platný e-mail" : "valid email");
      if (!okPhone) missing.push(isCs ? "telefon" : "phone number");
    }
    if (!compact && !hasNeed) missing.push(isCs ? "co chcete řešit" : "primary need");
    if (!compact) {
      if (!selectedSize) missing.push(isCs ? "velikost provozu" : "operational scale");
      if (!selectedWhen) missing.push(isCs ? "kdy začít" : "timeline");
      if (!trimmedName) missing.push(isCs ? "jméno" : "name");
      if (!okMail) missing.push(isCs ? "platný e-mail" : "valid email");
      if (!okPhone) missing.push(isCs ? "telefon" : "phone number");
    }

    if (missing.length) {
      setStep(compact ? 1 : !hasNeed ? 1 : !selectedSize || !selectedWhen ? 2 : 3);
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
      ? ["Formulář: /pilot (krátký)", `Sektor: ${currentCfg.label}`, note.trim() && `Brzdí: ${note.trim()}`, attributionNote(utm), currentVariant() && `Varianta webu: ${currentVariant().toUpperCase()}`]
      : [
        `Sektor: ${currentCfg.label}`,
        `Řeší: ${needsForLead.join(", ")}`,
        `Velikost: ${selectedSize}`,
        `Začátek: ${selectedWhen}`,
        note.trim() && `Brzdí: ${note.trim()}`,
        `Odhad ukázaný klientovi: ${roiForecast.hoursText}`,
        attributionNote(utm),
        currentVariant() && `Varianta webu: ${currentVariant().toUpperCase()}`,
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
        : { sector: activeSector, needs: needsForLead.join(", "), size: selectedSize });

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
    return onCalendlyBooked(() => {
      setBooked(true);
      trackEvent("consultation_booked", { sector: activeSector });
    });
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
          placeholder={isCs ? "Jméno a příjmení" : "Full name"}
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
          {isCs ? "Telefon" : "Phone"}
        </span>
        <input
          id="aqx-phone"
          name="tel"
          type="tel"
          required
          aria-required="true"
          autoComplete="tel"
          onFocus={() => {
            if (phoneTracked.current) return;
            phoneTracked.current = true;
            trackEvent("audit_phone_focus", { sector: activeSector });
          }}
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
  // Calendly: prefilled contact, our own heading above it (so its event header is hidden),
  // brand colours (ignored on plans without branding) and the ad source passed through.
  const calUtm = typeof window !== "undefined" ? captureUtm() : null;
  const calParams = new URLSearchParams({
    embed_domain: host,
    embed_type: "Inline",
    hide_gdpr_banner: "1",
    hide_event_type_details: "1",
    primary_color: "047857",
    text_color: "0c0c0d",
    background_color: "ffffff",
    name: name.trim(),
    email: email.trim(),
  });
  if (calUtm?.source) calParams.set("utm_source", calUtm.source);
  if (calUtm?.medium) calParams.set("utm_medium", calUtm.medium);
  if (calUtm?.campaign) calParams.set("utm_campaign", calUtm.campaign);
  if (calUtm?.content) calParams.set("utm_content", calUtm.content);
  const calUrl = `https://calendly.com/petr-aerisq/aerisq?${calParams.toString()}`;

  return (
    <section
      id="audit"
      data-parity="audit"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(48px,6vw,76px) clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(12, 12, 13,.08)",
        scrollMarginTop: 80,
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: 840, marginBottom: 18 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: accent,
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
          {isCs ? "Online konzultace · 20 minut" : "20-minute consultation"}
        </div>
        <h2
          style={{
            fontFamily: "'Geist', -apple-system, sans-serif",
            fontSize: "clamp(22px,2.6vw,30px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            margin: "0 0 10px",
            lineHeight: 1.25,
            color: "#0c0c0d",
          }}
        >
          {compact
            ? isCs ? "Domluvme si 20 minut" : "Let us book 20 minutes"
            : lockSector
              ? isCs
                ? "Domluvme 20 minut nad vaším provozem"
                : "Let us spend 20 minutes on your operation"
              : isCs
                ? "Ukážeme vám to nad vaším provozem."
                : "See it modeled around your operations."}
        </h2>
        <p style={{ color: "#4b4b55", fontSize: 14, lineHeight: 1.55, margin: 0, maxWidth: 680 }}>
          {compact
            ? isCs
              ? "Vyberte obor a termín 20minutové konzultace. Podíváme se na 1 váš proces a řekneme na rovinu, zda má AI smysl."
              : "Pick your industry and choose a 20-minute consultation slot. We assess feasibility for 1 of your processes."
            : lockSector
              ? isCs
                ? "Tři krátké otázky, pak si vyberete termín. Projdeme jeden proces a na rovinu řekneme, jestli se vyplatí."
                : "Three short questions, then you pick a slot. We go through one process and tell you straight whether it pays off."
              : isCs
                ? "Tři krátké otázky, pak si vyberete termín. Připravíme se přesně na to, co v provozu řešíte vy."
                : "Three short questions, then you pick a slot. We prepare for exactly what you deal with."}
        </p>
      </div>

      {/* Sector Pill Switcher (shown on general /pilot view; locked on sector pages) */}
      {!compact && !lockSector && (
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: "#74747f",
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
                    border: isActive ? `1px solid ${accent}` : "1px solid rgba(12, 12, 13,.14)",
                    borderRadius: 9999,
                    background: isActive ? "rgba(4, 120, 87,.12)" : "rgba(12, 12, 13,.03)",
                    color: isActive ? "#0c0c0d" : "#4b4b55",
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
      )}

      <div className="form-side">
        {/* Exact Case Study Form (.aqx) */}
        <div className="aqx" data-sector={currentCfg.dbSector} data-later={isCs ? "Zatím se rozhlížím" : "Just exploring for now"}>
          {!submitted ? (
            <form ref={formRef} className="aqx-form" data-current={step} onSubmit={handleSubmit} autoComplete="on" noValidate>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className="aqx-time">
                  {isCs ? `Krok ${step} ze ${totalSteps} · asi 30 vteřin` : `Step ${step} of ${totalSteps} · about 30 seconds`}
                </span>
                {!compact && (
                  <span
                    style={{
                      fontFamily: "'Geist', sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      color: accent,
                      background: "rgba(4, 120, 87,.09)",
                      border: "1px solid rgba(4, 120, 87,.22)",
                      padding: "4px 11px",
                      borderRadius: 9999,
                    }}
                  >
                    {currentCfg.badge}
                  </span>
                )}
              </div>
              <div className="aqx-bar" aria-hidden="true">
                <i style={{ width: `${(step / totalSteps) * 100}%` }} />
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
                          <span>{sectors[sKey].label}</span>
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
                      placeholder={isCs ? "Např. ruční přepis faktur do účetnictví" : "E.g. retyping invoices into the ERP"}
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
                      <label className={`aqx-opt aqx-opt-other ${otherOn ? "active" : ""}`}>
                        <input
                          type="checkbox"
                          name="need_other"
                          checked={otherOn}
                          onChange={() => {
                            setErrorMsg("");
                            setOtherOn((v) => !v);
                          }}
                        />
                        <span>{isCs ? "Něco jiného…" : "Something else…"}</span>
                      </label>
                    </div>
                    {otherOn && (
                      <label className="aqx-f aqx-other-f" htmlFor="aqx-need-other">
                        <span className="aqx-sr">{isCs ? "Co vás trápí" : "What bothers you"}</span>
                        <input
                          id="aqx-need-other"
                          name="need_other_text"
                          autoComplete="off"
                          autoFocus
                          maxLength={240}
                          value={otherText}
                          onChange={(e) => {
                            setErrorMsg("");
                            setOtherText(e.target.value);
                          }}
                          placeholder={isCs ? "Napište vlastními slovy, co vás trápí" : "Describe it in your own words"}
                        />
                      </label>
                    )}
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

                  {/* The savings estimate is shown only after the contact is sent (see .aqx-done). */}

                  <label className="aqx-f" htmlFor="aqx-note-full" data-step="2">
                    <span>
                      {isCs ? "Co vás nejvíc brzdí? " : "What slows you down the most? "}
                      <small>({isCs ? "nepovinné" : "optional"})</small>
                    </span>
                    <input
                      id="aqx-note-full"
                      name="note"
                      autoComplete="off"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={isCs ? "Jedna věta stačí" : "One sentence is enough"}
                    />
                  </label>

                  {contactFields(3)}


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
                      if (compact && step === 1 && (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim()) || phone.trim().replace(/\D/g, "").length < 9)) {
                        setErrorMsg(isCs ? "Doplňte prosím jméno, platný e-mail a telefon." : "Please enter your name, a valid email and your phone.");
                        return;
                      }
                      if (!compact && step === 1 && !hasNeed) {
                        setErrorMsg(isCs ? "Vyberte prosím alespoň jednu možnost." : "Please select at least one option.");
                        return;
                      }
                      if (!compact && step === 2 && !selectedWhen) {
                        setErrorMsg(isCs ? "Vyberte prosím, kdy byste chtěli začít." : "Please pick when you would like to start.");
                        return;
                      }
                      if (step === 1) {
                        trackEvent("audit_step1_continue", { sector: activeSector });
                      }
                      goToStep(step + 1);
                    }}
                  >
                    {isCs ? "Pokračovat" : "Continue"} <i aria-hidden="true">→</i>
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
                    : <>{isCs ? "Odeslat a vybrat termín" : "Submit & pick a slot"} <i aria-hidden="true">→</i></>}
                </button>
                {errorMsg && <p className="aqx-err" role="alert">{errorMsg}</p>}
              </div>

              <p className="aqx-guarantee" data-step={String(totalSteps)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "-2px", marginRight: 6 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {isCs
                  ? "20 minut, nezávazně · Projdeme 1 konkrétní proces a na rovinu řekneme proveditelnost, úsporu i cenu."
                  : "20 minutes, non-binding · We assess 1 specific process and give you an honest appraisal of ROI and cost."}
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
                    background: "rgba(4, 120, 87,.15)",
                    color: accent,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span style={{ fontSize: 14, fontWeight: 600, color: accent }}>
                  {booked ? (isCs ? "Termín je zarezervovaný" : "Your slot is booked") : (isCs ? "Kontakt máme · krok 2 ze 2" : "We have your contact · step 2 of 2")}
                </span>
              </div>
              <h3>
                {booked
                  ? (isCs ? `Díky, ${firstName}. Těším se na hovor.` : `Thank you, ${firstName}. Looking forward to the call.`)
                  : (isCs ? `Díky, ${firstName}. Vyberte si termín hovoru.` : `Thank you, ${firstName}. Pick a time for the call.`)}
              </h3>
              <p>
                {booked
                  ? (isCs
                    ? `Pozvánka s odkazem na hovor vám přišla na ${email}. Kdyby vám termín nevyhovoval, změníte ho přímo v ní.`
                    : `The invitation with the call link is in your inbox at ${email}. You can reschedule from it.`)
                  : (isCs
                    ? "20 minut online. Projdeme jeden váš proces a po hovoru vám pošleme náčrt řešení. Jméno a e-mail už jsou vyplněné."
                    : "20 minutes online. We go through one of your processes and send a solution sketch afterwards. Your name and e-mail are already filled in.")}
              </p>

              {roiForecast.hasSelection && (
                <div
                  style={{
                    margin: "16px 0 22px",
                    padding: "18px 22px",
                    background: "linear-gradient(180deg, rgba(4, 120, 87, 0.09) 0%, #ffffff 100%)",
                    border: "1px solid rgba(4, 120, 87, 0.35)",
                    borderRadius: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 13,
                    boxShadow: "0 0 32px rgba(4, 120, 87, 0.08)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#047857", boxShadow: "0 0 10px #047857" }} />
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}>
                          {isCs ? "ORIENTAČNÍ ODHAD ÚSPORY" : "ROUGH TIME-SAVING ESTIMATE"}
                        </span>
                      </div>
                      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#0c0c0d", fontWeight: 600 }}>
                        {currentCfg.label} · {selectedSize}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 22, color: accent, fontWeight: 800, letterSpacing: "-.02em" }}>
                        ~{roiForecast.hoursText}
                      </div>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f" }}>
                        {isCs ? "orientační měsíční úspora času" : "estimated monthly time saved"}
                      </div>
                    </div>
                  </div>

                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#4b4b55", lineHeight: 1.45, paddingTop: 8, borderTop: "1px solid rgba(12, 12, 13,0.08)" }}>
                    <strong style={{ color: "#0c0c0d", fontWeight: 600 }}>{isCs ? "Na co se zaměřit:" : "Focus area:"}</strong>{" "}
                    {roiForecast.highlight}
                  </div>

                  {roiForecast.breakdowns.length > 0 && (
                    <div className="aqx-roi-chips" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, paddingTop: 4 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f", textTransform: "uppercase", marginRight: 4 }}>
                        {isCs ? "Rozklad: " : "Breakdown: "}
                      </span>
                      {roiForecast.breakdowns.map((b, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontFamily: "'Geist Mono', monospace",
                            fontSize: 11,
                            color: "#4b4b55",
                            background: "rgba(12, 12, 13,0.05)",
                            border: "1px solid rgba(12, 12, 13,0.1)",
                            padding: "2px 8px",
                            borderRadius: 6,
                          }}
                        >
                          +{b.hours} {isCs ? "h/měs" : "hrs/mo"} · {b.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11.5, color: "#74747f", lineHeight: 1.4, paddingTop: 4 }}>
                    {isCs
                      ? "* Skutečnou úsporu a návratnost přesně propočítáme na vašich reálných procesech během 20minutového hovoru. Níže si prosím vyberte termín:"
                      : "* Exact savings and ROI are calculated on your live data during the 20-minute call. Please choose a slot below:"}
                  </div>
                </div>
              )}

              <iframe
                className="aqx-cal"
                title={isCs ? "Výběr termínu hovoru" : "Select call time"}
                src={calUrl}
                loading="lazy"
              />
              <p style={{ marginTop: 12, textAlign: "center", fontSize: 13 }}>
                <a href={calUrl.replace(/embed_type=Inline&|embed_domain=[^&]*&/g, "")} target="_blank" rel="noopener noreferrer" style={{ color: accent, textDecoration: "underline" }}>
                  {isCs ? "Kalendář se nenačetl? Otevřít výběr termínu v nové záložce ↗" : "Calendar not loading? Open the slot picker in a new tab ↗"}
                </a>
              </p>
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
            <span className="eyebrow" style={{ margin: 0 }}>
              {isCs ? "NA 20MIN KONZULTACI" : "ON THE 20-MIN CONSULTATION"}
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#047857",
                background: "rgba(4, 120, 87,.1)",
                border: "1px solid rgba(4, 120, 87,.25)",
                padding: "2px 7px",
                borderRadius: 4,
              }}
            >
              {currentCfg.label}
            </span>
          </div>

          <span>
            <b>{isCs ? "1. Analýza vašich procesů a potřeb" : "1. Process & Bottleneck Discovery"}</b>
            <br />
            {auditFocus.analysis}
          </span>

          <span>
            <b>{isCs ? "2. Ukázka fungujícího systému z praxe" : "2. Real Production Walkthrough"}</b>
            <br />
            {auditFocus.demo}
          </span>

          <span>
            <b>{isCs ? "3. Doporučení a zadání 14denního pilotu" : "3. Actionable Roadmap & Pilot Scope"}</b>
            <br />
            {auditFocus.takeaway}
          </span>

          <span
            style={{
              marginTop: 6,
              paddingTop: 10,
              borderTop: "1px solid rgba(12, 12, 13,0.08)",
              color: "#74747f",
              fontSize: 12.5,
              lineHeight: 1.45,
            }}
          >
            {isCs
              ? "Na hovoru mluvíte přímo s tím, kdo vám řešení postaví. Žádný obchodní nátlak."
              : "On the call, you talk directly with the engineer who builds the solution. No sales pressure."}
          </span>
        </aside>
      </div>
    </section>
  );
}
