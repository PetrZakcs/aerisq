import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SECTOR_SLUGS_CS, SECTOR_SLUGS_EN, isLockedHref, sectorHref } from "@/lib/nav";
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
      ? "AI agenti a systémová integrace nasazená přímo do vašeho oborového provozu, bez zdlouhavých migrací a bez výměny zaběhnutých ERP systémů."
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

const CARD_LINKS: Record<string, { cs: string; en: string }> = {
  "E-Commerce & Logistika": { cs: sectorHref("ecommerce", "cs"), en: sectorHref("ecommerce", "en") },
  "E-Commerce & Logistics": { cs: sectorHref("ecommerce", "cs"), en: sectorHref("ecommerce", "en") },
  "Hotelnictví & Gastro": { cs: sectorHref("hospitality", "cs"), en: sectorHref("hospitality", "en") },
  "Hotels & Restaurants": { cs: sectorHref("hospitality", "cs"), en: sectorHref("hospitality", "en") },
  "Strojírenství & Výroba": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Machining & Manufacturing": { cs: `/obory/${SECTOR_SLUGS_CS.manufacturing}`, en: `/industries/${SECTOR_SLUGS_EN.manufacturing}` },
  "Reality, Development & Stavby": { cs: sectorHref("realestate", "cs"), en: sectorHref("realestate", "en") },
  "Real Estate, Development & Construction": { cs: sectorHref("realestate", "cs"), en: sectorHref("realestate", "en") },
  "Developeři & Reality": { cs: sectorHref("realestate", "cs"), en: sectorHref("realestate", "en") },
  "Real Estate Developers": { cs: sectorHref("realestate", "cs"), en: sectorHref("realestate", "en") },
  "Realizace & Stavby": { cs: sectorHref("realestate", "cs"), en: sectorHref("realestate", "en") },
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
      <main className="lx-sub">
        <header className="lx-wrap lx-sub-hero">
          <span className="lx-eyebrow">{isCs ? "Obory" : "Sectors"}</span>
          <h1 className="lx-h1 is-left">{isCs ? "Kde už asistivní AI pracuje" : "Where assistive AI already works"}</h1>
          <p className="lx-lead is-left">
            {isCs
              ? "Každý obor má jiné systémy a jiné úzké hrdlo. Napojíme se na ty vaše a začneme jedním procesem, který vás dnes stojí nejvíc času."
              : "Every sector has different systems and a different bottleneck. We connect to yours and start with the one process that costs you the most time today."}
          </p>
        </header>

        <section className="lx-wrap lx-sector-list" aria-label={isCs ? "Seznam oborů" : "Sector list"}>
          {/* Locked sectors (machining) are not listed at all since 10 Dec 2026. */}
          {t.oboryCards.filter((card) => !isLockedHref(CARD_LINKS[card.badge]?.[lang])).map((card, i) => {
            const link = CARD_LINKS[card.badge]?.[lang] || sectorHref("ecommerce", "cs");
            const locked = isLockedHref(link);
            const systems = card.systems.split("·").map((s) => s.trim()).filter(Boolean);
            const inner = (
              <>
                <span className="lx-sl-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="lx-sl-main">
                  <h2>{card.title}</h2>
                  <p>{card.text}</p>
                </div>
                <ul className="lx-sl-sys" aria-label={isCs ? "Napojené systémy" : "Connected systems"}>
                  {systems.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="lx-sl-go">
                  {locked ? <LockedTag isEn={!isCs} /> : <>{isCs ? "Projít obor" : "View sector"} <i aria-hidden="true">→</i></>}
                </span>
              </>
            );
            return locked ? (
              <div key={card.badge} className="lx-sl-row is-locked" aria-disabled="true">
                {inner}
              </div>
            ) : (
              <Link key={card.badge} href={link} className={`lx-sl-row${i === 0 ? " is-first" : ""}`}>
                {inner}
              </Link>
            );
          })}
        </section>

        <section className="lx-wrap lx-sub-cta">
          <div>
            <h2>{isCs ? "Váš obor v seznamu není?" : "Your sector is not listed?"}</h2>
            <p>
              {isCs
                ? "Na tom nezáleží tolik jako na procesu. Za 20 minut zjistíme, jestli se dá napojit a co by přinesl."
                : "That matters less than the process. In 20 minutes we find out whether it can be connected and what it would bring."}
            </p>
          </div>
          <div className="lx-ctas">
            <Link href="/#audit" className="lx-btn lx-btn-dark">
              {isCs ? "Domluvit 20 minut" : "Book 20 minutes"} <i aria-hidden="true">→</i>
            </Link>
            <Link href="/pilot" className="lx-btn lx-btn-light">
              {isCs ? "Jak funguje pilot" : "How the pilot works"}
            </Link>
          </div>
        </section>
      </main>
    </LightPage>
  );
}
