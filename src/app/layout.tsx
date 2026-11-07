import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import CookieConsent from "@/components/ui/CookieConsent";
import { JsonLd, buildOrganizationSchema, buildWebSiteSchema } from "@/components/seo/JsonLd";
import GeoTracker from "@/components/seo/GeoTracker";
import SwipeAutoplay from "@/components/ui/SwipeAutoplay";
import SiteAnalytics from "@/components/SiteAnalytics";
import "./globals.css";

// Deliberately NOT using next/font/google here. next/font self-hosts a build-time-fetched
// font file, which — measured via the visual-parity gate — renders glyphs subtly but really
// differently (~2% pixel mismatch on nav text alone, confirmed not noise: an identical-page
// self-diff measures exactly 0%) than legacy's direct Google Fonts CDN <link>, even for the
// "same" font. Pixel fidelity with legacy is the hard requirement here, so this reproduces
// legacy's exact font-loading mechanism instead of using the Next.js-recommended approach.
export const metadata: Metadata = {
  metadataBase: new URL("https://aerisq.cz"),
  title: "AerisQ — Asistivní AI pro firemní provoz & Integrace do ERP",
  description:
    "AerisQ staví asistivní AI agenty napojené přímo na vaše firemní ERP, CRM a interní databáze. Zkracujeme manuální rutinu: funkční pilot do 14 pracovních dnů s předem danými akceptačními kritérii.",
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "https://aerisq.cz",
    siteName: "AerisQ",
    title: "AerisQ — Asistivní AI pro firemní provoz & Integrace do ERP",
    description:
      "AerisQ staví asistivní AI agenty napojené přímo na vaše firemní ERP, CRM a interní databáze. Zkracujeme manuální rutinu a funkční pilot nasadíme do 14 pracovních dnů.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AerisQ — Asistivní AI pro firemní provoz & Integrace do ERP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AerisQ — Asistivní AI pro firemní provoz & Integrace do ERP",
    description:
      "AerisQ staví asistivní AI agenty napojené přímo na vaše firemní ERP, CRM a interní databáze. Zkracujeme manuální rutinu a funkční pilot nasadíme do 14 pracovních dnů.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgSchema = buildOrganizationSchema();
  const websiteSchema = buildWebSiteSchema();

  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&family=Unbounded:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={[orgSchema, websiteSchema]} />
        {/* Consent Mode v2: everything denied until the visitor chooses; SiteAnalytics loads the Google tag only after analytics consent */}
        <script
          id="gtag-consent-default"
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
              "gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});" +
              "gtag('set','ads_data_redaction',true);",
          }}
        />
      </head>
      <body>
        <CursorGlow>
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <ScrollToTop />
          {children}
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <Suspense fallback={null}>
            <CookieConsent />
          </Suspense>
          <Suspense fallback={null}>
            <GeoTracker />
          </Suspense>
          <SwipeAutoplay />
          <SiteAnalytics />
        </CursorGlow>
      </body>
    </html>
  );
}
