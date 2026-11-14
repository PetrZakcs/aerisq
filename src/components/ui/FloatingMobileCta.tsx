"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

interface FloatingMobileCtaProps {
  lang: Lang;
  onOpenAudit: () => void;
  badge?: string;
  title?: string;
}

export default function FloatingMobileCta({
  lang,
  onOpenAudit,
  badge,
  title,
}: FloatingMobileCtaProps) {
  const isEn = lang === "en";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 320px
      if (window.scrollY > 320) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      className="mobile-only-sticky-cta"
      aria-label={isEn ? "Quick audit booking" : "Rychlé sjednání auditu"}
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        background: "linear-gradient(180deg, rgba(16, 18, 24, 0.96) 0%, rgba(8, 10, 14, 0.98) 100%)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderTop: "1px solid rgba(52, 211, 153, 0.35)",
        boxShadow: "0 -8px 32px rgba(0, 0, 0, 0.8), 0 -1px 0 rgba(255, 255, 255, 0.08)",
        padding: "10px 14px calc(10px + env(safe-area-inset-bottom, 8px)) 14px",
        transform: visible ? "translateY(0)" : "translateY(120%)",
        transition: "transform .28s cubic-bezier(0.16, 1, 0.3, 1), opacity .2s ease",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 600,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        {/* Micro Value Proposition */}
        <div style={{ minWidth: 0, flex: "1 1 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#34d399",
                boxShadow: "0 0 8px #34d399",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11,
                color: "#34d399",
                letterSpacing: ".06em",
                textTransform: "uppercase",
                fontWeight: 700,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {badge || (isEn ? "30-MIN AUDIT · FREE" : "30MIN AUDIT · ZDARMA")}
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Geist', -apple-system, sans-serif",
              fontSize: 12,
              color: "#e4e4e7",
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              lineHeight: 1.25,
            }}
          >
            {title || (isEn ? "Straight with people who understand operations" : "Přímo s lidmi, kteří rozumí provozu")}
          </div>
        </div>

        {/* 1-Tap Conversion Button */}
        <button
          type="button"
          onClick={onOpenAudit}
          style={{
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "9px 16px",
            background: "#34d399",
            color: "#04140d",
            fontFamily: "'Geist', sans-serif",
            fontWeight: 750,
            fontSize: 13,
            borderRadius: 9999,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 2px 14px rgba(52, 211, 153, 0.4)",
            whiteSpace: "nowrap",
            touchAction: "manipulation",
          }}
        >
          <span>{isEn ? "Book Slot" : "Domluvit"}</span>
          <span style={{ fontSize: 14, fontWeight: 800 }}>→</span>
        </button>
      </div>
    </aside>
  );
}

