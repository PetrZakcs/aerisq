import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function Manifesto({ t }: { t: ReturnType<typeof getDictionary> }) {
  const items = [t.manifesto1, t.manifesto2, t.manifesto3, t.manifesto4];
  return (
    <section
      data-parity="manifesto"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 28, textTransform: "uppercase" }}>
        {t.manifestoEyebrow}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))", gap: 32 }}>
        {items.map((item) => (
          <p key={item} style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(18px,2.2vw,24px)", fontWeight: 700, letterSpacing: "-.01em", lineHeight: 1.35, margin: 0, color: "#fafafa" }}>
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}
