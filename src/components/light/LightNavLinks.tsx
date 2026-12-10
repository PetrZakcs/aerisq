"use client";

import { usePathname, useSearchParams } from "next/navigation";
import NextLink from "next/link";
import LangLink from "@/components/LangLink";
import { localizeHref } from "@/lib/langLinks";
import { parseIndustryId } from "./lightPersonalization";

/** `plain` uses next/link: needed in the Suspense fallback, where LangLink (useSearchParams) cannot render. */

type Item = { href: string; cs: string; en: string; csShort?: string; enShort?: string };

const PILOT_ITEM: Item = { href: "/pilot", cs: "14denní pilot", en: "14-day pilot", csShort: "Pilot", enShort: "Pilot" };
const SECTORS_ITEM: Item = { href: "/", cs: "Obory", en: "Sectors" };

function LightNavLinksLive({ en }: { en: boolean }) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const path = pathname.replace(/^\/en(?=\/|$)/, "").replace(/^\/industries/, "/obory").replace(/^\/services/, "/nabidka") || "/";
  const selectedSector = path === "/" ? parseIndustryId(searchParams?.get("obor")) : null;
  const onRozcestnik = path === "/" && !selectedSector;

  const items: Item[] = onRozcestnik ? [PILOT_ITEM] : [SECTORS_ITEM, PILOT_ITEM];

  return (
    <>
      {items.map((it) => {
        const active =
          it.href === "/"
            ? Boolean(selectedSector) || path === "/obory" || path.startsWith("/obory/")
            : path === it.href || path.startsWith(`${it.href}/`);
        return (
          <LangLink key={it.href} href={it.href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
            <span className="lx-l-full">{en ? it.en : it.cs}</span>
            <span className="lx-l-short">{(en ? it.enShort : it.csShort) || (en ? it.en : it.cs)}</span>
          </LangLink>
        );
      })}
    </>
  );
}

/** Keeps the Rozcestník minimal (only 14-day pilot); inside a sector shows Obory (back to hub) + 14-day pilot. */
export function LightNavLinks({ en, plain = false }: { en: boolean; plain?: boolean }) {
  if (plain) {
    return (
      <NextLink href="/pilot">
        <span className="lx-l-full">{en ? PILOT_ITEM.en : PILOT_ITEM.cs}</span>
        <span className="lx-l-short">{en ? PILOT_ITEM.enShort : PILOT_ITEM.csShort}</span>
      </NextLink>
    );
  }
  return <LightNavLinksLive en={en} />;
}

function LightNavCtaLive({ en }: { en: boolean }) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const path = pathname.replace(/^\/en(?=\/|$)/, "").replace(/^\/industries/, "/obory").replace(/^\/services/, "/nabidka") || "/";
  const hasSectorForm = path === "/" && Boolean(parseIndustryId(searchParams?.get("obor")));
  const hasAuditSection = hasSectorForm || path === "/pilot";

  const label = (
    <>
      <span className="lx-l-full">{en ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
      <span className="lx-l-short">{en ? "20 min" : "20 minut"}</span> <i aria-hidden="true">→</i>
    </>
  );

  return hasAuditSection ? (
    <a href="#audit" className="lx-btn lx-btn-dark lx-btn-sm lx-nav-cta">{label}</a>
  ) : (
    <LangLink href="/pilot#audit" className="lx-btn lx-btn-dark lx-btn-sm lx-nav-cta">{label}</LangLink>
  );
}

/** Booking button: scrolls to #audit when present on page, otherwise navigates to /pilot#audit. */
export function LightNavCta({ en, plain = false }: { en: boolean; plain?: boolean }) {
  if (plain) {
    return (
      <NextLink href="/pilot#audit" className="lx-btn lx-btn-dark lx-btn-sm lx-nav-cta">
        <span className="lx-l-full">{en ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
        <span className="lx-l-short">{en ? "20 min" : "20 minut"}</span> <i aria-hidden="true">→</i>
      </NextLink>
    );
  }
  return <LightNavCtaLive en={en} />;
}

function LightLangSwitchLive({ en }: { en: boolean }) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const qs = searchParams ? searchParams.toString() : "";
  const full = qs ? `${pathname}?${qs}` : pathname;
  return (
    <div className="lx-lang" role="group" aria-label={en ? "Language" : "Jazyk"}>
      <NextLink href={localizeHref(full, "cs")} className={!en ? "is-active" : undefined} hrefLang="cs" aria-label="Čeština">
        CS
      </NextLink>
      <NextLink href={localizeHref(full, "en")} className={en ? "is-active" : undefined} hrefLang="en" aria-label="English">
        EN
      </NextLink>
    </div>
  );
}

/** Language toggle: translates both path and query string, with static fallback for Suspense. */
export function LightLangSwitch({ en, plain = false }: { en: boolean; plain?: boolean }) {
  if (plain) {
    return (
      <div className="lx-lang" role="group" aria-label={en ? "Language" : "Jazyk"}>
        <NextLink href="/" className={!en ? "is-active" : undefined} hrefLang="cs" aria-label="Čeština">
          CS
        </NextLink>
        <NextLink href="/en" className={en ? "is-active" : undefined} hrefLang="en" aria-label="English">
          EN
        </NextLink>
      </div>
    );
  }
  return <LightLangSwitchLive en={en} />;
}
