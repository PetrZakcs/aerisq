"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "@/components/LangLink";
import type { getDictionary, Lang } from "@/lib/i18n";
import type { PgDetailContent } from "@/lib/pageContent";
import AuditModal from "@/components/ui/AuditModal";
import FloatingMobileCta from "@/components/ui/FloatingMobileCta";
import type { DemoSector } from "@/components/SectorDemo";
import SectorIntegratedShowcase from "@/components/pages/SectorIntegratedShowcase";

/**
 * Service / sector detail page in the light editorial system (same building blocks as the
 * sector pages on `/?obor=`): left-aligned hero, quiet fact row, light cards, numbered steps,
 * FAQ accordion and a dark closing band. Content shape is unchanged (PgDetailContent).
 */
export default function PgDetailTemplate({
  t,
  lang,
  content,
  relatedLabel,
  relatedEyebrow,
  relatedLinks,
  demoSector,
  ctaHref,
  heroNote,
  afterHero,
  afterAudience,
  hideClosing,
  children,
}: {
  t: ReturnType<typeof getDictionary>;
  lang: Lang;
  content: PgDetailContent;
  relatedLabel: string;
  relatedEyebrow: string;
  relatedLinks: { key: string; label: string; href: string }[];
  auditHref?: string;
  demoSector?: DemoSector;
  isTraining?: boolean;
  /** When set, CTAs jump to this anchor (e.g. an on-page form) instead of opening the modal. */
  ctaHref?: string;
  /** Short reassurance under the hero buttons (e.g. what happens after the call). */
  heroNote?: ReactNode;
  /** Rendered right after the hero, in place of the fixed sector demo. */
  afterHero?: ReactNode;
  /** Rendered after the "who it is for" section. */
  afterAudience?: ReactNode;
  hideClosing?: boolean;
  /** Extra sections rendered after the FAQ (e.g. proof and the booking form). */
  children?: ReactNode;
}) {
  const isCs = lang === "cs";
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  useEffect(() => {
    if (ctaHref) return;
    const hash = window.location.hash;
    if (hash !== "#audit" && hash !== "#hovor") return;
    const id = requestAnimationFrame(() => setAuditModalOpen(true));
    return () => cancelAnimationFrame(id);
  }, [ctaHref]);

  const open = () => setAuditModalOpen(true);
  const cs = content.caseStudy;
  const cta = content.heroCtaLabel || t.bookCallBtn;

  return (
    <main className="lx-pg">
      {/* ── Hero ── */}
      <section className="lx-wrap lx-pg-hero">
        <span className="lx-eyebrow">{content.eyebrow}</span>
        <h1 className="lx-h1 is-left lx-pg-h1">{content.title}</h1>
        <p className="lx-lead is-left lx-pg-lead">{content.heroSub}</p>
        <div className="lx-pg-ctas">
          {ctaHref ? (
            <a href={ctaHref} className="lx-btn lx-btn-dark">
              {cta} <i aria-hidden="true">→</i>
            </a>
          ) : (
            <button type="button" onClick={open} className="lx-btn lx-btn-dark">
              {cta} <i aria-hidden="true">→</i>
            </button>
          )}
          {content.heroSubLink && (
            content.heroSubLink.href.startsWith("#") ? (
              <a href={content.heroSubLink.href} className="lx-btn lx-btn-light">{content.heroSubLink.label}</a>
            ) : (
              <Link href={content.heroSubLink.href} className="lx-btn lx-btn-light">
                {content.heroSubLink.label}
              </Link>
            )
          )}
        </div>
        {heroNote && <p className="lx-pg-heronote">{heroNote}</p>}

        {content.strip.length > 0 && (
          <ul className="lx-pg-facts">
            {content.strip.map((item) => (
              <li key={item.k}>
                <strong>{item.bold}</strong>
                <span>{item.pre.replace(/\s*→\s*$/, "")}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {afterHero}

      {demoSector && (
        <section className="lx-wrap lx-pg-demo" id="demo">
          <SectorIntegratedShowcase sector={demoSector} lang={lang} />
        </section>
      )}

      {/* ── Key numbers ── */}
      {content.metrics && content.metrics.length > 0 && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-pg-metrics">
              {content.metrics.map((m) => (
                <div key={m.lbl} className="lx-pg-metric">
                  <strong>{m.val}</strong>
                  <b>{m.lbl}</b>
                  {m.sub && <span>{m.sub}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Example / case ── */}
      {cs && (
        <section className="lx-section">
          <div className="lx-wrap">
            <article className="lx-pg-case lx-card-link">
              <div className="lx-pg-case-head">
                <div>
                  <span className="lx-eyebrow">{cs.kicker}</span>
                  <h2 className="lx-pg-h3">{cs.title}</h2>
                  <p className="lx-sub">{cs.desc}</p>
                </div>
                {cs.kpi && (
                  <div className="lx-pg-case-kpi">
                    <strong>{cs.kpi}</strong>
                    {cs.kpiLabel && <span>{cs.kpiLabel}</span>}
                  </div>
                )}
              </div>
              {(cs.problem || cs.solution) && (
                <div className="lx-pg-case-split">
                  {cs.problem && (
                    <div>
                      <b>{isCs ? "Dnes" : "Today"}</b>
                      <p>{cs.problem}</p>
                    </div>
                  )}
                  {cs.solution && (
                    <div className="is-after">
                      <b>{isCs ? "S AerisQ" : "With AerisQ"}</b>
                      <p>{cs.solution}</p>
                    </div>
                  )}
                </div>
              )}
              <div className="lx-pg-case-foot">
                {cs.tags && cs.tags.length > 0 && (
                  <ul className="lx-pg-tags">
                    {cs.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                <Link href={cs.ctaUrl} className="lx-pg-link lx-stretch">
                  {cs.ctaText.replace(/\s*→\s*$/, "")} <i aria-hidden="true">→</i>
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ── Approach ── */}
      {content.pillars.length > 0 && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head is-left">
              <span className="lx-eyebrow">{content.approachEyebrow || t.pgApproachEyebrow}</span>
              <h2 className="lx-h2">{content.approachTitle || t.pgApproachTitle}</h2>
              <p className="lx-sub">{content.approachSub || t.pgApproachSub}</p>
            </div>
            <div className="lx-pg-pillars">
              {content.pillars.map((p) => (
                <div className="lx-card lx-pg-pillar" key={p.tag}>
                  <span className="lx-pg-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {content.formatCtaText && (
              <button type="button" onClick={open} className="lx-pg-link lx-pg-link-btn">
                {content.formatCtaText.replace(/\s*→\s*$/, "")} <i aria-hidden="true">→</i>
              </button>
            )}
          </div>
        </section>
      )}

      {/* ── Who it is for ── */}
      {content.audience && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head is-left">
              {content.audience.eyebrow && <span className="lx-eyebrow">{content.audience.eyebrow}</span>}
              {content.audience.title && <h2 className="lx-h2">{content.audience.title}</h2>}
            </div>
            <div className="lx-pg-fit">
              <div>
                <b>{content.audience.fitTitle}</b>
                <ul>
                  {content.audience.fitItems.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="is-no">
                <b>{content.audience.notFitTitle}</b>
                <ul>
                  {content.audience.notFitItems.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {afterAudience}

      {/* ── Process ── */}
      {content.process.length > 0 && (
        <section className="lx-section">
          <div className="lx-wrap lx-pg-two">
            <div className="lx-head is-left">
              <span className="lx-eyebrow">{content.processEyebrow || t.pgProcessEyebrow}</span>
              <h2 className="lx-h2">{content.processTitle || t.pgProcessTitle}</h2>
            </div>
            <ol className="lx-pg-steps">
              {content.process.map((step, i) => (
                <li key={step.phase}>
                  <span className="lx-pg-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="lx-pg-step-meta">
                      <span>{step.time}</span>
                      {step.pill && <em>{step.pill}</em>}
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Deliverables ── */}
      {content.deliverables.length > 0 && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head is-left">
              <span className="lx-eyebrow">{content.deliverablesEyebrow || t.pgDelivEyebrow}</span>
              <h2 className="lx-h2">{content.deliverablesTitle || t.pgDelivTitle}</h2>
            </div>
            <ul className="lx-pg-deliv" style={{ "--n": Math.min(content.deliverables.length, 4) } as React.CSSProperties}>
              {content.deliverables.map((d) => (
                <li key={d.title}>
                  <b>{d.title}</b>
                  <span>{d.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Pricing ── */}
      {content.pricing && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head is-left">
              <span className="lx-eyebrow">{content.pricing.eyebrow}</span>
              <h2 className="lx-h2">{content.pricing.title}</h2>
            </div>
            <ul className="lx-pg-price">
              {content.pricing.items.map((it) => (
                <li key={it.label}>
                  <span>{it.label}</span>
                  <strong>{it.price}</strong>
                </li>
              ))}
            </ul>
            {content.pricing.note && <p className="lx-pg-note">{content.pricing.note}</p>}
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {content.faq.length > 0 && (
        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{content.faqEyebrow || t.pgFaqEyebrow}</span>
              <h2 className="lx-h2">{content.faqTitle || t.pgFaqTitle}</h2>
            </div>
            <div className="lx-faq">
              {content.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {children}

      {/* ── Closing band ── */}
      {!hideClosing && (
      <section className="lx-wrap lx-pg-close-wrap">
        <div className="lx-pg-close">
          <div>
            <h2>{content.closingTitle || t.pgClosingTitle}</h2>
            <p>{content.closingSub || t.pgClosingSub}</p>
          </div>
          <button type="button" onClick={open} className="lx-btn lx-pg-close-btn">
            {content.closingCtaLabel || t.bookCallBtn} <i aria-hidden="true">→</i>
          </button>
        </div>
      </section>
      )}

      {/* ── Related ── */}
      {relatedLinks.length > 0 && (
        <section className="lx-wrap lx-pg-related-wrap">
          <span className="lx-eyebrow">{relatedEyebrow}</span>
          <div className="lx-pg-related">
            {relatedLinks.map((l) => (
              <Link href={l.href} key={l.key}>
                <span>{relatedLabel}</span>
                <strong>{l.label}</strong>
                <i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </section>
      )}

      <FloatingMobileCta
        lang={lang}
        onOpenAudit={open}
        badge={isCs ? "KONZULTACE · 20 MIN" : "20-MIN CONSULTATION"}
        title={content.title.length > 32 ? (isCs ? "Na hovoru mluvíte přímo s tím, kdo to staví" : "Talk directly with the person who builds it") : content.title}
      />

      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        lang={lang}
        serviceTitle={content.title}
        sourceContext="service_detail"
      />
    </main>
  );
}
