import type { getDictionary } from "@/lib/i18n";
import Link from "@/components/LangLink";

const accent = "#34d399";

export default function OpenWork({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section data-parity="open-work" style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(24px,3.5vw,36px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>{t.openWorkEyebrow}</div>
          <h2 style={{ fontSize: "clamp(20px,2.4vw,26px)", fontWeight: 800, letterSpacing: "-.01em", margin: 0 }}>{t.openWorkTitle}</h2>
        </div>
      </div>
      <div style={{ border: "1px solid rgba(255,255,255,.09)", borderRadius: 18, background: "rgba(14, 14, 18, 0.75)", backdropFilter: "blur(20px)", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
        <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 520 }}>{t.openWorkEmpty}</p>
        <Link
          href="/careers"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "11px 22px", background: "transparent", border: `1px solid ${accent}`, color: accent, borderRadius: 9999, textDecoration: "none", fontSize: 13, fontWeight: 600, fontFamily: "'Geist Mono', monospace", whiteSpace: "nowrap", cursor: "pointer", transition: "all .15s ease" }}
        >
          {t.openWorkCta}
        </Link>
      </div>
    </section>
  );
}
