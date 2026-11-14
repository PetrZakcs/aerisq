"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { CAREERS_COPY, type Track } from "@/lib/careersCopy";
import { postToApi } from "@/lib/auditFunnel";
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from "@/lib/publicSupabase";

const accent = "#34d399";
const MAX_CV_BYTES = 8 * 1024 * 1024;
const EMAIL_RE = /\S+@\S+\.\S+/;

const inputStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box", background: "#0a0a0b", border: "1px solid rgba(255,255,255,.12)", borderRadius: 6,
  color: "#fafafa", padding: "13px 14px", fontSize: 15, fontFamily: "'Geist', sans-serif", outline: "none", minHeight: 46,
};

// Applicants often type "linkedin.com/in/…" without a scheme; the API only accepts http(s) URLs.
const withScheme = (v: string) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v);

// The PDF goes straight from the browser to the `cvs` bucket (as on the legacy site): serverless
// functions cap request bodies at 4.5 MB, which is too tight for CVs.
async function uploadCv(file: File): Promise<string | null> {
  try {
    const path = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const res = await fetch(`${PUBLIC_SUPABASE_URL}/storage/v1/object/cvs/${encodeURIComponent(path)}`, {
      method: "POST",
      headers: { apikey: PUBLIC_SUPABASE_ANON_KEY, Authorization: `Bearer ${PUBLIC_SUPABASE_ANON_KEY}`, "x-upsert": "true", "Content-Type": file.type || "application/pdf" },
      body: file,
    });
    return res.ok ? `${PUBLIC_SUPABASE_URL}/storage/v1/object/public/cvs/${encodeURIComponent(path)}` : null;
  } catch {
    return null;
  }
}

export default function CareersForm({ lang, tracks }: { lang: Lang; tracks: Track[] }) {
  const c = CAREERS_COPY[lang];
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [cvLink, setCvLink] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");
  const [comp, setComp] = useState("");
  const [whyUs, setWhyUs] = useState("");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const canSubmit = !submitting && name.trim().length > 0 && EMAIL_RE.test(email) && (cvLink.trim().length > 0 || !!cvFile);
  const roles = [...tracks.map((t) => t.title), c.other];

  const pickRole = (r: string) => {
    setRole(r);
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!(file.type === "application/pdf" || /\.pdf$/i.test(file.name))) { e.target.value = ""; setCvFile(null); setCvError(c.cvNotPdf); return; }
    if (file.size > MAX_CV_BYTES) { e.target.value = ""; setCvFile(null); setCvError(c.cvTooBig); return; }
    setCvError(""); setCvFile(file);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true); setFailed(false);
    let cvUrl = withScheme(cvLink.trim());
    if (cvFile) cvUrl = (await uploadCv(cvFile)) || cvUrl;
    if (!cvUrl) { setSubmitting(false); setFailed(true); return; }
    const res = await postToApi("/api/submit-application", {
      name: name.trim(), email: email.trim(), linkedin: withScheme(linkedin.trim()), cvLink: cvUrl,
      roleInterest: role, compExpectation: comp, whyUs, message, lang, website_hp: hp,
    });
    setSubmitting(false);
    if (res.ok) setSubmitted(true); else setFailed(true);
  };

  return (
    <>
      <section style={{ marginBottom: 56 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#8e8e98", letterSpacing: ".06em", marginBottom: 16 }}>{c.tracksLabel}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: 12 }}>
          {tracks.map((t) => (
            <button
              key={t.title}
              type="button"
              onClick={() => pickRole(t.title)}
              style={{ textAlign: "left", padding: "20px 20px 22px", background: role === t.title ? "rgba(52,211,153,.08)" : "#0a0a0b", border: `1px solid ${role === t.title ? accent : "rgba(255,255,255,.1)"}`, borderRadius: 8, cursor: "pointer", color: "#fafafa" }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, fontFamily: "'Geist', sans-serif" }}>{t.title}</div>
              <div style={{ fontSize: 12.5, color: "#a1a1aa", fontFamily: "'JetBrains Mono', monospace" }}>{t.stack}</div>
            </button>
          ))}
        </div>
      </section>

      <section id="apply-form" style={{ scrollMarginTop: 90, border: "1px solid rgba(255,255,255,.1)", borderRadius: 10, background: "#0a0a0a", padding: "clamp(22px,4vw,40px)" }}>
        {submitted ? (
          <div role="status">
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 10 }}>{c.receivedLabel}</div>
            <h3 style={{ fontSize: 22, margin: 0 }}>{c.confirmed}</h3>
          </div>
        ) : (
          <form onSubmit={submit} autoComplete="on" noValidate>
            <h3 style={{ fontSize: 22, margin: "0 0 22px" }}>{c.formTitle}</h3>
            <fieldset style={{ border: 0, padding: 0, margin: "0 0 20px" }}>
              <legend style={{ fontSize: 13.5, color: "#a1a1aa", marginBottom: 10 }}>{c.roleLabel}</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))", gap: 8 }}>
                {roles.map((r) => (
                  <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}
                    style={{ textAlign: "left", padding: "12px 14px", minHeight: 44, background: role === r ? "rgba(52,211,153,.1)" : "transparent", color: role === r ? "#fafafa" : "#a1a1aa", border: `1px solid ${role === r ? accent : "rgba(255,255,255,.12)"}`, borderRadius: 6, fontSize: 13.5, cursor: "pointer" }}>
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 12 }}>
              <input aria-label={c.name} name="name" placeholder={c.name} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" style={inputStyle} />
              <input aria-label={c.email} name="email" placeholder={c.email} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" style={inputStyle} />
              <input aria-label={c.linkedin} name="linkedin" type="url" inputMode="url" autoComplete="url" placeholder={c.linkedin} value={linkedin} onChange={(e) => setLinkedin(e.target.value)} style={inputStyle} />
              <input aria-label={c.cvLink} name="cv_link" type="url" inputMode="url" autoComplete="off" placeholder={c.cvLink} value={cvLink} onChange={(e) => setCvLink(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ margin: "14px 0" }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: "pointer", flexWrap: "wrap" }}>
                <span style={{ fontSize: 13.5, color: "#a1a1aa" }}>{cvFile ? cvFile.name : c.cvUpload}</span>
                <span style={{ padding: "9px 14px", border: `1px solid ${accent}`, color: accent, borderRadius: 6, fontSize: 13, fontWeight: 600 }}>{c.cvCta}</span>
                <input type="file" accept="application/pdf" onChange={onFile} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
              </label>
              {cvError && <p role="alert" style={{ color: "#f87171", fontSize: 13, margin: "8px 0 0" }}>{cvError}</p>}
              <p style={{ color: "#8e8e98", fontSize: 12.5, margin: "8px 0 0" }}>{c.cvHint}</p>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <input aria-label={c.comp} autoComplete="off" placeholder={c.comp} value={comp} onChange={(e) => setComp(e.target.value)} style={inputStyle} />
              <textarea aria-label={c.whyUs} placeholder={c.whyUs} value={whyUs} onChange={(e) => setWhyUs(e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
              <textarea aria-label={c.message} placeholder={c.message} value={message} onChange={(e) => setMessage(e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
            {failed && (
              <p role="alert" style={{ color: "#fbbf24", fontSize: 13.5, margin: "16px 0 0" }}>
                {c.error} <a href="mailto:petr@aerisq.cz" style={{ color: accent }}>petr@aerisq.cz</a>
              </p>
            )}
            <button type="submit" disabled={!canSubmit}
              style={{ marginTop: 20, padding: "14px 24px", minHeight: 48, background: canSubmit ? accent : "rgba(255,255,255,.08)", color: canSubmit ? "#06281c" : "#8e8e98", border: 0, borderRadius: 6, fontWeight: 700, fontSize: 15, cursor: canSubmit ? "pointer" : "not-allowed" }}>
              {submitting ? c.sending : c.submit}
            </button>
            <p style={{ color: "#52525b", fontSize: 12, margin: "12px 0 0" }}>{c.privacy}</p>
          </form>
        )}
      </section>
    </>
  );
}
