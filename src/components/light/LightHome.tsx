import { Suspense, type ComponentType, type ReactNode } from "react";
import NextLink from "next/link";
import type { getDictionary, Lang } from "@/lib/i18n";
import { LightHeader, LightFooter } from "./LightChrome";
import { LightAdaptiveHome } from "./LightAdaptiveHome";
import type { IndustryId } from "./lightPersonalization";
import "./light.css";

type Dict = ReturnType<typeof getDictionary>;
type AnyLink = ComponentType<{ href: string; className?: string; children: ReactNode }>;

/**
 * Light homepage: adaptive sector & specialization view over a single editorial surface.
 */
export default function LightHome({
  t,
  lang,
  initialIndustry,
  initialFocus,
  variant,
}: {
  t: Dict;
  lang: Lang;
  initialIndustry?: IndustryId | null;
  initialFocus?: string;
  variant?: "a" | "b";
}) {
  return (
    <div className="lx-page">
      <Suspense fallback={<LightHeader lang={lang} Link={NextLink as AnyLink} />}>
        <LightHeader lang={lang} />
      </Suspense>

      <LightAdaptiveHome t={t} lang={lang} initialIndustry={initialIndustry} initialFocus={initialFocus} variant={variant} />

      {initialIndustry && (
        <Suspense fallback={<LightFooter lang={lang} Link={NextLink as AnyLink} />}>
          <LightFooter lang={lang} />
        </Suspense>
      )}
    </div>
  );
}
