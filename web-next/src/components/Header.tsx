"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getDictionary, resolveLang, type Lang } from "@/lib/i18n";
import { offeringMenuItems, sectorMenuItems } from "@/lib/nav";

const accent = "#34d399";

function useLangSwitch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (target: Lang) => {
    const params = new URLSearchParams(searchParams.toString());
    if (target === "en") params.set("lang", "en");
    else params.delete("lang");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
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
  marginTop: 10,
  background: "#111113",
  border: "1px solid rgba(255,255,255,.14)",
  borderRadius: 8,
  padding: 8,
  width: 300,
  boxShadow: "0 20px 50px rgba(0,0,0,.55)",
  zIndex: 99,
};

const menuRowStyle: React.CSSProperties = {
  width: "100%",
  textAlign: "left",
  background: "transparent",
  border: "none",
  borderRadius: 6,
  padding: "11px 10px",
  color: "#a1a1aa",
  fontFamily: "'Geist', sans-serif",
  fontSize: 13.5,
  fontWeight: 600,
  cursor: "pointer",
  display: "grid",
  gridTemplateColumns: "22px 1fr 14px",
  alignItems: "center",
  gap: 10,
  textDecoration: "none",
};

export default function Header() {
  const searchParams = useSearchParams();
  const lang = resolveLang(searchParams.get("lang") ?? undefined);
  const t = getDictionary(lang);
  const switchLang = useLangSwitch();
  const [offeringsOpen, setOfferingsOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileOfferingsOpen, setMobileOfferingsOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    setMobileOfferingsOpen(false);
    setMobileSectorsOpen(false);
  };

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

  const offerings = offeringMenuItems(t);
  const sectors = sectorMenuItems(t, lang);

  return (
    <>
    <nav
      className="tf-grid-line tf-grid-line-x"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "12px clamp(20px,4vw,48px)",
        background: "rgba(10,10,11,.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,.07)",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", cursor: "pointer" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#52525b" }} />
            <span style={{ width: 12, height: 1, background: "#52525b" }} />
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: accent }} />
            <span style={{ width: 12, height: 1, background: "#52525b" }} />
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#52525b" }} />
          </span>
          <span style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-.03em", color: "#fafafa" }}>
            Aeris<span style={{ color: accent }}>Q</span>
          </span>
        </Link>
      </div>

      <div
        ref={navRef}
        className="nav-links-desktop"
        style={{ display: "flex", alignItems: "center", gap: "clamp(10px,2vw,20px)", flexWrap: "wrap", justifyContent: "flex-end" }}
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
              {offerings.map((item) => (
                <Link key={item.key} role="menuitem" href={item.href} onClick={() => setOfferingsOpen(false)} className="nav-menu-row" style={menuRowStyle}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>{item.idx}</span>
                  <span style={{ color: "#fafafa" }}>{item.label}</span>
                  <svg className="nav-menu-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#52525b" }}>
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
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
                  <svg className="nav-menu-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#52525b" }}>
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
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
        <Link href="/blog" style={{ color: "#a1a1aa", textDecoration: "none", fontSize: 13.5, cursor: "pointer", fontFamily: "'Geist', sans-serif", fontWeight: 500 }}>
          {t.navBlog}
        </Link>
        <Link href="/careers" style={{ color: "#a1a1aa", textDecoration: "none", fontSize: 13.5, cursor: "pointer", fontFamily: "'Geist', sans-serif", fontWeight: 500 }}>
          {t.navCareers}
        </Link>
        <div role="group" aria-label="Language selection" style={{ display: "flex", alignItems: "center", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, overflow: "hidden" }}>
          <button onClick={() => switchLang("cs")} aria-pressed={lang === "cs"} style={langBtnStyle(lang === "cs")}>
            CS
          </button>
          <button onClick={() => switchLang("en")} aria-pressed={lang === "en"} style={langBtnStyle(lang === "en")}>
            EN
          </button>
        </div>
        <Link
          href="/#audit"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 16px",
            border: "1px solid #ffffff",
            color: "#08080a",
            background: "#fafafa",
            borderRadius: 6,
            textDecoration: "none",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "'Geist', sans-serif",
            transition: "transform .15s ease, box-shadow .15s ease",
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.8)",
          }}
        >
          {t.navAudit}
        </Link>
      </div>

      <button className="mobile-nav-trigger" onClick={() => setMobileNavOpen(true)} aria-label="Menu" aria-haspopup="true" aria-expanded={mobileNavOpen}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
    </nav>

      {mobileNavOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={closeMobileNav}
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,.7)", backdropFilter: "blur(4px)" }}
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
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <button
                onClick={closeMobileNav}
                aria-label="Zavřít menu"
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,.14)", borderRadius: 6, color: "#fafafa", width: 40, height: 40, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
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
            <Link href="/blog" onClick={closeMobileNav} style={{ display: "flex", alignItems: "center", color: "#fafafa", textDecoration: "none", fontSize: 16, fontWeight: 600, fontFamily: "'Geist', sans-serif", padding: "14px 4px", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,.08)", minHeight: 44, boxSizing: "border-box" }}>
              {t.navBlog}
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
              onClick={closeMobileNav}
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
    </>
  );
}
