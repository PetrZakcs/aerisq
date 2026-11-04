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
  ai: "ai-integrace",
  mvp: "mvp-engineering",
  enterprise: "enterprise-software",
  training: "trenink-a-prednasky",
  onprem: "on-premise-ai",
};

export const OFFERING_SLUGS_EN: Record<string, string> = {
  ai: "ai-integration",
  mvp: "mvp-engineering",
  enterprise: "enterprise-software",
  training: "team-training",
  onprem: "onprem",
};

export const OFFERING_SLUGS = OFFERING_SLUGS_CS;

// Mirrors legacy's LOCKED_SECTORS — currently empty, every sector page is live.
const LOCKED_SECTORS: string[] = [];

export function sectorMenuItems(t: ReturnType<typeof getDictionary>, lang: Lang) {
  const isCs = lang === "cs";
  const soon = isCs ? "brzy" : "soon";
  const items = [
    { idx: "01", key: "hospitality", label: isCs ? "Hotelnictví & restaurace" : "Hotels & Restaurants" },
    { idx: "02", key: "realestate", label: isCs ? "Reality, development & stavby" : "Real Estate, Development & Construction" },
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
    { idx: "01", key: "ai", label: t.caseFilterAi },
    { idx: "02", key: "mvp", label: t.caseFilterMvp },
    { idx: "03", key: "enterprise", label: t.caseFilterEnterprise },
    { idx: "04", key: "training", label: t.offeringTrainingLabel },
    { idx: "05", key: "onprem", label: "On-Premise AI" },
  ].map((item) => ({
    ...item,
    href: isCs ? `/nabidka/${OFFERING_SLUGS_CS[item.key]}` : `/services/${OFFERING_SLUGS_EN[item.key]}`,
  }));
}
