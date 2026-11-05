import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import CookieConsent from "@/components/ui/CookieConsent";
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
    "AerisQ staví asistivní AI agenty napojené přímo na vaše firemní ERP, CRM a interní databáze. Zkracujeme manuální rutinu a garantujeme funkční pilot do 14 pracovních dnů s předem danými akceptačními kritérii.",
  alternates: {
    canonical: "https://aerisq.cz",
    languages: {
      "cs": "https://aerisq.cz",
      "en": "https://aerisq.cz/?lang=en",
    },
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
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&family=Unbounded:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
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
        </CursorGlow>
      </body>
    </html>
  );
}
