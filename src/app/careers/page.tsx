import type { Metadata } from "next";
import { resolveLang } from "@/lib/i18n";
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from "@/lib/publicSupabase";
import CareersForm from "@/components/pages/CareersForm";
import { CAREERS_COPY, type Track } from "@/lib/careersCopy";

const accent = "#34d399";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }): Promise<Metadata> {
  const c = CAREERS_COPY[resolveLang((await searchParams).lang)];
  return { title: c.metaTitle, description: c.metaDesc };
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
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(56px,8vw,96px) clamp(20px,4vw,48px) clamp(64px,8vw,96px)" }}>
      <section style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: accent, letterSpacing: ".06em", marginBottom: 16 }}>{c.eyebrow}</div>
        <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 700, letterSpacing: "-.03em", lineHeight: 1.08, margin: "0 0 18px" }}>{c.title}</h1>
        <p style={{ color: "#a1a1aa", fontSize: "clamp(15px,1.6vw,18px)", lineHeight: 1.6, maxWidth: 680, margin: 0 }}>{c.sub}</p>
      </section>
      <CareersForm lang={lang} tracks={tracks} />
    </main>
  );
}
