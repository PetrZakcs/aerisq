"use client";

import { useState } from "react";
import type { getDictionary } from "@/lib/i18n";

const accent = "#34d399";
const TAB_KEYS = ["mfg", "hosp", "gastro", "real"] as const;
type TabKey = (typeof TAB_KEYS)[number];

export default function Hero({ t }: { t: ReturnType<typeof getDictionary> }) {
  const [activeTab, setActiveTab] = useState<TabKey>("mfg");
  const pipeline = t.heroPipelines[activeTab];
  return (
    <section
      data-parity="hero"
      style={{
        maxWidth: 1320,
        margin: "0 auto",
        padding: "clamp(40px,5vw,68px) clamp(20px,4vw,48px) clamp(40px,5.5vw,68px)",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(min(360px,100%),1fr))",
        gap: "clamp(36px,4.5vw,64px)",
        alignItems: "center",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: accent,
            letterSpacing: ".1em",
            marginBottom: 18,
            textTransform: "uppercase",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "4px 12px",
            background: "rgba(52,211,153,.06)",
            border: "1px solid rgba(52,211,153,.2)",
            borderRadius: 20,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
          {t.heroBadge}
        </div>

        <h1
          style={{
            fontFamily: "'Geist',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
            fontSize: "clamp(30px,3.4vw,46px)",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-.035em",
            margin: "0 0 20px",
            color: "#fafafa",
          }}
        >
          <span>{t.heroTitle1}</span>
          <span
            style={{
              display: "block",
              marginTop: 6,
              background: "linear-gradient(180deg,#ffffff 20%,#a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t.heroTitle2}
          </span>
        </h1>

        <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(15px,1.05vw,16.5px)", lineHeight: 1.68, color: "#a1a1aa", maxWidth: 540, margin: "0 0 28px" }}>
          {t.heroSub}
        </p>

        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 26 }}>
          <a
            href="#audit"
            style={{
              padding: "14px 26px",
              background: accent,
              color: "#04140d",
              border: "none",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "'Geist', sans-serif",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 20px rgba(52,211,153,.3)",
              textDecoration: "none",
            }}
          >
            {t.ctaDeployAI}
          </a>
          <a
            href="#roi"
            style={{
              padding: "14px 24px",
              background: "rgba(255,255,255,.03)",
              color: "#fafafa",
              border: "1px solid rgba(255,255,255,.14)",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "'Geist', sans-serif",
              textDecoration: "none",
            }}
          >
            {t.ctaBuildMVP}
          </a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", paddingTop: 18, borderTop: "1px solid rgba(255,255,255,.08)" }}>
          {[t.heroTrust1, t.heroTrust2, t.heroTrust3].map((trust) => (
            <div
              key={trust}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 11px",
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 20,
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#d4d4d8",
              }}
            >
              <span style={{ color: accent, fontWeight: "bold" }}>✓</span> {trust}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div
          style={{
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 10,
            background: "linear-gradient(180deg,#0d0d0f 0%,#070708 100%)",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0,0,0,.7), 0 0 40px rgba(52,211,153,.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderBottom: "1px solid rgba(255,255,255,.08)",
              background: "#050506",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#ef4444", opacity: 0.7 }} />
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#eab308", opacity: 0.7 }} />
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#22c55e", opacity: 0.7 }} />
              <span style={{ marginLeft: 8, fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>aerisq@live-runtime</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {TAB_KEYS.map((key) => {
                const active = key === activeTab;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    style={{
                      padding: "4px 9px",
                      borderRadius: 4,
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10.5,
                      cursor: "pointer",
                      transition: "all .15s",
                      border: `1px solid ${active ? accent : "rgba(255,255,255,.1)"}`,
                      background: active ? accent + "22" : "transparent",
                      color: active ? "#fafafa" : "#71717a",
                    }}
                  >
                    {t.heroPipelines[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ padding: "18px 20px", fontFamily: "'Geist Mono', monospace", fontSize: 12, lineHeight: 1.85, color: "#a1a1aa", minHeight: 160 }}>
            <div style={{ color: "#71717a", marginBottom: 4 }}>
              <span style={{ color: accent }}>$</span> {pipeline.cmd}
            </div>
            {pipeline.lines.map((line) => (
              <div key={line.pre}>
                <span style={{ color: "#71717a" }}>{line.pre}</span> → {line.text} <span style={{ color: accent }}>ok</span>
              </div>
            ))}
            <div style={{ marginTop: 6 }}>
              <span style={{ color: accent }}>$</span> status: <span style={{ color: "#fafafa", fontWeight: 600 }}>{pipeline.statusText}</span>
              <span style={{ display: "inline-block", width: 6, height: 12, background: accent, marginLeft: 4, verticalAlign: "middle" }} />
            </div>
          </div>

          <div style={{ padding: "16px 20px 20px", borderTop: "1px solid rgba(255,255,255,.08)", background: "rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
            <div style={{ textAlign: "center", flex: "1.2" }}>
              <div style={{ border: "1px solid rgba(255,255,255,.14)", borderRadius: 4, padding: "8px 4px", fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#d4d4d8", background: "rgba(255,255,255,.02)" }}>
                {pipeline.node1}
              </div>
            </div>
            <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,.1)", position: "relative", margin: "0 4px" }}>
              <span style={{ position: "absolute", top: -3, width: 8, height: 8, borderRadius: "50%", background: "#fafafa", animation: "flowDot 2.2s linear infinite" }} />
            </div>
            <div style={{ textAlign: "center", flex: "1.3" }}>
              <div style={{ border: `1px solid ${accent}`, borderRadius: 4, padding: "8px 4px", fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, background: "rgba(52,211,153,.08)", fontWeight: 600 }}>
                {pipeline.node2}
              </div>
            </div>
            <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,.1)", position: "relative", margin: "0 4px" }}>
              <span style={{ position: "absolute", top: -3, width: 8, height: 8, borderRadius: "50%", background: accent, animation: "flowDot 2.2s linear infinite", animationDelay: ".7s" }} />
            </div>
            <div style={{ textAlign: "center", flex: "1.2" }}>
              <div style={{ border: "1px solid rgba(255,255,255,.14)", borderRadius: 4, padding: "8px 4px", fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#d4d4d8", background: "rgba(255,255,255,.02)" }}>
                {pipeline.node3}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
