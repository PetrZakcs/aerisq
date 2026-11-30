import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SECTOR_SLUGS_CS, SECTOR_SLUGS_EN, isLockedHref } from "@/lib/nav";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { LightPage } from "@/components/light/LightChrome";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const isCs = lang === "cs";

  return {
    title: isCs ? "Specializovaná odvětví & Oborová řešení · AerisQ" : "Specialized Industry Verticals · AerisQ",
    description: isCs
      ? "AI agenti a systémová integrace nasazená přímo do vašeho oborového provozu — bez zdlouhavých migrací a bez výměny zaběhnutých ERP systémů."
      : "Specialized AI agents and automated workflow layers deployed directly into your production ERP and operational software.",
    alternates: {
      canonical: isCs ? "https://aerisq.cz/obory" : "https://aerisq.cz/industries",
      languages: {
        "cs": "https://aerisq.cz/obory",
        "en": "https://aerisq.cz/industries",
      },
    },
    openGraph: {
      title: isCs ? "Specializovaná odvětví & Oborová řešení · AerisQ" : "Specialized Industry Verticals · AerisQ",
      description: isCs
        ? "AI agenti a systémová integrace nasazená přímo do vašeho oborového provozu."
        : "Specialized AI agents and automated workflow layers deployed directly into your production ERP.",
      url: isCs ? "https://aerisq.cz/obory" : "https://aerisq.cz/industries",
      siteName: "AerisQ",
      type: "website",
      images: [
        {
          url: "https://aerisq.cz/og-image.png",
          width: 1200,
          height: 630,
          alt: "Specializovaná odvětví AerisQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isCs ? "Specializovaná odvětví & Oborová řešení · AerisQ" : "Specialized Industry Verticals · AerisQ",
      description: isCs
        ? "AI agenti a systémová integrace nasazená přímo do vašeho oborového provozu."
        : "Specialized AI agents and automated workflow layers deployed directly into your production ERP.",
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

const accent = "#047857";

const CARD_LINKS: Record<string, { cs: string; en: string }> = {
  "E-Commerce & Logistika": { cs: `/obory/${SECTOR_SLUGS_CS.ecommerce}`, en: `/industries/${SECTOR_SLUGS_EN.ecommerce}` },
  "E-Commerce & Logistics": { cs: `/obory/${SECTOR_SLUGS_CS.ecommerce}`, en: `/industries/${SECTOR_SLUGS_EN.ecommerce}` },
  "Hotelnictví & Gastro": { cs: `/obory/${SECTOR_SLUGS_CS.hospitality}`, en: `/industries/${SECTOR_SLUGS_EN.hospitality}` },
  "Hotels & Restaurants": { cs: `/obory/${SECTOR_SLUGS_CS.hospitality}`, en: `/industries/${SECTOR_SLUGS_EN.hospitality}` },
  "Strojírenství & Výroba": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Machining & Manufacturing": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Reality, Development & Stavby": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Real Estate, Development & Construction": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Developeři & Reality": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Real Estate Developers": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
  "Realizace & Stavby": { cs: `/obory/${SECTOR_SLUGS_CS.realestate}`, en: `/industries/${SECTOR_SLUGS_EN.realestate}` },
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
    <LightPage lang={lang}>
    <main style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1220, margin: "0 auto", padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(48px,6vw,72px)" }}>
        <div style={{ maxWidth: 760, marginBottom: 32 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              color: accent,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            {t.sectorsHomeEyebrow || (isCs ? "03 · SPECIALIZOVANÁ ODVĚTVÍ" : "03 · SPECIALIZED VERTICALS")}
          </div>
          <h1
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: "clamp(28px,3.8vw,48px)",
              fontWeight: 800,
              letterSpacing: "-.03em",
              margin: "0 0 14px",
              lineHeight: 1.15,
              color: "#0c0c0d",
            }}
          >
            {t.navSectors}
          </h1>
          <p style={{ color: "#4b4b55", fontSize: 15, lineHeight: 1.6, maxWidth: 660, margin: 0, fontFamily: "'Geist', sans-serif" }}>
            {isCs
              ? "AI agenti a systémová integrace nasazená přímo do vašeho oborového provozu — bez zdlouhavých migrací a bez výměny zaběhnutých ERP systémů."
              : "Specialized AI agents and automated workflow layers deployed directly into your production ERP and operational software."}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
          {t.oboryCards.map((card) => {
            const link = CARD_LINKS[card.badge]?.[lang] || `/obory/${SECTOR_SLUGS_CS.ecommerce}`;
            const locked = isLockedHref(link);
            const body = (
                <SpotlightCard
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "24px 22px",
                    border: "1px solid rgba(12, 12, 13,.09)",
                    borderRadius: 16,
                    background: "#ffffff",
                    gap: 16,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 14 }}>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 11,
                          letterSpacing: ".06em",
                          color: accent,
                          textTransform: "uppercase",
                          padding: "3px 8px",
                          borderRadius: 4,
                          background: "rgba(4, 120, 87,.1)",
                          border: `1px solid ${accent}44`,
                          fontWeight: 700,
                        }}
                      >
                        {card.badge}
                      </span>
                      {locked ? (
                        <LockedTag isEn={!isCs} />
                      ) : (
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, color: accent, fontWeight: 700 }}>
                          PROZKOUMAT →
                        </span>
                      )}
                    </div>
                    <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 19, fontWeight: 700, margin: "0 0 10px", color: "#0c0c0d", lineHeight: 1.3 }}>
                      {card.title}
                    </h2>
                    <p style={{ color: "#4b4b55", fontSize: 13.5, lineHeight: 1.6, margin: 0, fontFamily: "'Geist', sans-serif" }}>
                      {card.text}
                    </p>
                  </div>

                  <div style={{ paddingTop: 14, borderTop: "1px solid rgba(12, 12, 13,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#4b4b55" }}>
                      {card.systems}
                    </span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: locked ? "#eab308" : "#8e8e98" }}>
                      {locked ? (isCs ? "KONCEPT / PŘIPRAVUJEME" : "CONCEPT / UPCOMING") : (isCs ? "PRODUKČNÍ PILOT" : "PRODUCTION PILOT")}
                    </span>
                  </div>
                </SpotlightCard>
            );
            return locked ? (
              <div key={card.badge} aria-disabled="true" style={{ display: "flex", opacity: 0.6 }}>
                {body}
              </div>
            ) : (
              <Link
                key={card.badge}
                href={link}
                style={{ textDecoration: "none", color: "inherit", display: "flex" }}
              >
                {body}
              </Link>
            );
          })}
        </div>
      </div>
    </main>
    </LightPage>
  );
}
