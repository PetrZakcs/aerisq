import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function StatusBar({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <div style={{ position: "relative", zIndex: 39, padding: "5px clamp(20px,4vw,48px)", background: "rgba(0,0,0,.9)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(255,255,255,.06)", display: "flex", justifyContent: "flex-end", flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, color: "#71717a", letterSpacing: ".02em", flexWrap: "wrap", justifyContent: "flex-end" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block", animation: "pulseDot 2s infinite" }} />
        {t.statusBarLine}
      </div>
    </div>
  );
}
