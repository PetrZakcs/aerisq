"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/LangLink";
import SectorDemo from "@/components/SectorDemo";
import AuditCta from "@/components/home/AuditCta";
import { NextSteps } from "@/components/pilot/PilotExtras";
import SectorIntegratedShowcase, { type ShowcaseSector } from "@/components/pages/SectorIntegratedShowcase";
import { caseStudyDetails } from "@/lib/caseStudiesContent";
import { trackEvent } from "@/lib/auditFunnel";
import type { getDictionary, Lang } from "@/lib/i18n";
import { LightIntegrations } from "./LightIntegrations";
import { LightDayScroll } from "./LightDayScroll";
import { LightHeroLive } from "./LightHeroLive";
import { LightBeforeAfter } from "./LightBeforeAfter";
import { SECTOR_FAQ } from "./lightFaq";
import {
  ALL_PROJECT_ROWS,
  INDUSTRY_PROFILES,
  type IndustryId,
  type PainCardData,
} from "./lightPersonalization";

type Dict = ReturnType<typeof getDictionary>;

const HUB_SECTORS: {
  id: Exclude<IndustryId, "all">;
  titleCs: string;
  titleEn: string;
  descCs: string;
  descEn: string;
  icon: ReactNode;
  extra?: { id: IndustryId; cs: string; en: string };
}[] = [
  {
    id: "resort",
    titleCs: "Hotely & resorty",
    titleEn: "Hotels & resorts",
    descCs: "Rychlé odpovědi, svatby, majetek i sklad",
    descEn: "Fast replies, events, assets & stock",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21V7l9-4 9 4v14" />
        <path d="M9 21v-6h6v6" />
        <path d="M9 10h.01M15 10h.01" />
      </svg>
    ),
  },
  {
    id: "developer",
    titleCs: "Developeři & reality",
    titleEn: "Developers & real estate",
    descCs: "Prověřený pozemek do 2 min, 3D stavby a rozpočty",
    descEn: "Plots in 2 min, 3D builds & budgets",
    extra: { id: "makleri", cs: "Realitní kanceláře & makléři", en: "Estate agencies & agents" },
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z" />
        <path d="M9 4v13M15 7v13" />
      </svg>
    ),
  },
  {
    id: "povrchy",
    titleCs: "Renovace střech & fasád",
    titleEn: "Roof & facade restoration",
    descCs: "Výměra střechy za 10 s, plán part a zakázky",
    descEn: "Roof area in 10 s, crew plans and jobs",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12l9-7 9 7" />
        <path d="M5 10v9h14v-9" />
        <path d="M9 21v-5h6v5" />
      </svg>
    ),
  },
  {
    id: "ecommerce",
    titleCs: "E-shopy & sklady",
    titleEn: "Online stores & stock",
    descCs: "Vratky, platby a katalog bez přepisování",
    descEn: "Returns, payments & catalogue without retyping",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
        <path d="M3 8l9 5 9-5M12 13v9" />
      </svg>
    ),
  },
];

const SHOWCASE_BY_INDUSTRY: Record<Exclude<IndustryId, "all">, ShowcaseSector> = {
  resort: "hosp",
  developer: "real",
  makleri: "real",
  povrchy: "dispatch",
  ecommerce: "ecom",
};

function caseKeyFor(industry: Exclude<IndustryId, "all">, focusId: string): string {
  if (industry === "resort") return "resort";
  if (industry === "developer") return "developer";
  if (industry === "makleri") return "makleri";
  if (industry === "povrchy") return "renovace-povrchu";
  return "ecommerce";
}

function resolveSpec(industry: IndustryId, focusId?: string) {
  const profile = INDUSTRY_PROFILES[industry] ?? INDUSTRY_PROFILES.all;
  const spec = profile.specs.find((s) => s.id === focusId) ?? profile.specs[0];
  return { profile, spec };
}

export function LightAdaptiveHome({
  t,
  lang,
  initialIndustry,
  initialFocus,
  variant = "a",
}: {
  t: Dict;
  lang: Lang;
  initialIndustry?: IndustryId | null;
  initialFocus?: string;
  variant?: "a" | "b";
}) {
  const isB = variant === "b";
  const en = lang === "en";
  const tx = (cs: string, enText: string) => (en ? enText : cs);

  const selectedIndustry: IndustryId | null = initialIndustry ?? null;
  const [focusId, setFocusId] = useState<string>(() =>
    resolveSpec(selectedIndustry ?? "all", initialFocus).spec.id,
  );

  useEffect(() => {
    if (!selectedIndustry) return;
    setFocusId(resolveSpec(selectedIndustry, initialFocus).spec.id);
  }, [selectedIndustry, initialFocus]);

  // Design test: one view event per sector page, tagged with its variant (see trackEvent).
  useEffect(() => {
    if (selectedIndustry) trackEvent("sector_page_view", { sector: selectedIndustry });
  }, [selectedIndustry]);



  /* ── VIEW 1: CLEAN 1-ROW ROZCESTNÍK ON `/` (NAVBAR + 4 COLUMNS) ── */
  if (!selectedIndustry) {
    return (
      <main className="lx-gate">
        <section className="lx-wrap lx-gate-hero">
          <span className="lx-gate-pill">
            {tx("Automatizace, AI a aplikace pro váš provoz", "Automation, AI and apps for your business")}
          </span>
          <h1 className="lx-h1 lx-gate-h1">
            {tx("Kde dnes ztrácíte nejvíc času?", "Where is your team losing the most time?")}
          </h1>

          <div className="lx-gate-grid">
            {HUB_SECTORS.map((item) => {
              const profile = INDUSTRY_PROFILES[item.id];
              return (
                <article key={item.id} className="lx-gate-card">
                  <div className="lx-gate-head">
                    <span className="lx-gate-ico">{item.icon}</span>
                    <span className="lx-gate-tag">
                      {en ? profile.modalTag.en : profile.modalTag.cs}
                    </span>
                  </div>

                  <h2 className="lx-gate-title">
                    <Link href={`/?obor=${item.id}`} className="lx-gate-cover">
                      {en ? item.titleEn : item.titleCs}
                    </Link>
                  </h2>

                  <p className="lx-gate-desc">
                    {en ? item.descEn : item.descCs}
                  </p>

                  <ul className="lx-gate-specs" aria-label={tx("Specifikace", "Focus areas")}>
                    {profile.specs.map((s) => (
                      <li key={s.id}>
                        <Link
                          href={`/?obor=${item.id}&fokus=${s.id}`}
                          className="lx-gate-spec"
                        >
                          <span>{en ? s.label.en : s.label.cs}</span>
                          <i aria-hidden="true">›</i>
                        </Link>
                      </li>
                    ))}
                    {item.extra && (
                      <li>
                        <Link href={`/?obor=${item.extra.id}`} className="lx-gate-spec">
                          <span>{en ? item.extra.en : item.extra.cs}</span>
                          <i aria-hidden="true">›</i>
                        </Link>
                      </li>
                    )}
                  </ul>

                  <div className="lx-gate-foot" aria-hidden="true">
                    <span>{tx("Otevřít obor", "Open sector")}</span>
                    <span>→</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Not a sector fit (yet)? Two quieter ways in: teach the team first, or just ask. */}
          <div className="lx-gate-more">
            <Link href="/nabidka/trenink-a-prednasky" className="lx-gate-alt">
              <span className="lx-gate-alt-k">{tx("Workshop pro váš tým · půl dne", "Team workshop · half a day")}</span>
              <strong>{tx("Chcete, aby AI nejdřív pochopil váš tým?", "Want your team to understand AI first?")}</strong>
              <span className="lx-gate-alt-d">
                {tx(
                  "Přijedeme k vám, projdeme vaše procesy a na vašich datech postavíme první nástroj.",
                  "We come to you, walk through your processes and build a first tool on your own data.",
                )}
              </span>
              <span className="lx-gate-alt-go">{tx("Workshopy", "Workshops")} <i aria-hidden="true">→</i></span>
            </Link>
            <Link href="/pilot#audit" className="lx-gate-alt is-call">
              <span className="lx-gate-alt-k">{tx("Konzultace · 20 minut", "Consultation · 20 minutes")}</span>
              <strong>{tx("Nevíte, jestli je to pro vás?", "Not sure it fits you?")}</strong>
              <span className="lx-gate-alt-d">
                {tx(
                  "Popište nám svůj provoz a my vám rovnou řekneme, jestli a kde se automatizace vyplatí.",
                  "Tell us how you work and we will say straight away whether, and where, automation pays off.",
                )}
              </span>
              <span className="lx-gate-alt-go">{tx("Domluvit konzultaci", "Book a consultation")} <i aria-hidden="true">→</i></span>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  /* ── VIEW 2: DEDICATED SEGMENT PAGE (`/?obor=...`) ── */
  const { profile, spec } = resolveSpec(selectedIndustry, focusId);
  const titleParts = en ? spec.heroTitle.en : spec.heroTitle.cs;
  const painsList = en ? profile.painsEn : profile.pains;
  const painsHead = PAINS_HEAD[selectedIndustry] ?? PAINS_HEAD.all!;
  const fitLine = FIT_LINE[selectedIndustry];

  const isSpecificSector = selectedIndustry !== "all";
  const detail = isSpecificSector
    ? caseStudyDetails[caseKeyFor(selectedIndustry, spec.id)]?.[lang]
    : null;
  const showcaseSector = isSpecificSector ? SHOWCASE_BY_INDUSTRY[selectedIndustry] : null;

  const team = [
    { role: t.aboutBizdevRole, title: t.aboutBizdevTitle },
    { role: t.aboutBizRole, title: t.aboutBizTitle },
    TEAM_AI_CARD[selectedIndustry]
      ? { role: en ? TEAM_AI_CARD[selectedIndustry]!.role.en : TEAM_AI_CARD[selectedIndustry]!.role.cs, title: en ? TEAM_AI_CARD[selectedIndustry]!.title.en : TEAM_AI_CARD[selectedIndustry]!.title.cs }
      : { role: t.aboutAiRole, title: t.aboutAiTitle },
    { role: t.aboutSweRole, title: t.aboutSweTitle },
  ];

  const sectors = [
    {
      id: "resort" as IndustryId,
      tag: tx("Hlavní obor", "Main focus"),
      title: tx("Hotelnictví & Gastro", "Hotels & Restaurants"),
      text: tx("Recepce, akce z hovorů, správa majetku, směny a sklad nad rezervačním systémem a pokladnou.", "Front desk, event tasks from calls, asset tracking, shifts and stock on PMS & POS."),
      href: "/?obor=resort",
      first: true,
    },
    {
      id: "developer" as IndustryId,
      tag: tx("Částečně v provozu", "Partly live"),
      title: tx("Developeři, výstavba & reality", "Developers, construction & real estate"),
      text: tx("Katastr, ISIR, záplavy, sítě a terén přes PhasQ, plus stavby ve 3D na 4 lokalitách.", "Land registry, ISIR, floods, utilities & terrain via PhasQ, plus 3D builds on 4 sites."),
      href: "/?obor=developer",
    },
    {
      id: "povrchy" as IndustryId,
      tag: tx("Sezónu vyhodnocujeme", "Evaluating the season"),
      title: tx("Renovace střech, fasád & dlažeb", "Roof, facade & paving restoration"),
      text: tx("Výměra střechy za 10 s, týdenní plán part a zakázka od zálohy po doplatek.", "3D roof sizing from GIS & LiDAR in 10 s plus crew route planning."),
      href: "/?obor=povrchy",
    },
    {
      id: "ecommerce" as IndustryId,
      tag: tx("Spuštěno", "Launched"),
      title: tx("E-commerce & Logistika", "E-commerce & Logistics"),
      text: tx("Samoobslužné vratky, dobropisy v účetnictví, párování plateb a katalog od dodavatelů.", "Self-service returns, credit notes in accounting, payment matching and supplier catalogues."),
      href: "/?obor=ecommerce",
    },
  ];

  const sectorFaq = SECTOR_FAQ[selectedIndustry]?.[en ? "en" : "cs"] ?? [];
  const faqItems = sectorFaq.length ? sectorFaq : t.homeFaqItems;

  return (
    <main className={isB ? "lx-v-b" : undefined} data-variant={variant}>
      {variant && <VariantSwitch variant={variant} />}
      <section className={isB ? "lx-hero lx-hero-sector lx-hero-b" : "lx-hero lx-hero-sector"}>
        <div className="lx-wrap">
          <div className="lx-topbar">
            <Link href="/" className="lx-back-hub">
              ← {tx("Změnit obor", "All sectors")}
            </Link>

          </div>

          <div className={isB ? "lx-hero-split" : undefined}>
            <div className={isB ? "lx-hero-copy" : undefined}>
              <span className="lx-eyebrow lx-hero-proof">
                {en ? spec.badgeRight.en : spec.badgeRight.cs}
              </span>
              <h1 className="lx-h1 lx-h1-sector">
                {titleParts[0]}
                {titleParts[1] && <em>{titleParts[1]}</em>}
                {titleParts[2]}
              </h1>
              <p className="lx-lead lx-lead-sector">{en ? spec.heroLead.en : spec.heroLead.cs}</p>
              {fitLine && <p className="lx-fit">{en ? fitLine.en : fitLine.cs}</p>}
              {selectedIndustry !== "all" && (
                <div className="lx-offer">
                  <span className="lx-offer-k">
                    {tx("Co dostanete za 14 dní", "What you get in 14 days")}
                    {" · "}<b>25 000 Kč</b>
                    <small>{tx(" (odečteme z dalšího vývoje)", " (credited against further work)")}</small>
                  </span>
                  <ol className="lx-offer-list">
                    <li><b>{tx("Rozbor provozu", "Operations review")}</b> {tx("kde vám utíká nejvíc hodin a peněz", "where most of your hours and money go")}</li>
                    <li><b>{tx("Plán dalších kroků", "Roadmap")}</b> {tx("co automatizovat a v jakém pořadí, s cenou a přínosem každého kroku", "what to automate and in what order, with the cost and benefit of each step")}</li>
                    <li><b>{tx("První úkol, který už běží", "A first task already running")}</b> {en ? OFFER_LINE[selectedIndustry].en : OFFER_LINE[selectedIndustry].cs}</li>
                  </ol>
                </div>
              )}
              <div className="lx-ctas">
                <a href="#audit" className="lx-btn lx-btn-dark">
                  {tx("Domluvit 20 minut", "Book 20 minutes")} <i aria-hidden="true">→</i>
                </a>
                <a href="#ukazka" className="lx-btn lx-btn-light">
                  {detail && !detail.live ? tx("Vyzkoušet ukázku ↓", "Try the showcase ↓") : tx("Vyzkoušet živou ukázku ↓", "Try the live showcase ↓")}
                </a>
              </div>
              {!isB && (
                <ul className="lx-checks">
                  {(en ? spec.heroChecks.en : spec.heroChecks.cs).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
            {isB && <LightHeroLive key={spec.id} en={en} specId={spec.id} />}
          </div>
        </div>
      </section>

      <section className="lx-section">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-eyebrow">{en ? painsHead.eyebrow.en : painsHead.eyebrow.cs}</span>
            <h2 className="lx-h2">{en ? painsHead.title.en : painsHead.title.cs}</h2>
          </div>
          <div className="lx-grid-3 lx-pains">
            {painsList.map((p) => (
              <div key={p.title.cs} className="lx-card lx-pain">
                <PainWidget kind={p.widget} />
                <h3>{en ? p.title.en : p.title.cs}</h3>
                <p>{en ? p.text.en : p.text.cs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LightIntegrations
        en={en}
        sector={selectedIndustry}
        focus={isSpecificSector ? spec.id : undefined}
        title={en ? profile.integrationsLead.en : profile.integrationsLead.cs}
      />

      {/* EMBEDDED SHOWCASE & CONCISE SOLUTION DIRECTLY ON THE PAGE */}
      {isSpecificSector && detail ? (
        <>
          <section id="ukazka" className="lx-section">
            <div className="lx-wrap">
              <div className="lx-head is-left lx-sol-head">
                <div>
                  <span className="lx-eyebrow">{tx("Vyzkoušejte si to", "Try it")}</span>
                  <h2 className="lx-h2">{detail.title}</h2>
                </div>
                <ul className="lx-sol-strip">
                  <li className="is-accent">
                    <strong>{detail.kpi}</strong>
                    <span>{detail.kpiLabel}</span>
                  </li>
                  <li>
                    <strong>{tx("Stav", "Status")}</strong>
                    <span>{detail.status}</span>
                  </li>
                </ul>
              </div>

              {showcaseSector && (
                <div className="lx-demo lx-sol-demo">
                  <SectorIntegratedShowcase
                    sector={showcaseSector}
                    lang={lang}
                    initialRealTab={spec.id === "site3d" ? "site3d" : "cadastre"}
                  />
                </div>
              )}
              <p className="lx-sol-note">
                {tx(
                  "Ukázka vychází ze systému, který běží u klienta, ale data v ní jsou smyšlená. Ten váš postavíme podle vašeho provozu, ne podle šablony.",
                  "The demo is based on a system running at a client, but its data is made up. Yours is built around your operation, not a template.",
                )}
              </p>
            </div>
          </section>

          {detail.beforeAfter && (
            <LightBeforeAfter
              en={en}
              title={detail.beforeAfter.title}
              sub={detail.beforeAfter.sub}
              rows={detail.beforeAfter.rows}
            />
          )}

          <LightTailored en={en} industry={selectedIndustry} />
        </>
      ) : (
        /* GENERAL OVERVIEW (`/?obor=all`) */
        <>
          <section id="projekty" className="lx-section">
            <div className="lx-wrap">
              <div className="lx-head is-left">
                <span className="lx-eyebrow">{tx("Systémy v provozu", "Systems in operation")}</span>
                <h2 className="lx-h2">
                  {tx("Vyberte obor, který chcete vidět do detailu", "Pick a sector to open its full breakdown")}
                </h2>
              </div>
              <div className="lx-rows">
                {ALL_PROJECT_ROWS.map((p) => (
                  <Link key={`${p.id}-${p.who.cs}`} href={`/?obor=${p.id}`} className="lx-row">
                    <span className="lx-row-who">
                      {en ? p.who.en : p.who.cs}
                      <small>{en ? p.sector.en : p.sector.cs}</small>
                    </span>
                    <span className="lx-row-what">{en ? p.what.en : p.what.cs}</span>
                    <span className="lx-row-fact">{en ? p.fact.en : p.fact.cs}</span>
                    <span className="lx-row-go" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section id="ukazka" className="lx-section">
            <div className="lx-wrap">
              <div className="lx-head">
                <span className="lx-eyebrow">{tx("Vyzkoušejte si to", "Try it")}</span>
                <h2 className="lx-h2">{tx("Takhle vypadá práce s asistivní AI", "This is what working with assistive AI looks like")}</h2>
                <p className="lx-sub">
                  {tx("AI připraví návrh, člověk ho zkontroluje a odešle. Přepínejte mezi obory.", "AI drafts, a person checks and sends. Switch between sectors.")}
                </p>
              </div>
              <div className="lx-demo">
                <SectorDemo />
              </div>
            </div>
          </section>
        </>
      )}

      <LightDayScroll en={en} sector={profile.daySector} />

      {selectedIndustry === "all" && (
        <section id="obory" className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{tx("Obory", "Sectors")}</span>
              <h2 className="lx-h2">{tx("Stavíme tam, kde provoz známe", "We build where we know the operation")}</h2>
            </div>
            <div className="lx-grid-4">
              {sectors.map((s) => (
                <Link key={s.id} href={s.href} className={`lx-card lx-sector${s.first ? " is-first" : ""}`}>
                  <span className="lx-tag">{s.tag}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="lx-more">{tx("Otevřít obor →", "Open sector →")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {!isSpecificSector && <LightTailored en={en} industry="all" />}

      <section className="lx-section">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-eyebrow">{tx("Tým", "Team")}</span>
            <h2 className="lx-h2">{tx("Mluvíte přímo s lidmi, kteří to staví", "You talk directly to the people who build it")}</h2>
            <p className="lx-sub">{tx("Žádní obchodníci ani prostředníci.", "No sales reps or middlemen.")}</p>
          </div>
          <div className="lx-grid-4">
            {team.map((m) => (
              <div key={m.title} className="lx-card lx-person">
                <small>{m.role}</small>
                <strong>{m.title}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-eyebrow">{tx("Časté otázky", "FAQ")}</span>
            <h2 className="lx-h2">{tx("Než se ozvete", "Before you get in touch")}</h2>
          </div>
          <div className="lx-faq">
            {faqItems.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section">
        <div className="lx-wrap">
          <NextSteps lang={lang} />
          <div className="lx-form">
            <AuditCta
              t={t}
              lang={lang}
              preferredSector={profile.auditSector}
              preferredFocus={spec.id}
              lockSector={isSpecificSector}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

/** Small product-like illustrations for the "why it gets stuck" cards. */
function PainWidget({ kind }: { kind: PainCardData["widget"] }) {
  if (kind.kind === "flow") {
    return (
      <div className="lx-w lx-w-flow" aria-hidden="true">
        <div className="lx-w-col">
          {kind.left.map((item) => (
            <span key={item} className="lx-chip">
              {item}
            </span>
          ))}
        </div>
        <span className="lx-w-arrow">→</span>
        <div className="lx-w-col">
          {kind.right.map((item) => (
            <span key={item} className="lx-chip is-sys">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (kind.kind === "inbox") {
    return (
      <div className="lx-w lx-w-inbox" aria-hidden="true">
        {kind.items.map((row) => (
          <div key={row.title} className={row.ok ? "lx-w-msg is-ok" : "lx-w-msg"}>
            <b>{row.title}</b>
            <span className={row.ok ? "lx-w-ok" : "lx-w-late"}>{row.badge}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="lx-w lx-w-status" aria-hidden="true">
      <div className="lx-w-head">
        <span>{kind.head}</span>
        <b>{kind.progress}</b>
      </div>
      {kind.rows.map((row) => (
        <div key={row.label} className="lx-w-row">
          <span>{row.label}</span>
          <i className={row.ok ? "is-done" : undefined}>{row.state}</i>
        </div>
      ))}
    </div>
  );
}

const TAILORED_LINE: Record<IndustryId, { cs: string; en: string }> = {
  resort: { cs: "Každý hotel má jiný rezervační systém, jiné směny i jiné akce.", en: "Every hotel runs a different PMS, different shifts and different events." },
  developer: { cs: "Každý developer prověřuje pozemky a řídí stavby jinak.", en: "Every developer checks plots and runs builds differently." },
  makleri: { cs: "Každá kancelář má jiný systém pro klienty, jiné portály i jiný způsob práce se zájemci.", en: "Every agency has a different client system, different portals and a different way of handling enquirers." },
  povrchy: { cs: "Každá firma má jiné party, techniku i ceník.", en: "Every company has different crews, equipment and pricing." },
  ecommerce: { cs: "Každý e-shop má jiné dopravce, účetnictví i sortiment.", en: "Every store has different carriers, accounting and catalogue." },
  all: { cs: "Každá firma funguje jinak.", en: "Every company runs differently." },
};

type L = { cs: string; en: string };

/** Heading above the three pain cards, in each sector's own words. */
const PAINS_HEAD: Partial<Record<IndustryId, { eyebrow: L; title: L }>> = {
  all: {
    eyebrow: { cs: "Proč to dnes drhne", en: "Why it gets stuck today" },
    title: { cs: "Vaši lidé dělají práci, kterou zvládne systém", en: "Your people do work a system can handle" },
  },
  developer: {
    eyebrow: { cs: "Kde developer ztrácí čas a peníze", en: "Where a developer loses time and money" },
    title: { cs: "Prověrky, kontrola staveb a rozpočtů se dělají ručně", en: "Checks, site control and budgets are done by hand" },
  },
  ecommerce: {
    eyebrow: { cs: "Kde e-shop ztrácí čas", en: "Where an online store loses time" },
    title: { cs: "Vratky, platby a novinky se dnes dělají ručně", en: "Returns, payments and new products are still done by hand" },
  },
  povrchy: {
    eyebrow: { cs: "Kde se v sezóně ztrácí peníze", en: "Where the season loses money" },
    title: { cs: "Měření, přejezdy a papírování berou čas obchodu i partám", en: "Measuring, driving and paperwork eat into sales and crew time" },
  },
  makleri: {
    eyebrow: { cs: "Kde makléř ztrácí čas", en: "Where an agent loses time" },
    title: { cs: "Telefonování, papírování a prohlídky s lidmi, kteří nekoupí", en: "Phone calls, paperwork and viewings with people who will not buy" },
  },
  resort: {
    eyebrow: { cs: "Kde se v hotelu ztrácí čas", en: "Where a hotel loses time" },
    title: { cs: "Recepce, akce a kuchyň dělají práci, kterou zvládne systém", en: "Front desk, events and kitchen do work a system can handle" },
  },
};

/** Who the sector page is for, shown under the hero lead. */
const FIT_LINE: Partial<Record<IndustryId, L>> = {
  ecommerce: {
    cs: "Pro e-shopy se stovkami položek, kde vratky, platby a novinky od dodavatelů řeší pár lidí.",
    en: "For online stores with hundreds of products, where a few people handle returns, payments and new supplier items.",
  },
  povrchy: {
    cs: "Pro firmy, které čistí a renovují střechy, fasády a dlažby a jezdí s partami po celé republice.",
    en: "For companies that clean and restore roofs, facades and paving and send crews across the country.",
  },
  makleri: {
    cs: "Pro realitní kanceláře a samostatné makléře, kteří prodávají nebo pronajímají byty a domy.",
    en: "For estate agencies and independent agents who sell or rent flats and houses.",
  },
  developer: {
    cs: "Pro developery a investory, kteří kupují pozemky nebo domy a staví několik projektů najednou.",
    en: "For developers and investors who buy land or buildings and run several projects at once.",
  },
  resort: {
    cs: "Pro hotely, penziony a resorty s restaurací, wellness nebo sály, kde provoz drží pár lidí.",
    en: "For hotels, guesthouses and resorts with a restaurant, spa or event halls, run by a small team.",
  },
};

/** What a 14-day pilot could concretely be in each sector. */
const PILOT_EXAMPLE: Partial<Record<IndustryId, L>> = {
  ecommerce: {
    cs: "spustíme samoobslužné vratky na vašem e-shopu a 14 dní z nich připravujeme dobropisy ke schválení. Na konci víte, kolik e-mailů a přepisování ušetří.",
    en: "we launch self-service returns on your store, and for 14 days they produce credit notes for approval. At the end you know how many e-mails and how much retyping they save.",
  },
  povrchy: {
    cs: "na vašich posledních zakázkách porovnáme 3D výměru se skutečně naměřenými metry a nastavíme nabídku podle vašeho ceníku. Na konci víte, jak přesná výměra je a kolik výjezdů jen kvůli měření ušetříte.",
    en: "we compare the 3D area with the metres actually measured on your recent jobs and set up quotes from your price list. At the end you know how accurate it is and how many measuring trips you save.",
  },
  makleri: {
    cs: "napojíme se na vaše portály a e-mail a 14 dní systém vyhodnocuje zájemce o vaše skutečné nabídky. Na konci víte, kolik telefonátů a zbytečných prohlídek ušetří.",
    en: "we connect to your portals and inbox, and for 14 days the system assesses enquirers for your real listings. At the end you know how many calls and wasted viewings it saves.",
  },
  developer: {
    cs: "nastavíme sledování nabídek podle vaší investiční strategie a 14 dní dostáváte prověrky pozemků v sedmi okruzích rizik. Na konci víte, kolik hodin ušetří a kolik nevhodných nabídek odfiltruje.",
    en: "we set up listing tracking by your investment strategy, and for 14 days you get seven-part parcel checks. At the end you know how many hours it saves and how many unsuitable offers it filters out.",
  },
  resort: {
    cs: "napojíme se na váš rezervační systém a poštu a recepce 14 dní dostává návrhy odpovědí na vaše skutečné dotazy. Na konci víte, kolik času to ušetří.",
    en: "we connect to your booking system and inbox, and for 14 days the front desk gets reply drafts for your real guest requests. At the end you know how much time it saves.",
  },
};

/** The third team card, swapped for one that speaks to the sector. */
const TEAM_AI_CARD: Partial<Record<IndustryId, { role: L; title: L }>> = {
  ecommerce: {
    role: { cs: "E-SHOP, ÚČETNICTVÍ & SKLAD", en: "STORE, ACCOUNTING & STOCK" },
    title: { cs: "Vratky, platby a katalog bez přepisování", en: "Returns, payments and catalogue without retyping" },
  },
  povrchy: {
    role: { cs: "3D MAPY, TRASY & DISPEČINK", en: "3D MAPS, ROUTES & DISPATCH" },
    title: { cs: "Výměra z 3D dat a plán part", en: "Area from 3D data and crew planning" },
  },
  makleri: {
    role: { cs: "KATASTR, CENY & ZÁJEMCI", en: "LAND REGISTRY, PRICES & ENQUIRERS" },
    title: { cs: "Prověrka nemovitosti a výběr zájemců", en: "Property checks and picking enquirers" },
  },
  resort: {
    role: { cs: "PROVOZ HOTELU & AI", en: "HOTEL OPERATIONS & AI" },
    title: { cs: "Recepce, akce, kuchyň a sklad v jednom systému", en: "Front desk, events, kitchen and stock in one system" },
  },
};

/** The first running task the 14-day pilot delivers in each sector (third item of the offer box). */
const OFFER_LINE: Record<Exclude<IndustryId, "all">, { cs: string; en: string }> = {
  resort: { cs: "návrhy odpovědí hostům z vašeho rezervačního systému, ke schválení recepcí", en: "guest reply drafts from your booking system, approved by the front desk" },
  developer: { cs: "prověrka vašich pozemků v sedmi okruzích rizik do 2 minut", en: "checks of your parcels across seven risk areas in under 2 minutes" },
  makleri: { cs: "zájemci o vaše nabídky seřazení podle vhodnosti", en: "enquirers for your listings ranked by fit" },
  povrchy: { cs: "výměra střechy z 3D dat a nabídka podle vašeho ceníku", en: "roof measurement from 3D data and a quote from your price list" },
  ecommerce: { cs: "kontrola vratek a dobropisy připravené ke schválení", en: "return checks and credit notes ready for approval" },
};

/** Temporary A/B preview switch, shown only when the URL carries ?v=. */
function VariantSwitch({ variant }: { variant: "a" | "b" }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(new URLSearchParams(window.location.search).has("v")));
    return () => cancelAnimationFrame(id);
  }, []);
  if (!show) return null;
  const go = (v: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("v", v);
    window.location.href = url.toString();
  };
  return (
    <div className="lx-vswitch" role="group" aria-label="Varianta návrhu">
      <span>Varianta</span>
      <button type="button" aria-pressed={variant === "a"} onClick={() => go("a")}>A · dnes</button>
      <button type="button" aria-pressed={variant === "b"} onClick={() => go("b")}>B · nová</button>
    </div>
  );
}

/** "Built for you, not off the shelf": the path from first call to a custom system, plus what the 25k pilot includes. */
function LightTailored({ en, industry }: { en: boolean; industry: IndustryId }) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  const line = en ? TAILORED_LINE[industry].en : TAILORED_LINE[industry].cs;
  const steps = [
    { t: tx("Konzultace", "Consultation"), d: tx("20 minut, nezávazně", "20 minutes, non-binding"), g: tx("Víte, jestli se to u vás vůbec vyplatí.", "You know whether it pays off for you at all.") },
    {
      t: tx("14denní pilot · 25 000 Kč", "14-day pilot · 25,000 CZK"),
      d: tx("analýza, roadmapa a první produkt", "analysis, roadmap and a first product"),
      parts: [
        tx("Analýza provozu: vaše programy, lidé a čísla", "Operations analysis: your tools, people and numbers"),
        tx("Roadmapa: co postavit a v jakém pořadí", "Roadmap: what to build and in which order"),
        tx("První funkční produkt nad vašimi daty", "A first working product on your data"),
      ],
      g: tx("Roadmapa i hotový produkt vám zůstávají, i když dál nepokračujete.", "The roadmap and the finished product stay yours even if you stop."),
      paid: true,
    },
    { t: tx("Další části na míru", "Further parts, tailored"), d: tx("podle roadmapy, po částech", "by the roadmap, step by step"),
      parts: [
        tx("Automatizace a napojení na systémy, které už máte", "Automation and connections to the systems you already use"),
        tx("Aplikace pro tým i klienty, když se jinak nedá obejít", "Apps for your team or clients where nothing else will do"),
      ],
      g: tx("Systém patří vám. 25 000 Kč z pilotu odečteme z ceny.", "The system is yours. The 25,000 CZK is credited.") },
  ];
  return (
    <section id="postup" className="lx-section">
      <div className="lx-wrap">
        <div className="lx-tail">
          <div className="lx-tail-main">
            <span className="lx-eyebrow">{tx("Na míru, ne z krabice", "Built for you, not off the shelf")}</span>
            <h2 className="lx-h2">{tx("Žádné hotové balíčky. Stavíme podle vašeho provozu.", "No ready-made packages. We build around your operation.")}</h2>
            <p className="lx-sub">
              {line}{" "}
              {tx(
                "Proto vždy začínáme analýzou a systém stavíme až podle jejího výsledku.",
                "That is why we always start with an analysis and build only from its results.",
              )}
            </p>
            <aside className="lx-tail-box" aria-label={tx("Co obsahuje pilot", "What the pilot includes")}>
              <small>{tx("14denní pilot", "14-day pilot")}</small>
              <strong>25 000 Kč</strong>
              <ul>
                <li>{tx("Analýza vašeho provozu", "Analysis of your operation")}</li>
                <li>{tx("Roadmapa řešení na míru", "A tailored solution roadmap")}</li>
                <li>{tx("První funkční produkt nad vašimi daty", "A first working product on your data")}</li>
              </ul>
              {PILOT_EXAMPLE[industry] && (
                <p className="lx-tail-example">
                  <b>{tx("Například:", "For example:")}</b> {en ? PILOT_EXAMPLE[industry]!.en : PILOT_EXAMPLE[industry]!.cs}
                </p>
              )}
              <p>
                {tx(
                  "Roadmapa i produkt vám zůstávají. Když pokračujete, celou částku odečteme z ceny.",
                  "The roadmap and the product stay yours. If you continue, the full amount is credited.",
                )}
              </p>
            </aside>
          </div>
          <TailSteps steps={steps} en={en} />
        </div>
      </div>
    </section>
  );
}

/** Vertical path whose line fills as the visitor scrolls; the step in the middle of the screen lights up. */
function TailSteps({ steps, en }: { steps: { t: string; d: string; g: string; parts?: string[]; paid?: boolean }[]; en: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = Array.from(el.querySelectorAll<HTMLLIElement>(":scope > li"));
      const mid = window.innerHeight * 0.55;
      let a = 0;
      items.forEach((li, i) => {
        if (li.getBoundingClientRect().top < mid) a = i;
      });
      const r = el.getBoundingClientRect();
      setActive(a);
      setFill(Math.max(0, Math.min(1, (mid - r.top) / r.height)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={ref} className="lx-path" style={{ ["--fill" as string]: fill }}>
      {steps.map((st, i) => (
        <li key={st.t} className={`${i <= active ? "is-past" : ""}${i === active ? " is-active" : ""}${st.paid ? " is-paid" : ""}`}>
          <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
          <div>
            <strong>{st.t}</strong>
            <span>{st.d}</span>
            {st.parts && (
              <ul className="lx-path-parts">
                {st.parts.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <p>
              <em>{en ? "You get:" : "Dostanete:"}</em> {st.g}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
