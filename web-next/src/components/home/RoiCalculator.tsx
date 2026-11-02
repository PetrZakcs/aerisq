"use client";

import type { getDictionary, Lang } from "@/lib/i18n";
import { useRoiState } from "@/lib/RoiContext";
import { useAnimatedNumber } from "@/components/ui/AnimatedNumber";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const accent = "#34d399";
const HOURLY_RATE_CZK = 280;
const HOURLY_RATE_EUR = 25;
const HOURLY_RATE_GBP = 22;
const AUTOMATION_SHARE = 0.35;

function roiAssumption(lang: Lang, employees: number, hoursPerDay: number, fte: string, hrs: number) {
  return lang === "cs"
    ? `Uvolní ~${hrs} hodin měsíčně (ekvivalent ~${fte} plného úvazku FTE) z manuální rutiny na ziskové aktivity. Návratnost investice (payback): < 3 měsíce.`
    : `Reclaims ~${hrs} hours/month (equivalent to ~${fte} full-time back-office capacity) back into revenue-generating work. Typical payback: < 3 months.`;
}

export default function RoiCalculator({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const { employees, setEmployees, hoursPerDay, setHoursPerDay, roiCurrency: currency, setRoiCurrency: setCurrency } = useRoiState();

  const savedHoursMonthly = Math.round(employees * hoursPerDay * AUTOMATION_SHARE * 4.33);
  const hourlyRate = lang === "cs" ? HOURLY_RATE_CZK : currency === "GBP" ? HOURLY_RATE_GBP : HOURLY_RATE_EUR;
  const savedMonthly = Math.round(savedHoursMonthly * hourlyRate);
  const savedYearly = Math.round(savedHoursMonthly * 12 * hourlyRate);
  const fteSaved = (savedHoursMonthly / 160).toFixed(1);
  const currencySymbol = currency === "GBP" ? "£" : "€";
  const locale = lang === "cs" ? "cs-CZ" : "en-US";

  const animatedMonthly = useAnimatedNumber(savedMonthly);
  const animatedYearly = useAnimatedNumber(savedYearly);

  const savedMonthlyFormatted = animatedMonthly.toLocaleString(locale);
  const savedYearlyFormatted = animatedYearly.toLocaleString(locale);

  const roiMonthlyDisplay = lang === "cs" ? `${savedMonthlyFormatted} Kč ${t.roiPerMonth}` : `${currencySymbol}${savedMonthlyFormatted} ${t.roiPerMonth}`;
  const roiYearlyDisplay = lang === "cs" ? `${savedYearlyFormatted} Kč ${t.roiPerYear}` : `${currencySymbol}${savedYearlyFormatted} ${t.roiPerYear}`;

  const currencyBtnStyle = (active: boolean, side: "left" | "right"): React.CSSProperties => ({
    padding: "4px 10px",
    background: active ? accent : "transparent",
    color: active ? "#000" : "#a1a1aa",
    border: "1px solid rgba(255,255,255,.14)",
    borderLeft: side === "right" ? "none" : undefined,
    borderRadius: side === "left" ? "4px 0 0 4px" : "0 4px 4px 0",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
  });

  return (
    <section
      id="roi"
      data-parity="roi"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(48px,6vw,80px) clamp(20px,4vw,48px)" }}
    >
      <SpotlightCard
        style={{
          border: "1px solid rgba(255,255,255,.1)",
          borderRadius: 12,
          background: "linear-gradient(180deg, rgba(16,16,20,0.7) 0%, rgba(8,8,10,0.95) 100%)",
          padding: "clamp(24px,4vw,48px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))",
          gap: "clamp(28px,4vw,44px)",
          boxShadow: "0 30px 80px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 14, textTransform: "uppercase" }}>
            {t.roiEyebrow}
          </div>
          <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(22px,2.6vw,28px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 16px", lineHeight: 1.3, color: "#fafafa" }}>
            {t.roiTitle}
          </h2>
          <p style={{ fontFamily: "'Geist', sans-serif", color: "#a1a1aa", fontSize: 14, lineHeight: 1.6, margin: "0 0 28px" }}>
            {lang === "en"
              ? "How many hours of needless retyping and manual routine is your team burning today? Move the sliders to see the immediate impact on EBITDA."
              : "Kolik hodin zbytečného přepisování a manuální rutiny dnes pálí vaše týmy? Posuňte posuvníky a zjistěte okamžitý dopad na EBITDA."}
          </p>

          <div style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Geist Mono', monospace", fontSize: 12.5, color: "#fafafa", marginBottom: 10 }}>
              <span>{t.roiTeamSize}</span>
              <span style={{ color: accent, fontWeight: 700 }}>{employees} {lang === "en" ? "people" : "pracovníků"}</span>
            </div>
            <input
              type="range"
              min={5}
              max={50}
              step={1}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              aria-label={t.roiTeamSize}
              style={{ width: "100%", accentColor: accent, cursor: "pointer", height: 28 }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Geist Mono', monospace", fontSize: 12.5, color: "#fafafa", marginBottom: 10 }}>
              <span>{t.roiWeeklyHours}</span>
              <span style={{ color: accent, fontWeight: 700 }}>{hoursPerDay} {lang === "en" ? "h / day" : "hod / denně"}</span>
            </div>
            <input
              type="range"
              min={2}
              max={15}
              step={1}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              aria-label={t.roiWeeklyHours}
              style={{ width: "100%", accentColor: accent, cursor: "pointer", height: 28 }}
            />
          </div>
        </div>

        <div style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: 10, padding: 28, display: "flex", flexDirection: "column", justifyContent: "center", background: "rgba(0,0,0,0.6)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 700 }}>
              {t.roiResultLabel}
            </div>
            {lang !== "cs" && (
              <div style={{ display: "flex" }}>
                <button onClick={() => setCurrency("EUR")} style={currencyBtnStyle(currency === "EUR", "left")}>
                  EUR
                </button>
                <button onClick={() => setCurrency("GBP")} style={currencyBtnStyle(currency === "GBP", "right")}>
                  GBP
                </button>
              </div>
            )}
          </div>
          <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: 800, letterSpacing: "-.02em", color: "#fafafa", marginBottom: 16, lineHeight: 1.15 }}>
            {roiYearlyDisplay}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 6, padding: "12px 14px" }}>
            <div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase", marginBottom: 4 }}>
                {t.roiMetricMonthly}
              </div>
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 14, fontWeight: 700, color: "#fafafa" }}>
                {roiMonthlyDisplay}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: "#71717a", textTransform: "uppercase", marginBottom: 4 }}>
                {t.roiMetricFte}
              </div>
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 14, fontWeight: 700, color: accent }}>
                {fteSaved} FTE <span style={{ fontSize: 11, fontWeight: 400, color: "#a1a1aa" }}>({savedHoursMonthly} h/m)</span>
              </div>
            </div>
          </div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12.5, color: "#a1a1aa", lineHeight: 1.55, marginBottom: 10 }}>
            {roiAssumption(lang, employees, hoursPerDay, fteSaved, savedHoursMonthly)}
          </div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 11, color: "#71717a", lineHeight: 1.5, marginBottom: 20 }}>
            {t.roiDisclaimer}
          </div>
          <a
            href="#audit"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px 22px",
              background: "#fafafa",
              color: "#08080a",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 13.5,
              textDecoration: "none",
              cursor: "pointer",
              fontFamily: "'Geist', sans-serif",
              boxShadow: "0 4px 18px rgba(255,255,255,.14)",
              transition: "transform .15s ease",
            }}
          >
            <span>{t.roiCta}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </SpotlightCard>
    </section>
  );
}
