"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/auditFunnel";
import { COOKIE_CONSENT_EVENT, getStoredConsent } from "@/lib/cookies";

/** Keeps the ad source from the landing URL and loads Vercel Web Analytics once analytics consent exists. */
export default function SiteAnalytics() {
  useEffect(() => {
    captureUtm();

    const load = () => {
      if (!getStoredConsent()?.analytics || document.getElementById("vercel-analytics")) return;
      const w = window as unknown as { va?: (...args: unknown[]) => void; vaq?: unknown[][] };
      w.va = w.va || ((...args: unknown[]) => (w.vaq = w.vaq || []).push(args));
      const script = document.createElement("script");
      script.id = "vercel-analytics";
      script.defer = true;
      script.src = "/_vercel/insights/script.js";
      document.head.appendChild(script);
    };

    load();
    window.addEventListener(COOKIE_CONSENT_EVENT, load);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, load);
  }, []);

  return null;
}
