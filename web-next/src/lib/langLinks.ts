import type { Lang } from "@/lib/i18n";
import { OFFERING_SLUGS_CS, OFFERING_SLUGS_EN, SECTOR_SLUGS_CS, SECTOR_SLUGS_EN } from "@/lib/nav";

// English pages live on their own paths (/en, /industries/*, /services/*) that next.config rewrites to
// ?lang=en. Client components only see the browser URL, so the language has to be read from the path
// as well as from the query, and every internal link has to be translated to the right path.

const EN_PREFIX = /^\/(en|industries|services)(\/|$)/;

export function detectLang(pathname: string | null, langParam: string | null | undefined): Lang {
  if (langParam === "en") return "en";
  if (pathname && EN_PREFIX.test(pathname)) return "en";
  return "cs";
}

function mapSlug(slug: string, from: Record<string, string>, to: Record<string, string>) {
  const key = Object.keys(from).find((k) => from[k] === slug);
  return key ? to[key] : slug;
}

function splitHref(href: string) {
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const rest = hashAt >= 0 ? href.slice(0, hashAt) : href;
  const qAt = rest.indexOf("?");
  return { path: qAt >= 0 ? rest.slice(0, qAt) : rest, query: new URLSearchParams(qAt >= 0 ? rest.slice(qAt + 1) : ""), hash };
}
function joinHref(path: string, query: URLSearchParams, hash: string) {
  const qs = query.toString();
  return `${path}${qs ? `?${qs}` : ""}${hash}`;
}

/** Translate an internal href into the given language's URL. External links and file links are left alone. */
export function localizeHref(href: string, lang: Lang): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const { path, query, hash } = splitHref(href);
  if (lang === "en") {
    if (path === "/" || path === "") return joinHref("/en", query, hash);
    if (EN_PREFIX.test(path)) return joinHref(path, query, hash);
    let m = path.match(/^\/obory(?:\/([^/]+))?\/?$/);
    if (m) return joinHref(m[1] ? `/industries/${mapSlug(m[1], SECTOR_SLUGS_CS, SECTOR_SLUGS_EN)}` : "/industries", query, hash);
    m = path.match(/^\/nabidka(?:\/([^/]+))?\/?$/);
    if (m) return joinHref(m[1] ? `/services/${mapSlug(m[1], OFFERING_SLUGS_CS, OFFERING_SLUGS_EN)}` : "/services", query, hash);
    query.set("lang", "en");
    return joinHref(path, query, hash);
  }
  query.delete("lang");
  if (path === "/en") return joinHref("/", query, hash);
  let m = path.match(/^\/industries(?:\/([^/]+))?\/?$/);
  if (m) return joinHref(m[1] ? `/obory/${mapSlug(m[1], SECTOR_SLUGS_EN, SECTOR_SLUGS_CS)}` : "/obory", query, hash);
  m = path.match(/^\/services(?:\/([^/]+))?\/?$/);
  if (m) return joinHref(m[1] ? `/nabidka/${mapSlug(m[1], OFFERING_SLUGS_EN, OFFERING_SLUGS_CS)}` : "/nabidka", query, hash);
  return joinHref(path, query, hash);
}
