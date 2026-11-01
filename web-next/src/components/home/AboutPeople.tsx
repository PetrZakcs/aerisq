import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function AboutPeople({ t }: { t: ReturnType<typeof getDictionary> }) {
  const cards = [
    { title: t.aboutBizTitle, desc: t.aboutBizDesc },
    { title: t.aboutAiTitle, desc: t.aboutAiDesc },
    { title: t.aboutSweTitle, desc: t.aboutSweDesc },
  ];
  return (
    <section
      data-parity="about"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.aboutEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 40px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.aboutTitle}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 24 }}>
        {cards.map((card) => (
          <div key={card.title} className="interactive-card" style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: 6, padding: 28, background: "#0a0a0b" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".04em", marginBottom: 12, textTransform: "uppercase" }}>{card.title}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#a1a1aa", lineHeight: 1.65 }}>{card.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
