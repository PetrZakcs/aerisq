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
      style={{ maxWidth: 640, margin: "0 auto", padding: "clamp(40px,6vw,64px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)", textAlign: "center" }}
    >
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 14 }}>{t.newsletterEyebrow}</div>
      <h2 style={{ fontSize: "clamp(20px,2.4vw,26px)", fontWeight: 800, letterSpacing: "-.01em", margin: "0 0 24px" }}>{t.newsletterTitle}</h2>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 12 }}>
        <input
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1, minWidth: 220, padding: "13px 14px", background: "#000", border: "1px solid rgba(255,255,255,.14)", borderRadius: 4, color: "#fafafa", fontSize: 14, fontFamily: "'Manrope', sans-serif" }}
        />
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <button
          onClick={subscribe}
          disabled={!canSubmit}
          style={{ padding: "13px 20px", background: accent, color: "#000", border: "none", borderRadius: 4, fontWeight: 700, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", opacity: canSubmit ? 1 : 0.4 }}
        >
          {t.newsletterCta}
        </button>
      </div>
      {submitted && <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent }}>{t.newsletterConfirmed}</div>}
    </section>
  );
}
