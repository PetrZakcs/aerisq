import type { Metadata } from "next";
import { resolveLang } from "@/lib/i18n";
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from "@/lib/publicSupabase";
import CareersForm from "@/components/pages/CareersForm";
import { CAREERS_COPY, type Track } from "@/lib/careersCopy";
import { LightPage } from "@/components/light/LightChrome";

const accent = "#047857";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }): Promise<Metadata> {
  const c = CAREERS_COPY[resolveLang((await searchParams).lang)];
  return {
    title: c.metaTitle,
    description: c.metaDesc,
    alternates: {
      canonical: "https://aerisq.cz/careers",
      languages: {
        cs: "https://aerisq.cz/careers",
        en: "https://aerisq.cz/careers?lang=en",
      },
    },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDesc,
      url: "https://aerisq.cz/careers",
      siteName: "AerisQ",
      type: "website",
      images: [
        {
          url: "https://aerisq.cz/og-image.png",
          width: 1200,
          height: 630,
          alt: "Kariéra v AerisQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDesc,
      images: ["https://aerisq.cz/og-image.png"],
    },
  };
}

const DEFAULT_TRACKS: Record<"cs" | "en", Track[]> = {
  cs: [
    { title: "AI / ML inženýr", stack: "Python · LangChain · RAG" },
    { title: "Full-Stack inženýr", stack: "TypeScript · Next.js · Supabase" },
    { title: "Business Development", stack: "Získávání klientů · Partnerství" },
    { title: "Architekt / student stavební fakulty", stack: "Statika · CAD · Analýza dat ze stavby" },
  ],
  en: [
    { title: "AI / ML Engineer", stack: "Python · LangChain · RAG" },
    { title: "Full-Stack Engineer", stack: "TypeScript · Next.js · Supabase" },
    { title: "Business Development", stack: "Client acquisition · Partnerships" },
    { title: "Architect / Civil Engineering Student", stack: "Structural analysis · CAD · Site data" },
  ],
};

// Open roles are managed in admin (job_roles, public read like on the legacy site); fall back to the defaults.
async function loadTracks(lang: "cs" | "en"): Promise<Track[]> {
  try {
    const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/job_roles?select=title,stack,description&order=created_at.desc`, {
      headers: { apikey: PUBLIC_SUPABASE_ANON_KEY },
      next: { revalidate: 300 },
    });
    if (!res.ok) return DEFAULT_TRACKS[lang];
    const rows = (await res.json()) as { title?: string; stack?: string; description?: string }[];
    const tracks = rows.filter((r) => r.title).map((r) => ({ title: r.title as string, stack: r.stack || r.description || "" }));
    return tracks.length ? tracks : DEFAULT_TRACKS[lang];
  } catch {
    return DEFAULT_TRACKS[lang];
  }
}

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = resolveLang((await searchParams).lang);
  const c = CAREERS_COPY[lang];
  const tracks = await loadTracks(lang);

  return (
    <LightPage lang={lang}>
    <main style={{ minHeight: "100vh", position: "relative" }}>
      {/* Ambient Top Glow */}
      

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1080, margin: "0 auto", padding: "clamp(36px,5vw,60px) clamp(20px,4vw,48px) clamp(48px,6vw,72px)" }}>
        <section style={{ marginBottom: 36, maxWidth: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: accent, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }} />
            {c.eyebrow}
          </div>
          <h1 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.12, margin: "0 0 16px", color: "#0c0c0d" }}>
            {c.title}
          </h1>
          <p style={{ color: "#4b4b55", fontSize: 15.5, lineHeight: 1.6, maxWidth: 640, margin: 0, fontFamily: "'Geist', sans-serif" }}>
            {c.sub}
          </p>
        </section>
        <CareersForm lang={lang} tracks={tracks} />
      </div>
    </main>
    </LightPage>
  );
}
