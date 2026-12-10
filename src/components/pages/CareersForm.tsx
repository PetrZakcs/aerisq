"use client";

import { useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { CAREERS_COPY, type Track } from "@/lib/careersCopy";
import { DEFAULT_QUIZZES, type QuizAnswer, type QuizQuestion } from "@/lib/careersQuiz";
import { postToApi } from "@/lib/auditFunnel";
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from "@/lib/publicSupabase";

const accent = "#047857";
const MAX_CV_BYTES = 8 * 1024 * 1024;
const EMAIL_RE = /\S+@\S+\.\S+/;

const inputStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box", background: "#ffffff", border: "1px solid rgba(12, 12, 13,.12)", borderRadius: 8,
  color: "#0c0c0d", padding: "13px 14px", fontSize: 15, fontFamily: "'Geist', sans-serif", outline: "none", minHeight: 46,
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

type Step = 1 | 2 | 3;

export default function CareersForm({ lang, tracks }: { lang: Lang; tracks: Track[] }) {
  const c = CAREERS_COPY[lang];
  const en = lang === "en";
  const otherTrack: Track = { title: c.other, titleCs: "Něco jiného", stack: "", quizKey: "other", questions: DEFAULT_QUIZZES.other };
  const all = [...tracks, otherTrack];

  const [step, setStep] = useState<Step>(1);
  const [track, setTrack] = useState<Track | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [pasted, setPasted] = useState<number[]>([]);
  const [noAi, setNoAi] = useState(false);
  const [showMissing, setShowMissing] = useState(false);
  const startedAt = useRef<number>(0);
  const testSeconds = useRef<number>(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [cvLink, setCvLink] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");
  const [comp, setComp] = useState("");
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const questions: QuizQuestion[] = track?.questions ?? [];
  const qText = (q: QuizQuestion) => (en && q.en) || q.cs;
  const testDone = noAi && questions.length > 0 && questions.every((_, i) => (answers[i] || "").trim().length > 0);
  const canSubmit = !submitting && name.trim().length > 0 && EMAIL_RE.test(email) && (cvLink.trim().length > 0 || !!cvFile);

  const scrollTop = () => document.getElementById("apply-flow")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const pickTrack = (t: Track, at: number) => {
    if (track?.titleCs !== t.titleCs) {
      setAnswers(t.questions.map(() => ""));
      setPasted(t.questions.map(() => 0));
      setNoAi(false);
      startedAt.current = at;
    }
    setTrack(t);
    setShowMissing(false);
    setStep(2);
    scrollTop();
  };

  const setAnswer = (i: number, v: string) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
  const onPaste = (i: number) => setPasted((p) => p.map((x, j) => (j === i ? x + 1 : x)));

  const toContact = (at: number) => {
    if (!testDone) { setShowMissing(true); return; }
    testSeconds.current = Math.max(0, Math.round((at - startedAt.current) / 1000));
    setStep(3);
    scrollTop();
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
    if (!canSubmit || !track) return;
    setSubmitting(true); setFailed(false);
    let cvUrl = withScheme(cvLink.trim());
    if (cvFile) cvUrl = (await uploadCv(cvFile)) || cvUrl;
    if (!cvUrl) { setSubmitting(false); setFailed(true); return; }

    // Stored in Czech for the admin, whatever language the applicant used.
    const stored: QuizAnswer[] = questions.map((q, i) => {
      const a = (answers[i] || "").trim();
      if (q.kind === "choice") {
        const opt = q.options?.find((o) => ((en && o.en) || o.cs) === a);
        return { q: q.cs, a: opt?.cs || a, kind: "choice", ko: !!opt?.ko };
      }
      return { q: q.cs, a, kind: "text", pasted: pasted[i] || 0 };
    });
    const res = await postToApi("/api/submit-application", {
      name: name.trim(), email: email.trim(), linkedin: withScheme(linkedin.trim()), cvLink: cvUrl,
      roleInterest: track.titleCs, roleId: track.id || "", compExpectation: comp, whyUs: "", message, lang, website_hp: hp,
      answers: stored,
      testMeta: {
        seconds: testSeconds.current,
        pastes: pasted.reduce((s, n) => s + n, 0),
        noAi,
        koCount: stored.filter((x) => x.ko).length,
        quizKey: track.quizKey,
      },
    });
    setSubmitting(false);
    if (res.ok) setSubmitted(true); else setFailed(true);
  };

  const stepper = (
    <ol className="cr-steps" aria-label={en ? "Steps" : "Kroky"}>
      {c.steps.map((s, i) => (
        <li key={s} className={step === i + 1 ? "is-on" : step > i + 1 ? "is-done" : ""}>
          <b>{i + 1}</b> {s}
        </li>
      ))}
    </ol>
  );

  if (submitted) {
    return (
      <section className="cr-card" role="status">
        <div className="cr-kicker">{c.receivedLabel}</div>
        <h3 style={{ fontSize: 22, margin: 0 }}>{c.confirmed}</h3>
      </section>
    );
  }

  return (
    <div id="apply-flow" style={{ scrollMarginTop: 90 }}>
      {stepper}

      {step === 1 && (
        <section>
          <div className="cr-kicker">{c.tracksLabel}</div>
          <div className="cr-tracks">
            {all.map((t) => (
              <button key={t.titleCs} type="button" className={`cr-track${track?.titleCs === t.titleCs ? " is-on" : ""}`} onClick={(e) => pickTrack(t, e.timeStamp)}>
                <strong>{t.title}</strong>
                {t.stack && <span>{t.stack}</span>}
                <em>{en ? "10 questions →" : "10 otázek →"}</em>
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 2 && track && (
        <section className="cr-card">
          <div className="cr-head">
            <div>
              <div className="cr-kicker">{c.testTitle}</div>
              <h3>{track.title}</h3>
            </div>
            <button type="button" className="cr-link" onClick={() => { setStep(1); scrollTop(); }}>{c.changeRole}</button>
          </div>
          <div className="cr-note">
            <p>{c.testIntro}</p>
            <p className="cr-small">{c.testTracking}</p>
          </div>

          <ol className="cr-questions">
            {questions.map((q, i) => (
              <li key={i}>
                <p className="cr-q"><b>{i + 1}.</b> {qText(q)}</p>
                {q.kind === "choice" ? (
                  <div className="cr-options" role="radiogroup" aria-label={qText(q)}>
                    {(q.options || []).map((o) => {
                      const label = (en && o.en) || o.cs;
                      return (
                        <label key={label} className={`cr-opt${answers[i] === label ? " is-on" : ""}`}>
                          <input type="radio" name={`q${i}`} value={label} checked={answers[i] === label} onChange={() => setAnswer(i, label)} />
                          {label}
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    aria-label={qText(q)}
                    rows={3}
                    maxLength={4000}
                    placeholder={c.answerPlaceholder}
                    value={answers[i] || ""}
                    onChange={(e) => setAnswer(i, e.target.value)}
                    onPaste={() => onPaste(i)}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                )}
              </li>
            ))}
          </ol>

          <label className="cr-check">
            <input type="checkbox" checked={noAi} onChange={(e) => setNoAi(e.target.checked)} />
            {c.noAi}
          </label>
          {showMissing && !testDone && <p role="alert" className="cr-alert">{c.missing}</p>}
          <button type="button" className="aq-cta" style={{ marginTop: 18, minHeight: 48, fontSize: 15 }} onClick={(e) => toContact(e.timeStamp)}>
            {c.next} <i aria-hidden="true">→</i>
          </button>
        </section>
      )}

      {step === 3 && track && (
        <section className="cr-card">
          <form onSubmit={submit} autoComplete="on" noValidate>
            <div className="cr-head">
              <div>
                <div className="cr-kicker">{track.title}</div>
                <h3>{c.contactTitle}</h3>
              </div>
              <button type="button" className="cr-link" onClick={() => { setStep(2); scrollTop(); }}>← {c.back}</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 12 }}>
              <input aria-label={c.name} name="name" placeholder={c.name} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" style={inputStyle} />
              <input aria-label={c.email} name="email" placeholder={c.email} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" style={inputStyle} />
              <input aria-label={c.linkedin} name="linkedin" type="url" inputMode="url" autoComplete="url" placeholder={c.linkedin} value={linkedin} onChange={(e) => setLinkedin(e.target.value)} style={inputStyle} />
              <input aria-label={c.cvLink} name="cv_link" type="url" inputMode="url" autoComplete="off" placeholder={c.cvLink} value={cvLink} onChange={(e) => setCvLink(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ margin: "14px 0" }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: "pointer", flexWrap: "wrap" }}>
                <span style={{ fontSize: 13.5, color: "#4b4b55" }}>{cvFile ? cvFile.name : c.cvUpload}</span>
                <span style={{ padding: "9px 14px", border: `1px solid ${accent}`, color: accent, borderRadius: 8, fontSize: 13, fontWeight: 600 }}>{c.cvCta}</span>
                <input type="file" accept="application/pdf" onChange={onFile} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />
              </label>
              {cvError && <p role="alert" style={{ color: "#b91c1c", fontSize: 13, margin: "8px 0 0" }}>{cvError}</p>}
              <p style={{ color: "#74747f", fontSize: 12.5, margin: "8px 0 0" }}>{c.cvHint}</p>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <input aria-label={c.comp} autoComplete="off" placeholder={c.comp} value={comp} onChange={(e) => setComp(e.target.value)} style={inputStyle} />
              <textarea aria-label={c.message} placeholder={c.message} value={message} onChange={(e) => setMessage(e.target.value)} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
            {failed && (
              <p role="alert" style={{ color: "#b45309", fontSize: 13.5, margin: "16px 0 0" }}>
                {c.error} <a href="mailto:petr@aerisq.cz" style={{ color: accent }}>petr@aerisq.cz</a>
              </p>
            )}
            <button type="submit" disabled={!canSubmit} className="aq-cta"
              style={{ marginTop: 20, minHeight: 48, fontSize: 15, cursor: canSubmit ? "pointer" : "not-allowed" }}>
              {submitting ? c.sending : <>{c.submit} <i aria-hidden="true">→</i></>}
            </button>
            <p style={{ color: "#74747f", fontSize: 12, margin: "12px 0 0" }}>{c.privacy}</p>
          </form>
        </section>
      )}
    </div>
  );
}
