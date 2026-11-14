import { ImageResponse } from "next/og";
import { ShareCard, SHARE_SIZE } from "@/components/seo/ShareCard";
import { caseStudyDetails } from "@/lib/caseStudiesContent";

export const alt = "Případová studie AerisQ";
export const size = SHARE_SIZE;
export const contentType = "image/png";

// Mirrors the aliases in page.tsx closely enough for share images; unknown slugs fall back to a generic card
const ALIASES: Record<string, string> = {
  "resort-automatizace": "resort",
  "hotelnictvi-restaurace": "resort",
  hospitality: "resort",
  "developer-akvizice": "developer",
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = caseStudyDetails[ALIASES[slug] ?? slug]?.cs;
  return new ImageResponse(
    (
      <ShareCard
        eyebrow={detail?.live ? "PŘÍPADOVÁ STUDIE" : "UKÁZKOVÉ ŘEŠENÍ"}
        title={detail?.title ?? "Asistivní AI pro firemní provoz"}
        sub={detail?.sectorLabel}
        pill="Konzultace 30 min zdarma"
      />
    ),
    size,
  );
}
