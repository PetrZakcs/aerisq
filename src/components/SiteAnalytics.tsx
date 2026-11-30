"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/auditFunnel";
import { COOKIE_CONSENT_EVENT, getStoredConsent } from "@/lib/cookies";

/** Google tag container; it carries the GA4 stream G-W8RLN0B8E4. */
const GOOGLE_TAG_ID = "GTM-KNDSCCDJ";

/** Meta Pixel ID (configured via NEXT_PUBLIC_META_PIXEL_ID) */
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

/** LinkedIn Insight partner ID (configured via NEXT_PUBLIC_LINKEDIN_PARTNER_ID) */
const LINKEDIN_PARTNER_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID || "";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

interface AnalyticsWindow extends Window {
  va?: Gtag;
  vaq?: unknown[][];
  gtag?: Gtag;
  fbq?: Fbq;
  _fbq?: Fbq;
  lintrk?: Gtag & { q?: unknown[] };
  _linkedin_data_partner_ids?: string[];
}

/**
 * Initializes the Meta Pixel stub on window if not already present.
 */
function initMetaPixelStub(w: AnalyticsWindow) {
  if (w.fbq) return;
  const fbq: Fbq = function (...args: unknown[]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const n = fbq as any;
    if (n.callMethod) {
      n.callMethod.apply(n, args);
    } else {
      n.queue.push(args);
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const anyFbq = fbq as any;
  if (!w._fbq) w._fbq = fbq;
  anyFbq.push = fbq;
  anyFbq.loaded = true;
  anyFbq.version = "2.0";
  anyFbq.queue = [];
  w.fbq = fbq;
}

/**
 * Keeps the ad source from the landing URL, loads Vercel Web Analytics, Google tag,
 * and Meta Pixel in strict compliance with EU Cookie Consent regulations.
 */
export default function SiteAnalytics() {
  useEffect(() => {
    captureUtm();

    const w = window as unknown as AnalyticsWindow;
    initMetaPixelStub(w);

    const load = () => {
      const consent = getStoredConsent();

      // Revoked consent must reach Google tag if already running
      if (w.gtag && consent) {
        w.gtag("consent", "update", {
          analytics_storage: consent.analytics ? "granted" : "denied",
          ad_storage: consent.marketing ? "granted" : "denied",
          ad_user_data: consent.marketing ? "granted" : "denied",
          ad_personalization: consent.marketing ? "granted" : "denied",
        });
      }

      // Meta Pixel Consent Mode (EU compliance)
      if (w.fbq) {
        if (consent?.marketing) {
          w.fbq("consent", "grant");
        } else {
          w.fbq("consent", "revoke");
        }
      }

      // 1. Analytics consent -> Vercel Web Analytics & Google Tag Manager
      if (consent?.analytics) {
        if (!document.getElementById("vercel-analytics")) {
          w.va = w.va || ((...args: unknown[]) => (w.vaq = w.vaq || []).push(args));
          const script = document.createElement("script");
          script.id = "vercel-analytics";
          script.defer = true;
          script.src = "/_vercel/insights/script.js";
          document.head.appendChild(script);
        }

        if (w.gtag && !document.getElementById("google-tag")) {
          w.gtag("js", new Date());
          const script = document.createElement("script");
          script.id = "google-tag";
          script.async = true;
          script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
          document.head.appendChild(script);
        }
      }

      // 2. Marketing consent -> Meta Pixel script & PageView
      if (consent?.marketing && META_PIXEL_ID && w.fbq) {
        if (!document.getElementById("meta-pixel-script")) {
          const script = document.createElement("script");
          script.id = "meta-pixel-script";
          script.async = true;
          script.src = "https://connect.facebook.net/en_US/fbevents.js";
          document.head.appendChild(script);

          w.fbq("init", META_PIXEL_ID);
          w.fbq("track", "PageView");
        }
      }

      // 3. Marketing consent -> LinkedIn Insight tag
      if (consent?.marketing && LINKEDIN_PARTNER_ID && !document.getElementById("linkedin-insight")) {
        w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
        w._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID);
        if (!w.lintrk) {
          const q: unknown[] = [];
          const lintrk = ((...args: unknown[]) => q.push(args)) as Gtag & { q?: unknown[] };
          lintrk.q = q;
          w.lintrk = lintrk;
        }
        const script = document.createElement("script");
        script.id = "linkedin-insight";
        script.async = true;
        script.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
        document.head.appendChild(script);
      }
    };

    load();
    window.addEventListener(COOKIE_CONSENT_EVENT, load);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, load);
  }, []);

  return null;
}
