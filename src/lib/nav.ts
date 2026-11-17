import type { Lang, getDictionary } from "@/lib/i18n";

export const SECTOR_SLUGS_CS: Record<string, string> = {
  hospitality: "hotelnictvi-restaurace",
  realestate: "reality-development",
  ecommerce: "ecommerce-logistika",
  manufacturing: "strojirenstvi-vyroba",
};

export const SECTOR_SLUGS_EN: Record<string, string> = {
  hospitality: "hospitality-restaurants",
  realestate: "real-estate-development",
  ecommerce: "ecommerce-logistics",
  manufacturing: "machining-manufacturing",
};

export const SECTOR_SLUGS = SECTOR_SLUGS_CS;

export const OFFERING_SLUGS_CS: Record<string, string> = {
  enterprise: "enterprise-software",
  training: "trenink-a-prednasky",
  onprem: "on-premise-ai",
};

export const OFFERING_SLUGS_EN: Record<string, string> = {
  enterprise: "enterprise-software",
  training: "team-training",
  onprem: "onprem",
};

export const OFFERING_SLUGS = OFFERING_SLUGS_CS;

// Sectors shown as "coming soon": listed but not clickable, and their pages redirect
// (next.config.ts) until the content is ready. Machining was locked on 13 Nov 2026.
const LOCKED_SECTORS: string[] = ["manufacturing"];

/** Case studies that belong to a locked sector. */
export const LOCKED_CASE_STUDIES = ["strojirenstvi"];

const LOCKED_PATH_PARTS = ["strojirenstvi", "machining-manufacturing", "reklama", "ai-search-ads"];

/** True for a link that points into a locked sector (its page, case study or demo). */
export function isLockedHref(href: string | undefined | null) {
  return !!href && LOCKED_PATH_PARTS.some((part) => href.includes(part));
}

export function sectorMenuItems(t: ReturnType<typeof getDictionary>, lang: Lang) {
  const isCs = lang === "cs";
  const soon = isCs ? "brzy" : "soon";
  const items = [
    { idx: "01", key: "realestate", label: isCs ? "Reality, development & stavby" : "Real Estate, Development & Construction" },
    { idx: "02", key: "hospitality", label: isCs ? "Hotelnictví & Gastro" : "Hotels & Restaurants" },
    { idx: "03", key: "ecommerce", label: isCs ? "E-commerce & Logistika" : "E-commerce & Logistics" },
    { idx: "04", key: "manufacturing", label: isCs ? "Strojírenství & Výroba" : "Machining & Manufacturing" },
  ];
  return items.map((item) => ({
    ...item,
    href: isCs ? `/obory/${SECTOR_SLUGS_CS[item.key]}` : `/industries/${SECTOR_SLUGS_EN[item.key]}`,
    locked: LOCKED_SECTORS.includes(item.key),
    soonTag: LOCKED_SECTORS.includes(item.key) ? soon : "",
  }));
}

export function offeringMenuItems(t: ReturnType<typeof getDictionary>, lang: Lang = "cs") {
  const isCs = lang === "cs";
  return [
    { idx: "01", key: "enterprise", label: t.caseFilterEnterprise },
    { idx: "02", key: "training", label: t.offeringTrainingLabel },
    { idx: "03", key: "onprem", label: "On-Premise AI" },
  ].map((item) => ({
    ...item,
    href: isCs ? `/nabidka/${OFFERING_SLUGS_CS[item.key]}` : `/services/${OFFERING_SLUGS_EN[item.key]}`,
  }));
}
