import type { Metadata } from "next";
import { getDictionary, resolveLang } from "@/lib/i18n";
import AuditCta from "@/components/home/AuditCta";
import PgDetailTemplate from "@/components/pages/PgDetailTemplate";
import PilotSectorDemo from "@/components/pilot/PilotSectorDemo";
import { NextSteps, PilotCompare } from "@/components/pilot/PilotExtras";
import { LightPage } from "@/components/light/LightChrome";
import { pilotContent } from "@/lib/pilotContent";
import { JsonLd, buildFaqPageSchema, buildServiceSchema } from "@/components/seo/JsonLd";

const TITLE = "14denní pilot za 25 000 Kč: analýza, roadmapa a první produkt | AerisQ";
const DESCRIPTION =
  "Za 14 pracovních dnů projdeme váš provoz, sepíšeme roadmapu a postavíme první funkční nástroj nad vašimi daty. 25 000 Kč, při pokračování je odečteme z ceny dalšího vývoje.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://aerisq.cz/pilot",
    languages: { cs: "https://aerisq.cz/pilot", en: "https://aerisq.cz/pilot?lang=en", "x-default": "https://aerisq.cz/pilot" },
  },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://aerisq.cz/pilot", siteName: "AerisQ", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};


export default async function PilotPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const isEn = lang === "en";
  const t = getDictionary(lang);
  const content = pilotContent[lang];

  const schemas = [
    buildServiceSchema({
      name: content.title,
      description: content.heroSub,
      url: isEn ? "https://aerisq.cz/pilot?lang=en" : "https://aerisq.cz/pilot",
      serviceType: isEn ? "14-day automation pilot" : "14denní pilot automatizace",
    }),
    buildFaqPageSchema(content.faq),
  ].filter(Boolean) as Record<string, unknown>[];

  return (
    <LightPage lang={lang}>
      <JsonLd data={schemas} />
      <PgDetailTemplate
        t={t}
        lang={lang}
        content={content}
        relatedLabel=""
        relatedEyebrow=""
        relatedLinks={[]}
        ctaHref="#audit"
        heroNote={
          isEn
            ? "After the call we send you a sketch of the solution for your operations. You pay nothing for it."
            : "Po hovoru vám pošleme náčrt řešení pro váš provoz. Nic za něj neplatíte."
        }
        afterHero={<PilotSectorDemo lang={lang} />}
        afterAudience={<PilotCompare lang={lang} />}
        hideClosing
      >
        <div className="lx-wrap lx-next-wrap">
          <NextSteps lang={lang} />
        </div>
        <AuditCta t={t} lang={lang} compact />
      </PgDetailTemplate>
    </LightPage>
  );
}
