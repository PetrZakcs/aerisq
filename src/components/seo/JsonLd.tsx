import React from "react";

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  const payload = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map((item) => Object.fromEntries(Object.entries(item).filter(([key]) => key !== "@context"))),
      }
    : data;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AerisQ",
    url: "https://aerisq.cz",
    logo: "https://aerisq.cz/logo.png",
    image: "https://aerisq.cz/og-image.png",
    description:
      "Přední české inženýrské studio specializované na asistivní AI a provozní automatizaci pro hotelnictví, resorty a realitní development. Stavíme AI recepční, integrace s hotelovými PMS a expresní prověrky parcel. Funkční pilot nasadíme do 14 pracovních dnů.",
    email: "petr@aerisq.cz",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "technical consulting",
      email: "petr@aerisq.cz",
      availableLanguage: ["cs", "en"],
    },
    knowsAbout: [
      "AI pro hotelnictví a resorty",
      "Asistivní AI recepční a komunikace s hosty (PMS Mews, PrevIO, HotelTime)",
      "Vytěžování dodacích listů v gastronomii a hotelových skladech",
      "AI prověrka parcel a katastrální analýzy pro development (ČÚZK)",
      "Digitální dvojčata staveb a 3D fotogrammetrie",
      "Asistivní AI a Human-in-the-Loop systémy",
      "Integrace do ERP, CRM a provozních systémů",
      "3D LiDAR výpočet ploch střech a povrchů (ČÚZK DMP 1G)",
      "Dispečink terénních služeb a mobilních montážních part",
      "Automatizace fakturace a plateb",
      "RAG architektura",
      "Zero Data Retention",
      "On-Premise AI modely",
    ],
    sameAs: [
      "https://www.linkedin.com/company/aerisq",
    ],
    areaServed: [
      { "@type": "Country", name: "Czech Republic" },
      { "@type": "Country", name: "Slovakia" },
      { "@type": "AdministrativeArea", name: "European Union" },
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AerisQ",
    url: "https://aerisq.cz",
    inLanguage: ["cs", "en"],
    description:
      "AI automatizace firemních procesů bez výměny vašeho ERP. Asistivní AI agenti do provozu.",
  };
}

export function buildFaqPageSchema(
  faqs?: ReadonlyArray<{ q: string; a: string }> | Array<{ q: string; a: string }>
) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  url,
  serviceType,
}: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType: serviceType || "AI Automation & Enterprise Integration",
    provider: {
      "@type": "Organization",
      name: "AerisQ",
      url: "https://aerisq.cz",
    },
    areaServed: {
      "@type": "Country",
      name: "Czech Republic",
    },
    termsOfService: "https://aerisq.cz/terms",
  };
}

export function buildCaseStudySchema({
  title,
  description,
  url,
  image,
  datePublished,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url,
    image: image || "https://aerisq.cz/og-image.png",
    datePublished: datePublished || "2026-10-01",
    author: {
      "@type": "Organization",
      name: "AerisQ",
      url: "https://aerisq.cz",
    },
    publisher: {
      "@type": "Organization",
      name: "AerisQ",
      logo: {
        "@type": "ImageObject",
        url: "https://aerisq.cz/logo.png",
      },
    },
    inLanguage: "cs",
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
