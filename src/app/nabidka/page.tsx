import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";
import { LightPage } from "@/components/light/LightChrome";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const isCs = lang === "cs";

  return {
    title: isCs ? "Nabídka služeb & Inženýrské modely · AerisQ" : "Services & Engineering Solutions · AerisQ",
    description: isCs
      ? "AI asistenti napojení na vaše ERP a další systémy, on-premise nasazení na vlastním hardwaru a praktické AI workshopy pro vedení firem."
      : "AI assistants connected to your ERP and other systems, on-premise deployment on private hardware, and practical AI workshops for leadership.",
    alternates: {
      canonical: isCs ? "https://aerisq.cz/nabidka" : "https://aerisq.cz/services",
      languages: {
        "cs": "https://aerisq.cz/nabidka",
        "en": "https://aerisq.cz/services",
      },
    },
    openGraph: {
      title: isCs ? "Nabídka služeb & Inženýrské modely · AerisQ" : "Services & Engineering Solutions · AerisQ",
      description: isCs
        ? "AI asistenti napojení na vaše ERP, on-premise nasazení a workshopy."
        : "AI assistants connected to your ERP, on-premise deployment and workshops.",
      url: isCs ? "https://aerisq.cz/nabidka" : "https://aerisq.cz/services",
      siteName: "AerisQ",
      type: "website",
      images: [
        {
          url: "https://aerisq.cz/og-image.png",
          width: 1200,
          height: 630,
          alt: "Nabídka služeb AerisQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isCs ? "Nabídka služeb & Inženýrské modely · AerisQ" : "Services & Engineering Solutions · AerisQ",
      description: isCs
        ? "AI asistenti napojení na vaše ERP, on-premise nasazení a workshopy."
        : "AI assistants connected to your ERP, on-premise deployment and workshops.",
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

export default async function OfferingHubPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);
  const isCs = lang === "cs";
  const items = offeringMenuItems(t, lang);

  return (
    <LightPage lang={lang}>
      <main className="lx-sub">
        <header className="lx-wrap lx-sub-hero">
          <span className="lx-eyebrow">{isCs ? "Nabídka" : "Services"}</span>
          <h1 className="lx-h1 is-left">{isCs ? "Jak s námi můžete pracovat" : "How you can work with us"}</h1>
          <p className="lx-lead is-left">
            {isCs
              ? "Od posouzení proveditelnosti přes 14denní pilot až po provoz, napojení na další systémy a servisní podporu."
              : "From a feasibility review and the 14-day pilot to operation, further integrations and support."}
          </p>
        </header>

        <section className="lx-wrap lx-sector-list" aria-label={isCs ? "Služby" : "Services"}>
          {items.map((item, i) => {
            const content = offeringPages[item.key]?.[lang];
            const metrics = content?.metrics?.slice(0, 3) || [];
            return (
              <Link key={item.key} href={item.href} className="lx-sl-row">
                <span className="lx-sl-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="lx-sl-main">
                  <h2>{content?.title || item.label}</h2>
                  <p>{content?.heroSub || ""}</p>
                </div>
                <ul className="lx-sl-metrics">
                  {metrics.map((m) => (
                    <li key={m.lbl}>
                      <b>{m.val}</b>
                      <span>{m.lbl}</span>
                    </li>
                  ))}
                </ul>
                <span className="lx-sl-go">
                  {isCs ? "Detail" : "Details"} <i aria-hidden="true">→</i>
                </span>
              </Link>
            );
          })}
        </section>

        <section className="lx-wrap lx-sub-cta">
          <div>
            <h2>{isCs ? "Nevíte, čím začít?" : "Not sure where to start?"}</h2>
            <p>
              {isCs
                ? "Většina firem začíná 14denním pilotem na jednom procesu. Když pokračujete, celých 25 000 Kč odečteme z implementace."
                : "Most companies start with the 14-day pilot on one process. If you continue, the full 25,000 CZK is credited to the implementation."}
            </p>
          </div>
          <div className="lx-ctas">
            <Link href="/pilot" className="lx-btn lx-btn-dark">
              {isCs ? "14denní pilot" : "14-day pilot"} <i aria-hidden="true">→</i>
            </Link>
            <Link href="/#audit" className="lx-btn lx-btn-light">
              {isCs ? "Domluvit 20 minut" : "Book 20 minutes"}
            </Link>
          </div>
        </section>
      </main>
    </LightPage>
  );
}
