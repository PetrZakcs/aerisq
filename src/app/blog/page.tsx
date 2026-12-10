import type { Metadata } from "next";
import Link from "next/link";
import { loadArticles } from "@/lib/webContent";
import { LightPage } from "@/components/light/LightChrome";

const accent = "#047857";

// Articles are edited in the admin (Web a kariéra → Články).
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Články: asistivní AI v provozu firmy | AerisQ",
  description: "Praktické články o asistivní AI v hotelech, developmentu a e-commerce: co automatizovat jako první, co nechat lidem a jak výsledek změřit.",
  alternates: { canonical: "https://aerisq.cz/blog" },
};

export default async function BlogIndex() {
  const articles = await loadArticles();
  return (
    <LightPage lang={"cs"}>
    <main style={{ minHeight: "100vh" }}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "clamp(110px, 12vw, 140px) clamp(20px, 4vw, 40px) 80px" }}>
        <div className="pl-pill">
          <span className="pl-pill-dot" aria-hidden="true" />
          Články
        </div>
        <h1 className="pl-h2" style={{ marginBottom: 12 }}>Asistivní AI v provozu firmy, prakticky</h1>
        <p className="pl-sub" style={{ marginBottom: 36 }}>
          Co se vyplatí automatizovat jako první, co nechat lidem a jak poznat, že to funguje.
        </p>
        <div style={{ display: "grid", gap: 16 }}>
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="blog-card">
              <span className="blog-meta">
                {a.sector} · {a.readMinutes} min čtení
              </span>
              <span className="blog-title">{a.title}</span>
              <span className="blog-desc">{a.description}</span>
              <span style={{ color: accent, fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 700 }}>Číst článek →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
    </LightPage>
  );
}
