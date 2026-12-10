"use client";

import { useState } from "react";
import { insertOne, logAudit, notifyClient, remove, serverCall, uploadFile } from "@/lib/admin/api";
import { DOC_CATEGORIES, dateCz, type Doc } from "@/lib/admin/data";
import { isManager } from "@/lib/admin/model";
import { PageHead, useAdmin, useRun } from "./AdminApp";

const DOC_STATUS: Record<string, { label: string; cls: string }> = {
  pending_review: { label: "Čeká na klienta", cls: "ax-st-new" },
  approved: { label: "Schváleno", cls: "ax-st-won" },
  changes_requested: { label: "Klient chce změny", cls: "ax-st-bad" },
};

/** Files in client portals: upload, open (signed URL), see what the client approved. */
export default function DocumentsView() {
  const { db, role, patchDb } = useAdmin();
  const { run, busy } = useRun();
  const [projectId, setProjectId] = useState("");
  const [category, setCategory] = useState("general");
  const [title, setTitle] = useState("");
  const [needsReview, setNeedsReview] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [filter, setFilter] = useState("all");
  const manager = isManager(role);
  const projectLabel = (id: string) => {
    const p = db.projects.find((x) => x.id === id);
    const c = p && db.clients.find((x) => x.id === p.client_id);
    return p ? `${c ? (c.company || c.name) + " · " : ""}${p.name}` : "Neznámý projekt";
  };

  const docs = db.documents.filter((d) => filter === "all" || d.project_id === filter || d.status === filter);

  async function upload() {
    if (!file || !projectId) return;
    const safe = file.name.normalize("NFD").replace(/[^\w.-]+/g, "_");
    const path = `${projectId}/${Date.now()}-${safe}`;
    const ok = await run("Dokument nahrán a klient dostal e-mail", async () => {
      await uploadFile("documents", path, file);
      const row = await insertOne<Doc>("documents", {
        project_id: projectId,
        title: title.trim() || file.name,
        category,
        storage_path: path,
        ...(needsReview ? { status: "pending_review" } : {}),
      });
      patchDb("documents", (rows) => [row, ...rows]);
      notifyClient(projectId, "document");
      logAudit("upload_document", "documents", row.id, { title: row.title });
    });
    if (ok) {
      setFile(null);
      setTitle("");
    }
  }

  async function openDoc(d: Doc) {
    await run("", async () => {
      const r = await serverCall<{ url: string }>(`/api/portal-document-url?documentId=${encodeURIComponent(d.id)}`);
      window.open(r.url, "_blank", "noopener,noreferrer");
    });
  }

  const waiting = db.documents.filter((d) => d.status === "changes_requested").length;

  return (
    <>
      <PageHead title="Dokumenty" sub="Nabídky, smlouvy a podklady, které klient vidí v portálu a může je schválit." />

      {role !== "viewer" && (
        <section className="ax-panel">
          <h2>Nahrát dokument klientovi</h2>
          <div className="ax-grid-form">
            <label className="ax-field">Projekt
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
                <option value="">Vyberte projekt…</option>
                {db.projects.map((p) => <option key={p.id} value={p.id}>{projectLabel(p.id)}</option>)}
              </select>
            </label>
            <label className="ax-field">Typ
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {Object.entries(DOC_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <label className="ax-field">Název (nepovinné)
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="např. Smlouva o pilotu" />
            </label>
            <label className="ax-field">Soubor
              <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            </label>
            <label className="ax-check ax-span"><input type="checkbox" checked={needsReview} onChange={(e) => setNeedsReview(e.target.checked)} /> Klient má dokument schválit</label>
          </div>
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !file || !projectId} onClick={() => void upload()}>
            {busy ? "Nahrávám…" : "Nahrát"}
          </button>
        </section>
      )}

      <div className="ax-filters">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Všechny dokumenty ({db.documents.length})</option>
          <option value="changes_requested">Klient chce změny ({waiting})</option>
          <option value="pending_review">Čeká na klienta</option>
          <option value="approved">Schválené</option>
          {db.projects.map((p) => <option key={p.id} value={p.id}>{projectLabel(p.id)}</option>)}
        </select>
      </div>

      {docs.length === 0 ? (
        <div className="ax-empty">Žádné dokumenty.</div>
      ) : (
        <div className="ax-stack">
          {docs.map((d) => {
            const st = d.status ? DOC_STATUS[d.status] : null;
            return (
              <div key={d.id} className="ax-line">
                <span>
                  <b>{d.title}</b> <small className="ax-muted">{DOC_CATEGORIES[d.category] || d.category} · {projectLabel(d.project_id)} · {dateCz(d.created_at)}</small>
                  {d.client_note && <span className="ax-sub">Klient: „{d.client_note}“</span>}
                </span>
                <span className="ax-row">
                  {st && <i className={`ax-pill ${st.cls}`}>{st.label}</i>}
                  <button type="button" className="ax-btn ax-btn-sm" onClick={() => void openDoc(d)}>Otevřít</button>
                  {manager && (
                    <button type="button" className="ax-x" aria-label="Smazat dokument" onClick={() => {
                      if (!confirm(`Smazat dokument „${d.title}“? Klient ho přestane vidět.`)) return;
                      void run("Dokument smazán", async () => {
                        await remove("documents", d.id);
                        patchDb("documents", (rows) => rows.filter((x) => x.id !== d.id));
                        logAudit("delete_document", "documents", d.id, { title: d.title });
                      });
                    }}>×</button>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
