import Link from "next/link";
import { getDictionary, resolveLang } from "@/lib/i18n";

const accent = "#34d399";

export default async function CaseStudiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const t = getDictionary(lang);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(56px,8vw,96px) clamp(20px,4vw,48px) clamp(64px,8vw,96px)" }}>
      <section style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 16, textTransform: "uppercase" }}>
          {t.caseEyebrow}
        </div>
        <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(28px,4.4vw,48px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-.02em", margin: "0 0 20px", maxWidth: 840 }}>
          {t.caseTitle}
        </h1>
        <p style={{ color: "#a1a1aa", fontSize: 16, lineHeight: 1.7, maxWidth: 680, margin: 0, fontFamily: "'Geist', sans-serif" }}>
          {t.caseSub1}
        </p>
      </section>

      <section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(360px,100%),1fr))", gap: 28 }}>
          {t.homeCaseStudies.map((cs) => (
            <div
              key={cs.title}
              className="case-study-card interactive-card"
              style={{
                border: "1px solid rgba(255,255,255,.1)",
                borderRadius: 10,
                background: "radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,.03) 0%, #080809 100%)",
                padding: "clamp(24px,3vw,36px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: ".05em",
                      color: "var(--text-secondary)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: 3,
                      padding: "2px 6px",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cs.kicker}
                  </span>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "var(--text-muted)", letterSpacing: ".04em" }}>
                    {cs.tag}
                  </span>
                </div>

                <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 20, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.3, letterSpacing: "-.01em" }}>
                  {cs.title}
                </h2>
                <div style={{ fontSize: 13.5, color: accent, fontFamily: "'Geist Mono', monospace", marginBottom: 20, lineHeight: 1.45 }}>
                  {cs.subhead}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 20 }}>
                  <div style={{ borderLeft: "2px solid #52525b", paddingLeft: 14 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                      {t.problemLabel}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>
                      {cs.problem}
                    </div>
                  </div>
                  <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 14 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: ".04em" }}>
                      {t.solutionLabel}
                    </div>
                    <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, color: "#e4e4e7", lineHeight: 1.6 }}>
                      {cs.solution}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                {cs.tagList.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.05)" }}>
                    {cs.tagList.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          border: "1px solid rgba(255,255,255,.08)",
                          borderRadius: 4,
                          padding: "4px 8px",
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10.5,
                          color: "#d4d4d8",
                          background: "#050505",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  {"safeUrl" in cs && cs.safeUrl && (
                    <Link
                      href={cs.safeUrl as string}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "11px 18px",
                        borderRadius: 6,
                        background: accent,
                        color: "#04261b",
                        fontWeight: 700,
                        fontSize: 13.5,
                        textDecoration: "none",
                        fontFamily: "'Geist', sans-serif",
                      }}
                    >
                      {t.readCaseStudyCta || "Přečíst případovou studii →"}
                    </Link>
                  )}
                  {"demoUrl" in cs && cs.demoUrl && (
                    <Link
                      href={cs.demoUrl as string}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "11px 18px",
                        borderRadius: 6,
                        background: "rgba(255,255,255,.05)",
                        border: "1px solid rgba(255,255,255,.12)",
                        color: "#e4e4e7",
                        fontWeight: 600,
                        fontSize: 13.5,
                        textDecoration: "none",
                        fontFamily: "'Geist', sans-serif",
                      }}
                    >
                      {t.liveDemoCta || "Živá ukázka (Demo)"}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

