"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { detectLang, localizeHref } from "@/lib/langLinks";
import type { Lang } from "@/lib/i18n";

export function useLang(): Lang {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return detectLang(pathname, searchParams ? searchParams.get("lang") : null);
}

/** Drop-in replacement for next/link that keeps the visitor in the language they are browsing. */
export default function LangLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const lang = useLang();
  return <Link href={localizeHref(href, lang)} {...rest} />;
}
