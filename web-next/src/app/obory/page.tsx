import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SECTOR_SLUGS_CS, SECTOR_SLUGS_EN } from "@/lib/nav";

const accent = "#34d399";

const CARD_LINKS: Record<string, { cs: string; en: string }> = {
  "E-Commerce & Logistika": { cs: `/obory/${SECTOR_SLUGS_CS.ecommerce}`, en: `/industries/${SECTOR_SLUGS_EN.ecommerce}` },
  "E-Commerce & Logistics": { cs: `/obory/${SECTOR_SLUGS_CS.ecommerce}`, en: `/industries/${SECTOR_SLUGS_EN.ecommerce}` },
  "Hotelnictví & Gastro": { cs: `/obory/${SECTOR_SLUGS_CS.hospitality}`, en: `/industries/${SECTOR_SLUGS_EN.hospitality}` },
  "Hotels & Hospitality": { cs: `/obory/${SECTOR_SLUGS_CS.hospitality}`, en: `/industries/${SECTOR_SLUGS_EN.hospitality}` },
  "Strojírenství & Výroba": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Mechanical & Manufacturing": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Developeři & Reality": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Real Estate Developers": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Realizace & Stavby": { cs: `/obory/reality-development`, en: `/industries/real-estate-development` },
};

export default async function SectorsHubPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);
  const isCs = lang === "cs";

  return (
    <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(56px,8vw,96px) clamp(20px,4vw,48px) clamp(64px,8vw,96px)" }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 16 }}>
        {t.sectorsHomeEyebrow || "03 · SPECIALIZOVANÁ ODVĚTVÍ"}
      </div>
      <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 16px", lineHeight: 1.1 }}>
        {t.navSectors}
      </h1>
      <p style={{ color: "#a1a1aa", fontSize: 15, lineHeight: 1.7, maxWidth: 640, margin: "0 0 40px", fontFamily: "'Geist', sans-serif" }}>
        {isCs
          ? "AI agenti a softwarová infrastruktura nasazená přímo do vašeho oborového provozu — bez migrací a bez výměny zaběhnutých systémů."
          : "Specialized AI agents and workflow automation deployed directly into your operational systems."}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 24 }}>
        {t.oboryCards.map((card) => {
          const link = CARD_LINKS[card.badge]?.[lang] || `/obory/${SECTOR_SLUGS_CS.ecommerce}`;
          return (
            <Link
              key={card.badge}
              href={link}
              className="interactive-card"
              style={{
                textDecoration: "none",
                padding: 32,
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 10,
                background: "#0a0a0b",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10.5,
                    letterSpacing: ".05em",
                    color: accent,
                    textTransform: "uppercase",
                    padding: "3px 8px",
                    borderRadius: 4,
                    background: "rgba(52,211,153,.08)",
                    border: `1px solid ${accent}33`,
                  }}
                >
                  {card.badge}
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: accent, fontWeight: 700 }}>→</span>
              </div>
              <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 20, fontWeight: 700, margin: 0, color: "#fafafa" }}>
                {card.title}
              </h2>
              <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.65, margin: 0, fontFamily: "'Geist', sans-serif", flex: 1 }}>
                {card.text}
              </p>
              <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#71717a" }}>
                {card.systems}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
