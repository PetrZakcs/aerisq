import type { CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { getStoredConsent } from "@/lib/cookies";

export const CALENDLY_URL = "https://calendly.com/petr-aerisq/aerisq";

export const HOURLY_RATE_CZK = 280;
export const HOURLY_RATE_EUR = 25;
export const HOURLY_RATE_GBP = 22;
export const AUTOMATION_SHARE = 0.35;

export function computeRoiNumbers(state: { employees: number; hoursPerDay: number; lang: Lang; roiCurrency: "EUR" | "GBP" }) {
  const savedHoursMonthly = Math.round(state.employees * state.hoursPerDay * AUTOMATION_SHARE * 4.33);
  const hourlyRate = state.lang === "cs" ? HOURLY_RATE_CZK : state.roiCurrency === "GBP" ? HOURLY_RATE_GBP : HOURLY_RATE_EUR;
  const savedMonthly = Math.round(savedHoursMonthly * hourlyRate);
  const savedYearly = Math.round(savedHoursMonthly * 12 * hourlyRate);
  const fteSaved = (savedHoursMonthly / 160).toFixed(1);
  return { savedHoursMonthly, hourlyRate, savedMonthly, savedYearly, fteSaved };
}

export type FocusKey = "mfg" | "realestate" | "hospitality" | "gastro" | "ecommerce" | "ops" | "marketing";

export const FOCUS_META: Record<Lang, { key: FocusKey; label: string }[]> = {
  cs: [
    { key: "mfg", label: "Strojírenství & Výroba (Vytěžování výkresů, poptávky, kusovníky BOM)" },
    { key: "marketing", label: "Reklama pro AI vyhledávače & GEO · Připravujeme (Perplexity, ChatGPT, Gemini)" },
    { key: "realestate", label: "Reality & Investiční development (Screening trhu, čistá výnosnost Yield)" },
    { key: "hospitality", label: "Hotelnictví, Rezorty & Wellness (odpovědi hostům, plánování směn, PMS)" },
    { key: "gastro", label: "Gastro & Restaurace (Vytěžování dodáků z fotky, směny, stoly, sklad)" },
    { key: "ecommerce", label: "E-commerce & Logistika (synchronizace skladů, automatizace vratek, WMS)" },
    { key: "ops", label: "Back-office, Finance & Právo (Vytěžování smluv, fakturace, reporting)" },
  ],
  en: [
    { key: "mfg", label: "Manufacturing & Engineering (CAD/PDF Drawings, RFQs, BOM)" },
    { key: "marketing", label: "AI Search Advertising & GEO · In Preparation (Perplexity, ChatGPT, Gemini)" },
    { key: "realestate", label: "Real Estate & Investments (Market Screening, Net Yield / NOI)" },
    { key: "hospitality", label: "Hotels, Resorts & Wellness (Guest Replies, Shift Scheduling, PMS)" },
    { key: "gastro", label: "Restaurants & F&B (Delivery Note OCR, Table Flow, Inventory)" },
    { key: "ecommerce", label: "E-commerce & Logistics (Warehouse Sync, Automated Returns, WMS)" },
    { key: "ops", label: "Back-office, Finance & Legal (Contracts, Invoices, Reporting)" },
  ],
};

export const FOCUS_LABEL_MAP: Record<Lang, Record<FocusKey, string>> = {
  cs: {
    mfg: "Strojírenství & Výroba",
    marketing: "Reklama v AI vyhledávačích",
    realestate: "Reality & Investice",
    hospitality: "Hotelnictví & Gastro",
    gastro: "Gastro & Restaurace",
    ecommerce: "E-commerce & Logistika",
    ops: "Jiné odvětví / Firemní procesy",
  },
  en: {
    mfg: "Manufacturing & Engineering",
    marketing: "AI Search Advertising",
    realestate: "Real Estate & Investments",
    hospitality: "Hotels & Restaurants",
    gastro: "Restaurants & F&B",
    ecommerce: "E-commerce & Logistics",
    ops: "Other Sector / Internal Operations",
  },
};

export const FOCUS_FINAL_NOTE_COPY: Record<Lang, Record<FocusKey, string>> = {
  cs: {
    mfg: "Popište stručně vaše CAD/PDF výkresy, ERP systém nebo kde vzniká největší manuální zpoždění…",
    marketing: "Popište váš produkt či službu a co byste v AI vyhledávání a doporučování chtěli dosáhnout…",
    realestate: "Popište vaši investiční strategii, lokalitu nebo specifické požadavky na screening a Yield…",
    hospitality: "Uveďte váš PMS systém, kapacitu resortu nebo co v komunikaci s hosty a směnách nejvíc hoří…",
    gastro: "Uveďte váš pokladní systém, počet provozů nebo jak dnes řešíte dodáky, směny a odpisy…",
    ecommerce: "Uveďte vaši e-commerce platformu, skladový/ERP systém a kde v logistice/vratkách ztrácíte čas…",
    ops: "Kde dnes vaši lidé tráví nejvíce času ručním přepisem smluv, faktur a rutinní administrativou…",
  },
  en: {
    mfg: "Briefly describe your CAD/PDF drawings, ERP system, or where manual estimation delays occur…",
    marketing: "Describe your product or service and what visibility you target in AI search models…",
    realestate: "Describe your investment criteria, asset types, or screening and Net Yield requirements…",
    hospitality: "Specify your hotel PMS, room capacity, or shift & guest communication bottlenecks…",
    gastro: "Specify your POS/inventory system, venue count, or current delivery note & food waste challenges…",
    ecommerce: "Specify your e-commerce platform, warehouse/ERP, and where logistics/returns cause delays…",
    ops: "Where do your team members spend the most time on manual data entry, contracts, and routine admin…",
  },
};

export const FOCUS_QUALIFY_QUESTIONS: Record<Lang, Record<FocusKey, { key: string; question: string; options: string[] }[]>> = {
  cs: {
    mfg: [
      { key: "mfg_erp", question: "Jaké systémy / ERP dnes ve výrobě provozujete?", options: ["Standardní komerční ERP", "Robustní enterprise ERP", "Lokální výrobní a skladové ERP", "Vlastní systém / tabulky v Excelu"] },
      { key: "mfg_bottleneck", question: "Kde vzniká největší manuální rutina a zpoždění?", options: ["Vytěžování rozměrů a tolerancí z PDF/CAD výkresů", "Přepis zakázek do ERP & sestavování kusovníků (BOM)", "Kontrola skladových zásob a výrobních kapacit", "Manuální tvorba a schvalování cenových nabídek"] },
      { key: "mfg_volume", question: "Kolik technických poptávek / výkresů měsíčně odbavujete?", options: ["Do 50 výkresů / měsíc", "50–200 výkresů / měsíc", "200–500 výkresů / měsíc", "500+ výkresů / sériová výroba"] },
    ],
    marketing: [
      { key: "mktg_platforms", question: "Kde chcete vaši značku primárně zviditelnit?", options: ["Perplexity AI & ChatGPT Search", "Google Gemini & AI Overviews", "Claude & specializované LLM", "Kompletní AI ekosystém"] },
      { key: "mktg_bottleneck", question: "Co je vaší hlavní prioritou?", options: ["Doporučování našich produktů/služeb v odpovědích AI", "Příprava webu a strukturovaných dat pro AI indexaci", "Sponzorované a placené formáty v AI vyhledávačích", "Monitoring citací značky a konkurence v LLM"] },
      { key: "mktg_scale", question: "Jaký typ byznysu provozujete?", options: ["B2B služby & enterprise software", "E-commerce & retail produkty", "Nemovitosti, finance & investice", "Agentura pro své klienty"] },
    ],
    realestate: [
      { key: "re_sources", question: "Kde dnes sbíráte nabídky a monitorujete trh?", options: ["Realitní portály (Sreality, Bezrealitky…)", "Katastr nemovitostí & cenové mapy", "Aukce, insolvence & neveřejný trh", "Mix portálů a interní databáze"] },
      { key: "re_goal", question: "Co je primárním cílem automatizace?", options: ["Rychlý screening a výpočet čisté výnosnosti", "Vytěžování nájemních smluv, listů vlastnictví (LV) a katastru", "Automatická komunikace se zájemci a nájemníky", "Analýza cenových anomálií a investičních rizik"] },
      { key: "re_portfolio", question: "Jaký investiční objem / počet jednotek spravujete či plánujete?", options: ["Do 20 jednotek", "20–100 jednotek", "100–500 jednotek", "500+ jednotek / institucionální fond"] },
    ],
    hospitality: [
      { key: "hosp_pms", question: "Jaký PMS / rezervační systém provozujete?", options: ["Moderní cloudové PMS", "Tradiční hotelový systém", "Mezinárodní řetězcový systém", "Vlastní rezervační řešení"] },
      { key: "hosp_priority", question: "Co potřebujete primárně vyřešit?", options: ["Vícejazyčné odpovědi hostům a online check-in", "Automatické plánování směn personálu a housekeepingu", "Dynamický upselling wellness, gastra a doplňkových služeb", "Propojení rezervačních kanálů a prevence overbookingu"] },
      { key: "hosp_capacity", question: "Jaká je kapacita vašeho hotelu či resortu?", options: ["Do 30 pokojů / boutique hotel", "30–80 pokojů", "80–200 pokojů", "200+ pokojů / hotelový řetězec"] },
    ],
    gastro: [
      { key: "gastro_pos", question: "Jaký pokladní a skladový systém používáte?", options: ["Moderní cloudový gastro POS", "Tradiční restaurační systém", "Specializovaný pokladní software", "Excel / Papírová evidence dodáků"] },
      { key: "gastro_priority", question: "Kde vzniká největší manuální rutina a ztráty?", options: ["Přepisování papírových dodáků z fotky do skladu", "Plánování směn (kuchyň, bar, obsluha)", "Sledování a minimalizace odpisů surovin", "Vyřizování rezervací a obrátka stolů"] },
      { key: "gastro_venues", question: "Kolik provozoven / bister / restaurací řídíte?", options: ["1 provozovna", "2–4 provozovny", "5–10 provozoven", "10+ provozoven / franšízová síť"] },
    ],
    ecommerce: [
      { key: "ecom_platform", question: "Na jaké platformě a ERP váš e-shop běží?", options: ["Komerční pronajímaná e-shop platforma", "Open-source e-commerce systém", "Globální e-commerce platforma", "Vlastní zakázkový e-shop & ERP"] },
      { key: "ecom_bottleneck", question: "Kde vzniká největší zpoždění a manuální zátěž?", options: ["Zákaznická podpora, e-maily a dotazy ke stavu objednávek", "Zpracování vratek, reklamací a refundací", "Synchronizace skladových zásob a dodavatelských feedů", "Manuální přepis objednávek a fakturace"] },
      { key: "ecom_volume", question: "Jaký je váš měsíční objem objednávek?", options: ["Do 500 objednávek / měsíc", "500–2 500 objednávek / měsíc", "2 500–10 000 objednávek / měsíc", "10 000+ objednávek / měsíc"] },
    ],
    ops: [
      { key: "ops_docs", question: "Kde dnes probíhá nejvíce manuálního přepisu dokumentů?", options: ["Smlouvy, dodatky, plné moci & právní dokumenty", "Faktury, objednávky, ISDOC & účetní doklady", "Zákaznická podpora, e-maily a tickety", "Slučování dat a reporting z více systémů"] },
      { key: "ops_data", question: "Kde se nachází vaše provozní data?", options: ["ERP a relační SQL databáze", "Cloudové disky (Google Drive, OneDrive, SharePoint)", "E-mailové schránky a sdílené složky", "Mix oddělených systémů a lokálních souborů"] },
      { key: "ops_deployment", question: "Jaké jsou vaše bezpečnostní požadavky na nasazení?", options: ["Zabezpečený privátní cloud (GDPR, SOC2)", "Plně izolovaný On-Premise na vlastním firemním HW", "Dle doporučení technického auditu"] },
    ],
  },
  en: {
    mfg: [
      { key: "mfg_erp", question: "Which ERP / operational system do you run today?", options: ["Standard commercial ERP", "Enterprise ERP system", "Local manufacturing & warehouse ERP", "Spreadsheets & internal tools"] },
      { key: "mfg_bottleneck", question: "Where is the biggest bottleneck?", options: ["PDF drawing parsing & quoting", "ERP order entry & BOM generation", "Inventory & production capacity tracking", "Manual quote approvals & calculations"] },
      { key: "mfg_volume", question: "How many technical RFQs / drawings do you process monthly?", options: ["Up to 50 / mo", "50–200 / mo", "200–500 / mo", "500+ / series production"] },
    ],
    marketing: [
      { key: "mktg_platforms", question: "Where do you primarily want to maximize brand visibility?", options: ["Perplexity AI & ChatGPT Search", "Google Gemini & AI Overviews", "Claude & specialized LLMs", "Full AI search ecosystem"] },
      { key: "mktg_bottleneck", question: "What is your primary objective?", options: ["Getting recommended inside AI answers (GEO)", "Preparing web & structured data for AI crawlers", "Sponsored & paid placements in AI search engines", "Monitoring brand & competitor citations in LLMs"] },
      { key: "mktg_scale", question: "What type of business do you operate?", options: ["B2B services & enterprise software", "E-commerce & consumer products", "Real estate, finance & investments", "Agency managing multiple brands"] },
    ],
    realestate: [
      { key: "re_sources", question: "Where do you source property listings today?", options: ["Real estate portals & aggregators", "Land registries & price maps", "Auctions & off-market deals", "Mixed sources & internal DB"] },
      { key: "re_goal", question: "Primary goal of automation?", options: ["Fast screening and Net Yield calculation", "Lease contract & land registry parsing", "Automated buyer/tenant communications", "Market anomaly & risk analytics"] },
      { key: "re_portfolio", question: "Target portfolio / asset count?", options: ["Up to 20 units", "20–100 units", "100–500 units", "500+ units / fund"] },
    ],
    hospitality: [
      { key: "hosp_pms", question: "Which PMS / booking engine do you use?", options: ["Modern cloud PMS", "Traditional hotel property management", "Global chain reservation system", "Custom booking software"] },
      { key: "hosp_priority", question: "Top operational priority?", options: ["Multilingual guest replies & mobile check-in", "Automated staff shift scheduling & housekeeping", "Dynamic wellness & ancillary upselling", "Channel manager sync & overbooking prevention"] },
      { key: "hosp_capacity", question: "Property or resort capacity?", options: ["Up to 30 rooms / boutique", "30–80 rooms", "80–200 rooms", "200+ rooms / hotel chain"] },
    ],
    gastro: [
      { key: "gastro_pos", question: "Which POS and inventory system do you operate?", options: ["Modern cloud dining POS", "Traditional restaurant system", "Specialized commercial POS", "Excel / Paper records"] },
      { key: "gastro_priority", question: "Where does the biggest routine loss occur?", options: ["Manual paper delivery note entry to inventory", "Shift scheduling (kitchen / floor / bar)", "Food waste & raw ingredient tracking", "Table reservations and turn optimization"] },
      { key: "gastro_venues", question: "How many venues / restaurants do you manage?", options: ["1 location", "2–4 locations", "5–10 locations", "10+ locations / franchise chain"] },
    ],
    ecommerce: [
      { key: "ecom_platform", question: "Which platform and ERP powers your e-commerce store?", options: ["Hosted e-commerce platform", "Open-source store platform", "Global enterprise e-commerce", "Custom store engine & internal ERP"] },
      { key: "ecom_bottleneck", question: "Where is the main delay and manual load?", options: ["Customer support, emails & order status inquiries", "Automated returns, RMA & refund processing", "Real-time warehouse & supplier feed sync", "Manual order transcription & invoicing"] },
      { key: "ecom_volume", question: "Monthly order volume?", options: ["Up to 500 orders / mo", "500–2,500 orders / mo", "2,500–10,000 orders / mo", "10,000+ orders / mo"] },
    ],
    ops: [
      { key: "ops_docs", question: "Where does most manual data transcription happen?", options: ["Contracts, addenda & legal documents", "Invoices, purchase orders & accounting", "Customer support, email & ticketing", "Cross-system reporting & data consolidation"] },
      { key: "ops_data", question: "Where does your operational data live?", options: ["ERP / CRM databases", "Cloud drives (Google Drive, OneDrive, SharePoint)", "Email inboxes & shared folders", "Scattered across separate tools"] },
      { key: "ops_deployment", question: "Preferred deployment architecture?", options: ["Secure private Cloud (GDPR, SOC2)", "Fully isolated On-Premise on own hardware", "Based on technical audit recommendation"] },
    ],
  },
};

export const BUDGET_META: Record<Lang, string[]> = {
  en: [
    "Up to 15 team members / 1 location",
    "15–50 team members / 2–5 locations",
    "50–200 team members / mid-sized",
    "200+ team members / enterprise group",
  ],
  cs: [
    "Do 15 lidí v týmu / 1 provozovna",
    "15–50 lidí v týmu / 2–5 provozoven",
    "50–200 lidí / střední podnik či resort",
    "200+ zaměstnanců / velká skupina či síť",
  ],
};

export function baseChoiceStyle(selected: boolean, accent: string): CSSProperties {
  return {
    textAlign: "left",
    padding: "14px 16px",
    background: selected ? accent + "1a" : "transparent",
    color: selected ? "#fafafa" : "#a1a1aa",
    border: `1px solid ${selected ? accent : "rgba(255,255,255,.12)"}`,
    borderRadius: 4,
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 10,
    transition: "all .15s",
    fontFamily: "'Manrope', sans-serif",
  };
}

export function qualifyChoiceStyle(selected: boolean, accent: string): CSSProperties {
  return {
    padding: "9px 14px",
    background: selected ? accent + "1a" : "transparent",
    color: selected ? "#fafafa" : "#a1a1aa",
    border: `1px solid ${selected ? accent : "rgba(255,255,255,.12)"}`,
    borderRadius: 20,
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all .15s",
    fontFamily: "'Manrope', sans-serif",
  };
}

export function estimateFor(
  focus: FocusKey | null,
  lang: Lang,
  roiState: { employees: number; hoursPerDay: number; roiCurrency: "EUR" | "GBP" }
) {
  const cs = lang === "cs";
  const { savedHoursMonthly } = computeRoiNumbers({ ...roiState, lang });
  const headline = cs ? `Orientační odhad: ~${savedHoursMonthly} h měsíčně` : `Rough estimate: ~${savedHoursMonthly} hours a month`;
  const sublines: Record<FocusKey, { cs: string; en: string }> = {
    mfg: { cs: "Čtení výkresů a návrh kalkulace ke kontrole technologem", en: "Drawing reading and cost drafts for engineer review" },
    marketing: { cs: "Příprava podkladů pro AI vyhledávače a monitoring citací", en: "AI search engine indexing and LLM citation monitoring" },
    realestate: { cs: "První přehled o parcelách z katastru a ISIR", en: "First plot overview from the land registry and ISIR" },
    hospitality: { cs: "Návrhy odpovědí hostům ke schválení recepcí", en: "Guest reply drafts for front-desk approval" },
    gastro: { cs: "Dodací listy z fotky a přehled skladu", en: "Delivery notes from photos and a stock overview" },
    ecommerce: { cs: "Vratky, zákaznická podpora a propojení e-shopu s ERP", en: "Returns, customer support, and store-to-ERP connection" },
    ops: { cs: "Méně ručního přepisování a rutinní administrativy", en: "Less manual data entry and routine admin" },
  };
  return { headline, subline: sublines[focus ?? "ops"][cs ? "cs" : "en"] };
}

export interface Attribution {
  source: string;
  medium: string;
  campaign: string;
  gclid: string;
  landing: string;
}

/** Remembers where the visit came from for this tab, so moving between pages does not lose it. */
export function captureUtm(): Attribution {
  const empty: Attribution = { source: "", medium: "", campaign: "", gclid: "", landing: "" };
  if (typeof window === "undefined") return empty;
  const p = new URLSearchParams(window.location.search);
  const fresh: Attribution = {
    source: p.get("utm_source") || "",
    medium: p.get("utm_medium") || "",
    campaign: p.get("utm_campaign") || "",
    gclid: p.get("gclid") || "",
    landing: window.location.pathname,
  };
  const fromAd = Boolean(fresh.source || fresh.medium || fresh.campaign || fresh.gclid);
  try {
    const stored = sessionStorage.getItem("aerisq_utm");
    if (stored && !fromAd) return { ...empty, ...JSON.parse(stored) };
    sessionStorage.setItem("aerisq_utm", JSON.stringify(fresh));
  } catch {
    // sessionStorage unavailable (private mode etc.) — use what the URL says
  }
  return fresh;
}

/** Text added to a lead. The ad click id only leaves the browser with marketing consent. */
export function attributionNote(utm: Attribution): string {
  const parts: string[] = [];
  if (utm.landing) parts.push(`Vstup: ${utm.landing}`);
  if (utm.gclid && getStoredConsent()?.marketing) parts.push(`gclid: ${utm.gclid}`);
  return parts.join(" | ");
}

/** Calls back when a visitor books a slot in the embedded Calendly calendar. Returns a cleanup. */
export function onCalendlyBooked(callback: () => void) {
  const handler = (e: MessageEvent) => {
    if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") callback();
  };
  window.addEventListener("message", handler);
  return () => window.removeEventListener("message", handler);
}

export function trackEvent(name: string, data?: Record<string, string | number | boolean>) {
  try {
    const w = window as unknown as {
      va?: (...args: unknown[]) => void;
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
      lintrk?: (...args: unknown[]) => void;
    };
    if (w.va) w.va("event", data ? { name, data } : { name });
    // Queued until Google tag loads
    if (w.gtag) w.gtag("event", name, data ?? {});
    // Meta (Facebook / Instagram) pixel support
    if (w.fbq) w.fbq("track", name === "consultation_booked" ? "Schedule" : "Lead", data ?? {});
    // LinkedIn Insight tag support
    if (w.lintrk) w.lintrk("track", { conversion_id: name });
  } catch {
    // ignore
  }
}

export async function postToApi(path: string, payload: unknown) {
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: {} };
  }
}

export function ensureCalendlyScript(onReady?: () => void) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { Calendly?: unknown };
  if (w.Calendly) {
    if (onReady) onReady();
    return;
  }
  let s = document.getElementById("calendly-widget-script") as HTMLScriptElement | null;
  if (!s) {
    s = document.createElement("script");
    s.id = "calendly-widget-script";
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);
  }
  if (onReady) s.addEventListener("load", onReady, { once: true });
}
