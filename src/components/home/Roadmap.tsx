"use client";

import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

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
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(28px,4vw,44px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 14, marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
            {t.roadmapEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 8px", maxWidth: 740, lineHeight: 1.25 }}>
            {t.roadmapTitle}
          </h2>
          <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 13.5, lineHeight: 1.55, margin: 0, maxWidth: 680 }}>
            {t.roadmapSub}
          </p>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            border: "1px solid rgba(52,211,153,.3)",
            borderRadius: 20,
            background: "rgba(52,211,153,.06)",
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: accent,
          }}
        >
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: accent, animation: "pulseDot 2s infinite" }} />
          {t.roadmapBadge}
        </div>
      </div>

      {/* Continuous Conduit Pipeline Line with Traveling Laser Pulse */}
      <div
        aria-hidden="true"
        style={{
          position: "relative",
          marginBottom: -1,
          height: 1,
          background: "linear-gradient(90deg, transparent 0%, rgba(52,211,153,0.4) 15%, rgba(255,255,255,0.15) 50%, transparent 100%)",
          overflow: "hidden",
        }}
      >
        <div className="conduit-laser-pulse" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))",
          gap: 16,
          position: "relative",
          zIndex: 1,
        }}
      >
        {phases.map((phase, i) => (
          <SpotlightCard
            key={phase.tag}
            style={{
              padding: "18px 16px",
              background: i === 0 ? "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,0.1) 0%, rgba(10,10,12,0.95) 100%)" : "linear-gradient(180deg, rgba(20,20,24,0.5) 0%, rgba(10,10,12,0.9) 100%)",
              border: `1px solid ${i === 0 ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.08)"}`,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 210,
              boxShadow: i === 0
                ? "0 20px 50px -15px rgba(52,211,153,0.12), inset 0 1px 0 rgba(255,255,255,0.15)"
                : "0 20px 40px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
              transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: i === 0 ? accent : "#71717a", fontWeight: 700, letterSpacing: ".06em" }}>
                  {phase.tag}
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", border: "1px solid rgba(255,255,255,0.08)", padding: "2px 6px", borderRadius: 3 }}>
                  KROK 0{i + 1}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: 16, fontWeight: 700, margin: "0 0 8px", letterSpacing: "-.02em", lineHeight: 1.35, color: "#fafafa" }}>
                {phase.title}
              </h3>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, marginBottom: 14 }}>
                {phase.time}
              </div>
              <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                {phase.desc}
              </p>
            </div>
            {phase.badge && (
              <div style={{ marginTop: 18, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ display: "inline-block", border: `1px solid ${accent}55`, color: accent, background: `${accent}12`, borderRadius: 4, padding: "4px 8px", fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: ".02em", fontWeight: 600 }}>
                  {phase.badge}
                </span>
              </div>
            )}
          </SpotlightCard>
        ))}
      </div>

      <div style={{ marginTop: 28, padding: "16px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <p style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12.5, lineHeight: 1.5, margin: 0, color: "#fafafa" }}>
          {t.processClosing}
        </p>
      </div>
    </section>
  );
}
