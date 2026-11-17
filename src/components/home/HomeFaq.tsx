"use client";

import Link, { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";

export default function HomeFaq({ t }: { t: ReturnType<typeof getDictionary> }) {
  const lang = useLang();
  const isEn = lang === "en";

  return (
    <section
      id="faq"
      data-parity="faq"
      style={{
        maxWidth: 920,
        margin: "0 auto",
        padding: "clamp(48px, 6vw, 76px) clamp(20px, 4vw, 48px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div
        style={{
          fontFamily: "'Geist Mono', monospace",
          fontSize: 11.5,
          color: accent,
          letterSpacing: ".08em",
          marginBottom: 10,
          textTransform: "uppercase",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
        {t.homeFaqEyebrow}
      </div>
      <h2
        style={{
          fontFamily: "'Geist', -apple-system, sans-serif",
          fontSize: "clamp(24px, 3vw, 34px)",
          fontWeight: 800,
          letterSpacing: "-.03em",
          margin: "0 0 28px",
          maxWidth: 780,
          lineHeight: 1.25,
          color: "#fafafa",
        }}
      >
        {t.homeFaqTitle}
      </h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {t.homeFaqItems.map((item, idx) => (
          <details key={item.q} className="pg-faq-item">
            <summary>
              <span style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11.5,
                    color: accent,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item.q}</span>
              </span>
              <span className="plus">+</span>
            </summary>
            <p style={{ paddingLeft: 30 }}>{item.a}</p>
          </details>
        ))}
      </div>

      {/* Trust & Direct Consultation Bridge Banner */}
      <div
        style={{
          marginTop: 36,
          padding: "20px 24px",
          background: "linear-gradient(180deg, rgba(52, 211, 153, 0.05) 0%, rgba(10, 14, 12, 0.8) 100%)",
          border: "1px solid rgba(52, 211, 153, 0.2)",
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14.5, fontWeight: 700, color: "#fafafa", marginBottom: 4 }}>
            {isEn ? "Have a specific question about your software or workflows?" : "Máte specifický dotaz k vašemu systému nebo procesu?"}
          </div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: "#a1a1aa", maxWidth: 620, lineHeight: 1.5 }}>
            {isEn
              ? "We go through feasibility and real payback on a 20-minute consultation directly with the engineer who builds your solution."
              : "Projdeme proveditelnost i reálnou návratnost na 20minutové konzultaci přímo s tím, kdo vám řešení postaví."}
          </div>
        </div>
        <Link
          href="#audit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 18px",
            background: accent,
            color: "#04140d",
            fontFamily: "'Geist', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            borderRadius: 9999,
            textDecoration: "none",
            whiteSpace: "nowrap",
            boxShadow: "0 2px 14px rgba(52, 211, 153, 0.3)",
          }}
        >
          {t.bookCallBtn} →
        </Link>
      </div>
    </section>
  );
}
