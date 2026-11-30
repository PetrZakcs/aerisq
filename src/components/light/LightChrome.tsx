import { Suspense, type ComponentType, type ReactNode } from "react";
import NextLink from "next/link";
import LangLink from "@/components/LangLink";
import type { Lang } from "@/lib/i18n";
import "./light.css";

/** Light navigation pill shared by all light pages. Anchors starting with # stay on the homepage. */
type AnyLink = ComponentType<{ href: string; className?: string; children: ReactNode }>;

export function LightHeader({ lang, Link = LangLink as AnyLink }: { lang: Lang; Link?: AnyLink }) {
  const en = lang === "en";
  const tx = (cs: string, enText: string) => (en ? enText : cs);
  return (
    <header className="lx-nav">
      <div className="lx-wrap lx-nav-inner">
        <Link href="/" className="lx-logo">
          Aeris<b>Q</b>
        </Link>
        <nav className="lx-links" aria-label={tx("Hlavní navigace", "Main navigation")}>
          <Link href="/case-studies">{tx("Projekty", "Projects")}</Link>
          <Link href="/obory">{tx("Obory", "Sectors")}</Link>
          <Link href="/pilot" className="is-strong">
            {tx("14denní pilot", "14-day pilot")}
          </Link>
          <Link href="/nabidka">{tx("Nabídka", "Services")}</Link>
          <Link href="/blog">{tx("Články", "Articles")}</Link>
        </nav>
        <a href="#audit" className="lx-btn lx-btn-dark lx-btn-sm">
          {tx("Domluvit 20 minut", "Book 20 minutes")} <i aria-hidden="true">→</i>
        </a>
      </div>
    </header>
  );
}

export function LightFooter({ lang, Link = LangLink as AnyLink }: { lang: Lang; Link?: AnyLink }) {
  const en = lang === "en";
  const tx = (cs: string, enText: string) => (en ? enText : cs);
  return (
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
            <Link href="/nabidka">{tx("Nabídka", "Services")}</Link>
            <Link href="/blog">{tx("Články", "Articles")}</Link>
            <Link href="/careers">{tx("Kariéra", "Careers")}</Link>
            <Link href="/terms">{tx("Obchodní podmínky", "Terms")}</Link>
            <Link href="/privacy">{tx("Zásady soukromí", "Privacy")}</Link>
            <Link href="/cookies">{tx("Cookies", "Cookies")}</Link>
          </nav>
        </div>
        <span>AerisQ © 2026 · Petr Žák · IČO: 24016926</span>
      </div>
    </footer>
  );
}

/** Wraps a page in the light theme: hides the dark site chrome and adds the light header and footer. */
export function LightPage({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <div className="lx-page">
      {/* LangLink reads the query string; statically rendered pages fall back to plain links */}
      <Suspense fallback={<LightHeader lang={lang} Link={NextLink as AnyLink} />}>
        <LightHeader lang={lang} />
      </Suspense>
      {children}
      <Suspense fallback={<LightFooter lang={lang} Link={NextLink as AnyLink} />}>
        <LightFooter lang={lang} />
      </Suspense>
    </div>
  );
}
