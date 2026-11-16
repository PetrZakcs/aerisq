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
              ? "5 featured case studies + 15 more systems under NDA (20+ total)"
              : "5 veřejných případových studií + 15 dalších projektů pod NDA (celkem 20+)"}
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

        {/* +10 More Projects Under NDA Card */}
        <SpotlightCard
          style={{
            flex: "0 0 280px",
            minWidth: 260,
            maxWidth: 300,
            scrollSnapAlign: "start",
            padding: "10px 10px 14px",
            background: "linear-gradient(180deg, rgba(14, 20, 16, 0.85) 0%, rgba(9, 12, 10, 0.95) 100%)",
            border: "1px dashed rgba(52,211,153,0.4)",
            borderRadius: 14,
            display: "flex",
            flexDirection: "column",
            userSelect: "none",
          }}
          contentStyle={{ display: "flex", flexDirection: "column", gap: 10, height: "100%" }}
        >
          {/* Top Visual Box */}
          <div
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              borderRadius: 10,
              overflow: "hidden",
              position: "relative",
              background: "radial-gradient(circle at 50% 50%, rgba(52,211,153,0.18) 0%, rgba(8,11,9,0.98) 75%)",
              border: "1px solid rgba(52,211,153,0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: 12,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                background: "rgba(5,7,6,0.88)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(52,211,153,0.3)",
                borderRadius: 6,
                padding: "3px 7px",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: "'Geist Mono', monospace",
                fontSize: 9.5,
                color: accent,
              }}
            >
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
              <span>{isEn ? "UNDER NDA & IN BUILD" : "POD NDA & V BĚHU"}</span>
            </div>

            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 24, fontWeight: 900, color: "#ffffff", letterSpacing: "-0.02em" }}>
              +15 <span style={{ color: accent }}>{isEn ? "MORE" : "DALŠÍCH"}</span>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 10.5, color: "#a1a1aa", marginTop: 4 }}>
              {isEn ? "Automotive, retail, manufacturing & finance" : "Výroba, velkoobchod, automotive & právo"}
            </div>
          </div>

          {/* Category Tag */}
          <div>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 9.5,
                fontWeight: 700,
                color: accent,
                background: "rgba(52,211,153,0.1)",
                border: "1px solid rgba(52,211,153,0.3)",
                padding: "2px 6px",
                borderRadius: 4,
                letterSpacing: ".06em",
                textTransform: "uppercase",
              }}
            >
              {isEn ? "CUSTOM PIPELINES" : "CUSTOM SYSTÉMY NA MÍRU"}
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: 13.5,
              fontWeight: 700,
              color: "#ffffff",
              margin: 0,
              lineHeight: 1.35,
            }}
          >
            {isEn
              ? "20+ total active deployments & custom pipelines"
              : "Celkem 20+ rozjetých systémů a custom pipeline"}
          </h3>

          {/* Solution Points */}
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <li
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: 11,
                color: "#a1a1aa",
                lineHeight: 1.4,
                display: "flex",
                alignItems: "flex-start",
                gap: 6,
              }}
            >
              <span style={{ color: accent, fontSize: 11 }}>•</span>
              <span>
                {isEn
                  ? "Private shadow pilots in engineering, logistics & finance"
                  : "Privátní stínové piloty ve výrobě, velkoobchodu i financích"}
              </span>
            </li>
            <li
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: 11,
                color: "#a1a1aa",
                lineHeight: 1.4,
                display: "flex",
                alignItems: "flex-start",
                gap: 6,
              }}
            >
              <span style={{ color: accent, fontSize: 11 }}>•</span>
              <span>
                {isEn
                  ? "100% proprietary code deployed on client infrastructure"
                  : "100% kód klienta bez licenčních poplatků za uživatele"}
              </span>
            </li>
          </ul>

          {/* KPI Box */}
          <div
            style={{
              background: "rgba(52,211,153,0.06)",
              border: "1px solid rgba(52,211,153,0.2)",
              borderRadius: 8,
              padding: "8px 10px",
              margin: "0 4px",
            }}
          >
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, fontWeight: 800, color: accent }}>
              20+ {isEn ? "SYSTEMS IN MOTION" : "SYSTÉMŮ V REALIZACI"}
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 10.5, color: "#a1a1aa", lineHeight: 1.3 }}>
              {isEn ? "Have a specific industry? We will check fit" : "Máte specifický obor? Prověříme řešení"}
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
            <a href="#audit" style={{ color: accent, textDecoration: "none" }}>
              {isEn ? "Check your process →" : "Prověřit váš obor →"}
            </a>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
