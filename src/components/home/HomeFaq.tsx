import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function HomeFaq({ t }: { t: ReturnType<typeof getDictionary> }) {
  return (
    <section data-parity="faq" style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(28px,4vw,44px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
        {t.homeFaqEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 18px", maxWidth: 700, lineHeight: 1.25 }}>
        {t.homeFaqTitle}
      </h2>
      <div>
        {t.homeFaqItems.map((item) => (
          <details key={item.q} className="pg-faq-item">
            <summary>
              {item.q}
              <span className="plus">+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
