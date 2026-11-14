import { ImageResponse } from "next/og";
import { ShareCard, SHARE_SIZE } from "@/components/seo/ShareCard";

export const alt = "14denní pilot AerisQ: funkční asistivní AI do 14 pracovních dnů za 25 000 Kč";
export const size = SHARE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <ShareCard
        eyebrow="14DENNÍ PILOT"
        title="Funkční asistivní AI ve vaší firmě do 14 pracovních dnů"
        sub="Jeden proces, vaše data, vaše stávající systémy. Když pokračujete, celou částku odečteme z implementace."
        pill="25 000 Kč · plně odečitatelné"
      />
    ),
    size,
  );
}
