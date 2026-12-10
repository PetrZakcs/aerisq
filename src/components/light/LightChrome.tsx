import { Suspense, type ComponentType, type ReactNode } from "react";
import NextLink from "next/link";
import LangLink from "@/components/LangLink";
import type { Lang } from "@/lib/i18n";
import { LightLangSwitch, LightNavCta, LightNavLinks } from "./LightNavLinks";
import "./light.css";

/** Light navigation pill shared by all light pages. Anchors starting with # stay on the homepage. */
type AnyLink = ComponentType<{ href: string; className?: string; children: ReactNode }>;

export function LightHeader({ lang, Link = LangLink as AnyLink }: { lang: Lang; Link?: AnyLink }) {
  const en = lang === "en";
  const plain = Link !== (LangLink as AnyLink);
  const tx = (cs: string, enText: string) => (en ? enText : cs);
  return (
    <header className="lx-nav">
      <div className="lx-wrap">
        <div className="lx-nav-bar">
          <Link href="/" className="lx-logo">
            Aeris<b>Q</b>
          </Link>
          <nav className="lx-links" aria-label={tx("Hlavní navigace", "Main navigation")}>
            <LightNavLinks en={en} plain={plain} />
          </nav>
          <div className="lx-nav-right">
            <LightLangSwitch en={en} plain={plain} />
            <LightNavCta en={en} plain={plain} />
          </div>
        </div>
      </div>
    </header>
  );
}

/** Public profiles. Add YouTube here once the channel address is known. */
const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/aerisq.cz/",
    icon: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1 .1-1.6.2-1.9.3-.5.2-.8.4-1.2.8-.4.4-.6.7-.8 1.2-.1.4-.3.9-.3 1.9-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.6.3 1.9.2.5.4.8.8 1.2.4.4.7.6 1.2.8.4.1.9.3 1.9.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1-.1 1.6-.2 1.9-.3.5-.2.8-.4 1.2-.8.4-.4.6-.7.8-1.2.1-.4.3-.9.3-1.9.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.6-.3-1.9-.2-.5-.4-.8-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.1-.9-.3-1.9-.3-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8a3.1 3.1 0 100-6.2 3.1 3.1 0 000 6.2zm6.2-8.2a1.1 1.1 0 11-2.3 0 1.1 1.1 0 012.3 0z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/aerisqcz/",
    icon: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2zm1.8 13.1H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  },
];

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
            <a href="mailto:petr@aerisq.cz" className="lx-footer-mail">petr@aerisq.cz</a>
            <div className="lx-footer-social">
              {SOCIAL_LINKS.map((sl) => (
                <a key={sl.label} href={sl.href} className="lx-social" target="_blank" rel="noopener noreferrer" aria-label={`AerisQ ${sl.label}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={sl.icon} /></svg>
                </a>
              ))}
            </div>
          </div>
          <nav aria-label={tx("Odkazy v patičce", "Footer links")}>
            <Link href="/obory">{tx("Obory", "Sectors")}</Link>
            <Link href="/pilot">{tx("14denní pilot", "14-day pilot")}</Link>
            <Link href="/case-studies">{tx("Řešení", "Solutions")}</Link>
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
