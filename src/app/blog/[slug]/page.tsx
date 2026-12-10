import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadArticle, loadArticles } from "@/lib/webContent";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { LightPage } from "@/components/light/LightChrome";

const accent = "#047857";

// Articles are edited in the admin; new slugs are rendered on first visit, then cached.
export const revalidate = 60;

export async function generateStaticParams() {
  return (await loadArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await loadArticle((await params).slug);
  if (!article) return {};
  const url = `https://aerisq.cz/blog/${article.slug}`;
  return {
    title: `${article.title} | AerisQ`,
    description: article.description,
    alternates: { canonical: url },
    openGraph: { title: article.title, description: article.description, url, type: "article", siteName: "AerisQ" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await loadArticle((await params).slug);
  if (!article) notFound();
  const url = `https://aerisq.cz/blog/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    datePublished: article.published,
    inLanguage: "cs",
    author: { "@type": "Organization", name: "AerisQ", url: "https://aerisq.cz" },
    publisher: { "@type": "Organization", name: "AerisQ", logo: { "@type": "ImageObject", url: "https://aerisq.cz/logo.png" } },
  };

  return (
    <LightPage lang={"cs"}>
    <main style={{ minHeight: "100vh" }}>
      <JsonLd
        data={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: "AerisQ", url: "https://aerisq.cz" },
            { name: "Články", url: "https://aerisq.cz/blog" },
            { name: article.title, url },
          ]),
        ]}
      />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(110px, 12vw, 140px) clamp(20px, 4vw, 40px) 80px" }}>
        <Link href="/blog" style={{ color: accent, fontFamily: "'Geist Mono', monospace", fontSize: 12, textDecoration: "none" }}>
          ← Všechny články
        </Link>
        <div className="blog-meta" style={{ margin: "22px 0 10px" }}>
          {article.sector} · {article.readMinutes} min čtení
        </div>
        <h1 className="pl-h2" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginBottom: 18 }}>
          {article.title}
        </h1>
        <p className="blog-lead">{article.description}</p>
        <div className="blog-body">
          {article.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i}>{b.text}</h2>
            ) : b.type === "p" ? (
              <p key={i}>{b.text}</p>
            ) : (
              <ul key={i}>
                {(b.items || []).map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ),
          )}
        </div>
        <aside className="blog-cta">
          <strong>Chcete to vidět na vašem provozu?</strong>
          <span>Na 20minutové konzultaci vybereme jeden proces a na rovinu řekneme, jestli se vyplatí.</span>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/pilot#audit" className="pl-cta-btn" style={{ padding: "14px 24px", fontSize: 15 }}>
              Domluvit 20 minut →
            </Link>
            <Link href={article.related.href} style={{ color: accent, fontFamily: "'Geist Mono', monospace", fontSize: 12.5, alignSelf: "center" }}>
              {article.related.label} →
            </Link>
          </div>
        </aside>
      </article>
    </main>
    </LightPage>
  );
}
