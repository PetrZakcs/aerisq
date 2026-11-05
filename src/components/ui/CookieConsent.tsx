"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getStoredConsent,
  saveConsent,
  acceptAllCookies,
  rejectOptionalCookies,
  COOKIE_OPEN_SETTINGS_EVENT,
  type CookieConsentPreferences,
} from "@/lib/cookies";

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isEn, setIsEn] = useState(false);

  // Preference switches state
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Detect language from URL search or document language
    const searchParams = new URLSearchParams(window.location.search);
    const lang = searchParams.get("lang") || document.documentElement.lang;
    setIsEn(lang === "en");

    // Check existing consent
    const stored = getStoredConsent();
    if (stored) {
      setAnalyticsEnabled(stored.analytics);
      setMarketingEnabled(stored.marketing);
      setVisible(false);
    } else {
      // First visit: smoothly present banner after brief delay
      const timer = window.setTimeout(() => {
        setVisible(true);
        setShowDetails(false);
      }, 600);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // Listen to global open settings event (e.g. from footer button or cookies page)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleOpenSettings = () => {
      const stored = getStoredConsent();
      if (stored) {
        setAnalyticsEnabled(stored.analytics);
        setMarketingEnabled(stored.marketing);
      }
      setShowDetails(true);
      setVisible(true);
    };

    window.addEventListener(COOKIE_OPEN_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(COOKIE_OPEN_SETTINGS_EVENT, handleOpenSettings);
    };
  }, []);

  // Close on Escape when details are open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && visible && showDetails) {
        const stored = getStoredConsent();
        if (stored) {
          setVisible(false);
        } else {
          setShowDetails(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, showDetails]);

  if (!mounted || !visible) {
    return null;
  }

  const handleAcceptAll = () => {
    acceptAllCookies();
    setVisible(false);
    setShowDetails(false);
  };

  const handleRejectOptional = () => {
    rejectOptionalCookies();
    setVisible(false);
    setShowDetails(false);
  };

  const handleSaveCustom = () => {
    saveConsent({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setVisible(false);
    setShowDetails(false);
  };

  const handleClose = () => {
    // If user already had a saved choice, just close without altering
    const stored = getStoredConsent();
    if (stored) {
      setVisible(false);
      setShowDetails(false);
    } else {
      // Default to rejecting optional if user explicitly dismisses modal
      handleRejectOptional();
    }
  };

  const cookiesUrl = isEn ? "/cookies?lang=en" : "/cookies";
  const privacyUrl = isEn ? "/privacy?lang=en" : "/privacy";

  return (
    <>
      {/* Background backdrop when detailed modal is active */}
      {showDetails && (
        <div
          onClick={handleClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 9998,
            animation: "fadeIn .2s ease-out forwards",
          }}
        />
      )}

      {/* Main Cookie Container */}
      <div
        role="dialog"
        aria-modal={showDetails}
        aria-label={isEn ? "Cookie consent & privacy preferences" : "Nastavení cookies a soukromí"}
        style={{
          position: "fixed",
          zIndex: 9999,
          ...(showDetails
            ? {
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "min(620px, calc(100vw - 32px))",
                maxHeight: "min(88vh, 720px)",
                display: "flex",
                flexDirection: "column",
              }
            : {
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                width: "min(920px, calc(100vw - 32px))",
              }),
          background: "rgba(13, 13, 16, 0.96)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: 14,
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(52, 211, 153, 0.15)",
          color: "#fafafa",
          fontFamily: "'Geist', -apple-system, sans-serif",
          padding: showDetails ? "28px 28px 24px" : "20px 24px",
          animation: showDetails
            ? "modalPop .2s cubic-bezier(0.16, 1, 0.3, 1) forwards"
            : "slideUp .25s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        {!showDetails ? (
          /* CONCISE BANNER MODE */
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 520px" }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 8,
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    letterSpacing: ".06em",
                    color: "#34d399",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#34d399",
                      display: "inline-block",
                      boxShadow: "0 0 8px #34d399",
                    }}
                  />
                  {isEn ? "DATA PRIVACY & COOKIES" : "OCHRANA SOUKROMÍ & COOKIES"}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "#d4d4d8",
                  }}
                >
                  {isEn ? (
                    <>
                      We use essential technical cookies to ensure our site operates reliably and optional analytics cookies to measure visits anonymously. We enforce strict Zero Data Retention — your data is never used to train public AI models. Read our{" "}
                      <Link
                        href={cookiesUrl}
                        style={{ color: "#34d399", textDecoration: "underline", textUnderlineOffset: 3 }}
                      >
                        Cookie Policy
                      </Link>{" "}
                      and{" "}
                      <Link
                        href={privacyUrl}
                        style={{ color: "#34d399", textDecoration: "underline", textUnderlineOffset: 3 }}
                      >
                        Privacy Policy
                      </Link>.
                    </>
                  ) : (
                    <>
                      Tento web využívá nezbytné technické cookies pro spolehlivý chod rozhraní a volitelné analytické cookies pro pseudonymizované měření návštěvnosti. Striktně dodržujeme zásadu Zero Data Retention — data nikdy nepředáváme k trénování AI. Více v{" "}
                      <Link
                        href={cookiesUrl}
                        style={{ color: "#34d399", textDecoration: "underline", textUnderlineOffset: 3 }}
                      >
                        Zásadách cookies
                      </Link>{" "}
                      a{" "}
                      <Link
                        href={privacyUrl}
                        style={{ color: "#34d399", textDecoration: "underline", textUnderlineOffset: 3 }}
                      >
                        Zásadách soukromí
                      </Link>.
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                  alignSelf: "center",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: "#a1a1aa",
                    background: "transparent",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: 8,
                    padding: "9px 14px",
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#fafafa";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#a1a1aa";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.14)";
                  }}
                >
                  {isEn ? "Customize" : "Přizpůsobit"}
                </button>

                <button
                  type="button"
                  onClick={handleRejectOptional}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: "#fafafa",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    borderRadius: 8,
                    padding: "9px 16px",
                    cursor: "pointer",
                    transition: "all .15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                  }}
                >
                  {isEn ? "Only Essential" : "Pouze nezbytné"}
                </button>

                <button
                  type="button"
                  onClick={handleAcceptAll}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#09090b",
                    background: "#34d399",
                    border: "1px solid #34d399",
                    borderRadius: 8,
                    padding: "9px 20px",
                    cursor: "pointer",
                    boxShadow: "0 0 16px rgba(52, 211, 153, 0.25)",
                    transition: "all .15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#6ee7b7";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#34d399";
                  }}
                >
                  {isEn ? "Accept All" : "Přijmout vše"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* DETAILED MODAL MODE */
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              overflowY: "auto",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                paddingBottom: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    letterSpacing: ".06em",
                    color: "#34d399",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  {isEn ? "PREFERENCES & GOVERNANCE" : "PŘEDVOLBY SOUKROMÍ"}
                </div>
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    margin: 0,
                    color: "#fafafa",
                    letterSpacing: "-.02em",
                  }}
                >
                  {isEn ? "Cookie Preferences" : "Nastavení souborů cookies"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={isEn ? "Close settings" : "Zavřít nastavení"}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#a1a1aa",
                  cursor: "pointer",
                  padding: 8,
                  fontSize: 18,
                  lineHeight: 1,
                  borderRadius: 6,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Description */}
            <p style={{ margin: 0, fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>
              {isEn
                ? "Here you can choose which categories of cookies you permit. Essential cookies are required for fundamental site operation and cannot be disabled. We do not use third-party behavioral advertising or sell personal data."
                : "Zde si můžete zvolit, které kategorie cookies nám umožníte ukládat. Nezbytné technické cookies jsou klíčové pro bezpečné fungování webu a nelze je deaktivovat. Neukládáme žádné sledovací reklamní sítě třetích stran."}
            </p>

            {/* Categories List */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Category 1: Essential */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 10,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#fafafa" }}>
                    {isEn ? "Essential (Technical) Cookies" : "Nezbytné (technické) cookies"}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 11,
                      color: "#34d399",
                      background: "rgba(52, 211, 153, 0.12)",
                      border: "1px solid rgba(52, 211, 153, 0.3)",
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontWeight: 600,
                    }}
                  >
                    {isEn ? "ALWAYS ACTIVE" : "VŽDY AKTIVNÍ"}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55 }}>
                  {isEn
                    ? "Essential for core website operation, security enforcement, maintaining your preferred language (CS/EN), and recording your cookie consent status."
                    : "Klíčové pro základní chod webu, bezpečnost sítě, zapamatování zvoleného jazyka (CS/EN) a uložení vašeho souhlasu. Bez těchto cookies by web nemohl správně fungovat."}
                </div>
              </div>

              {/* Category 2: Analytics */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 10,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#fafafa" }}>
                    {isEn ? "Analytics & Telemetry Cookies" : "Analytické cookies & telemetrie"}
                  </div>
                  <label
                    style={{
                      position: "relative",
                      display: "inline-block",
                      width: 44,
                      height: 24,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                      style={{ opacity: 0, width: 0, height: 0 }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: analyticsEnabled ? "#34d399" : "rgba(255, 255, 255, 0.16)",
                        borderRadius: 24,
                        transition: "background .2s ease",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          top: 2,
                          left: analyticsEnabled ? 22 : 2,
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          background: analyticsEnabled ? "#09090b" : "#fafafa",
                          transition: "left .2s ease",
                        }}
                      />
                    </span>
                  </label>
                </div>
                <div style={{ fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55 }}>
                  {isEn
                    ? "Help us anonymously measure traffic volume and interaction patterns to improve rendering speed, structure, and readability across devices."
                    : "Pomáhají nám anonymně sledovat návštěvnost a odezvu stránek, abychom mohli průběžně optimalizovat rychlost načítání a ergonomii webu."}
                </div>
              </div>

              {/* Category 3: Marketing */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 10,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#fafafa" }}>
                    {isEn ? "Marketing & Campaign Cookies" : "Marketingové cookies"}
                  </div>
                  <label
                    style={{
                      position: "relative",
                      display: "inline-block",
                      width: 44,
                      height: 24,
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={marketingEnabled}
                      onChange={(e) => setMarketingEnabled(e.target.checked)}
                      style={{ opacity: 0, width: 0, height: 0 }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: marketingEnabled ? "#34d399" : "rgba(255, 255, 255, 0.16)",
                        borderRadius: 24,
                        transition: "background .2s ease",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          top: 2,
                          left: marketingEnabled ? 22 : 2,
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          background: marketingEnabled ? "#09090b" : "#fafafa",
                          transition: "left .2s ease",
                        }}
                      />
                    </span>
                  </label>
                </div>
                <div style={{ fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55 }}>
                  {isEn
                    ? "Used to evaluate campaign performance and conversions. Currently no third-party ad retargeting pixels are active."
                    : "Slouží k vyhodnocení dosahu našich odborných sdělení. V současné době na webu nepoužíváme žádné remarketingové pixely třetích stran."}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: 18,
                marginTop: 6,
              }}
            >
              <Link
                href={cookiesUrl}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 12,
                  color: "#34d399",
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                {isEn ? "Detailed Cookie Policy →" : "Podrobný přehled cookies →"}
              </Link>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    color: "#fafafa",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: 8,
                    padding: "9px 16px",
                    cursor: "pointer",
                  }}
                >
                  {isEn ? "Save Preferences" : "Uložit výběr"}
                </button>

                <button
                  type="button"
                  onClick={handleAcceptAll}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#09090b",
                    background: "#34d399",
                    border: "1px solid #34d399",
                    borderRadius: 8,
                    padding: "9px 20px",
                    cursor: "pointer",
                  }}
                >
                  {isEn ? "Accept All" : "Povolit vše"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
