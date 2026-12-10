"use client";

import { useState } from "react";
import { insertOne, logAudit, remove, update } from "@/lib/admin/api";
import { dateCz, todayIso, type ArticleRow, type JobRole } from "@/lib/admin/data";
import { articles as STATIC_ARTICLES, type ArticleBlock } from "@/lib/articles";
import { DEFAULT_TRACKS } from "@/lib/webContent";
import { quizFor, type QuizQuestion } from "@/lib/careersQuiz";
import { useAdmin, useRun } from "./AdminApp";

const LIVE_NOTE = "Na webu se změna projeví do minuty.";

// ── Job positions (/careers) ────────────────────────────────────────────────

const sortRoles = (rows: JobRole[]) =>
  [...rows].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999) || (a.created_at || "").localeCompare(b.created_at || ""));

const EMPTY_ROLE = { title: "", stack: "", description: "", title_en: "", stack_en: "" };

export function JobRolesEditor() {
  const { db, patchDb, role } = useAdmin();
  const { run, busy } = useRun();
  const [editId, setEditId] = useState<string | null>(null);
  const [f, setF] = useState(EMPTY_ROLE);
  const [quizId, setQuizId] = useState<string | null>(null);
  const canEdit = role === "super_admin" || role === "admin" || role === "editor";
  const roles = sortRoles(db.jobRoles);
  const setRow = (id: string, patch: Partial<JobRole>) => patchDb("jobRoles", (r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  function startEdit(j: JobRole) {
    setEditId(j.id);
    setF({ title: j.title || "", stack: j.stack || "", description: j.description || "", title_en: j.title_en || "", stack_en: j.stack_en || "" });
  }

  async function save() {
    const row = {
      title: f.title.trim(),
      stack: f.stack.trim() || null,
      description: f.description.trim() || null,
      title_en: f.title_en.trim() || null,
      stack_en: f.stack_en.trim() || null,
    };
    const ok = await run(`Pozice uložena. ${LIVE_NOTE}`, async () => {
      if (editId) {
        await update("job_roles", editId, row);
        setRow(editId, row);
      } else {
        const created = await insertOne<JobRole>("job_roles", { ...row, active: true, sort_order: roles.length });
        patchDb("jobRoles", (r) => [...r, created]);
      }
      logAudit(editId ? "update_job_role" : "create_job_role", "job_roles", editId, { title: row.title });
    });
    if (ok) { setEditId(null); setF(EMPTY_ROLE); }
  }

  async function move(j: JobRole, dir: -1 | 1) {
    const i = roles.findIndex((x) => x.id === j.id);
    const other = roles[i + dir];
    if (!other) return;
    await run("", async () => {
      await update("job_roles", j.id, { sort_order: i + dir });
      await update("job_roles", other.id, { sort_order: i });
      setRow(j.id, { sort_order: i + dir });
      setRow(other.id, { sort_order: i });
    });
  }

  async function importDefaults() {
    await run(`Pozice z webu načteny, teď je můžete upravovat. ${LIVE_NOTE}`, async () => {
      const created: JobRole[] = [];
      for (const [i, t] of DEFAULT_TRACKS.cs.entries()) {
        const en = DEFAULT_TRACKS.en[i];
        created.push(await insertOne<JobRole>("job_roles", { title: t.title, stack: t.stack, title_en: en?.title || null, stack_en: en?.stack || null, active: true, sort_order: i }));
      }
      patchDb("jobRoles", (r) => [...r, ...created]);
    });
  }

  return (
    <>
      {roles.length === 0 && (
        <div className="ax-banner">
          Na webu teď visí pozice zapsané v kódu ({DEFAULT_TRACKS.cs.map((t) => t.title).join(", ")}).
          Načtěte je sem a pak je můžete upravit, skrýt nebo smazat.
          {canEdit && <button type="button" className="ax-btn ax-btn-dark ax-btn-sm" disabled={busy} onClick={() => void importDefaults()}>Načíst pozice z webu</button>}
        </div>
      )}

      {canEdit && (
        <section className="ax-panel">
          <div className="ax-section-head">
            <h2>{editId ? "Upravit pozici" : "Nová pozice"}</h2>
            {editId && <button type="button" className="ax-link-btn" onClick={() => { setEditId(null); setF(EMPTY_ROLE); }}>Zrušit úpravy</button>}
          </div>
          <div className="ax-grid-form">
            <label className="ax-field">Název pozice<input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="např. Full-Stack inženýr" /></label>
            <label className="ax-field">Zaměření / technologie<input value={f.stack} onChange={(e) => setF({ ...f, stack: e.target.value })} placeholder="TypeScript · Next.js · Supabase" /></label>
            <label className="ax-field">Název anglicky (nepovinné)<input value={f.title_en} onChange={(e) => setF({ ...f, title_en: e.target.value })} /></label>
            <label className="ax-field">Zaměření anglicky (nepovinné)<input value={f.stack_en} onChange={(e) => setF({ ...f, stack_en: e.target.value })} /></label>
            <label className="ax-field ax-span">Interní poznámka / popis (na webu se ukáže jen když chybí zaměření)<textarea rows={2} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></label>
          </div>
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !f.title.trim()} onClick={() => void save()}>{editId ? "Uložit změny" : "Přidat na web"}</button>
        </section>
      )}

      <section className="ax-panel">
        <div className="ax-section-head">
          <h2>Pozice na /careers ({roles.filter((r) => r.active !== false).length} viditelných)</h2>
          <a className="ax-btn ax-btn-sm" href="/careers" target="_blank" rel="noopener noreferrer">Zobrazit stránku ↗</a>
        </div>
        <div className="ax-stack">
          {roles.map((j, i) => (
            <div key={j.id} className="ax-line">
              <span>
                <b>{j.title}</b> <small className="ax-muted">{j.stack || ""}</small>
                {j.title_en && <span className="ax-sub">EN: {j.title_en}{j.stack_en ? ` · ${j.stack_en}` : ""}</span>}
              </span>
              <span className="ax-row ax-wrap">
                <i className={`ax-pill ${j.active === false ? "" : "ax-st-won-soft"}`}>{j.active === false ? "Skrytá" : "Na webu"}</i>
                {canEdit && (
                  <>
                    <button type="button" className="ax-btn ax-btn-sm" disabled={busy || i === 0} aria-label="Posunout výš" onClick={() => void move(j, -1)}>↑</button>
                    <button type="button" className="ax-btn ax-btn-sm" disabled={busy || i === roles.length - 1} aria-label="Posunout níž" onClick={() => void move(j, 1)}>↓</button>
                    <button type="button" className="ax-btn ax-btn-sm" onClick={() => startEdit(j)}>Upravit</button>
                    <button type="button" className="ax-btn ax-btn-sm" onClick={() => setQuizId(quizId === j.id ? null : j.id)}>Otázky testu{j.questions?.length ? " (vlastní)" : ""}</button>
                    <button type="button" className="ax-btn ax-btn-sm" disabled={busy} onClick={() => void run(j.active === false ? `Pozice je zpět na webu. ${LIVE_NOTE}` : `Pozice skryta. ${LIVE_NOTE}`, async () => {
                      const active = j.active === false;
                      await update("job_roles", j.id, { active });
                      setRow(j.id, { active });
                    })}>{j.active === false ? "Zobrazit" : "Skrýt"}</button>
                    <button type="button" className="ax-x" aria-label={`Smazat ${j.title}`} onClick={() => {
                      const last = roles.length === 1;
                      if (!confirm(`Smazat pozici „${j.title}“? Nejde to vrátit.${last ? "\n\nJe to poslední pozice: když tabulka zůstane prázdná, web ukáže původní pozice z kódu. Chcete-li nemít žádnou, použijte raději Skrýt." : ""}`)) return;
                      void run(`Pozice smazána. ${LIVE_NOTE}`, async () => {
                        await remove("job_roles", j.id);
                        patchDb("jobRoles", (r) => r.filter((x) => x.id !== j.id));
                        logAudit("delete_job_role", "job_roles", j.id, { title: j.title });
                      });
                    }}>×</button>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>
      {quizId && (() => {
        const j = roles.find((r) => r.id === quizId);
        return j ? <QuizEditor key={j.id} role={j} canEdit={canEdit} onClose={() => setQuizId(null)} onSaved={(questions) => setRow(j.id, { questions })} /> : null;
      })()}
    </>
  );
}

// ── Articles (/blog) ────────────────────────────────────────────────────────

/** Plain-text format for the body: "## Nadpis", "- odrážka", paragraphs separated by an empty line. */
export function blocksToText(body: unknown): string {
  if (!Array.isArray(body)) return "";
  return (body as ArticleBlock[])
    .map((b) => (b.type === "h2" ? `## ${b.text}` : b.type === "ul" ? (b.items || []).map((i) => `- ${i}`).join("\n") : b.text))
    .join("\n\n");
}

export function textToBlocks(text: string): ArticleBlock[] {
  const blocks: ArticleBlock[] = [];
  for (const chunk of text.replace(/\r/g, "").split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    // A heading may be followed directly by a paragraph without an empty line.
    if (lines[0].startsWith("## ")) {
      blocks.push({ type: "h2", text: lines[0].slice(3).trim() });
      lines.shift();
      if (!lines.length) continue;
    }
    if (lines.every((l) => /^[-•*] /.test(l))) blocks.push({ type: "ul", items: lines.map((l) => l.replace(/^[-•*] /, "").trim()) });
    else blocks.push({ type: "p", text: lines.join(" ") });
  }
  return blocks;
}

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const readMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));

const RELATED: Record<string, string> = {
  "/case-studies/resort": "Případová studie: Resort",
  "/case-studies/developer": "Případová studie: Developer",
  "/case-studies": "Případové studie",
  "/pilot": "14denní pilot",
  "/obory": "Ukázky podle oboru",
};

interface Draft { id: string | null; title: string; slug: string; slugTouched: boolean; description: string; sector: string; published: string; related_href: string; related_label: string; text: string; status: string }
const NEW_DRAFT = (): Draft => ({ id: null, title: "", slug: "", slugTouched: false, description: "", sector: "", published: todayIso(), related_href: "/pilot", related_label: RELATED["/pilot"], text: "", status: "draft" });

export function ArticlesEditor() {
  const { db, patchDb, role } = useAdmin();
  const { run, busy } = useRun();
  const [d, setD] = useState<Draft | null>(null);
  const canEdit = role === "super_admin" || role === "admin" || role === "editor";
  const list = db.articles;

  function open(a: ArticleRow) {
    setD({
      id: a.id, title: a.title, slug: a.slug, slugTouched: true, description: a.description || "", sector: a.sector || "",
      published: a.published || todayIso(), related_href: a.related_href || "/pilot", related_label: a.related_label || "",
      text: blocksToText(a.body), status: a.status || "draft",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(status: string) {
    if (!d) return;
    const row = {
      slug: slugify(d.slug || d.title),
      title: d.title.trim(),
      description: d.description.trim() || null,
      sector: d.sector.trim() || null,
      published: d.published || todayIso(),
      read_minutes: readMinutes(d.text),
      related_label: d.related_label.trim() || RELATED[d.related_href] || null,
      related_href: d.related_href.trim() || null,
      body: textToBlocks(d.text),
      status,
      updated_at: new Date().toISOString(),
    };
    await run(status === "published" ? `Článek je na webu. ${LIVE_NOTE}` : "Uloženo jako koncept (na webu není).", async () => {
      if (d.id) {
        await update("articles", d.id, row);
        patchDb("articles", (r) => r.map((x) => (x.id === d.id ? { ...x, ...row } : x)));
      } else {
        const created = await insertOne<ArticleRow>("articles", row);
        patchDb("articles", (r) => [created, ...r]);
        setD({ ...d, id: created.id });
      }
      setD((x) => (x ? { ...x, status, slug: row.slug, slugTouched: true } : x));
      logAudit(d.id ? "update_article" : "create_article", "articles", d.id, { slug: row.slug, status });
    });
  }

  async function importStatic() {
    await run(`Články z webu načteny (${STATIC_ARTICLES.length}). Teď je můžete upravovat.`, async () => {
      const created: ArticleRow[] = [];
      for (const a of STATIC_ARTICLES) {
        created.push(await insertOne<ArticleRow>("articles", {
          slug: a.slug, title: a.title, description: a.description, sector: a.sector, published: a.published,
          read_minutes: a.readMinutes, related_label: a.related.label, related_href: a.related.href, body: a.body, status: "published",
        }));
      }
      patchDb("articles", (r) => [...created, ...r]);
    });
  }

  if (d) {
    const blocks = textToBlocks(d.text);
    return (
      <section className="ax-panel">
        <div className="ax-section-head">
          <h2>{d.id ? "Upravit článek" : "Nový článek"} <small>{d.status === "published" ? "na webu" : "koncept"}</small></h2>
          <button type="button" className="ax-link-btn" onClick={() => setD(null)}>← Zpět na seznam</button>
        </div>
        <div className="ax-grid-form">
          <label className="ax-field ax-span">Titulek<input value={d.title} onChange={(e) => setD({ ...d, title: e.target.value, slug: d.slugTouched ? d.slug : slugify(e.target.value) })} /></label>
          <label className="ax-field">Adresa (aerisq.cz/blog/…)<input value={d.slug} onChange={(e) => setD({ ...d, slug: e.target.value, slugTouched: true })} /></label>
          <label className="ax-field">Obor / rubrika<input value={d.sector} onChange={(e) => setD({ ...d, sector: e.target.value })} placeholder="např. Hotelnictví & Gastro" /></label>
          <label className="ax-field">Datum vydání<input type="date" value={d.published} onChange={(e) => setD({ ...d, published: e.target.value })} /></label>
          <label className="ax-field">Odkaz pod článkem
            <select value={RELATED[d.related_href] ? d.related_href : ""} onChange={(e) => setD({ ...d, related_href: e.target.value || d.related_href, related_label: RELATED[e.target.value] || d.related_label })}>
              {Object.entries(RELATED).map(([h, l]) => <option key={h} value={h}>{l}</option>)}
              <option value="">Vlastní…</option>
            </select>
          </label>
          {!RELATED[d.related_href] && (
            <>
              <label className="ax-field">Text odkazu<input value={d.related_label} onChange={(e) => setD({ ...d, related_label: e.target.value })} /></label>
              <label className="ax-field">Kam vede (např. /pilot)<input value={d.related_href} onChange={(e) => setD({ ...d, related_href: e.target.value })} /></label>
            </>
          )}
          <label className="ax-field ax-span">Perex (1–2 věty, ukáže se v seznamu i Googlu)<textarea rows={2} value={d.description} onChange={(e) => setD({ ...d, description: e.target.value })} /></label>
          <label className="ax-field ax-span">
            Text článku
            <span className="ax-small ax-muted">Odstavce oddělte prázdným řádkem. „## “ na začátku řádku = mezititulek, „- “ = odrážka.</span>
            <textarea rows={18} value={d.text} onChange={(e) => setD({ ...d, text: e.target.value })} />
          </label>
        </div>
        {canEdit && (
          <div className="ax-row ax-wrap">
            <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !d.title.trim() || !blocks.length} onClick={() => void save("published")}>{d.status === "published" ? "Uložit na web" : "Zveřejnit"}</button>
            <button type="button" className="ax-btn" disabled={busy || !d.title.trim()} onClick={() => void save("draft")}>{d.status === "published" ? "Stáhnout z webu" : "Uložit koncept"}</button>
            {d.id && d.status === "published" && <a className="ax-btn" href={`/blog/${d.slug}`} target="_blank" rel="noopener noreferrer">Zobrazit na webu ↗</a>}
          </div>
        )}
        <h3 className="ax-sub">Náhled ({readMinutes(d.text)} min čtení)</h3>
        <div className="ax-preview">
          <h1>{d.title || "Titulek"}</h1>
          {d.description && <p className="ax-preview-lead">{d.description}</p>}
          {blocks.map((b, i) => b.type === "h2" ? <h2 key={i}>{b.text}</h2> : b.type === "p" ? <p key={i}>{b.text}</p> : <ul key={i}>{b.items.map((it, j) => <li key={j}>{it}</li>)}</ul>)}
        </div>
      </section>
    );
  }

  return (
    <>
      {list.length === 0 && (
        <div className="ax-banner">
          Na webu teď běží články zapsané v kódu ({STATIC_ARTICLES.length}). Načtěte je sem a pak je můžete upravit, stáhnout nebo smazat.
          {canEdit && <button type="button" className="ax-btn ax-btn-dark ax-btn-sm" disabled={busy} onClick={() => void importStatic()}>Načíst články z webu</button>}
        </div>
      )}
      <section className="ax-panel">
        <div className="ax-section-head">
          <h2>Články na /blog ({list.filter((a) => a.status === "published").length} na webu)</h2>
          <span className="ax-row">
            <a className="ax-btn ax-btn-sm" href="/blog" target="_blank" rel="noopener noreferrer">Zobrazit blog ↗</a>
            {canEdit && <button type="button" className="ax-btn ax-btn-dark ax-btn-sm" onClick={() => setD(NEW_DRAFT())}>+ Nový článek</button>}
          </span>
        </div>
        <div className="ax-stack">
          {list.map((a) => (
            <div key={a.id} className="ax-line">
              <span>
                <b>{a.title}</b> <small className="ax-muted">{a.sector || ""} · {dateCz(a.published)} · /blog/{a.slug}</small>
              </span>
              <span className="ax-row ax-wrap">
                <i className={`ax-pill ${a.status === "published" ? "ax-st-won-soft" : ""}`}>{a.status === "published" ? "Na webu" : "Koncept"}</i>
                <button type="button" className="ax-btn ax-btn-sm" onClick={() => open(a)}>{canEdit ? "Upravit" : "Otevřít"}</button>
                {canEdit && (
                  <button type="button" className="ax-x" aria-label={`Smazat ${a.title}`} onClick={() => {
                    if (!confirm(`Smazat článek „${a.title}“? Nejde to vrátit a adresa /blog/${a.slug} přestane fungovat.\n\nChcete-li ho jen schovat, otevřete ho a dejte „Stáhnout z webu“.`)) return;
                    void run(`Článek smazán. ${LIVE_NOTE}`, async () => {
                      await remove("articles", a.id);
                      patchDb("articles", (r) => r.filter((x) => x.id !== a.id));
                      logAudit("delete_article", "articles", a.id, { slug: a.slug });
                    });
                  }}>×</button>
                )}
              </span>
            </div>
          ))}
        </div>
        <p className="ax-small ax-muted">Když v tabulce nezůstane žádný zveřejněný článek, web ukáže původní články z kódu.</p>
      </section>
    </>
  );
}


// ── Screening test per position ─────────────────────────────────────────────

type QRow = { cs: string; en: string; kind: "text" | "choice"; options: string };

const toRows = (qs: QuizQuestion[]): QRow[] =>
  qs.map((q) => ({
    cs: q.cs,
    en: q.en || "",
    kind: q.kind,
    options: (q.options || []).map((o) => `${o.ko ? "!" : ""}${o.cs}${o.en ? ` | ${o.en}` : ""}`).join("; "),
  }));

const fromRows = (rows: QRow[]): QuizQuestion[] =>
  rows
    .filter((r) => r.cs.trim())
    .map((r) => ({
      cs: r.cs.trim(),
      en: r.en.trim() || undefined,
      kind: r.kind,
      options:
        r.kind === "choice"
          ? r.options.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
              const ko = x.startsWith("!");
              const [cs, en] = x.replace(/^!/, "").split("|").map((y) => y.trim());
              return { cs, en: en || undefined, ko: ko || undefined };
            })
          : undefined,
    }));

/** Edits the 10 questions a candidate answers for one position. Saved to job_roles.questions. */
function QuizEditor({ role: j, canEdit, onClose, onSaved }: { role: JobRole; canEdit: boolean; onClose: () => void; onSaved: (q: QuizQuestion[] | null) => void }) {
  const { run, busy } = useRun();
  const current = quizFor(j.title, j.questions);
  const [rows, setRows] = useState<QRow[]>(() => toRows(current.questions));
  const set = (i: number, patch: Partial<QRow>) => setRows((r) => r.map((x, k) => (k === i ? { ...x, ...patch } : x)));

  async function save(questions: QuizQuestion[] | null) {
    await run(questions ? `Otázky uloženy. ${LIVE_NOTE}` : `Vráceny výchozí otázky. ${LIVE_NOTE}`, async () => {
      await update("job_roles", j.id, { questions });
      onSaved(questions);
      logAudit("update_job_quiz", "job_roles", j.id, { title: j.title, count: questions?.length ?? 0 });
    });
  }

  return (
    <section className="ax-panel">
      <div className="ax-section-head">
        <div>
          <h2>Otázky testu: {j.title}</h2>
          <p className="ax-small ax-muted">
            {current.key === "custom" ? "Vlastní otázky." : "Výchozí otázky podle typu pozice."} Uchazeč je vyplní před kontaktem a CV.
            U výběrové otázky napište možnosti oddělené středníkem. Vyřazující odpověď označte vykřičníkem (např. „!Méně než 10“),
            anglickou verzi přidejte za svislítko („Plný úvazek | Full time“).
          </p>
        </div>
        <button type="button" className="ax-link-btn" onClick={onClose}>Zavřít</button>
      </div>
      <ol className="ax-stack" style={{ paddingLeft: 18 }}>
        {rows.map((r, i) => (
          <li key={i}>
            <div className="ax-grid-form">
              <label className="ax-field ax-span">Otázka<textarea rows={2} value={r.cs} disabled={!canEdit} onChange={(e) => set(i, { cs: e.target.value })} /></label>
              <label className="ax-field">Anglicky (nepovinné)<input value={r.en} disabled={!canEdit} onChange={(e) => set(i, { en: e.target.value })} /></label>
              <label className="ax-field">Typ
                <select value={r.kind} disabled={!canEdit} onChange={(e) => set(i, { kind: e.target.value as QRow["kind"] })}>
                  <option value="text">Vlastní odpověď</option>
                  <option value="choice">Výběr z možností</option>
                </select>
              </label>
              {r.kind === "choice" && (
                <label className="ax-field ax-span">Možnosti<input value={r.options} disabled={!canEdit} onChange={(e) => set(i, { options: e.target.value })} placeholder="Méně než 10 | Under 10; !Žádný | None" /></label>
              )}
            </div>
            {canEdit && <button type="button" className="ax-link-btn ax-danger" onClick={() => setRows((x) => x.filter((_, k) => k !== i))}>Odebrat otázku</button>}
          </li>
        ))}
      </ol>
      {canEdit && (
        <div className="ax-row ax-wrap">
          <button type="button" className="ax-btn ax-btn-sm" disabled={rows.length >= 15} onClick={() => setRows((x) => [...x, { cs: "", en: "", kind: "text", options: "" }])}>Přidat otázku</button>
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy || fromRows(rows).length === 0} onClick={() => void save(fromRows(rows))}>Uložit otázky ({fromRows(rows).length})</button>
          {j.questions?.length ? <button type="button" className="ax-btn ax-btn-sm" disabled={busy} onClick={() => void save(null)}>Vrátit výchozí</button> : null}
        </div>
      )}
    </section>
  );
}
