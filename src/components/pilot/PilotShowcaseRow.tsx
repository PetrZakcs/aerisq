"use client";

import { useRef, useState, useEffect } from "react";
import Link from "@/components/LangLink";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { Lang } from "@/lib/i18n";

const accent = "#34d399";

export interface BuiltSystemItem {
  slug: string;
  live?: boolean;
  status: string;
  sectorLabel: string;
  title: string;
  kpi: string;
  kpiLabel: string;
  solutionPoints: string[];
  demo2dUrl?: string;
}

interface PilotShowcaseRowProps {
  systems: BuiltSystemItem[];
  lang: Lang;
}

export default function PilotShowcaseRow({ systems, lang }: PilotShowcaseRowProps) {
  const isEn = lang === "en";
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [systems]);

  const scroll = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = 340;
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Track Controls Bar for Desktop */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
          padding: "0 2px",
        }}
      >
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: "#71717a",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: accent,
            }}
          />
          <span>
            {isEn
              ? `${systems.length} live or active systems ready to explore`
              : `${systems.length} nasazených systémů připravených k vyzkoušení`}
          </span>
        </div>

        {/* Scroll Buttons */}
        <div className="pilot-track-arrows" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label={isEn ? "Previous system" : "Předchozí systém"}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.12)",
              background: canScrollLeft ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
              color: canScrollLeft ? "#fafafa" : "#52525b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: canScrollLeft ? "pointer" : "default",
              transition: "all .15s ease",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label={isEn ? "Next system" : "Další systém"}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.12)",
              background: canScrollRight ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
              color: canScrollRight ? "#fafafa" : "#52525b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: canScrollRight ? "pointer" : "default",
              transition: "all .15s ease",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* The Single Row Container */}
      <div
        ref={trackRef}
        className="case-studies-track m-swipe pilot-track"
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          overflowX: "auto",
          gap: 16,
          paddingBottom: 16,
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {systems.map((cs) => (
          <SpotlightCard
            key={cs.slug}
            style={{
              flex: "0 0 316px",
              minWidth: 290,
              maxWidth: 350,
              scrollSnapAlign: "start",
              padding: "22px 22px 20px",
              background: cs.live
                ? "linear-gradient(180deg, rgba(52,211,153,0.07) 0%, rgba(10,14,12,0.85) 100%)"
                : "rgba(14, 14, 18, 0.75)",
              border: cs.live ? "1px solid rgba(52,211,153,0.3)" : "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
            }}
            contentStyle={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10.5,
                letterSpacing: ".05em",
                textTransform: "uppercase",
                color: cs.live ? accent : "#71717a",
              }}
            >
              {cs.live ? (
                <span className="cs-live-dot" aria-hidden="true" />
              ) : (
                <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", border: "1px solid #71717a" }} />
              )}
              {cs.status}
            </div>

            <div>
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  color: accent,
                  textTransform: "uppercase",
                  letterSpacing: ".05em",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {cs.sectorLabel}
              </div>
              <h3
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.35,
                }}
              >
                {cs.title}
              </h3>
            </div>

            <div
              style={{
                padding: "10px 12px",
                borderRadius: 10,
                background: "rgba(0,0,0,0.3)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 13,
                  fontWeight: 800,
                  color: accent,
                  marginBottom: 2,
                }}
              >
                {cs.kpi}
              </div>
              <div
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 12,
                  color: "#a1a1aa",
                  lineHeight: 1.4,
                }}
              >
                {cs.kpiLabel}
              </div>
            </div>

            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 7,
                flex: 1,
              }}
            >
              {cs.solutionPoints.slice(0, 2).map((point) => (
                <li
                  key={point}
                  style={{
                    display: "flex",
                    gap: 8,
                    fontFamily: "'Geist', sans-serif",
                    fontSize: 13,
                    color: "#d4d4d8",
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: accent, flexShrink: 0 }} aria-hidden="true">
                    -
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 16px",
                paddingTop: 12,
                borderTop: "1px solid rgba(255,255,255,0.08)",
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                fontWeight: 700,
                marginTop: "auto",
              }}
            >
              <Link href={`/case-studies/${cs.slug}`} style={{ color: "#fafafa", textDecoration: "none" }}>
                {isEn ? "See the solution →" : "Prohlédnout řešení →"}
              </Link>
              {cs.demo2dUrl && (
                <Link href={cs.demo2dUrl} style={{ color: accent, textDecoration: "none" }}>
                  {isEn ? "Try the demo →" : "Vyzkoušet demo →"}
                </Link>
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}

