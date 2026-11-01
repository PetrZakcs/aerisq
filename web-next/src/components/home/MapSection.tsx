import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function MapSection({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section data-parity="map" style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,64px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 20 }}>{t.mapEyebrow}</div>
      <div style={{ position: "relative", width: "100%", maxWidth: 1100, margin: "0 auto", border: "1px solid rgba(255,255,255,.08)", borderRadius: 6, overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/world-map.png" alt="Map of AerisQ's engineering hub: Prague" style={{ width: "100%", height: "auto", display: "block" }} />
        <div style={{ position: "absolute", left: "53.3%", top: "17.8%", transform: "translate(-50%,-50%)" }}>
          <div style={{ position: "relative", width: 22, height: 22 }}>
            <span style={{ position: "absolute", inset: 0, margin: "auto", width: 22, height: 22, borderRadius: "50%", background: accent, opacity: 0.15 }} />
            <span style={{ position: "absolute", top: 8, left: 8, width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px 2px ${accent}` }} />
          </div>
          <div style={{ position: "absolute", left: 26, top: 2, whiteSpace: "nowrap", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700, color: "#fafafa", letterSpacing: ".05em", pointerEvents: "none" }}>
            PRAGUE
          </div>
        </div>
      </div>
      <p style={{ maxWidth: 640, margin: "20px auto 0", textAlign: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#71717a", lineHeight: 1.6 }}>{t.mapCaption}</p>
    </section>
  );
}
