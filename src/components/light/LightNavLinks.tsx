"use client";

import { usePathname } from "next/navigation";
import NextLink from "next/link";
import LangLink from "@/components/LangLink";

/** `plain` uses next/link: needed in the Suspense fallback, where LangLink (useSearchParams) cannot render. */

type Item = { href: string; cs: string; en: string; csShort?: string; enShort?: string };

const ITEMS: Item[] = [
  { href: "/obory", cs: "Obory", en: "Sectors" },
  { href: "/pilot", cs: "14denní pilot", en: "14-day pilot", csShort: "Pilot", enShort: "Pilot" },
  { href: "/case-studies", cs: "Řešení", en: "Solutions" },
];

/** The three main destinations. Marks the current section so visitors know where they are. */
export function LightNavLinks({ en, plain = false }: { en: boolean; plain?: boolean }) {
  const Link = plain ? NextLink : LangLink;
  const pathname = usePathname() || "/";
  const path = pathname.replace(/^\/en(?=\/|$)/, "").replace(/^\/industries/, "/obory").replace(/^\/services/, "/nabidka") || "/";
  return (
    <>
      {ITEMS.map((it) => {
        const active = path === it.href || path.startsWith(`${it.href}/`);
        return (
          <Link key={it.href} href={it.href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
            <span className="lx-l-full">{en ? it.en : it.cs}</span>
            <span className="lx-l-short">{(en ? it.enShort : it.csShort) || (en ? it.en : it.cs)}</span>
          </Link>
        );
      })}
    </>
  );
}

/** Booking button: scrolls on the homepage, otherwise opens the homepage form. */
export function LightNavCta({ en, plain = false }: { en: boolean; plain?: boolean }) {
  const Link = plain ? NextLink : LangLink;
  const pathname = usePathname() || "/";
  const onHome = pathname === "/" || pathname === "/en";
  const label = (
    <>
      <span className="lx-l-full">{en ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
      <span className="lx-l-short">{en ? "20 min" : "20 minut"}</span> <i aria-hidden="true">→</i>
    </>
  );
  return onHome ? (
    <a href="#audit" className="lx-btn lx-btn-dark lx-btn-sm lx-nav-cta">{label}</a>
  ) : (
    <Link href="/#audit" className="lx-btn lx-btn-dark lx-btn-sm lx-nav-cta">{label}</Link>
  );
}
