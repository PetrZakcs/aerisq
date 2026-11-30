import type { Metadata } from "next";
import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";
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

const accent = "#047857";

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
            {isCs ? "02 · SLUŽBY & DIGITÁLNÍ ARCHITEKTURA" : "02 · SERVICES & DIGITAL ARCHITECTURE"}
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
            {t.navOffering}
          </h1>
          <p style={{ color: "#4b4b55", fontSize: 15, lineHeight: 1.6, maxWidth: 660, margin: 0, fontFamily: "'Geist', sans-serif" }}>
            {isCs
              ? "Od posouzení proveditelnosti přes 14denní pilot až po škálování a systémovou integraci s doporučeným SLA."
              : "From an initial feasibility assessment and the 14-Day Pilot to scaling and system integration with recommended SLA."}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
          {items.map((item) => {
            const content = offeringPages[item.key]?.[lang];
            return (
              <Link
                key={item.key}
                href={item.href}
                style={{ textDecoration: "none", color: "inherit", display: "flex" }}
              >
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
                        {item.idx} {"//"} {item.label}
                      </span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13, color: accent, fontWeight: 700 }}>
                        DETAIL →
                      </span>
                    </div>
                    <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 19, fontWeight: 700, margin: "0 0 10px", color: "#0c0c0d", lineHeight: 1.3 }}>
                      {content?.title || item.label}
                    </h2>
                    <p style={{ color: "#4b4b55", fontSize: 13.5, lineHeight: 1.6, margin: 0, fontFamily: "'Geist', sans-serif" }}>
                      {content?.heroSub || ""}
                    </p>

                    {content?.metrics && content.metrics.length > 0 && (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(90px, 100%), 1fr))", gap: 8, marginTop: 16 }}>
                        {content.metrics.slice(0, 3).map((m) => (
                          <div
                            key={m.lbl}
                            style={{
                              padding: "8px 10px",
                              borderRadius: 8,
                              background: "rgba(12, 12, 13,0.03)",
                              border: "1px solid rgba(12, 12, 13,0.06)",
                            }}
                          >
                            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14.5, fontWeight: 800, color: accent }}>
                              {m.val}
                            </div>
                            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#4b4b55", marginTop: 2, lineHeight: 1.2 }}>
                              {m.lbl}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ paddingTop: 14, borderTop: "1px solid rgba(12, 12, 13,.08)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#4b4b55" }}>
                      {content?.strip?.[0]?.k || (isCs ? "Discovery → Pilot → Provoz" : "Discovery → Pilot → Live")}
                    </span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#74747f" }}>
                      {isCs ? "PILOT: 14 PRAC. DNŮ" : "PILOT: 14 BUSINESS DAYS"}
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
    </LightPage>
  );
}

