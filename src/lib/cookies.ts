export interface CookieConsentPreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: number;
  version: number;
}

export const COOKIE_CONSENT_KEY = "aerisq_cookie_consent";
export const COOKIE_CONSENT_EVENT = "aerisq_cookie_consent_changed";
export const COOKIE_OPEN_SETTINGS_EVENT = "aerisq_open_cookie_settings";
export const CURRENT_CONSENT_VERSION = 1;

const DEFAULT_PREFERENCES: CookieConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: 0,
  version: CURRENT_CONSENT_VERSION,
};

/**
 * Reads the current cookie consent preferences from document.cookie or localStorage.
 * Returns null if the user has not yet made a choice.
 */
export function getStoredConsent(): CookieConsentPreferences | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    // 1. Try reading from localStorage for instant retrieval
    const local = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (local) {
      const parsed = JSON.parse(local) as CookieConsentPreferences;
      if (parsed && typeof parsed.necessary === "boolean" && parsed.version === CURRENT_CONSENT_VERSION) {
        return parsed;
      }
    }

    // 2. Fallback to parsing document.cookie
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_CONSENT_KEY}=([^;]*)`));
    if (match && match[1]) {
      const parsed = JSON.parse(decodeURIComponent(match[1])) as CookieConsentPreferences;
      if (parsed && typeof parsed.necessary === "boolean" && parsed.version === CURRENT_CONSENT_VERSION) {
        return parsed;
      }
    }
  } catch {
    // Ignore JSON parse errors and return null to prompt user
  }

  return null;
}

/**
 * Persists cookie consent preferences to both document.cookie and localStorage,
 * and notifies all listeners via a custom DOM event.
 */
export function saveConsent(preferences: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentPreferences {
  const fullConsent: CookieConsentPreferences = {
    necessary: true,
    analytics: Boolean(preferences.analytics),
    marketing: Boolean(preferences.marketing),
    updatedAt: Date.now(),
    version: CURRENT_CONSENT_VERSION,
  };

  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(fullConsent);

      // Persist in localStorage
      window.localStorage.setItem(COOKIE_CONSENT_KEY, serialized);

      // Persist in document.cookie with 1-year expiry (31536000 seconds)
      const maxAge = 60 * 60 * 24 * 365;
      const isSecure = window.location.protocol === "https:";
      const secureFlag = isSecure ? "; Secure" : "";
      document.cookie = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(
        serialized
      )}; path=/; max-age=${maxAge}; SameSite=Lax${secureFlag}`;

      // Dispatch event for reactive UI updates
      window.dispatchEvent(
        new CustomEvent(COOKIE_CONSENT_EVENT, { detail: fullConsent })
      );
    } catch {
      // In private browsing mode or when storage is blocked, continue gracefully
    }
  }

  return fullConsent;
}

/**
 * One-click helper to accept all cookies (necessary, analytics, marketing).
 */
export function acceptAllCookies(): CookieConsentPreferences {
  return saveConsent({ analytics: true, marketing: true });
}

/**
 * One-click helper to reject all optional cookies (keeping only necessary).
 */
export function rejectOptionalCookies(): CookieConsentPreferences {
  return saveConsent({ analytics: false, marketing: false });
}

/**
 * Triggers the cookie preferences modal to open from anywhere on the page.
 */
export function openCookieSettings(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(COOKIE_OPEN_SETTINGS_EVENT));
  }
}

