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

/** Sector key → adaptive sector page id (`/?obor=`), the one live page per sector. */
export const SECTOR_TO_OBOR: Record<string, string> = {
  hospitality: "resort",
  realestate: "developer",
  brokers: "makleri",
  surface: "povrchy",
  ecommerce: "ecommerce",
};

export function sectorHref(key: string, lang: Lang) {
  const obor = SECTOR_TO_OBOR[key];
  if (!obor) return lang === "cs" ? `/obory/${SECTOR_SLUGS_CS[key]}` : `/industries/${SECTOR_SLUGS_EN[key]}`;
  return lang === "cs" ? `/?obor=${obor}` : `/?obor=${obor}&lang=en`;
}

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

const LOCKED_PATH_PARTS = ["strojirenstvi", "machining-manufacturing"];

/** True for a link that points into a locked sector (its page, case study or demo). */
export function isLockedHref(href: string | undefined | null) {
  return !!href && LOCKED_PATH_PARTS.some((part) => href.includes(part));
}

export function sectorMenuItems(t: ReturnType<typeof getDictionary>, lang: Lang) {
  const isCs = lang === "cs";
  const items = [
    { idx: "01", key: "hospitality", label: isCs ? "Hotelnictví & Gastro" : "Hotels & Restaurants" },
    { idx: "02", key: "realestate", label: isCs ? "Development & výstavba" : "Development & Construction" },
    { idx: "03", key: "brokers", label: isCs ? "Realitní kanceláře" : "Estate Agencies" },
    { idx: "04", key: "surface", label: isCs ? "Renovace povrchů" : "Surface Restoration" },
    { idx: "05", key: "ecommerce", label: isCs ? "E-commerce & Logistika" : "E-commerce & Logistics" },
    { idx: "06", key: "manufacturing", label: isCs ? "Strojírenství & Výroba" : "Machining & Manufacturing" },
  ];
  // Locked sectors are left out of menus entirely (10 Dec 2026).
  return items
    .filter((item) => !LOCKED_SECTORS.includes(item.key))
    .map((item) => ({
      ...item,
      href: sectorHref(item.key, lang),
      locked: false,
      soonTag: "" as string,
    }));
}

export function offeringMenuItems(t: ReturnType<typeof getDictionary>, lang: Lang = "cs") {
  const isCs = lang === "cs";
  return [
    { idx: "01", key: "training", label: t.offeringTrainingLabel },
    { idx: "02", key: "enterprise", label: t.caseFilterEnterprise },
  ].map((item) => ({
    ...item,
    href: isCs ? `/nabidka/${OFFERING_SLUGS_CS[item.key]}` : `/services/${OFFERING_SLUGS_EN[item.key]}`,
  }));
}
