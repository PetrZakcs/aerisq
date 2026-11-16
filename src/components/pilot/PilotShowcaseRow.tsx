"use client";

import { useRef, useState, useEffect } from "react";
import Link from "@/components/LangLink";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { Lang } from "@/lib/i18n";

const accent = "#34d399";

export interface BuiltSystemItem {
  slug: string;
  live?: boolean;
  image?: string;
  status: string;
  sectorLabel: string;
  title: string;
  kpi: string;
  kpiLabel: string;
  solutionPoints?: string[];
  subhead?: string;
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

  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    isDown.current = true;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeftPos.current = el.scrollLeft;
  };
  const handleMouseLeave = () => {
    isDown.current = false;
  };
  const handleMouseUp = () => {
    isDown.current = false;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current) return;
    e.preventDefault();
    const el = trackRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    el.scrollLeft = scrollLeftPos.current - walk;
  };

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
    const distance = 300;
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Track Controls Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          padding: "0 2px",
        }}
      >
        <div
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: 11,
            color: "#8e8e98",
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 6px ${accent}`,
            }}
          />
          <span>
            {isEn
              ? "Delivered production systems & live case studies"
              : "Dodané produkční systémy a případové studie"}
          </span>
        </div>

        {/* Scroll Buttons */}
        <div className="pilot-track-arrows" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label={isEn ? "Previous system" : "Předchozí projekt"}
            style={{
              width: 30,
              height: 30,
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
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label={isEn ? "Next system" : "Další projekt"}
            style={{
              width: 30,
              height: 30,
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
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Chief of Speed Style Horizontal Track */}
      <div
        ref={trackRef}
        className="case-studies-track m-swipe pilot-track"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          overflowX: "auto",
          gap: 16,
          paddingBottom: 16,
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          cursor: "grab",
        }}
      >
        {systems.map((cs) => (
          <SpotlightCard
            key={cs.slug}
            style={{
              flex: "0 0 280px",
              minWidth: 260,
              maxWidth: 300,
              scrollSnapAlign: "start",
              padding: "10px 10px 14px",
              background: "rgba(14, 14, 18, 0.75)",
              border: cs.live ? "1px solid rgba(52,211,153,0.22)" : "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              display: "flex",
              flexDirection: "column",
              userSelect: "none",
            }}
            contentStyle={{ display: "flex", flexDirection: "column", gap: 10, height: "100%" }}
          >
            {/* Top Photo / Visual Container (Chief of Speed Style) */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: 10,
                overflow: "hidden",
                position: "relative",
                background: "#080b09",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {cs.image ? (
                <img
                  src={cs.image}
                  alt={cs.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.9) contrast(1.05)",
                    transition: "transform .3s ease",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.04)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              ) : (
                /* Fallback Graphic Placeholder until user provides photos */
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "radial-gradient(circle at 50% 50%, rgba(52,211,153,0.12) 0%, rgba(10,14,12,0.95) 75%)",
                  }}
                >
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#8e8e98" }}>
                    [FOTO PROJEKTU]
                  </span>
                </div>
              )}

              {/* Status Badge Overlaid on Photo */}
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  left: 8,
                  background: "rgba(5,7,6,0.82)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6,
                  padding: "3px 7px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 9.5,
                  letterSpacing: ".04em",
                  color: cs.live ? accent : "#8e8e98",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: cs.live ? accent : "#8e8e98",
                    boxShadow: cs.live ? `0 0 5px ${accent}` : "none",
                  }}
                />
                <span>{cs.status.replace("V provozu v ", "").replace("Nasadili jsme v ", "").replace("V provozu u ", "")}</span>
              </div>
            </div>

            {/* Card Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "0 4px" }}>
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 9.5,
                  color: accent,
                  textTransform: "uppercase",
                  letterSpacing: ".06em",
                  fontWeight: 700,
                }}
              >
                {cs.sectorLabel}
              </div>

              <h3
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 13.5,
                  fontWeight: 750,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.3,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {cs.title}
              </h3>
            </div>

            {/* Compact Metric Pill */}
            <div
              style={{
                padding: "6px 8px",
                borderRadius: 6,
                background: "rgba(0,0,0,0.35)",
                border: "1px solid rgba(255,255,255,0.06)",
                margin: "0 4px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  fontWeight: 800,
                  color: accent,
                }}
              >
                {cs.kpi}
              </div>
              <div
                style={{
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 10.5,
                  color: "#a1a1aa",
                  lineHeight: 1.3,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {cs.kpiLabel}
              </div>
            </div>

            {/* Action Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 4px 0",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                fontFamily: "'Geist Mono', monospace",
                fontSize: 10.5,
                fontWeight: 700,
                marginTop: "auto",
              }}
            >
              <Link href={`/case-studies/${cs.slug}`} style={{ color: "#fafafa", textDecoration: "none" }}>
                {isEn ? "Solution detail →" : "Detail řešení →"}
              </Link>
              <a href="#audit" style={{ color: accent, textDecoration: "none" }}>
                {isEn ? "Demo on request →" : "Ukázka na hovoru →"}
              </a>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
