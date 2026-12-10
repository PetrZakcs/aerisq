import type { Metadata } from "next";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { JsonLd, buildFaqPageSchema } from "@/components/seo/JsonLd";
import LightHome from "@/components/light/LightHome";
import { parseIndustryId } from "@/components/light/lightPersonalization";
import { SECTOR_FAQ } from "@/components/light/lightFaq";

const META = {
  cs: {
    title: "AerisQ · Automatizace provozu pro hotely, developery, řemesla a e-shopy",
    description:
      "Napojíme se na systémy, které už máte, a vezmeme vašim lidem ruční přepisování. Běží u hotelu, developera, realitní kanceláře, firmy na renovace i e-shopu. 14denní pilot za 25 000 Kč.",
  },
  en: {
    title: "AerisQ · Operations automation for hotels, developers, trades and online stores",
    description:
      "We connect to the systems you already have and take manual retyping off your team. Running at a hotel, a developer, an estate agency, a restoration company and an online store. A 14-day pilot for 25,000 CZK.",
  },
};

/** Own title/description per sector page, so /?obor=… can rank on its own instead of folding into the home page. */
const SECTOR_META: Record<string, { cs: { title: string; description: string }; en: { title: string; description: string } }> = {
  resort: {
    cs: {
      title: "AI pro hotely a resorty: odpovědi hostům, akce, směny i sklad | AerisQ",
      description: "Asistent napojený na váš PMS připraví odpověď hostovi v jeho jazyce, nabídku na svatbu i plán směn. Recepce jen schvaluje. Běží v butikovém hotelu s wellness a zhruba 30 pokoji, pilot do 14 dnů.",
    },
    en: {
      title: "AI for hotels and resorts: guest replies, events, shifts and stock | AerisQ",
      description: "An assistant connected to your PMS drafts guest replies in their language, event proposals and shift plans; the front desk only approves. Running at a boutique hotel with about 30 rooms.",
    },
  },
  developer: {
    cs: {
      title: "AI pro developery: prověrka pozemku, stavba ve 3D a rozpočty | AerisQ",
      description: "Katastr, záplavové území a terén v jednom přehledu za pár minut. Stav stavby ve 3D z fotek z telefonu. Spouštíme u developera, stavíme s našimi stavebními inženýry.",
    },
    en: {
      title: "AI for developers: plot checks, 3D site status and budgets | AerisQ",
      description: "Cadastre, flood zone and terrain in one overview within minutes, and site status in 3D from phone photos. Launching at a developer, built with our civil engineers.",
    },
  },
  makleri: {
    cs: {
      title: "AI pro realitní kanceláře: výběr zájemců, prověrka nemovitosti a odhad ceny | AerisQ",
      description: "Zájemci seřazení podle financování a vhodnosti, list vlastnictví prověřený do minuty a cena ze skutečných prodejů v okolí. Běží v realitní kanceláři.",
    },
    en: {
      title: "AI for estate agencies: picking enquirers, property checks and price estimates | AerisQ",
      description: "Enquirers ranked by financing and fit, title deeds checked within a minute and prices from real sales nearby. Running at an estate agency.",
    },
  },
  povrchy: {
    cs: {
      title: "AI pro renovace střech a fasád: výměra z 3D dat a dispečink | AerisQ",
      description: "Výměra střechy z 3D dat za pár vteřin, nabídka podle vašeho ceníku, týdenní plán part a zakázka od zálohy po doplatek. Běželo celou sezónu u firmy na renovace střech, fasád a dlažeb.",
    },
    en: {
      title: "AI for roof and facade restoration: 3D measurement and dispatch | AerisQ",
      description: "Roof area from 3D data in seconds, a quote from your price list, a weekly crew plan and every job from deposit to final bill. Ran all season at a restoration company.",
    },
  },
  ecommerce: {
    cs: {
      title: "AI pro e-shopy: vratky, platby a katalog bez přepisování | AerisQ",
      description: "Samoobslužné vratky s dobropisem ke schválení, platby spárované s objednávkami a popisy a fotky produktů z ceníků dodavatelů. Spuštěno v e-shopu, výsledky vyhodnotíme po sezóně.",
    },
    en: {
      title: "AI for online stores and warehouses: returns, credit notes, catalogue | AerisQ",
      description: "Self-service returns with credit notes for approval, payments matched to orders, and product copy and photos from supplier price lists. Launched at an online store; results after the season.",
    },
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const lang = resolveLang(sp.lang);
  const sector = parseIndustryId(sp.obor);
  const sectorMeta = sector && sector !== "all" ? SECTOR_META[sector]?.[lang] : undefined;
  const { title, description } = sectorMeta ?? META[lang];
  const csUrl = sectorMeta ? `https://aerisq.cz/?obor=${sector}` : "https://aerisq.cz";
  const enUrl = sectorMeta ? `https://aerisq.cz/?obor=${sector}&lang=en` : "https://aerisq.cz/?lang=en";
  const pageUrl = lang === "en" ? enUrl : csUrl;
  return {
    title: sectorMeta ? { absolute: title } : title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: { cs: csUrl, en: enUrl, "x-default": csUrl },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "AerisQ",
      type: "website",
      locale: lang === "en" ? "en_US" : "cs_CZ",
      images: [{ url: "https://aerisq.cz/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}


/**
 * Design test split by sector: two sectors show variant A, two show variant B.
 * Each pair has one sector with a live client reference, so neither side starts ahead.
 * ?v=a / ?v=b still forces a variant for previewing.
 */
const VARIANT_BY_SECTOR: Record<string, "a" | "b"> = {
  resort: "a",
  ecommerce: "a",
  developer: "b",
  makleri: "a",
  povrchy: "b",
};

function pickVariant(forced: unknown, industry: string | null): "a" | "b" {
  if (forced === "a" || forced === "b") return forced;
  return (industry && VARIANT_BY_SECTOR[industry]) || "a";
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const lang = resolveLang(resolved.lang);
  const initialIndustry = parseIndustryId(resolved.obor);
  const initialFocus = typeof resolved.fokus === "string" ? resolved.fokus : undefined;
  const t = getDictionary(lang);
  const variant = pickVariant(resolved.v, initialIndustry);
  const sectorFaq = initialIndustry ? SECTOR_FAQ[initialIndustry][lang === "en" ? "en" : "cs"] : [];
  const faqSchema = buildFaqPageSchema(sectorFaq.length ? sectorFaq : t.homeFaqItems);

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}
      <LightHome t={t} lang={lang} initialIndustry={initialIndustry} initialFocus={initialFocus} variant={variant} />
    </>
  );
}
