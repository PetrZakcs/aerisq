"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/auditFunnel";
import { COOKIE_CONSENT_EVENT, getStoredConsent } from "@/lib/cookies";

/** Google tag container; it carries the GA4 stream G-W8RLN0B8E4. */
const GOOGLE_TAG_ID = "GTM-KNDSCCDJ";

type Gtag = (...args: unknown[]) => void;

/**
 * Keeps the ad source from the landing URL and loads Vercel Web Analytics and the Google tag
 * once analytics consent exists. The consent defaults are set in the root layout's head.
 */
export default function SiteAnalytics() {
  useEffect(() => {
    captureUtm();

    const load = () => {
      const consent = getStoredConsent();
      const w = window as unknown as { va?: Gtag; vaq?: unknown[][]; gtag?: Gtag };

      // Revoked consent must reach a tag that is already running
      if (w.gtag && consent) {
        w.gtag("consent", "update", {
          analytics_storage: consent.analytics ? "granted" : "denied",
          ad_storage: consent.marketing ? "granted" : "denied",
          ad_user_data: consent.marketing ? "granted" : "denied",
          ad_personalization: consent.marketing ? "granted" : "denied",
        });
      }
      if (!consent?.analytics) return;

      if (!document.getElementById("vercel-analytics")) {
        w.va = w.va || ((...args: unknown[]) => (w.vaq = w.vaq || []).push(args));
        const script = document.createElement("script");
        script.id = "vercel-analytics";
        script.defer = true;
        script.src = "/_vercel/insights/script.js";
        document.head.appendChild(script);
      }

      if (w.gtag && !document.getElementById("google-tag")) {
        // After the consent update, so the first page view already counts as consented
        w.gtag("js", new Date());
        const script = document.createElement("script");
        script.id = "google-tag";
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
        document.head.appendChild(script);
      }
    };

    load();
    window.addEventListener(COOKIE_CONSENT_EVENT, load);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, load);
  }, []);

  return null;
}
