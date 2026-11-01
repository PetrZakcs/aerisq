import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function SecurityGuarantees({ t }: { t: ReturnType<typeof getDictionary> }) {
  const cards = [
    { title: t.gdprTitle, desc: t.gdprDesc },
    { title: t.hallucTitle, desc: t.hallucDesc },
    { title: t.speedTitle, desc: t.speedDesc },
    { title: t.commitTitle, desc: t.commitDesc },
    { title: t.onpremTitle, desc: t.onpremDesc },
  ];
  return (
    <section
      data-parity="security"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.slaEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 40px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.slaTitle}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: 24 }}>
        {cards.map((card) => (
          <div key={card.title} className="interactive-card" style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: 6, padding: 26, background: "#0a0a0b" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".04em", marginBottom: 10, textTransform: "uppercase" }}>{card.title}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#a1a1aa", lineHeight: 1.6 }}>{card.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
