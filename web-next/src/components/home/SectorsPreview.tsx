import Link from "next/link";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function SectorsPreview({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      data-parity="sectors-preview"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.sectorsHomeEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 32px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.sectorsHomeTitle}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 20, marginBottom: 32 }}>
        {t.oboryCards.map((card) => (
          <SpotlightCard
            key={card.badge}
            style={{
              borderRadius: 10,
              background: "#0a0a0b",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <Link
              href={card.href || "/obory"}
              style={{
                textDecoration: "none",
                cursor: "pointer",
                padding: 28,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                height: "100%",
                boxSizing: "border-box",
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
              <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: 0, color: "#fafafa", letterSpacing: "-.01em" }}>{card.title}</h3>
              <p style={{ color: "#a1a1aa", fontSize: 13.5, lineHeight: 1.6, margin: 0, fontFamily: "'Geist', sans-serif", flex: 1 }}>{card.text}</p>
              <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.06)", fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
                {card.systems}
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>
      <a
        href="/obory"
        style={{
          display: "inline-block",
          background: "transparent",
          border: "1px solid rgba(255,255,255,.16)",
          color: "#fafafa",
          padding: "12px 22px",
          borderRadius: 4,
          fontFamily: "'Geist Mono', monospace",
          fontSize: 12.5,
          cursor: "pointer",
          textDecoration: "none",
        }}
      >
        {t.navSectorsAll} →
      </a>
    </section>
  );
}
