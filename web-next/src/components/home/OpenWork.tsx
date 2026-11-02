import type { getDictionary } from "@/lib/i18n";
import Link from "@/components/LangLink";

const accent = "#34d399";

export default function OpenWork({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section data-parity="open-work" style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px,6vw,64px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 14 }}>{t.openWorkEyebrow}</div>
          <h2 style={{ fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.01em", margin: 0 }}>{t.openWorkTitle}</h2>
        </div>
      </div>
      <div style={{ border: "1px solid rgba(255,255,255,.1)", borderRadius: 6, background: "#0a0a0a", padding: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 520 }}>{t.openWorkEmpty}</p>
        <Link
          href="/careers"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "11px 20px", background: "transparent", border: `1px solid ${accent}`, color: accent, borderRadius: 4, textDecoration: "none", fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap", cursor: "pointer" }}
        >
          {t.openWorkCta}
        </Link>
      </div>
    </section>
  );
}
