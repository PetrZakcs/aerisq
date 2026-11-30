import Link from "@/components/LangLink";
import SectorDemo from "@/components/SectorDemo";
import AuditCta from "@/components/home/AuditCta";
import type { getDictionary, Lang } from "@/lib/i18n";
import "./light.css";

type Dict = ReturnType<typeof getDictionary>;

/**
 * Light homepage prototype: one idea per screen, one accent colour, editorial project rows.
 * Content mirrors the current homepage; only the presentation changes.
 */
export default function LightHome({ t, lang }: { t: Dict; lang: Lang }) {
  const en = lang === "en";
  const tx = (cs: string, enText: string) => (en ? enText : cs);

  const projects = [
    {
      who: tx("Resort, 29 pokojů", "29-room resort"),
      sector: tx("Hotelnictví & Gastro", "Hotels & Restaurants"),
      what: tx(
        "Recepce, upsell restaurace a wellness, plán směn, sklad s předpovědí, co dojde, a přehled obsluhy stolů nad PMS a pokladnou.",
        "Front desk, restaurant and spa upsell, shift planning, stock with run-out prediction and table service analytics on top of the PMS and POS.",
      ),
      fact: tx("Návrh odpovědi hostovi do 3 s", "Guest reply draft within 3 s"),
      href: "/case-studies/resort",
    },
    {
      who: tx("Developer", "Property developer"),
      sector: tx("Reality & Development", "Real Estate & Development"),
      what: tx(
        "Prověrka parcel z katastru, záplavy a terén přes PhasQ, inženýrské posouzení a stavby ve 3D z fotek z mobilu.",
        "Parcel checks from the land registry, flood and terrain via PhasQ, an engineering review and sites in 3D from phone photos.",
      ),
      fact: tx("Čísla z prvního období měříme", "First-period numbers being measured"),
      href: "/case-studies/developer",
    },
    {
      who: tx("Renovace povrchů a půjčovna", "Surface renovation & rental"),
      sector: tx("Terénní služby", "Field services"),
      what: tx(
        "Dispečink zakázek, výpočet plochy střech z GIS a LiDARu, cenová nabídka a plánování tras pro party.",
        "Job dispatch, roof area from GIS and LiDAR, the quote and route planning for crews.",
      ),
      fact: tx("Plocha a cena do 10 s", "Area and price within 10 s"),
      href: "/case-studies/renovace-povrchu",
    },
  ];

  const pains = [
    {
      icon: "⇄",
      title: tx("Ruční přepisování mezi systémy", "Retyping between systems"),
      text: tx("Údaje z e-mailů, PDF a tabulek se ručně přenášejí do PMS, ERP a skladu.", "Data from emails, PDFs and spreadsheets is copied by hand into the PMS, ERP and stock."),
    },
    {
      icon: "✉",
      title: tx("Pošta a poptávky čekají", "Mail and inquiries wait"),
      text: tx("Odpověď hostovi nebo nabídka na akci se píše až druhý den a zákazník mezitím odejde jinam.", "A guest reply or event proposal goes out the next day, and the customer has moved on."),
    },
    {
      icon: "◎",
      title: tx("Data máte, přehled ne", "Plenty of data, no overview"),
      text: tx("Rezervace, pokladna a sklad žijí odděleně, takže směny i nákupy se plánují odhadem.", "Bookings, POS and stock live apart, so shifts and purchasing are planned by guesswork."),
    },
  ];

  const sectors = [
    {
      tag: tx("Hlavní obor", "Main focus"),
      title: tx("Hotelnictví & Gastro", "Hotels & Restaurants"),
      text: tx("Recepce, upsell, směny, sklad a obsluha stolů nad vaším PMS a pokladnou.", "Front desk, upsell, shifts, stock and table service on top of your PMS and POS."),
      href: "/obory/hotelnictvi-restaurace",
      first: true,
    },
    {
      tag: tx("V provozu", "Live"),
      title: tx("Reality & Development", "Real Estate & Development"),
      text: tx("Katastr, záplavy a terén v jednom přehledu a stavby ve 3D.", "Land registry, flood risk and terrain in one view, sites in 3D."),
      href: "/obory/reality-development",
    },
    {
      tag: tx("Ukázka", "Showcase"),
      title: tx("E-commerce & Logistika", "E-commerce & Logistics"),
      text: tx("Vratky, párování plateb a katalog z feedů dodavatelů.", "Returns, payment matching and the catalogue from supplier feeds."),
      href: "/obory/ecommerce-logistika",
    },
    {
      tag: tx("Připravujeme", "Coming soon"),
      title: tx("Strojírenství & Výroba", "Machining & Manufacturing"),
      text: tx("Poptávky z výkresů a kalkulace dílů.", "Quotes from drawings and part costing."),
      locked: true,
    },
  ];

  const steps = [
    { n: "01", title: tx("Konzultace", "Consultation"), text: tx("Projdeme jeden proces a na rovinu řekneme, jestli se vyplatí.", "We go through one process and tell you straight whether it pays off."), pill: tx("20 minut", "20 minutes") },
    { n: "02", title: tx("Analýza potřeb", "Needs analysis"), text: tx("Prověříme data a napojení a písemně se domluvíme na kritériích.", "We check the data and connections and agree the criteria in writing."), pill: tx("Součást pilotu", "Part of the pilot") },
    { n: "03", title: tx("14denní pilot", "14-day pilot"), text: tx("První funkční automatizace na vašich datech, každý výstup schvaluje člověk.", "The first working automation on your data, a person approves every output."), pill: "25 000 Kč", key: true },
    { n: "04", title: tx("Provoz a další procesy", "Operation and next processes"), text: tx("Když pokračujete, celých 25 000 Kč odečteme z implementace.", "If you continue, the full 25,000 CZK is credited to the implementation."), pill: tx("Kód je váš", "Your code") },
  ];

  const team = [
    { role: t.aboutBizdevRole, title: t.aboutBizdevTitle },
    { role: t.aboutBizRole, title: t.aboutBizTitle },
    { role: t.aboutAiRole, title: t.aboutAiTitle },
    { role: t.aboutSweRole, title: t.aboutSweTitle },
  ];

  return (
    <div className="lx-page">
      <div className="lx-aura" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <header className="lx-nav">
        <div className="lx-wrap lx-nav-inner">
          <Link href="/" className="lx-logo">
            Aeris<b>Q</b>
          </Link>
          <nav className="lx-links" aria-label={tx("Hlavní navigace", "Main navigation")}>
            <a href="#projekty">{tx("Projekty", "Projects")}</a>
            <a href="#obory">{tx("Obory", "Sectors")}</a>
            <a href="#postup">{tx("Jak pracujeme", "How we work")}</a>
            <Link href="/pilot" className="is-strong">
              {tx("14denní pilot", "14-day pilot")}
            </Link>
            <Link href="/blog">{tx("Články", "Articles")}</Link>
          </nav>
          <a href="#audit" className="lx-btn lx-btn-dark lx-btn-sm">
            {tx("Domluvit 20 minut", "Book 20 minutes")} <i aria-hidden="true">→</i>
          </a>
        </div>
      </header>

      <main>
        <section className="lx-hero">
          <div className="lx-wrap">
            <span className="lx-badge">
              <b>{tx("14denní pilot", "14-day pilot")}</b>
              {tx("25 000 Kč, při pokračování plně odečteme", "25,000 CZK, fully credited if you continue")}
            </span>
            <h1 className="lx-h1">
              {en ? (
                <>
                  Assistive AI that actually <em>works</em> in your operations.
                </>
              ) : (
                <>
                  Asistivní AI, která ve vašem provozu opravdu <em>pracuje</em>.
                </>
              )}
            </h1>
            <p className="lx-lead">
              {tx(
                "Napojíme se na PMS, ERP i katastr, které už používáte. AI připraví odpovědi, nabídky a podklady, váš člověk je schválí jedním klikem. První automatizace do 14 pracovních dnů.",
                "We connect to the PMS, ERP and land registry you already use. AI prepares replies, proposals and paperwork, your person approves them in one click. The first automation within 14 business days.",
              )}
            </p>
            <div className="lx-ctas">
              <a href="#audit" className="lx-btn lx-btn-dark">
                {tx("Domluvit 20 minut", "Book 20 minutes")} <i aria-hidden="true">→</i>
              </a>
              <a href="#projekty" className="lx-btn lx-btn-light">
                {tx("Projít projekty", "See the projects")}
              </a>
            </div>
            <ul className="lx-checks">
              <li>{tx("Bez výměny vašich systémů", "No system replacement")}</li>
              <li>{tx("Kód je po úhradě váš", "The code is yours")}</li>
              <li>{tx("Data zůstávají pod vaší kontrolou", "Your data stays under your control")}</li>
            </ul>
          </div>
        </section>

        <section id="projekty" className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{tx("Systémy v provozu", "Systems in operation")}</span>
              <h2 className="lx-h2">
                {en ? (
                  <>
                    What already <em>runs</em> at Czech companies
                  </>
                ) : (
                  <>
                    Co už <em>běží</em> u českých firem
                  </>
                )}
              </h2>
            </div>
            <div className="lx-rows">
              {projects.map((p) => (
                <Link key={p.href} href={p.href} className="lx-row">
                  <span className="lx-row-who">
                    {p.who}
                    <small>{p.sector}</small>
                  </span>
                  <span className="lx-row-what">{p.what}</span>
                  <span className="lx-row-fact">{p.fact}</span>
                  <span className="lx-row-go" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
            <p className="lx-note">
              {tx(
                "Názvy klientů nezveřejňujeme. Každý systém si ale můžete proklikat v ukázce ještě před hovorem.",
                "We do not publish client names. You can click through every system in a demo before we talk.",
              )}
            </p>
          </div>
        </section>

        <section className="lx-section">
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

        <section className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{tx("Proč to dnes drhne", "Why it gets stuck today")}</span>
              <h2 className="lx-h2">{tx("Vaši lidé dělají práci, kterou zvládne systém", "Your people do work a system can handle")}</h2>
            </div>
            <div className="lx-grid-3">
              {pains.map((p) => (
                <div key={p.title} className="lx-card">
                  <span className="lx-icon" aria-hidden="true">
                    {p.icon}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="obory" className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{tx("Obory", "Sectors")}</span>
              <h2 className="lx-h2">{tx("Stavíme tam, kde provoz známe", "We build where we know the operation")}</h2>
            </div>
            <div className="lx-grid-4">
              {sectors.map((s) => {
                const body = (
                  <>
                    <span className="lx-tag">{s.tag}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                      {!s.locked && <span className="lx-more">{tx("Prohlédnout obor →", "Explore →")}</span>}
                    </div>
                  </>
                );
                const cls = `lx-card lx-sector${s.first ? " is-first" : ""}${s.locked ? " is-locked" : ""}`;
                return s.href ? (
                  <Link key={s.title} href={s.href} className={cls}>
                    {body}
                  </Link>
                ) : (
                  <div key={s.title} className={cls} aria-disabled="true">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="postup" className="lx-section">
          <div className="lx-wrap">
            <div className="lx-head">
              <span className="lx-eyebrow">{tx("Jak pracujeme", "How we work")}</span>
              <h2 className="lx-h2">{tx("Od prvního hovoru k ostrému provozu za týdny", "From the first call to live operation in weeks")}</h2>
              <p className="lx-sub">{tx("Po každém kroku se rozhodujete, zda pokračovat.", "After every step you decide whether to continue.")}</p>
            </div>
            <div className="lx-grid-4">
              {steps.map((s) => (
                <div key={s.n} className={`lx-step${s.key ? " is-key" : ""}`}>
                  <span className="lx-step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="lx-pill">{s.pill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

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
              {t.homeFaqItems.map((f) => (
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
            <div className="lx-cta">
              <h2 className="lx-h2">{tx("Pojďme najít proces, který se vyplatí", "Let us find the process that pays off")}</h2>
              <p className="lx-sub">
                {tx(
                  "20 minut nad jedním vaším procesem. Řekneme na rovinu, jestli má automatizace smysl a kolik bude stát.",
                  "20 minutes on one of your processes. We tell you straight whether automation makes sense and what it costs.",
                )}
              </p>
              <a href="#audit" className="lx-btn lx-btn-dark">
                {tx("Vybrat termín", "Pick a slot")} <i aria-hidden="true">↓</i>
              </a>
            </div>
            <div className="lx-form">
              <AuditCta t={t} lang={lang} />
            </div>
          </div>
        </section>
      </main>

      <footer className="lx-footer">
        <div className="lx-wrap">
          <div className="lx-footer-top">
            <div>
              <Link href="/" className="lx-logo">
                Aeris<b>Q</b>
              </Link>
              <p>{tx("Asistivní AI napojená na systémy, které už ve firmě běží.", "Assistive AI connected to the systems your company already runs.")}</p>
            </div>
            <nav aria-label={tx("Odkazy v patičce", "Footer links")}>
              <Link href="/obory">{tx("Obory", "Sectors")}</Link>
              <Link href="/pilot">{tx("14denní pilot", "14-day pilot")}</Link>
              <Link href="/case-studies">{tx("Projekty", "Projects")}</Link>
              <Link href="/blog">{tx("Články", "Articles")}</Link>
              <Link href="/careers">{tx("Kariéra", "Careers")}</Link>
              <Link href="/terms">{tx("Obchodní podmínky", "Terms")}</Link>
              <Link href="/privacy">{tx("Zásady soukromí", "Privacy")}</Link>
            </nav>
          </div>
          <span>AerisQ © 2026 · Petr Žák · IČO: 24016926</span>
        </div>
      </footer>
    </div>
  );
}
