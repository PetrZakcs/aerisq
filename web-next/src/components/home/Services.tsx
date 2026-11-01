import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

const icons = [
  <svg key="0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="4" y1="9" x2="6" y2="9" />
    <line x1="4" y1="15" x2="6" y2="15" />
    <line x1="18" y1="9" x2="20" y2="9" />
    <line x1="18" y1="15" x2="20" y2="15" />
    <line x1="9" y1="4" x2="9" y2="6" />
    <line x1="15" y1="4" x2="15" y2="6" />
    <line x1="9" y1="18" x2="9" y2="20" />
    <line x1="15" y1="18" x2="15" y2="20" />
  </svg>,
  <svg key="1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="3" y1="7" x2="21" y2="17" />
    <line x1="21" y1="7" x2="3" y2="17" />
  </svg>,
  <svg key="2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="20" x2="4" y2="10" />
    <line x1="10" y1="20" x2="10" y2="4" />
    <line x1="16" y1="20" x2="16" y2="13" />
    <line x1="22" y1="20" x2="22" y2="8" />
  </svg>,
];

export default function Services({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section
      id="services"
      data-parity="services"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.servicesEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 16px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.servicesTitle}
      </h2>
      <p style={{ fontFamily: "'Geist', sans-serif", color: "#71717a", fontSize: 14, margin: "0 0 48px", maxWidth: 640 }}>{t.servicesSub}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))",
          gap: 0,
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: 6,
          overflow: "hidden",
          background: "rgba(255,255,255,.01)",
        }}
      >
        {t.pillars.map((pillar, i) => (
          <div
            key={pillar.tag}
            className={i < t.pillars.length - 1 ? "interactive-card tf-grid-line tf-grid-line-y" : "interactive-card"}
            style={{ padding: "40px 32px", background: "#0a0a0b", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 360 }}
          >
            <div>
              <div style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, color: accent }}>
                {icons[i]}
              </div>
              <div className="premium-tag" style={{ color: "#71717a", marginBottom: 10 }}>
                {pillar.tag}
              </div>
              <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 17, fontWeight: 700, margin: "0 0 16px", letterSpacing: "-.01em", lineHeight: 1.3 }}>{pillar.title}</h3>
              <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 13.5, lineHeight: 1.65, margin: "0 0 24px" }}>{pillar.desc}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {pillar.items.map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#d4d4d8" }}>
                  <span style={{ color: accent }}>▸</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
