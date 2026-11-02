"use client";

import { useLang } from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";

export default function AboutPeople({ t }: { t: ReturnType<typeof getDictionary> }) {
  const isEn = useLang() === "en";
  const cards = [
    { title: t.aboutBizTitle, desc: t.aboutBizDesc, role: "BYZNYSOVÝ AUDIT & ROI" },
    { title: t.aboutAiTitle, desc: t.aboutAiDesc, role: isEn ? "ARCHITECTURE & SECURITY" : "ARCHITEKTURA & BEZPEČNOST" },
    { title: t.aboutSweTitle, desc: t.aboutSweDesc, role: isEn ? "PRODUCTION SOFTWARE ENGINEERING" : "PRODUKČNÍ SOFTWAROVÝ VÝVOJ" },
  ];

  return (
    <section
      data-parity="about"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(48px,6vw,80px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
        {t.aboutEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 36px", maxWidth: 740, lineHeight: 1.25 }}>
        {t.aboutTitle}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 20 }}>
        {cards.map((card) => (
          <SpotlightCard
            key={card.title}
            style={{
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: 8,
              padding: "32px 28px",
              background: "linear-gradient(180deg, rgba(20,20,24,0.5) 0%, rgba(10,10,12,0.95) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 220,
              boxShadow: "0 20px 40px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)",
              transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
                  {card.title}
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", border: "1px solid rgba(255,255,255,0.08)", padding: "2px 6px", borderRadius: 3 }}>
                  {card.role}
                </span>
              </div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: "#a1a1aa", lineHeight: 1.65 }}>
                {card.desc}
              </div>
            </div>
            <div style={{ marginTop: 20, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>
              {isEn ? "SENIOR ENGINEERS · DIRECT CONTACT" : "SENIOR INŽENÝŘI · PŘÍMÝ KONTAKT"}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
