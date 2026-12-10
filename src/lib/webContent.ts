// Web content managed in the admin (job positions on /careers, articles on /blog).
// Read on the server with the public anon key (RLS lets anyone read only published rows).
// When the database is unreachable or still empty, the site falls back to the content in the code,
// so nothing disappears before the admin import runs.

import { articles as STATIC_ARTICLES, type Article, type ArticleBlock } from "./articles";
import type { Track } from "./careersCopy";
import { quizFor } from "./careersQuiz";
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from "./publicSupabase";

/** How long a page may show old content after an edit in the admin (seconds). */
export const CONTENT_REVALIDATE = 60;

async function read<T>(path: string): Promise<T[] | null> {
  try {
    const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/${path}`, {
      headers: { apikey: PUBLIC_SUPABASE_ANON_KEY },
      next: { revalidate: CONTENT_REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

// ── Job positions ───────────────────────────────────────────────────────────

const RAW_TRACKS: Record<"cs" | "en", { title: string; stack: string }[]> = {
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

const withQuiz = (title: string, titleCs: string, stack: string, custom?: unknown, id?: string): Track => {
  const q = quizFor(titleCs, custom);
  return { id, title, titleCs, stack, quizKey: q.key, questions: q.questions };
};

export const DEFAULT_TRACKS: Record<"cs" | "en", Track[]> = {
  cs: RAW_TRACKS.cs.map((t) => withQuiz(t.title, t.title, t.stack)),
  en: RAW_TRACKS.en.map((t, i) => withQuiz(t.title, RAW_TRACKS.cs[i].title, t.stack)),
};

interface JobRow { id?: string; title?: string | null; stack?: string | null; description?: string | null; title_en?: string | null; stack_en?: string | null; active?: boolean | null; questions?: unknown }

export async function loadTracks(lang: "cs" | "en"): Promise<Track[]> {
  const rows = await read<JobRow>("job_roles?select=*&order=sort_order.asc.nullslast,created_at.asc");
  // sort_order may not exist yet (before the SQL): retry with the old ordering.
  const list = rows ?? (await read<JobRow>("job_roles?select=*&order=created_at.asc"));
  if (!list || list.length === 0) return DEFAULT_TRACKS[lang];
  return list
    .filter((r) => r.title && r.active !== false)
    .map((r) =>
      withQuiz(
        (lang === "en" && r.title_en) || (r.title as string),
        r.title as string,
        (lang === "en" && r.stack_en) || r.stack || r.description || "",
        r.questions,
        r.id,
      ),
    );
}

// ── Articles ────────────────────────────────────────────────────────────────

interface ArticleRow {
  slug: string;
  title: string;
  description: string | null;
  sector: string | null;
  published: string | null;
  read_minutes: number | null;
  related_label: string | null;
  related_href: string | null;
  body: ArticleBlock[] | null;
}

const fromRow = (r: ArticleRow): Article => ({
  slug: r.slug,
  title: r.title,
  description: r.description || "",
  sector: r.sector || "",
  published: r.published || "",
  readMinutes: r.read_minutes || Math.max(1, Math.round(JSON.stringify(r.body || []).length / 1500)),
  related: { label: r.related_label || "Ukázky podle oboru", href: r.related_href || "/obory" },
  body: Array.isArray(r.body) ? r.body : [],
});

/** Published articles, newest first. Falls back to the articles in the code if the table is missing or empty. */
export async function loadArticles(): Promise<Article[]> {
  const rows = await read<ArticleRow>("articles?select=*&status=eq.published&order=published.desc.nullslast");
  if (!rows || rows.length === 0) return STATIC_ARTICLES;
  return rows.map(fromRow);
}

export async function loadArticle(slug: string): Promise<Article | undefined> {
  return (await loadArticles()).find((a) => a.slug === slug);
}
