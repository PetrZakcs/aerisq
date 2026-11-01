"use client";

import { useState } from "react";
import type { getDictionary, Lang } from "@/lib/i18n";
import { useRoiState } from "@/lib/RoiContext";
import {
  BUDGET_META,
  CALENDLY_URL,
  FOCUS_FINAL_NOTE_COPY,
  FOCUS_LABEL_MAP,
  FOCUS_META,
  FOCUS_QUALIFY_QUESTIONS,
  type FocusKey,
  baseChoiceStyle,
  captureUtm,
  computeRoiNumbers,
  ensureCalendlyScript,
  estimateFor,
  postToApi,
  qualifyChoiceStyle,
  trackEvent,
} from "@/lib/auditFunnel";

const accent = "#34d399";

export default function AuditCta({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const roi = useRoiState();
  const [step, setStep] = useState(1);
  const [focus, setFocus] = useState<FocusKey | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [qualAnswers, setQualAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [problem, setProblem] = useState("");
  const [auditHp, setAuditHp] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const focusMeta = FOCUS_META[lang];
  const qualifyQuestionsRaw = (focus && FOCUS_QUALIFY_QUESTIONS[lang][focus]) || FOCUS_QUALIFY_QUESTIONS[lang].mfg;
  const noQualify = qualifyQuestionsRaw.some((q) => !qualAnswers[q.key]);
  const budgetOptions = BUDGET_META[lang];
  const noFocus = !focus;
  const noBudget = !budget;
  const cannotSubmit = submitting || !(name.trim().length > 0 && /\S+@\S+\.\S+/.test(email));
  const focusLabelMap = FOCUS_LABEL_MAP[lang];
  const problemPlaceholderDynamic = (focus && FOCUS_FINAL_NOTE_COPY[lang][focus]) || FOCUS_FINAL_NOTE_COPY[lang].mfg;

  const nextDisabled = step === 1 ? noFocus : step === 2 ? noBudget : noQualify;
  const nextBtnStyle = {
    padding: "12px 24px",
    background: accent,
    color: "#000",
    border: "none",
    borderRadius: 4,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    opacity: nextDisabled ? 0.4 : 1,
  } as const;
  const submitBtnStyle = {
    padding: "12px 24px",
    background: accent,
    color: "#000",
    border: "none",
    borderRadius: 4,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    opacity: cannotSubmit ? 0.4 : 1,
  } as const;
  const backBtnStyle = {
    padding: "12px 22px",
    background: "transparent",
    color: "#a1a1aa",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 4,
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
  } as const;
  const inputStyle = {
    padding: "13px 14px",
    background: "#000",
    border: "1px solid rgba(255,255,255,.14)",
    borderRadius: 4,
    color: "#fafafa",
    fontSize: 14,
    fontFamily: "'Manrope', sans-serif",
  } as const;

  const qualValues = Object.values(qualAnswers);
  const isCs = lang === "cs";
  const { savedHoursMonthly, savedMonthly, savedYearly, fteSaved } = computeRoiNumbers({ ...roi, lang });
  const locale = isCs ? "cs-CZ" : "en-US";
  const savedCzkYearlyFormatted = savedYearly.toLocaleString(locale);
  void savedMonthly;
  const currencySymbol = roi.roiCurrency === "GBP" ? "£" : "€";

  const isNameValid = name.trim().length > 0;
  const isEmailValid = /\S+@\S+\.\S+/.test(email);

  const stepNames = isCs
    ? [
        "01 · Zaměření & Sektor",
        "02 · Rozpočet & Rozsah",
        "03 · Architektura & Kontext",
        "04 · Kontaktní údaje",
      ]
    : [
        "01 · Focus & Sector",
        "02 · Budget & Scale",
        "03 · Architecture & Context",
        "04 · Contact Details",
      ];

  const userSys = qualValues[0] || (isCs ? "vaše stávající systémy" : "your existing systems");
  const userBottleneck = qualValues[1] || (isCs ? "identifikovanou manuální rutinu" : "identified manual bottlenecks");
  const userVolume = qualValues[2] || (isCs ? "váš provozní rozsah" : "your operational volume");
  const userSectorLabel = (focus && focusLabelMap[focus]) || (isCs ? "Váš provoz" : "Your operations");
  const userCompanyDisplay = company ? `${company} (${userSectorLabel})` : userSectorLabel;

  const tailoredDeliverables = isCs
    ? [
        { num: "01", title: `Architektonický blueprint pro ${userSys}`, desc: `Konkrétní schéma datového toku a napojení AI agentů přímo do ${userSys} bez nutnosti migrace dat či odstávky.` },
        { num: "02", title: `Validovaný model úspory: ${fteSaved} FTE (~${savedCzkYearlyFormatted} Kč/rok)`, desc: `Ověříme přesný propočet uvolnění ~${savedHoursMonthly} h měsíčně na procesu: „${userBottleneck}“.` },
        { num: "03", title: `Harmonogram MVP pilotu na objem ${userVolume}`, desc: "Jasný technický plán nasazení prvního funkčního agenta do 14 dnů s garantovaným SLA a reálnými firemními daty." },
        { num: "04", title: "100% inženýrská konzultace", desc: "Žádný sales pitch. Na hovoru s vámi přímo seniorní AI inženýři projdou integrační API a architekturu bezpečnosti." },
      ]
    : [
        { num: "01", title: `Architectural Blueprint for ${userSys}`, desc: `Concrete data flow diagram and AI pipeline connector directly into ${userSys} without risky migrations.` },
        { num: "02", title: `Validated ROI Model: ${fteSaved} FTE (~${currencySymbol}${savedCzkYearlyFormatted}/yr)`, desc: `Review exact metrics on reclaiming ~${savedHoursMonthly} hrs/mo on: "${userBottleneck}".` },
        { num: "03", title: `14-Day Working Prototype Plan for ${userVolume}`, desc: "Actionable technical timeline to roll out a validated production agent tested on your actual volume." },
        { num: "04", title: "100% Engineering Consultation", desc: "Zero generic sales pitches. Senior AI systems architects review your API integration and data security." },
      ];

  const showEstimate = !!focus && !submitted;
  const estimate = estimateFor(focus, lang, roi);
  const progressPct = `${(step / 4) * 100}%`;
  const summaryLine = `${(focus && focusLabelMap[focus]) || "—"} · ${budget || "—"} · ${name}`;
  const calendlyEmbedUrl = `${CALENDLY_URL}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&hide_gdpr_banner=1`;

  const selectFocus = (key: FocusKey) => {
    setFocus(key);
    setStep(2);
    setQualAnswers({});
  };
  const selectBudget = (label: string) => {
    setBudget(label);
    setStep(3);
  };
  const selectQual = (key: string, value: string) => setQualAnswers((a) => ({ ...a, [key]: value }));
  const goNext = () => setStep((s) => Math.min(4, s + 1));
  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async () => {
    const valid = name.trim().length > 0 && /\S+@\S+\.\S+/.test(email);
    if (!valid) return;
    setSubmitting(true);
    setSubmitError(false);
    ensureCalendlyScript();

    const { savedHoursMonthly: shm, savedYearly: sy } = computeRoiNumbers({ ...roi, lang });
    const utm = captureUtm();
    const utmNote = utm.source || utm.medium || utm.campaign ? `[Zdroj] utm_source=${utm.source || "—"} utm_medium=${utm.medium || "—"} utm_campaign=${utm.campaign || "—"}` : "";
    const enrichedProblem = [utmNote, problem.trim()].filter(Boolean).join("\n");

    const result = await postToApi("/api/submit-audit", {
      name,
      email,
      company,
      phone,
      website,
      problem: enrichedProblem,
      focus,
      budget,
      lang,
      qualification: qualAnswers,
      roiEmployees: roi.employees,
      roiHoursPerWeek: roi.hoursPerDay,
      roiSavedHoursMonthly: shm,
      roiSavedYearly: sy,
      roiCurrency: isCs ? "CZK" : roi.roiCurrency,
      website_hp: auditHp,
    });

    if (result.ok) {
      trackEvent("audit_lead_submitted", { focus, budget });
      setSubmitted(true);
      setSubmitting(false);
      setSubmitError(false);
    } else {
      setSubmitting(false);
      setSubmitError(true);
    }
  };

  return (
    <section id="audit" data-parity="audit" style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(48px,7vw,96px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ maxWidth: 760, margin: "0 auto 36px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 14 }}>{t.auditEyebrow}</div>
        <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(26px,3.2vw,36px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 14px", lineHeight: 1.25 }}>{t.auditTitle}</h2>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".02em" }}>{t.auditScarcity}</div>
      </div>

      {showEstimate && (
        <div style={{ maxWidth: 760, margin: "0 auto 20px", border: `1px solid ${accent}`, borderRadius: 8, background: "rgba(0,0,0,.8)", padding: "20px 26px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 5 }}>{t.estimateLabel}</div>
            <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 15, fontWeight: 700, color: "#fafafa" }}>{estimate.headline}</div>
          </div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", textAlign: "right" }}>{estimate.subline}</div>
        </div>
      )}

      <div style={{ maxWidth: 760, margin: "0 auto", border: "1px solid rgba(255,255,255,.1)", borderRadius: 8, background: "#0a0a0a", padding: "clamp(24px,4vw,44px)" }}>
        {!submitted && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: "#a1a1aa", letterSpacing: ".02em" }}>
                {stepNames[step - 1]}
              </span>
              <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,.08)", margin: "0 16px", position: "relative" }}>
                <div style={{ height: "100%", background: accent, width: progressPct, transition: "width .3s" }} />
              </div>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, fontWeight: 700 }}>
                0{step} / 04
              </span>
            </div>

            {step === 1 && (
              <>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 18px" }}>{t.step1Title}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                  {focusMeta.map((m) => (
                    <button key={m.key} onClick={() => selectFocus(m.key)} style={baseChoiceStyle(focus === m.key, accent)}>
                      <span style={{ fontFamily: "'Geist Mono', monospace" }}>{focus === m.key ? "[×] " : "[ ] "}</span>
                      {m.label}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button onClick={goNext} disabled={noFocus} style={nextBtnStyle}>
                    {t.continueBtn}
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 18px" }}>{t.step2Title}</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))", gap: 10, marginBottom: 28 }}>
                  {budgetOptions.map((label) => (
                    <button key={label} onClick={() => selectBudget(label)} style={{ ...baseChoiceStyle(budget === label, accent), textAlign: "center", justifyContent: "center" }}>
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <button onClick={goBack} style={backBtnStyle}>
                    {t.backBtn}
                  </button>
                  <button onClick={goNext} disabled={noBudget} style={nextBtnStyle}>
                    {t.continueBtn}
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 6px" }}>{t.qualifyStepTitle}</h3>
                <p style={{ fontSize: 13, color: "#71717a", margin: "0 0 24px" }}>{t.qualifyStepSub}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 28 }}>
                  {qualifyQuestionsRaw.map((q) => (
                    <div key={q.key}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: "#e4e4e7", marginBottom: 10 }}>{q.question}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {q.options.map((label) => (
                          <button key={label} onClick={() => selectQual(q.key, label)} style={qualifyChoiceStyle(qualAnswers[q.key] === label, accent)}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <button onClick={goBack} style={backBtnStyle}>
                    {t.backBtn}
                  </button>
                  <button onClick={goNext} disabled={noQualify} style={nextBtnStyle}>
                    {t.continueBtn}
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 16px" }}>{t.step4Title}</h3>
                {savedYearly > 0 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 14px",
                      background: "rgba(52,211,153,0.06)",
                      border: "1px solid rgba(52,211,153,0.25)",
                      borderRadius: 6,
                      marginBottom: 18,
                      fontSize: 12.5,
                      fontFamily: "'Geist Mono', monospace",
                      color: "#fafafa",
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}`, display: "inline-block", flexShrink: 0 }} />
                    <span>
                      {isCs
                        ? `Kalkulace úspory propojena: ~${fteSaved} FTE (~${savedCzkYearlyFormatted} Kč/rok)`
                        : `ROI model linked: ~${fteSaved} FTE (~${currencySymbol}${savedCzkYearlyFormatted}/yr)`}
                    </span>
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12 }}>
                    <input
                      placeholder={t.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{
                        ...inputStyle,
                        borderColor: isNameValid ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,.14)",
                        boxShadow: isNameValid ? "0 0 10px rgba(52,211,153,0.08)" : "none",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                      }}
                    />
                    <input
                      placeholder={t.emailPlaceholder}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        ...inputStyle,
                        borderColor: isEmailValid ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,.14)",
                        boxShadow: isEmailValid ? "0 0 10px rgba(52,211,153,0.08)" : "none",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                      }}
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12 }}>
                    <input placeholder={t.companyPlaceholder} value={company} onChange={(e) => setCompany(e.target.value)} style={inputStyle} />
                    <input placeholder={t.phonePlaceholder} value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
                  </div>
                  <input placeholder={t.websitePlaceholder} value={website} onChange={(e) => setWebsite(e.target.value)} style={inputStyle} />
                  <textarea placeholder={problemPlaceholderDynamic} value={problem} onChange={(e) => setProblem(e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
                </div>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={auditHp} onChange={(e) => setAuditHp(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
                {submitError && (
                  <div style={{ border: "1px solid #f87171", borderRadius: 6, background: "rgba(248,113,113,.08)", padding: "18px 20px", marginBottom: 14 }}>
                    <p style={{ margin: "0 0 4px", fontSize: 14, color: "#fca5a5", fontWeight: 600 }}>{t.submitErrorTitle}</p>
                    <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "#e5b8b8", lineHeight: 1.55 }}>{t.submitErrorMsg}</p>
                    <div className="calendly-inline-widget" data-url={calendlyEmbedUrl} style={{ minWidth: 280, height: 520 }} />
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <button onClick={goBack} style={backBtnStyle}>
                    {t.backBtn}
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={cannotSubmit}
                    style={{
                      ...submitBtnStyle,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {submitting && (
                      <span
                        style={{
                          width: 13,
                          height: 13,
                          border: "2px solid #000",
                          borderTopColor: "transparent",
                          borderRadius: "50%",
                          animation: "spin 0.6s linear infinite",
                          display: "inline-block",
                        }}
                      />
                    )}
                    {submitting ? t.submitBtnLoading : t.submitBtn}
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {submitted && (
          <>
            <div style={{ textAlign: "center", padding: "12px 0 20px" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${accent}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: accent }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 12 9 17 20 6" />
                </svg>
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 }}>{t.auditReceivedLabel}</div>
              <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(20px,2.4vw,26px)", fontWeight: 700, margin: "0 0 8px" }}>{t.confirmedTitle}</h3>
              <p style={{ color: "#a1a1aa", fontSize: 14, lineHeight: 1.6, margin: "0 auto 18px", maxWidth: 560 }}>{summaryLine}</p>
            </div>

            <div style={{ border: "1px solid rgba(255,255,255,.1)", borderRadius: 8, background: "rgba(255,255,255,.02)", padding: "clamp(18px,3vw,26px)", marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14, borderBottom: "1px solid rgba(255,255,255,.06)", paddingBottom: 10 }}>
                {/* Legacy quirk reproduced deliberately: this label and the chip labels below are
                    hardcoded Czech literals in index.html, never routed through t.xxx — so the EN
                    site shows Czech here too. See DESIGN_SYSTEM.md. */}
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".06em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: accent }} />
                  PŘIPRAVENÉ VÝSTUPY PRO VÁŠ 20MIN TECHNICKÝ HOVOR
                </div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa" }}>{userCompanyDisplay}</div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                <div style={{ padding: "4px 9px", background: "rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                  <span style={{ color: "#71717a" }}>Odvětví:</span> {userSectorLabel}
                </div>
                <div style={{ padding: "4px 9px", background: "rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                  <span style={{ color: "#71717a" }}>Systém:</span> {userSys}
                </div>
                <div style={{ padding: "4px 9px", background: "rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                  <span style={{ color: "#71717a" }}>Priorita:</span> {userBottleneck}
                </div>
                <div style={{ padding: "4px 9px", background: "rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#fafafa" }}>
                  <span style={{ color: "#71717a" }}>Objem:</span> {userVolume}
                </div>
                <div style={{ padding: "4px 9px", background: `${accent}1a`, border: `1px solid ${accent}`, borderRadius: 4, fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, fontWeight: 600 }}>
                  Úspora: ~{fteSaved} FTE (~{savedCzkYearlyFormatted} Kč/rok)
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: 12 }}>
                {tailoredDeliverables.map((item) => (
                  <div key={item.num} style={{ background: "rgba(0,0,0,.5)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 6, padding: "14px 16px" }}>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 12.5, fontWeight: 700, color: "#fff", marginBottom: 5 }}>
                      {item.num} · {item.title}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, textAlign: "center", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 8 }}>{t.calendlyLabel}</div>
              <p style={{ textAlign: "center", color: "#71717a", fontSize: 12, fontFamily: "'Geist Mono', monospace", margin: "0 0 16px" }}>{t.confirmedFootnote}</p>
              <div className="calendly-inline-widget" data-url={calendlyEmbedUrl} style={{ minWidth: 280, height: 640 }} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
