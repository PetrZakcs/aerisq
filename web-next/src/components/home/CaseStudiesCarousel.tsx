"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/LangLink";
import type { getDictionary } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";

const accent = "#34d399";

export default function CaseStudiesCarousel({ t }: { t: ReturnType<typeof getDictionary> }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = t.homeCaseStudies.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let paused = false;

    const updateActive = () => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>(".case-study-card"));
      const scrollLeft = track.scrollLeft;
      let idx = 0;
      let minDiff = Infinity;
      cards.forEach((card, i) => {
        const diff = Math.abs(card.offsetLeft - track.offsetLeft - scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          idx = i;
        }
      });
      setActive(idx);
      cards.forEach((card, i) => card.classList.toggle("active-card", i === idx));
    };

    const scrollNext = () => {
      const cards = track.querySelectorAll<HTMLElement>(".case-study-card");
      const firstCard = cards[0];
      const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 564;
      const maxScroll = track.scrollWidth - track.clientWidth - 15;
      if (track.scrollLeft >= maxScroll) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
      setTimeout(updateActive, 350);
    };

    const scrollPrev = () => {
      const cards = track.querySelectorAll<HTMLElement>(".case-study-card");
      const firstCard = cards[0];
      const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 564;
      if (track.scrollLeft <= 15) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
      setTimeout(updateActive, 350);
    };

    let timer: ReturnType<typeof setInterval> | null = null;
    const startTimer = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (!paused && track.offsetParent !== null) scrollNext();
      }, 4500);
    };

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };
    const onTouchStart = () => {
      paused = true;
    };
    const onTouchEnd = () => {
      setTimeout(() => {
        paused = false;
      }, 2000);
    };

    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);
    track.addEventListener("touchstart", onTouchStart);
    track.addEventListener("touchend", onTouchEnd);
    track.addEventListener("scroll", updateActive);

    const prevBtn = document.getElementById("casePrevBtn");
    const nextBtn = document.getElementById("caseNextBtn");
    const onPrevClick = (e: Event) => {
      e.preventDefault();
      scrollPrev();
      startTimer();
    };
    const onNextClick = (e: Event) => {
      e.preventDefault();
      scrollNext();
      startTimer();
    };
    prevBtn?.addEventListener("click", onPrevClick);
    nextBtn?.addEventListener("click", onNextClick);

    updateActive();
    startTimer();

    return () => {
      if (timer) clearInterval(timer);
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchend", onTouchEnd);
      track.removeEventListener("scroll", updateActive);
      prevBtn?.removeEventListener("click", onPrevClick);
      nextBtn?.removeEventListener("click", onNextClick);
    };
  }, []);

  return (
    <section
      data-parity="case-studies"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
            {t.thinkEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(24px,3vw,34px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 12px", maxWidth: 700, lineHeight: 1.25 }}>
            {t.thinkTitle}
          </h2>
          <p style={{ color: "#71717a", fontFamily: "'Geist Mono', monospace", fontSize: 13, lineHeight: 1.6, margin: 0, maxWidth: 640 }}>{t.thinkSub}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <Link
            href="/case-studies"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              color: accent,
              textDecoration: "none",
              cursor: "pointer",
              letterSpacing: ".04em",
              marginRight: 8,
              fontWeight: 700,
            }}
          >
            {t.allCaseStudiesLink || "Všechny případové studie →"}
          </Link>
          <Badge variant="live">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </Badge>
          <div style={{ display: "flex", gap: 8 }}>
            <button id="casePrevBtn" className="case-nav-btn" aria-label="Předchozí případová studie">
              ←
            </button>
            <button id="caseNextBtn" className="case-nav-btn" aria-label="Další případová studie">
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="case-studies-track"
        style={{ display: "flex", gap: 24, overflowX: "auto", padding: "8px 4px 20px", scrollSnapType: "x mandatory", scrollBehavior: "smooth" }}
      >
        {t.homeCaseStudies.map((cs) => (
          <SpotlightCard
            key={cs.title}
            className="case-study-card"
            style={{
              flex: "0 0 min(540px,85vw)",
              scrollSnapAlign: "start",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 10,
              background: "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,.03) 0%, #080809 100%)",
            }}
          >
            <div
              style={{
                padding: "clamp(20px, 4vw, 32px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: ".05em",
                    color: "var(--text-secondary)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: 3,
                    padding: "2px 6px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cs.kicker}
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: ".04em" }}>{cs.tag}</span>
              </div>
              <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-.01em", lineHeight: 1.3 }}>{cs.title}</h3>
              <div style={{ fontSize: 13, color: accent, fontFamily: "'Geist Mono', monospace", marginBottom: 18, lineHeight: 1.4 }}>{cs.subhead}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ borderLeft: "2px solid #52525b", paddingLeft: 14 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                    {t.problemLabel}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>{cs.problem}</div>
                </div>
                <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 14 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                    {t.solutionLabel}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.6 }}>{cs.solution}</div>
                </div>
              </div>
            </div>
            {cs.tagList.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 22, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.05)" }}>
                {cs.tagList.map((tag) => (
                  <span
                    key={tag}
                    className="interactive-card"
                    style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: 4, padding: "4px 8px", fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#d4d4d8", background: "#050505" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
              {"safeUrl" in cs && cs.safeUrl && (
                <Link
                  href={cs.safeUrl as string}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: accent,
                    color: "#04261b",
                    fontWeight: 700,
                    fontSize: 13,
                    textDecoration: "none",
                    fontFamily: "'Geist', sans-serif",
                  }}
                >
                  {t.readCaseStudyCta || "Přečíst případovou studii →"}
                </Link>
              )}
              {"demoUrl" in cs && cs.demoUrl && (
                <Link
                  href={cs.demoUrl as string}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: "rgba(255,255,255,.05)",
                    border: "1px solid rgba(255,255,255,.12)",
                    color: "#e4e4e7",
                    fontWeight: 600,
                    fontSize: 13,
                    textDecoration: "none",
                    fontFamily: "'Geist', sans-serif",
                  }}
                >
                  {t.liveDemoCta || "Živá ukázka (Demo)"}
                </Link>
              )}
              {"demo3dUrl" in cs && Boolean((cs as Record<string, unknown>).demo3dUrl) && (
                <Link
                  href={(cs as Record<string, unknown>).demo3dUrl as string}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "10px 16px",
                    borderRadius: 6,
                    background: "rgba(52,211,153,.08)",
                    border: "1px solid rgba(52,211,153,.35)",
                    color: "#34d399",
                    fontWeight: 700,
                    fontSize: 13,
                    textDecoration: "none",
                    fontFamily: "'Geist', sans-serif",
                    boxShadow: "0 0 16px rgba(52,211,153,.15)",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
                  {((cs as Record<string, unknown>).demo3dText as string) || "3D Simulátor skladu"}
                </Link>
              )}
            </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div
        style={{
          marginTop: 28,
          padding: "24px 28px",
          border: "1px solid rgba(52,211,153,.25)",
          borderRadius: 8,
          background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,.06) 0%, #09090b 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 18,
        }}
      >
        <div style={{ maxWidth: 700 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11,
              color: accent,
              letterSpacing: ".08em",
              marginBottom: 6,
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block" }} />
            INTERAKTIVNÍ 3D SIMULÁTORY PROVOZU
          </div>
          <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 17, fontWeight: 700, color: "#fafafa", marginBottom: 6, lineHeight: 1.3 }}>
            Vyzkoušejte si autonomní procesy v reálném 3D prostředí
          </div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.55 }}>
            Živé low-poly simulace skladu s AMR roboty a Balíkobotem nebo CNC obráběcí dílny s automatickou předkalkulací z výkresů.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <a
            href="/demo/ecommerce-3d.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "10px 16px",
              borderRadius: 6,
              background: "rgba(52,211,153,.1)",
              border: "1px solid rgba(52,211,153,.35)",
              color: "#34d399",
              fontWeight: 700,
              fontSize: 13,
              textDecoration: "none",
              fontFamily: "'Geist', sans-serif",
              boxShadow: "0 0 16px rgba(52,211,153,.15)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
            3D Sklad (E-commerce) →
          </a>
          <a
            href="/demo/strojirenstvi-3d.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "10px 16px",
              borderRadius: 6,
              background: "rgba(255,255,255,.05)",
              border: "1px solid rgba(255,255,255,.14)",
              color: "#fafafa",
              fontWeight: 600,
              fontSize: 13,
              textDecoration: "none",
              fontFamily: "'Geist', sans-serif",
            }}
          >
            3D CNC Dílna (Výroba) →
          </a>
        </div>
      </div>
    </section>
  );
}
