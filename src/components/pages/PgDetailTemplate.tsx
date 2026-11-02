import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import type { PgDetailContent } from "@/lib/pageContent";

const accent = "#34d399";

export default function PgDetailTemplate({
  t,
  content,
  relatedLabel,
  relatedEyebrow,
  relatedLinks,
  auditHref,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  content: PgDetailContent;
  relatedLabel: string;
  relatedEyebrow: string;
  relatedLinks: { key: string; label: string; href: string }[];
  auditHref: string;
}) {
  return (
    <>
      <div className="pg-wrap">
        <section className="pg-hero">
          <div className="pg-eyebrow" style={{ color: accent }}>
            {content.eyebrow}
          </div>
          <h1>{content.title}</h1>
          <p>{content.heroSub}</p>
          <div className="pg-hero-ctas">
            <Link href={auditHref} className="cta-lift" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "12px 24px", border: `1px solid ${accent}`, color: "#000", background: accent, borderRadius: 4, textDecoration: "none", fontSize: 13.5, fontWeight: 700, fontFamily: "'Geist', sans-serif", cursor: "pointer" }}>
              {t.bookCallBtn}
            </Link>
          </div>
        </section>
      </div>

      <div className="pg-strip">
        <div className="pg-strip-inner">
          {content.strip.map((item) => (
            <div className="pg-strip-item" key={item.k}>
              <div className="k">{item.k}</div>
              <div className="v">
                {item.pre}
                <span className="bold">{item.bold}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pg-wrap">
        {content.caseStudy && (
          <div
            style={{
              marginTop: 32,
              marginBottom: 16,
              border: "1px solid rgba(52,211,153,.25)",
              borderRadius: 8,
              background: "radial-gradient(120% 120% at 50% 0%, rgba(52,211,153,.07) 0%, #0a0a0c 100%)",
              padding: "clamp(24px, 3.5vw, 36px)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 740 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 6 }}>
                {content.caseStudy.kicker}
              </div>
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 18, fontWeight: 700, color: "#fafafa", marginBottom: 8, lineHeight: 1.3 }}>
                {content.caseStudy.title}
              </div>
              <div style={{ fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>
                {content.caseStudy.desc}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <Link
                href={content.caseStudy.ctaUrl}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 18px",
                  background: accent,
                  color: "#04140d",
                  fontWeight: 700,
                  fontSize: 13.5,
                  borderRadius: 6,
                  textDecoration: "none",
                  fontFamily: "'Geist', sans-serif",
                }}
              >
                {content.caseStudy.ctaText}
              </Link>
              {content.caseStudy.demoUrl && (
                <Link
                  href={content.caseStudy.demoUrl}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "11px 18px",
                    border: "1px solid rgba(255,255,255,.16)",
                    color: "#fafafa",
                    fontWeight: 600,
                    fontSize: 13.5,
                    borderRadius: 6,
                    textDecoration: "none",
                    background: "rgba(255,255,255,.04)",
                    fontFamily: "'Geist', sans-serif",
                  }}
                >
                  {content.caseStudy.demoText || "Živá ukázka (Demo)"}
                </Link>
              )}
              {content.caseStudy.demo3dUrl && (
                <Link
                  href={content.caseStudy.demo3dUrl}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "11px 18px",
                    border: "1px solid rgba(52,211,153,.35)",
                    color: "#34d399",
                    fontWeight: 700,
                    fontSize: 13.5,
                    borderRadius: 6,
                    textDecoration: "none",
                    background: "rgba(52,211,153,.08)",
                    fontFamily: "'Geist', sans-serif",
                    boxShadow: "0 0 20px rgba(52,211,153,.15)",
                  }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
                  {content.caseStudy.demo3dText || "3D Simulátor skladu"}
                </Link>
              )}
            </div>

            {content.caseStudy.demo3dUrl && (
              <div
                style={{
                  marginTop: 20,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,.1)",
                  background: "#060709",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 16px",
                    background: "rgba(10,12,16,.85)",
                    borderBottom: "1px solid rgba(255,255,255,.08)",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: "#34d399",
                      fontWeight: 600,
                      fontFamily: "var(--mono,'JetBrains Mono',monospace)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
                    LIVE 3D SIMULACE
                  </span>
                  <a
                    href={content.caseStudy.demo3dUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 12, color: "#a1a1aa", textDecoration: "none" }}
                  >
                    Otevřít na celou obrazovku ↗
                  </a>
                </div>
                <div style={{ position: "relative", width: "100%", height: 500, background: "#060709" }}>
                  <iframe
                    src={content.caseStudy.demo3dUrl}
                    title="3D Simulace"
                    style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <section className="pg-section">
          <div className="pg-section-head">
            <div className="pg-eyebrow" style={{ color: accent }}>
              {t.pgApproachEyebrow}
            </div>
            <h2>{t.pgApproachTitle}</h2>
            <p>{t.pgApproachSub}</p>
          </div>
          <div className="pg-pillars">
            {content.pillars.map((p) => (
              <div className="pg-pillar" key={p.tag}>
                <div className="tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="pg-pillar-list">
                  {p.items.map((it) => (
                    <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 4 }}>
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div className="pg-eyebrow" style={{ color: accent }}>
              {t.pgProcessEyebrow}
            </div>
            <h2>{t.pgProcessTitle}</h2>
          </div>
          <div className="pg-process">
            {content.process.map((step) => (
              <div className="pg-pstep" key={step.phase}>
                <div>
                  <div className="ph">{step.phase}</div>
                  <div className="ph" style={{ color: accent, marginTop: 4 }}>
                    {step.time}
                  </div>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                <div className="pill">{step.pill}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div className="pg-eyebrow" style={{ color: accent }}>
              {t.pgDelivEyebrow}
            </div>
            <h2>{t.pgDelivTitle}</h2>
          </div>
          <div className="pg-deliv">
            <div className="pg-deliv-grid">
              {content.deliverables.map((d) => (
                <div className="pg-deliv-item" key={d.title}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <div>
                    <b>{d.title}</b>
                    <span>{d.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-section-head">
            <div className="pg-eyebrow" style={{ color: accent }}>
              {t.pgFaqEyebrow}
            </div>
            <h2>{t.pgFaqTitle}</h2>
          </div>
          <div>
            {content.faq.map((item) => (
              <details className="pg-faq-item" key={item.q}>
                <summary>
                  {item.q}
                  <span className="plus">+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pg-section">
          <div className="pg-closing">
            <div>
              <h2>{t.pgClosingTitle}</h2>
              <p>{t.pgClosingSub}</p>
            </div>
            <Link href={auditHref} className="cta-lift" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "14px 26px", background: accent, color: "#000", borderRadius: 4, fontWeight: 700, fontSize: 13.5, textDecoration: "none", cursor: "pointer", fontFamily: "'Geist', sans-serif" }}>
              {t.bookCallBtn}
            </Link>
          </div>
        </section>

        <section className="pg-section" style={{ paddingTop: 0 }}>
          <div className="pg-section-head" style={{ marginBottom: 20 }}>
            <div className="pg-eyebrow" style={{ color: accent }}>
              {relatedEyebrow}
            </div>
          </div>
          <div className="pg-related">
            {relatedLinks.map((l) => (
              <Link href={l.href} key={l.key}>
                <span className="pg-related-eyebrow">{relatedLabel}</span>
                <span className="pg-related-label">{l.label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
