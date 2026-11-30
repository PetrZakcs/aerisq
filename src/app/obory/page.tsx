import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { LockedTag } from "@/components/ui/LockedTag";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { SECTOR_SLUGS_CS, SECTOR_SLUGS_EN, isLockedHref } from "@/lib/nav";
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
          {t.oboryCards.map((card, i) => {
            const link = CARD_LINKS[card.badge]?.[lang] || `/obory/${SECTOR_SLUGS_CS.ecommerce}`;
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
