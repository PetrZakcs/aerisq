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
      // One page per sector: the adaptive /?obor= pages replace the older /obory/<slug> detail pages (10 Dec 2026).
      { source: "/obory/hotelnictvi-restaurace", destination: "/?obor=resort", permanent: false },
      { source: "/obory/reality-development", destination: "/?obor=developer", permanent: false },
      { source: "/obory/realitni-kancelare", destination: "/?obor=makleri", permanent: false },
      // AI on own server is hidden until the offer is settled (10 Dec 2026); content stays in pageContent.ts.
      { source: "/nabidka/on-premise-ai", destination: "/nabidka", permanent: false },
      { source: "/nabidka/on-premise", destination: "/nabidka", permanent: false },
      { source: "/nabidka/onprem", destination: "/nabidka", permanent: false },
      { source: "/services/onprem", destination: "/services", permanent: false },
      { source: "/obory/ecommerce-logistika", destination: "/?obor=ecommerce", permanent: false },
      { source: "/industries/hospitality-restaurants", destination: "/?obor=resort&lang=en", permanent: false },
      { source: "/industries/real-estate-development", destination: "/?obor=developer&lang=en", permanent: false },
      { source: "/industries/ecommerce-logistics", destination: "/?obor=ecommerce&lang=en", permanent: false },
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
      { source: "/obory/reality", destination: "/?obor=developer", permanent: true },
      { source: "/obory/stavebnictvi", destination: "/?obor=developer", permanent: true },
      { source: "/obory/realizace-stavby", destination: "/?obor=developer", permanent: true },
      { source: "/industries/construction", destination: "/?obor=developer&lang=en", permanent: true },
      { source: "/zasady-soukromi", destination: "/privacy", permanent: true },
      { source: "/obchodni-podminky", destination: "/terms", permanent: true },
      { source: "/privacy-policy", destination: "/privacy?lang=en", permanent: true },
      { source: "/terms-of-service", destination: "/terms?lang=en", permanent: true },
      { source: "/obory/hotelnictvi-gastro", destination: "/?obor=resort", permanent: true },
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
      // The portal is a single page.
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
          destination: "/portal",
        },
      ],
      afterFiles: [
        { source: "/en", destination: "/?lang=en" },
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
