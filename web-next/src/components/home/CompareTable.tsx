import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function CompareTable({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      data-parity="compare"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.compareEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 40px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.compareTitle}
      </h2>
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
    </section>
  );
}
