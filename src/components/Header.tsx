"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link, { useLang } from "@/components/LangLink";
import { getDictionary, type Lang } from "@/lib/i18n";
import { localizeHref } from "@/lib/langLinks";
import { offeringMenuItems, sectorMenuItems } from "@/lib/nav";
import CommandMenu from "@/components/CommandMenu";
import AuditModal from "@/components/ui/AuditModal";

const accent = "#34d399";

function useLangSwitch() {
  const router = useRouter();
  const pathname = usePathname() || "";
  const searchParams = useSearchParams();
  // Translate the path too: /industries/x and /obory/y are the same page in two languages.
  return (target: Lang) => {
    const qs = searchParams ? searchParams.toString() : "";
    router.push(localizeHref(qs ? `${pathname}?${qs}` : pathname, target));
  };
}

function langBtnStyle(active: boolean): React.CSSProperties {
  return {
    padding: "6px 10px",
    background: active ? accent : "transparent",
    color: active ? "#000" : "#a1a1aa",
    border: "none",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
  };
}

const navTriggerStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "#a1a1aa",
  fontSize: 13.5,
  cursor: "pointer",
  fontFamily: "'Geist', sans-serif",
  fontWeight: 500,
  padding: "4px 8px",
  display: "flex",
  alignItems: "center",
  gap: 4,
};

const menuPanelStyle: React.CSSProperties = {
  position: "absolute",
  top: "100%",
  left: "50%",
  transform: "translateX(-50%)",
  marginTop: 14,
  background: "rgba(15, 15, 19, 0.95)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: 14,
  padding: 8,
  width: 320,
  boxShadow: "0 24px 60px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.1)",
  zIndex: 99,
};

const menuRowStyle: React.CSSProperties = {
  width: "100%",
  textAlign: "left",
  background: "transparent",
  border: "none",
  borderRadius: 8,
  padding: "9px 12px",
  color: "#d4d4d8",
  fontFamily: "'Geist', sans-serif",
  fontSize: 13.5,
  fontWeight: 550,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 12,
  textDecoration: "none",
  transition: "all .15s ease",
  boxSizing: "border-box",
};

export default function Header() {
  const searchParams = useSearchParams();
  const lang = useLang();
  const pathname = usePathname();
  const t = getDictionary(lang);
  const switchLang = useLangSwitch();
  const [offeringsOpen, setOfferingsOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileOfferingsOpen, setMobileOfferingsOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/" || pathname === "/en" || pathname === "" || pathname === null;

  const handleAuditClick = (e: React.MouseEvent) => {
    if (!isHome) {
      e.preventDefault();
      setAuditModalOpen(true);
      closeMobileNav();
    } else {
      closeMobileNav();
      const el = document.getElementById("audit");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    setMobileOfferingsOpen(false);
    setMobileSectorsOpen(false);
  };

  useEffect(() => {
    if (mobileNavOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!offeringsOpen && !sectorsOpen) return;
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOfferingsOpen(false);
        setSectorsOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [offeringsOpen, sectorsOpen]);

  const offerings = offeringMenuItems(t, lang);
  const sectors = sectorMenuItems(t, lang);

  return (
    <>
    <div style={{ height: 72 }} aria-hidden="true" />
    <header
      style={{
        position: "fixed",
        top: isScrolled ? 10 : 14,
        left: 0,
        right: 0,
        zIndex: 900,
        width: "100%",
        padding: "0 clamp(16px, 3vw, 36px)",
        pointerEvents: "none",
        transition: "top 0.2s ease",
      }}
    >
      <nav
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "9px 20px",
          background: isScrolled ? "rgba(10, 10, 14, 0.9)" : "rgba(10, 10, 14, 0.8)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: isScrolled ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: 9999,
          boxShadow: isScrolled
            ? "0 20px 45px -10px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)"
            : "0 20px 40px -10px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          pointerEvents: "auto",
          transition: "background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
          <Link
            href="/"
            aria-label="AerisQ"
            onClick={(e) => {
              if (pathname === "/" || pathname === "/en") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", cursor: "pointer" }}
          >
            <img
              src="/logo.png"
              alt="AerisQ logo"
              width={26}
              height={26}
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                display: "block",
                flexShrink: 0,
                boxShadow: "0 0 14px rgba(52, 211, 153, 0.16)",
              }}
            />
            <span style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontWeight: 750, fontSize: 17.5, letterSpacing: "-.03em", color: "#fafafa" }}>
              Aeris<span style={{ color: accent }}>Q</span>
            </span>
          </Link>
        </div>

        <div
          ref={navRef}
          className="nav-links-desktop"
          style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 1.8vw, 24px)" }}
        >
          <div style={{ position: "relative", display: "inline-block" }}>
            <button
              onClick={() => {
                setOfferingsOpen((v) => !v);
                setSectorsOpen(false);
              }}
              aria-expanded={offeringsOpen}
              aria-haspopup="true"
              style={navTriggerStyle}
            >
              {t.navOffering}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: offeringsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {offeringsOpen && (
              <div className="nav-menu-panel" role="menu" style={menuPanelStyle}>
                <Link
                  role="menuitem"
                  href="/pilot"
                  onClick={() => setOfferingsOpen(false)}
                  className="nav-menu-row"
                  style={{
                    ...menuRowStyle,
                    background: "rgba(52,211,153,.08)",
                    border: "1px solid rgba(52,211,153,.25)",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, fontWeight: 700 }}>
                    PILOT
                  </span>
                  <span style={{ color: "#ffffff", fontWeight: 650, display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <span>{lang === "cs" ? "14denní produkční pilot" : "14-Day Production Pilot"}</span>
                    <span style={{ color: accent, fontSize: 12 }}>→</span>
                  </span>
                </Link>
                {offerings.map((item) => (
                  <Link key={item.key} role="menuitem" href={item.href} onClick={() => setOfferingsOpen(false)} className="nav-menu-row" style={menuRowStyle}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>{item.idx}</span>
                    <span style={{ color: "#fafafa" }}>{item.label}</span>
                  </Link>
                ))}
                <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", margin: "6px 0 0", paddingTop: 6 }}>
                  <Link
                    href="/nabidka"
                    onClick={() => setOfferingsOpen(false)}
                    className="nav-menu-all"
                    style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", borderRadius: 6, padding: "11px 10px", color: accent, fontFamily: "'Geist Mono', monospace", fontSize: 11.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", cursor: "pointer", display: "block", textDecoration: "none" }}
                  >
                    {t.navOfferingAll} →
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div style={{ position: "relative", display: "inline-block" }}>
            <button
              onClick={() => {
                setSectorsOpen((v) => !v);
                setOfferingsOpen(false);
              }}
              aria-expanded={sectorsOpen}
              aria-haspopup="true"
              style={navTriggerStyle}
            >
              {t.navSectors}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: sectorsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {sectorsOpen && (
              <div className="nav-menu-panel" role="menu" style={menuPanelStyle}>
                {sectors.map((item) => (
                  <Link key={item.key} role="menuitem" href={item.href} onClick={() => setSectorsOpen(false)} className="nav-menu-row" style={menuRowStyle}>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>{item.idx}</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 8, color: "#fafafa" }}>
                      {item.label}
                      {item.locked && (
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9.5, letterSpacing: ".05em", textTransform: "uppercase", color: "#71717a", border: "1px solid rgba(255,255,255,.14)", borderRadius: 3, padding: "2px 5px" }}>
                          {item.soonTag}
                        </span>
                      )}
                    </span>
                  </Link>
                ))}
                <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", margin: "6px 0 0", paddingTop: 6 }}>
                  <Link
                    href="/obory"
                    onClick={() => setSectorsOpen(false)}
                    style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", padding: "10px 16px", color: "#71717a", fontFamily: "'Geist Mono', monospace", fontSize: 12, cursor: "pointer", display: "block", textDecoration: "none" }}
                  >
                    {t.navSectorsAll} →
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/case-studies" style={{ color: "#a1a1aa", textDecoration: "none", fontSize: 13.5, cursor: "pointer", fontFamily: "'Geist', sans-serif", fontWeight: 500 }}>
            {t.navCaseStudies}
          </Link>
          <Link href="/careers" style={{ color: "#a1a1aa", textDecoration: "none", fontSize: 13.5, cursor: "pointer", fontFamily: "'Geist', sans-serif", fontWeight: 500 }}>
            {t.navCareers}
          </Link>
        </div>

        <div
          className="nav-actions-desktop"
          style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}
        >
          <div role="group" aria-label="Language selection" style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 9999, padding: "2px 3px" }}>
            <button onClick={() => switchLang("cs")} aria-pressed={lang === "cs"} style={{ padding: "4px 8px", background: lang === "cs" ? accent : "transparent", color: lang === "cs" ? "#000" : "#a1a1aa", border: "none", borderRadius: 9999, fontFamily: "'Geist Mono', monospace", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all .15s ease" }}>
              CS
            </button>
            <button onClick={() => switchLang("en")} aria-pressed={lang === "en"} style={{ padding: "4px 8px", background: lang === "en" ? accent : "transparent", color: lang === "en" ? "#000" : "#a1a1aa", border: "none", borderRadius: 9999, fontFamily: "'Geist Mono', monospace", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all .15s ease" }}>
              EN
            </button>
          </div>

          <div
            style={{
              width: 1,
              height: 18,
              background: "rgba(255, 255, 255, 0.12)",
              margin: "0 6px",
            }}
            aria-hidden="true"
          />

          <Link
            href="/#audit"
            onClick={handleAuditClick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 18px",
              border: "none",
              color: "#050505",
              background: "#ffffff",
              borderRadius: 9999,
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 650,
              fontFamily: "'Geist', sans-serif",
              transition: "all .15s ease",
              cursor: "pointer",
              boxShadow: "0 2px 10px rgba(255,255,255,.25)",
              whiteSpace: "nowrap",
            }}
          >
            {t.navAudit}
          </Link>
        </div>

        <div style={{ display: "none" }} className="mobile-nav-wrap">
          <Link
            href="/#audit"
            onClick={handleAuditClick}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "7px 14px",
              border: "none",
              color: "#050505",
              background: "#ffffff",
              borderRadius: 9999,
              textDecoration: "none",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Geist', sans-serif",
              boxShadow: "0 2px 8px rgba(255,255,255,.2)",
              whiteSpace: "nowrap",
            }}
          >
            {t.navAudit}
          </Link>
          <button className="mobile-nav-trigger" onClick={() => setMobileNavOpen(true)} aria-label="Menu" aria-haspopup="true" aria-expanded={mobileNavOpen}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
    </header>

      {mobileNavOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={closeMobileNav}
          style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(0,0,0,.7)", backdropFilter: "blur(4px)" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(88vw,360px)",
              background: "#0a0a0b",
              borderLeft: "1px solid rgba(255,255,255,.1)",
              boxShadow: "-20px 0 60px rgba(0,0,0,.5)",
              overflowY: "auto",
              padding: "16px 20px 28px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <img
                  src="/logo.png"
                  alt="AerisQ logo"
                  width={24}
                  height={24}
                  style={{ width: 24, height: 24, borderRadius: 6, display: "block" }}
                />
                <span style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontWeight: 750, fontSize: 16, letterSpacing: "-.03em", color: "#fafafa" }}>
                  Aeris<span style={{ color: accent }}>Q</span>
                </span>
              </div>
              <button
                onClick={closeMobileNav}
                aria-label="Zavřít menu"
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,.14)", borderRadius: 6, color: "#fafafa", width: 38, height: 38, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div style={{ borderBottom: "1px solid rgba(255,255,255,.08)", paddingBottom: 6, marginBottom: 6 }}>
              <button
                onClick={() => setMobileOfferingsOpen((v) => !v)}
                aria-expanded={mobileOfferingsOpen}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", border: "none", color: "#fafafa", fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 600, padding: "14px 4px", cursor: "pointer", minHeight: 44 }}
              >
                {t.navOffering}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: mobileOfferingsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {mobileOfferingsOpen && (
                <div style={{ padding: "0 4px 10px" }}>
                  <Link
                    href="/pilot"
                    onClick={closeMobileNav}
                    style={{ width: "100%", textAlign: "left", background: "rgba(52,211,153,.08)", border: "1px solid rgba(52,211,153,.25)", borderRadius: 8, color: "#ffffff", fontFamily: "'Geist', sans-serif", fontSize: 14.5, fontWeight: 700, padding: "12px 10px", cursor: "pointer", minHeight: 44, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", textDecoration: "none", marginBottom: 6 }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, background: "rgba(52,211,153,.15)", padding: "2px 6px", borderRadius: 4 }}>PILOT</span>
                      <span>{lang === "cs" ? "14denní produkční pilot" : "14-Day Production Pilot"}</span>
                    </span>
                    <span style={{ color: accent, fontSize: 13 }}>→</span>
                  </Link>
                  {offerings.map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={closeMobileNav}
                      style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", color: "#a1a1aa", fontFamily: "'Geist', sans-serif", fontSize: 14.5, fontWeight: 600, padding: "12px 8px", cursor: "pointer", minHeight: 44, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
                    >
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>{item.idx}</span>
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/nabidka"
                    onClick={closeMobileNav}
                    style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", color: accent, fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", padding: "12px 8px", cursor: "pointer", minHeight: 44, boxSizing: "border-box", display: "block", textDecoration: "none" }}
                  >
                    {t.navOfferingAll} →
                  </Link>
                </div>
              )}
            </div>

            <div style={{ borderBottom: "1px solid rgba(255,255,255,.08)", paddingBottom: 6, marginBottom: 6 }}>
              <button
                onClick={() => setMobileSectorsOpen((v) => !v)}
                aria-expanded={mobileSectorsOpen}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", border: "none", color: "#fafafa", fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 600, padding: "14px 4px", cursor: "pointer", minHeight: 44 }}
              >
                {t.navSectors}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: mobileSectorsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {mobileSectorsOpen && (
                <div style={{ padding: "0 4px 10px" }}>
                  {sectors.map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={closeMobileNav}
                      style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", color: "#a1a1aa", fontFamily: "'Geist', sans-serif", fontSize: 14.5, fontWeight: 600, padding: "12px 8px", cursor: "pointer", minHeight: 44, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
                    >
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>{item.idx}</span>
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/obory"
                    onClick={closeMobileNav}
                    style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", color: "#71717a", fontFamily: "'Geist Mono', monospace", fontSize: 12, padding: "12px 8px", cursor: "pointer", minHeight: 44, boxSizing: "border-box", display: "block", textDecoration: "none" }}
                  >
                    {t.navSectorsAll} →
                  </Link>
                </div>
              )}
            </div>

            <Link href="/case-studies" onClick={closeMobileNav} style={{ display: "flex", alignItems: "center", color: "#fafafa", textDecoration: "none", fontSize: 16, fontWeight: 600, fontFamily: "'Geist', sans-serif", padding: "14px 4px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,.08)", minHeight: 44, boxSizing: "border-box" }}>
              {t.navCaseStudies}
            </Link>
            <Link href="/careers" onClick={closeMobileNav} style={{ display: "flex", alignItems: "center", color: "#fafafa", textDecoration: "none", fontSize: 16, fontWeight: 600, fontFamily: "'Geist', sans-serif", padding: "14px 4px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,.08)", marginBottom: 20, minHeight: 44, boxSizing: "border-box" }}>
              {t.navCareers}
            </Link>

            <div role="group" aria-label="Language selection" style={{ display: "flex", alignItems: "center", border: "1px solid rgba(255,255,255,.1)", borderRadius: 6, overflow: "hidden", marginBottom: 16 }}>
              <button onClick={() => switchLang("cs")} aria-pressed={lang === "cs"} style={{ ...langBtnStyle(lang === "cs"), flex: 1, minHeight: 44, textAlign: "center", fontSize: 13 }}>
                CS
              </button>
              <button onClick={() => switchLang("en")} aria-pressed={lang === "en"} style={{ ...langBtnStyle(lang === "en"), flex: 1, minHeight: 44, textAlign: "center", fontSize: 13 }}>
                EN
              </button>
            </div>

            <Link
              href="/#audit"
              onClick={handleAuditClick}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                padding: 14,
                border: "1px solid #ffffff",
                color: "#08080a",
                background: "#fafafa",
                borderRadius: 6,
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "'Geist', sans-serif",
                cursor: "pointer",
                minHeight: 44,
                boxSizing: "border-box",
                boxShadow: "0 2px 10px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.8)",
              }}
            >
              {t.navAudit}
            </Link>
          </div>
        </div>
      )}

      <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />

      {/* Global In-Place Audit & Calendly Modal */}
      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        lang={lang}
        serviceTitle={lang === "en" ? "Technical Audit & Systems Architecture" : "Technický audit & architektura systémů"}
        sourceContext="header_nav"
      />
    </>
  );
}
