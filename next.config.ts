import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      { source: "/roadmap", destination: "/pilot", permanent: false },
      // Locked sector (see LOCKED_SECTORS in src/lib/nav.ts): temporary until its content is ready
      { source: "/obory/strojirenstvi-vyroba", destination: "/obory", permanent: false },
      { source: "/obory/strojirenstvi", destination: "/obory", permanent: false },
      { source: "/obory/vyroba", destination: "/obory", permanent: false },
      { source: "/industries/machining-manufacturing", destination: "/industries", permanent: false },
      { source: "/industries/manufacturing", destination: "/industries", permanent: false },
      { source: "/case-studies/strojirenstvi", destination: "/case-studies", permanent: false },
      { source: "/case-studies/strojirenstvi.html", destination: "/case-studies", permanent: false },
      { source: "/case-studies/developer.html", destination: "/case-studies/developer", permanent: true },
      { source: "/case-studies/ecommerce.html", destination: "/case-studies/ecommerce", permanent: true },
      { source: "/case-studies/resort.html", destination: "/case-studies/resort", permanent: true },
      { source: "/14-denni-pilot", destination: "/pilot", permanent: true },
      { source: "/14-day-pilot", destination: "/pilot?lang=en", permanent: true },
      { source: "/obory/reality", destination: "/obory/reality-development", permanent: true },
      { source: "/obory/stavebnictvi", destination: "/obory/reality-development", permanent: true },
      { source: "/obory/realizace-stavby", destination: "/obory/reality-development", permanent: true },
      { source: "/industries/construction", destination: "/industries/real-estate-development", permanent: true },
      { source: "/zasady-soukromi", destination: "/privacy", permanent: true },
      { source: "/obchodni-podminky", destination: "/terms", permanent: true },
      { source: "/privacy-policy", destination: "/privacy?lang=en", permanent: true },
      { source: "/terms-of-service", destination: "/terms?lang=en", permanent: true },
      { source: "/obory/hotelnictvi-gastro", destination: "/obory/hotelnictvi-restaurace", permanent: true },
      { source: "/nabidka/trenink-tymu", destination: "/nabidka/trenink-a-prednasky", permanent: true },
      { source: "/nabidka/ai-integrace", destination: "/nabidka", permanent: true },
      { source: "/nabidka/ai-integration", destination: "/services", permanent: true },
      { source: "/nabidka/mvp-engineering", destination: "/nabidka", permanent: true },
      { source: "/nabidka/rychle-prototypovani", destination: "/nabidka", permanent: true },
      { source: "/nabidka/ai", destination: "/nabidka", permanent: true },
      { source: "/nabidka/mvp", destination: "/nabidka", permanent: true },
      { source: "/services/ai-integration", destination: "/services", permanent: true },
      { source: "/services/mvp-engineering", destination: "/services", permanent: true },
      { source: "/services/rapid-prototyping", destination: "/services", permanent: true },
      { source: "/services/ai", destination: "/services", permanent: true },
      { source: "/services/mvp", destination: "/services", permanent: true },
      { source: "/sectors", destination: "/industries", permanent: true },
      { source: "/sectors/:slug", destination: "/industries/:slug", permanent: true },
      { source: "/offering", destination: "/services", permanent: true },
      { source: "/offering/:slug", destination: "/services/:slug", permanent: true },
      { source: "/clients", destination: "/portal", permanent: true },
      { source: "/clients/:path*", destination: "/portal", permanent: true },
      // The portal is a single page; deeper paths would load it with broken relative template URLs.
      { source: "/portal/:path+", destination: "/portal", permanent: false },
    ];
  },
  async rewrites() {
    return {
      // Must run before the filesystem, otherwise the homepage wins on portal.aerisq.cz/
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "(?<subdomain>portal)\\.aerisq\\.(?:cz|tech)" }],
          destination: "/portal.html",
        },
      ],
      afterFiles: [
        { source: "/en", destination: "/?lang=en" },
        { source: "/admin", destination: "/admin.html" },
        { source: "/portal", destination: "/portal.html" },
        { source: "/offer", destination: "/offer.html" },
        { source: "/demo/:slug", destination: "/demo/:slug.html" },
        { source: "/industries", destination: "/obory?lang=en" },
        { source: "/services", destination: "/nabidka?lang=en" },
        { source: "/services/:slug", destination: "/nabidka/:slug?lang=en" },
        { source: "/industries/:slug", destination: "/obory/:slug?lang=en" },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
          { key: "Pragma", value: "no-cache" },
          { key: "Expires", value: "0" },
        ],
      },
    ];
  },
};

export default nextConfig;
