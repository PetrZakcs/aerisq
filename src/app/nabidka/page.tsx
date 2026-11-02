import Link from "@/components/LangLink";
import { getDictionary, resolveLang } from "@/lib/i18n";
import { offeringMenuItems } from "@/lib/nav";
import { offeringPages } from "@/lib/pageContent";

const accent = "#34d399";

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
    <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(56px,8vw,96px) clamp(20px,4vw,48px) clamp(64px,8vw,96px)" }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 16 }}>
        {isCs ? "02 · SLUŽBY & INŽENÝRING" : "02 · SERVICES & ENGINEERING"}
      </div>
      <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 16px", lineHeight: 1.1 }}>
        {t.navOffering}
      </h1>
      <p style={{ color: "#a1a1aa", fontSize: 15, lineHeight: 1.7, maxWidth: 640, margin: "0 0 40px", fontFamily: "'Geist', sans-serif" }}>
        {isCs
          ? "Od úvodní analýzy provozu až po produkční nasazení AI agentů a dlouhodobé SLA."
          : "From initial operations discovery to production AI agents and guaranteed 24/7 SLA."}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 24 }}>
        {items.map((item) => {
          const content = offeringPages[item.key]?.[lang];
          return (
            <Link
              key={item.key}
              href={item.href}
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
                  {item.idx} · {item.label}
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: accent, fontWeight: 700 }}>→</span>
              </div>
              <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 20, fontWeight: 700, margin: 0, color: "#fafafa" }}>
                {content?.title || item.label}
              </h2>
              <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.65, margin: 0, fontFamily: "'Geist', sans-serif", flex: 1 }}>
                {content?.heroSub || ""}
              </p>
              <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#71717a" }}>
                {content?.strip?.[0]?.k || "Discovery → Pilot → Provoz"}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

