"use client";

import { useState } from "react";
import type { getDictionary, Lang } from "@/lib/i18n";
import { postToApi } from "@/lib/auditFunnel";

const accent = "#34d399";
const EMAIL_RE = /\S+@\S+\.\S+/;

export default function Newsletter({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = EMAIL_RE.test(email);

  const subscribe = async () => {
    if (!canSubmit) return;
    setSubmitted(true);
    const res = await postToApi("/api/subscribe-newsletter", { email, lang, website_hp: hp });
    if (!res.ok) setSubmitted(false);
  };

  return (
    <section
      data-parity="newsletter"
      style={{ maxWidth: 640, margin: "0 auto", padding: "clamp(24px,3.5vw,36px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)", textAlign: "center" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>{t.newsletterEyebrow}</div>
      <h2 style={{ fontSize: "clamp(20px,2.4vw,26px)", fontWeight: 800, letterSpacing: "-.01em", margin: "0 0 16px" }}>{t.newsletterTitle}</h2>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>
        <input
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1, minWidth: 220, padding: "10px 16px", background: "rgba(10, 10, 14, 0.75)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 9999, color: "#fafafa", fontSize: 13.5, fontFamily: "'Geist', sans-serif", outline: "none" }}
        />
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} style={{ display: "none", position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <button
          onClick={subscribe}
          disabled={!canSubmit}
          style={{ padding: "10px 22px", background: accent, color: "#04140d", border: "none", borderRadius: 9999, fontWeight: 700, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", opacity: canSubmit ? 1 : 0.4, transition: "all .15s ease", boxShadow: "0 4px 18px rgba(52, 211, 153, 0.25)" }}
        >
          {t.newsletterCta}
        </button>
      </div>
      {submitted && <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, color: accent }}>{t.newsletterConfirmed}</div>}
    </section>
  );
}
