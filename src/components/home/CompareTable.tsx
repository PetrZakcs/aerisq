import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function CompareTable({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      data-parity="compare"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
      }}
    >
      {/* 01 // Comparison Matrix */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
          {t.compareEyebrow}
        </div>
        <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,32px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 14px", maxWidth: 760, lineHeight: 1.25, color: "#ffffff" }}>
          {t.compareTitle}
        </h2>
        <p style={{ color: "#a1a1aa", fontFamily: "'Geist', sans-serif", fontSize: 14.5, lineHeight: 1.6, margin: "0 0 24px", maxWidth: 720 }}>
          {t.compareSub || "Přehledné srovnání přístupů na trhu: od obecného poradenství přes agenturní kódování až po systémové inženýrství v ERP."}
        </p>

        <div className="compare-grid">
          <div className="compare-row compare-head">
            <div className="compare-cell">{t.compareColWho}</div>
            <div className="compare-cell">{t.compareColWhat}</div>
            <div className="compare-cell">{t.compareColWhere}</div>
          </div>
          {t.compareRows.map((row) => (
            <div key={row.who} className={row.isUs ? "compare-row is-us" : "compare-row"}>
              <div className="compare-cell compare-who" data-label={t.compareColWho}>
                {row.who}
              </div>
              <div className="compare-cell" data-label={t.compareColWhat}>
                {row.what}
              </div>
              <div className="compare-cell" data-label={t.compareColWhere}>
                {row.where}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 02 // "Nejsme pro každého" / Who we are NOT for */}
      {t.notForEveryoneItems && (
        <div style={{ paddingTop: 16 }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#fb7185", letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
            {t.notForEveryoneEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,32px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 14px", maxWidth: 760, lineHeight: 1.25, color: "#ffffff" }}>
            {t.notForEveryoneTitle}
          </h2>
          <p style={{ color: "#a1a1aa", fontFamily: "'Geist', sans-serif", fontSize: 14.5, lineHeight: 1.6, margin: "0 0 28px", maxWidth: 760 }}>
            {t.notForEveryoneSub}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
              gap: 16,
            }}
          >
            {t.notForEveryoneItems.map((item, idx) => (
              <SpotlightCard
                key={item.title}
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 16,
                  padding: "22px 20px",
                  background: "rgba(14, 14, 18, 0.8)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: "#fb7185",
                      background: "rgba(251, 113, 133, 0.1)",
                      border: "1px solid rgba(251, 113, 133, 0.25)",
                      borderRadius: 6,
                      padding: "2px 8px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, fontWeight: 700, color: "#fafafa" }}>
                    {item.title}
                  </span>
                </div>
                <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, lineHeight: 1.55, color: "#a1a1aa", margin: 0 }}>
                  {item.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
