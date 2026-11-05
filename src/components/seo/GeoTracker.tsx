"use client";

import { useEffect } from "react";

const AI_ENGINES: Record<string, string> = {
  "chatgpt.com": "ChatGPT Search",
  "chat.openai.com": "ChatGPT Search",
  "perplexity.ai": "Perplexity AI",
  "claude.ai": "Claude AI",
  "gemini.google.com": "Google Gemini",
  "copilot.microsoft.com": "Microsoft Copilot",
};

export default function GeoTracker() {
  useEffect(() => {
    if (typeof window === "undefined" || !document.referrer) return;

    try {
      const refUrl = new URL(document.referrer);
      const host = refUrl.hostname.toLowerCase();

      for (const [domain, engineName] of Object.entries(AI_ENGINES)) {
        if (host === domain || host.endsWith("." + domain)) {
          // Check if already tagged in this session
          const sessionKey = "aerisq_geo_ref_logged";
          if (sessionStorage.getItem(sessionKey)) return;
          sessionStorage.setItem(sessionKey, engineName);

          // Dispatch event to GA4 / GTM if gtag exists
          if (typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === "function") {
            (window as unknown as { gtag: (...args: unknown[]) => void }).gtag("event", "ai_search_referral", {
              engine_name: engineName,
              referrer_host: host,
              landing_page: window.location.pathname,
            });
          }

          // Custom browser event for internal logging / portal
          window.dispatchEvent(
            new CustomEvent("aerisq:ai_referral", {
              detail: { engine: engineName, host, path: window.location.pathname },
            })
          );
          break;
        }
      }
    } catch {
      // Ignore invalid referrer URLs safely
    }
  }, []);

  return null;
}
