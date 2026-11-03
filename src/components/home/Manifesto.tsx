import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function Manifesto({ t }: { t: ReturnType<typeof getDictionary> }) {
  const items = [t.manifesto1, t.manifesto2, t.manifesto3, t.manifesto4];
  return (
    <section
      data-parity="manifesto"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(24px,3.5vw,40px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.manifestoEyebrow}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))", gap: 16 }}>
        {items.map((item) => (
          <p key={item} style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(15px,1.6vw,18px)", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.35, margin: 0, color: "#fafafa" }}>
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}
