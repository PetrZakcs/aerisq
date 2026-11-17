"use client";

import { useState, useEffect } from "react";
import type { Lang } from "@/lib/i18n";
import { attributionNote, captureUtm, onCalendlyBooked, trackEvent } from "@/lib/auditFunnel";

const accent = "#34d399";

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  serviceTitle?: string;
  sourceContext?: string;
}

export default function AuditModal({
  isOpen,
  onClose,
  lang,
  serviceTitle = "AI Integrace & Automatizace",
  sourceContext = "service_page",
}: AuditModalProps) {
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [problem, setProblem] = useState("");
  const [hp, setHp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [canPickContact, setCanPickContact] = useState(false);

  // Restore contact profile from LocalStorage or URL parameters (Apple AutoFill / returning visitor)
  useEffect(() => {
    if (!isOpen) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlEmail = params.get("email") || "";
      const urlName = params.get("name") || "";
      const urlPhone = params.get("phone") || params.get("tel") || "";
      const urlCompany = params.get("company") || params.get("firma") || "";

      let stored: { name?: string; email?: string; phone?: string; company?: string } = {};
      const saved = localStorage.getItem("aerisq_contact_profile");
      if (saved) {
        try {
          stored = JSON.parse(saved);
        } catch (_) {}
      }

      setName((prev) => prev || urlName || stored.name || "");
      setEmail((prev) => prev || urlEmail || stored.email || "");
      setPhone((prev) => prev || urlPhone || stored.phone || "");
      setCompany((prev) => prev || urlCompany || stored.company || "");
    } catch (_) {}
  }, [isOpen]);

  // Check support for native Mobile Contact Picker API (Apple / Android)
  useEffect(() => {
    if (
      typeof navigator !== "undefined" &&
      "contacts" in navigator &&
      "select" in (navigator as unknown as { contacts: { select: unknown } }).contacts
    ) {
      setCanPickContact(true);
    }
  }, []);

  const handlePickContact = async () => {
    try {
      const navContacts = (navigator as unknown as {
        contacts: {
          select: (
            props: string[],
            opts: { multiple: boolean }
          ) => Promise<Array<{ name?: string[]; email?: string[]; tel?: string[] }>>;
        };
      }).contacts;
      const contacts = await navContacts.select(["name", "email", "tel"], { multiple: false });
      if (contacts && contacts[0]) {
        const c = contacts[0];
        if (c.name && c.name[0]) setName(c.name[0]);
        if (c.email && c.email[0]) setEmail(c.email[0]);
        if (c.tel && c.tel[0]) setPhone(c.tel[0]);
      }
    } catch (_) {
      // User cancelled picker or permission denied
    }
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!submitted) return;
    return onCalendlyBooked(() => trackEvent("consultation_booked", { form: "dialog" }));
  }, [submitted]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) {
      setSubmitted(true);
      return;
    }

    const trimmedP = phone.trim().replace(/[\s\-\(\)]/g, "");
    if (!name.trim() || !email.trim() || trimmedP.length < 9) {
      setErrorMsg(
        isEn
          ? "Please fill in your name, email, and a valid phone number (min. 9 digits)."
          : "Vyplňte prosím jméno, e-mail a platné telefonní číslo (min. 9 číslic)."
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const note = attributionNote(captureUtm());
      const baseProblem = problem.trim() || `Poptávka ze služby: ${serviceTitle}`;
      const res = await fetch("/api/submit-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          problem: note ? `${baseProblem}\n\n${note}` : baseProblem,
          focus: serviceTitle.slice(0, 80),
          budget: "standard",
          lang,
          website_hp: hp,
        }),
      });

      if (!res.ok) {
        throw new Error(`Submit failed with status: ${res.status}`);
      }

      trackEvent("audit_lead_submitted", { form: "dialog" });
      try {
        localStorage.setItem(
          "aerisq_contact_profile",
          JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            company: company.trim(),
          })
        );
      } catch (_) {}
      setSubmitted(true);
    } catch (err) {
      console.error("[AuditModal] submission error:", err);
      setErrorMsg(
        isEn
          ? "Submission failed. Please try again or email us directly at petr@aerisq.cz"
          : "Odeslání se nepovedlo. Zkuste to prosím znovu nebo napište přímo na petr@aerisq.cz"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const firstName = name.trim().split(" ")[0] || name.trim();
  const host = typeof window !== "undefined" ? window.location.hostname : "aerisq.cz";
  const calUrl = `https://calendly.com/petr-aerisq/aerisq?embed_domain=${encodeURIComponent(host)}&embed_type=Inline&hide_gdpr_banner=1&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 24px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 640,
          maxHeight: "min(92vh, calc(100dvh - 24px))",
          overflowY: "auto",
          background: "linear-gradient(180deg, rgba(20, 22, 28, 0.98) 0%, rgba(10, 11, 14, 0.99) 100%)",
          border: "1px solid rgba(52, 211, 153, 0.35)",
          borderRadius: 20,
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 40px rgba(52, 211, 153, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          padding: "clamp(20px, 3.5vw, 36px)",
          paddingBottom: "calc(clamp(20px, 3.5vw, 36px) + env(safe-area-inset-bottom, 0px))",
          color: "#fafafa",
          boxSizing: "border-box",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label={isEn ? "Close dialog" : "Zavřít okno"}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: 8,
            width: 36,
            height: 36,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#a1a1aa",
            cursor: "pointer",
            transition: "all .15s ease",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div style={{ marginBottom: 22, paddingRight: 40 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                <span style={{ position: "relative", display: "inline-flex", width: 6, height: 6 }}>
                  <span style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", background: accent, opacity: 0.75, animation: "ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite" }} />
                  <span style={{ position: "relative", width: 6, height: 6, borderRadius: "50%", background: accent }} />
                </span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 700 }}>
                  {isEn ? "30-MINUTE CONSULTATION" : "30MINUTOVÁ KONZULTACE"}
                </span>
                <span
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    color: "#d4d4d8",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    padding: "2px 7px",
                    borderRadius: 4,
                  }}
                >
                  {serviceTitle}
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "'Geist', -apple-system, sans-serif",
                  fontSize: "clamp(22px, 2.6vw, 30px)",
                  fontWeight: 800,
                  letterSpacing: "-.02em",
                  color: "#fafafa",
                  margin: "0 0 8px",
                  lineHeight: 1.25,
                }}
              >
                {isEn ? "Book a free consultation" : "Domluvit nezávaznou konzultaci"}
              </h2>
              <p style={{ color: "#a1a1aa", fontSize: 13.5, lineHeight: 1.55, margin: 0, fontFamily: "'Geist', sans-serif" }}>
                {isEn
                  ? "Enter your details and immediately pick a 30-minute calendar slot. You talk directly with founder Petr, not a sales rep."
                  : "Zadejte kontakt a obratem si níže vyberete termín 30minutového hovoru. Mluvíte přímo se zakladatelem Petrem, ne s obchodníkem."}
              </p>
            </div>

            {/* Quick Audit Form with Apple & Android AutoFill support */}
            <form
              method="post"
              action="#"
              autoComplete="on"
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              {/* Apple AutoFill & Quick-fill helper */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  padding: "7px 12px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: 8,
                  fontSize: 11,
                  color: "#a1a1aa",
                  fontFamily: "'Geist Mono', monospace",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.79 1.06-1.88.94-2.99-.97.04-2.12.65-2.8 1.44-.59.68-1.11 1.77-.97 2.85 1.07.08 2.19-.55 2.83-1.3" />
                  </svg>
                  {isEn ? "Apple & Mobile 1-Tap AutoFill enabled" : "Apple & Mobilní 1-klik AutoFill aktivní"}
                </span>
                {canPickContact && (
                  <button
                    type="button"
                    onClick={handlePickContact}
                    style={{
                      background: "rgba(52, 211, 153, 0.15)",
                      border: "1px solid rgba(52, 211, 153, 0.35)",
                      color: accent,
                      fontSize: 11,
                      padding: "2px 7px",
                      borderRadius: 4,
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {isEn ? "⚡ Load from Device" : "⚡ Načíst z mobilu"}
                  </button>
                )}
              </div>

              {/* Honeypot field */}
              <input
                type="text"
                name="website_hp"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 12 }}>
                <div>
                  <label htmlFor="audit_name" style={{ display: "block", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", marginBottom: 5 }}>
                    {isEn ? "Full Name *" : "Jméno a příjmení *"}
                  </label>
                  <input
                    id="audit_name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    autoCapitalize="words"
                    spellCheck={false}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? "Jan Novak" : "Jan Novák"}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "rgba(10, 10, 14, 0.7)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      borderRadius: 8,
                      color: "#fafafa",
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "'Geist', sans-serif",
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="audit_email" style={{ display: "block", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", marginBottom: 5 }}>
                    {isEn ? "Work Email *" : "Pracovní e-mail *"}
                  </label>
                  <input
                    id="audit_email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isEn ? "jan@company.com" : "novak@firma.cz"}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "rgba(10, 10, 14, 0.7)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      borderRadius: 8,
                      color: "#fafafa",
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "'Geist', sans-serif",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 12 }}>
                <div>
                  <label htmlFor="audit_phone" style={{ display: "block", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", marginBottom: 5 }}>
                    {isEn ? "Phone Number *" : "Telefonní číslo *"}
                  </label>
                  <input
                    id="audit_phone"
                    name="tel"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+420 777 000 000"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "rgba(10, 10, 14, 0.7)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      borderRadius: 8,
                      color: "#fafafa",
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "'Geist', sans-serif",
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="audit_company" style={{ display: "block", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", marginBottom: 5 }}>
                    {isEn ? "Company / Organization" : "Firma / Společnost"}
                  </label>
                  <input
                    id="audit_company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    autoCapitalize="words"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isEn ? "Acme Corp" : "Firma s.r.o."}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      background: "rgba(10, 10, 14, 0.7)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      borderRadius: 8,
                      color: "#fafafa",
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "'Geist', sans-serif",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#d4d4d8", marginBottom: 5 }}>
                  {serviceTitle.toLowerCase().includes("přednášk") || serviceTitle.toLowerCase().includes("workshop") || serviceTitle.toLowerCase().includes("training")
                    ? isEn
                      ? "Which format or topics are you interested in?"
                      : "O jaký formát nebo témata máte zájem?"
                    : isEn
                      ? "What workflow or bottleneck do you want to address?"
                      : "Co v provozu potřebujete vyřešit?"}
                </label>

                {(serviceTitle.toLowerCase().includes("přednášk") || serviceTitle.toLowerCase().includes("workshop") || serviceTitle.toLowerCase().includes("training")) && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                    {(isEn
                      ? [
                          "Executive C-Level Keynote (60–90 min)",
                          "Data Security & On-Premise Governance",
                          "Hands-on Workshop with Prototype on Our Data",
                          "Team Training & Internal Playbooks",
                        ]
                      : [
                          "Exekutivní Keynote pro vedení (60–90 min)",
                          "Bezpečnost & On-Premise governance",
                          "Hands-on Workshop s prototypem na datech",
                          "Trénink týmu & interní playbooky",
                        ]
                    ).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => {
                          setProblem((prev) => (prev ? `${prev}, ${fmt}` : fmt));
                        }}
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 11,
                          padding: "3px 9px",
                          borderRadius: 9999,
                          border: problem.includes(fmt) ? "1px solid #34d399" : "1px solid rgba(255,255,255,0.12)",
                          background: problem.includes(fmt) ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.03)",
                          color: problem.includes(fmt) ? "#34d399" : "#a1a1aa",
                          cursor: "pointer",
                          transition: "all .15s ease",
                        }}
                      >
                        + {fmt}
                      </button>
                    ))}
                  </div>
                )}

                <textarea
                  rows={3}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder={
                    serviceTitle.toLowerCase().includes("přednášk") || serviceTitle.toLowerCase().includes("workshop") || serviceTitle.toLowerCase().includes("training")
                      ? isEn
                        ? `E.g., Executive Keynote for leadership team, Hands-on workshop with our spreadsheets and technical drawings, approx. 8 participants...`
                        : `Např. Přednáška pro představenstvo na strategické poradě, půldenní workshop s našimi tabulkami/výkresy, cca 8 účastníků...`
                      : isEn
                        ? `E.g., Automating RFQ quoting from CAD drawings, ERP syncing, customer support bottleneck...`
                        : `Např. automatizace cenových nabídek z výkresů, napojení podnikového ERP, vytěžování PDF rozpočtů...`
                  }
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "rgba(10, 10, 14, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: 8,
                    color: "#fafafa",
                    fontSize: 13.5,
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "'Geist', sans-serif",
                    resize: "vertical",
                  }}
                />
              </div>

              {errorMsg && (
                <div style={{ color: "#f87171", fontFamily: "'Geist Mono', monospace", fontSize: 12 }}>
                  {errorMsg}
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    padding: "12px 24px",
                    background: accent,
                    color: "#04140d",
                    fontWeight: 750,
                    fontSize: 14,
                    borderRadius: 9999,
                    border: "none",
                    cursor: submitting ? "wait" : "pointer",
                    boxShadow: "0 4px 18px rgba(52, 211, 153, 0.35)",
                    transition: "all .15s ease",
                    fontFamily: "'Geist', sans-serif",
                  }}
                >
                  {submitting
                    ? (isEn ? "Submitting inquiry..." : "Odesílám poptávku...")
                    : (isEn ? "Continue to Calendar & Select Slot →" : "Pokračovat na výběr termínu v kalendáři →")}
                </button>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 6, marginTop: 4, paddingTop: 10, borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#a1a1aa", fontFamily: "'Geist', sans-serif" }}>
                    <span style={{ color: accent, fontWeight: 700 }}>✓</span>
                    <span>{isEn ? "30 min directly with founder Petr" : "30 min přímo se zakladatelem Petrem"}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#a1a1aa", fontFamily: "'Geist', sans-serif" }}>
                    <span style={{ color: accent, fontWeight: 700 }}>✓</span>
                    <span>{isEn ? "Zero sales pitch or slides" : "Žádný nátlak ani obecné slidy"}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#a1a1aa", fontFamily: "'Geist', sans-serif" }}>
                    <span style={{ color: accent, fontWeight: 700 }}>✓</span>
                    <span>{isEn ? "A straight answer on whether it pays off" : "Na rovinu, jestli se to vyplatí"}</span>
                  </div>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* STEP 2: Calendly Inline Booking */
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.3)", padding: "3px 8px", borderRadius: 4, marginBottom: 8 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>
                  {isEn ? "CONTACT SAVED · SELECT DATE & TIME" : "KONTAKT ULOŽEN · VYBERTE TERMÍN"}
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "'Geist', -apple-system, sans-serif",
                  fontSize: "clamp(20px, 2.4vw, 26px)",
                  fontWeight: 800,
                  letterSpacing: "-.02em",
                  color: "#ffffff",
                  margin: "0 0 6px",
                }}
              >
                {isEn ? `Thank you, ${firstName}! Pick your 30-min slot.` : `Díky, ${firstName}! Vyberte si termín hovoru.`}
              </h2>
              <p style={{ color: "#a1a1aa", fontSize: 13, lineHeight: 1.5, margin: 0, fontFamily: "'Geist', sans-serif" }}>
                {isEn
                  ? `Your inquiry is saved in our system. Pick a date below to reserve a 30-minute slot.`
                  : `Vaše poptávka je zaevidována v administraci. Níže si prosím vyberte čas 30minutové konzultace, který vám nejlépe vyhovuje.`}
              </p>
            </div>

            <iframe
              title={isEn ? "Select consultation slot" : "Výběr termínu konzultace"}
              src={calUrl}
              style={{
                width: "100%",
                height: "clamp(480px, 60vh, 620px)",
                border: "none",
                borderRadius: 10,
                background: "#ffffff",
              }}
              loading="lazy"
            />

            <div style={{ marginTop: 8, textAlign: "center" }}>
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11.5,
                  color: accent,
                  textDecoration: "underline",
                }}
              >
                {isEn
                  ? "Calendar not loading? Open slot picker in a new tab ↗"
                  : "Nezobrazuje se kalendář? Otevřít výběr termínu na nové záložce ↗"}
              </a>
            </div>

            <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={onClose}
                style={{
                  padding: "8px 18px",
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: 9999,
                  color: "#fafafa",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: 12.5,
                  cursor: "pointer",
                }}
              >
                {isEn ? "Close Dialog" : "Zavřít okno"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

