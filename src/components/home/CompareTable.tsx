import Link from "@/components/LangLink";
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
                {row.isUs ? (
                  <div style={{ display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                      <span style={{ position: "relative", display: "inline-flex", width: 7, height: 7 }}>
                        <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                        <span style={{ position: "relative", width: 7, height: 7, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                      </span>
                      <span style={{ color: "#ffffff", fontWeight: 800, fontSize: 15 }}>{row.who}</span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 9.5,
                        fontWeight: 700,
                        color: accent,
                        background: "rgba(52, 211, 153, 0.12)",
                        border: "1px solid rgba(52, 211, 153, 0.3)",
                        padding: "2px 7px",
                        borderRadius: 4,
                        letterSpacing: ".06em",
                        textTransform: "uppercase",
                      }}
                    >
                      Doporučený model
                    </span>
                  </div>
                ) : (
                  row.who
                )}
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
            className="m-stack"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
              gap: 16,
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box",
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

          {/* Executive Keynote & Workshop Bridge */}
          {t.workshopBannerTitle && (
            <div
              style={{
                marginTop: 24,
                border: "1px solid rgba(52, 211, 153, 0.3)",
                borderRadius: 18,
                background: "radial-gradient(100% 100% at 50% 0%, rgba(52, 211, 153, 0.08) 0%, rgba(14, 16, 20, 0.95) 75%, #080a0c 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                padding: "clamp(22px, 3vw, 32px)",
                boxShadow: "0 20px 50px -15px rgba(0,0,0,0.8), 0 0 40px rgba(52,211,153,0.1), inset 0 1px 0 rgba(52,211,153,0.3)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "20%",
                  right: "20%",
                  height: 1,
                  background: "linear-gradient(90deg, transparent 0%, rgba(52,211,153,0.6) 50%, transparent 100%)",
                }}
              />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
                <div style={{ maxWidth: 780 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                      {t.workshopBannerEyebrow}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(19px, 2.2vw, 26px)", fontWeight: 800, color: "#fafafa", margin: "0 0 10px", lineHeight: 1.3, letterSpacing: "-.02em" }}>
                    {t.workshopBannerTitle}
                  </h3>
                  <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#a1a1aa", lineHeight: 1.6, margin: 0 }}>
                    {t.workshopBannerSub}
                  </p>
                </div>

                <Link
                  href={t.workshopBannerHref || "/nabidka/trenink-a-prednasky"}
                  className="attio-btn-primary no-glow"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 22px",
                    fontSize: 13.5,
                    fontWeight: 700,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    alignSelf: "flex-start",
                    flexShrink: 0,
                  }}
                >
                  <span>{t.workshopBannerCta.replace(/→/g, "").trim()}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>

              {/* 3 Value Pillars Strip */}
              <div
                className="workshop-pillars-strip"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))",
                  gap: 12,
                  paddingTop: 14,
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                {[t.workshopBannerItem1, t.workshopBannerItem2, t.workshopBannerItem3].filter(Boolean).map((val, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(52, 211, 153, 0.12)", border: "1px solid rgba(52, 211, 153, 0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
