import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function Roadmap({ t }: { t: ReturnType<typeof getDictionary> }) {
  const phases = [
    { tag: t.phase01Tag, title: t.phase01Title, time: t.phase01Time, desc: t.phase01Desc, badge: t.phase01Badge },
    { tag: t.phase02Tag, title: t.phase02Title, time: t.phase02Time, desc: t.phase02Desc },
    { tag: t.phase03Tag, title: t.phase03Title, time: t.phase03Time, desc: t.phase03Desc },
    { tag: t.phase04Tag, title: t.phase04Title, time: t.phase04Time, desc: t.phase04Desc },
    { tag: t.phase05Tag, title: t.phase05Title, time: t.phase05Time, desc: t.phase05Desc },
  ];

  return (
    <section
      data-parity="roadmap"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
            {t.roadmapEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 12px", maxWidth: 700, lineHeight: 1.25 }}>
            {t.roadmapTitle}
          </h2>
          <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 15, lineHeight: 1.6, margin: 0, maxWidth: 680 }}>{t.roadmapSub}</p>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 20,
            background: "rgba(255,255,255,.03)",
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: accent,
          }}
        >
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: accent }} />
          {t.roadmapBadge}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))", gap: 0, border: "1px solid rgba(255,255,255,.08)", borderRadius: 6, overflow: "hidden" }}>
        {phases.map((phase, i) => (
          <div
            key={phase.tag}
            className={i < phases.length - 1 ? "interactive-card tf-grid-line tf-grid-line-y" : "interactive-card"}
            style={{ padding: "28px 24px", background: "#0a0a0b", display: i === 0 ? "flex" : undefined, flexDirection: i === 0 ? "column" : undefined, justifyContent: i === 0 ? "space-between" : undefined }}
          >
            <div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".06em", marginBottom: 12 }}>{phase.tag}</div>
              <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 16, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-.01em" }}>{phase.title}</h3>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#71717a", marginBottom: 14 }}>{phase.time}</div>
              <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 13.5, lineHeight: 1.6, margin: i === 0 ? "0 0 16px" : 0 }}>{phase.desc}</p>
            </div>
            {phase.badge && (
              <div style={{ display: "inline-block", border: `1px solid ${accent}`, color: accent, borderRadius: 4, padding: "5px 8px", fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: ".02em" }}>
                {phase.badge}
              </div>
            )}
          </div>
        ))}
      </div>
      <p style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(14px,1.6vw,17px)", fontWeight: 600, letterSpacing: "-.01em", lineHeight: 1.5, maxWidth: 720, margin: "28px 0 0", color: "#fafafa" }}>
        {t.processClosing}
      </p>
    </section>
  );
}
