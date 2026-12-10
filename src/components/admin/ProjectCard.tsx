"use client";

import { useState, type FormEvent } from "react";
import { SUPABASE_URL, insert, insertOne, logAudit, notifyClient, remove, serverCall, update, uploadFile } from "@/lib/admin/api";
import { PHASES, copyText, dateCz, kc, type Invoice, type Message, type Milestone, type Project, type ProjectTeam, type Weekly } from "@/lib/admin/data";
import { isManager } from "@/lib/admin/model";
import { Tabs, useAdmin, useRun } from "./AdminApp";

type Tab = "messages" | "milestones" | "invoices" | "weekly" | "team" | "offer" | "settings";

function mondayOf(d = new Date()) {
  const x = new Date(d);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x.toISOString().slice(0, 10);
}

/** One project with everything the client sees in their portal, editable in place. */
export default function ProjectCard({ project, defaultTab = "messages" }: { project: Project; defaultTab?: Tab }) {
  const { db, role, team, me, patchDb, reload } = useAdmin();
  const { run, busy } = useRun();
  const [tab, setTab] = useState<Tab>(defaultTab);
  const manager = isManager(role);
  const canEdit = role !== "viewer";
  const p = project;

  const msgs = db.messages.filter((m) => m.project_id === p.id);
  const ms = db.milestones.filter((m) => m.project_id === p.id);
  const inv = db.invoices.filter((i) => i.project_id === p.id);
  const weekly = db.weekly.filter((w) => w.project_id === p.id);
  const crew = db.projectTeam.filter((t) => t.project_id === p.id);
  const reports = db.reports.filter((r) => r.project_id === p.id);
  const needsReply = msgs.length > 0 && msgs[msgs.length - 1].sender === "client";
  const paid = inv.filter((i) => i.status === "paid").reduce((s, i) => s + Number(i.amount || 0), 0);
  const invoiced = inv.reduce((s, i) => s + Number(i.amount || 0), 0);
  const costs = db.rewards.filter((r) => r.note && (r.note.toLowerCase().includes(p.name.toLowerCase()) || r.note.includes(p.id))).reduce((s, r) => s + Number(r.amount || 0), 0);
  const engineers = team.filter((t) => ["developer", "product_manager", "admin", "super_admin"].includes(t.role));

  const setProject = (patch: Partial<Project>) => patchDb("projects", (rows) => rows.map((x) => (x.id === p.id ? { ...x, ...patch } : x)));

  return (
    <article className="ax-project">
      <header>
        <div>
          <h2>{p.name}</h2>
          <p>
            {PHASES[p.phase] || `Fáze ${p.phase}`}
            {p.target_date ? ` · termín ${dateCz(p.target_date)}` : ""}
            {p.phase_0_visible ? " · nabídka viditelná klientovi" : ""}
          </p>
        </div>
        <div className="ax-row ax-wrap">
          {needsReply && <i className="ax-pill ax-st-new">Čeká na odpověď</i>}
          {manager && <span className="ax-small ax-muted">Zaplaceno {kc(paid)} z {kc(invoiced)} · náklady {kc(costs)} · marže {paid ? Math.round(((paid - costs) / paid) * 100) : 0} %</span>}
        </div>
      </header>

      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        items={[
          { key: "messages", label: "Zprávy", badge: needsReply ? 1 : undefined },
          { key: "milestones", label: `Milníky (${ms.length})` },
          ...(manager ? [{ key: "invoices" as Tab, label: `Faktury (${inv.length})` }] : []),
          { key: "weekly", label: `Týdenní report (${weekly.length})` },
          { key: "team", label: `Tým v portálu (${crew.length})` },
          ...(manager ? [{ key: "offer" as Tab, label: "Nabídka" }, { key: "settings" as Tab, label: "Nastavení" }] : []),
        ]}
      />

      {tab === "messages" && <Messages projectId={p.id} msgs={msgs} canEdit={canEdit} />}

      {tab === "milestones" && (
        <div className="ax-stack">
          {ms.length === 0 && <p className="ax-muted ax-small">Zatím žádné milníky.</p>}
          {ms.map((m: Milestone) => (
            <div key={m.id} className="ax-line">
              <span><b>{m.title}</b> <small className="ax-muted">{dateCz(m.due_date)}</small></span>
              {manager && (
                <button type="button" className="ax-x" aria-label="Smazat milník" onClick={() => run("Milník smazán", async () => {
                  await remove("milestones", m.id);
                  logAudit("delete_milestone", "milestones", m.id);
                  patchDb("milestones", (r) => r.filter((x) => x.id !== m.id));
                })}>×</button>
              )}
            </div>
          ))}
          {canEdit && (
            <InlineForm
              fields={[{ name: "title", placeholder: "Nový milník, např. Zkušební provoz", required: true }, { name: "due", type: "date" }]}
              submit="Přidat milník"
              busy={busy}
              onSubmit={(v) => run("Milník přidán", async () => {
                const row = await insertOne<Milestone>("milestones", { project_id: p.id, title: v.title, due_date: v.due || null });
                patchDb("milestones", (r) => [...r, row]);
                notifyClient(p.id, "milestone");
                logAudit("add_milestone", "milestones", row.id, { projectId: p.id, title: v.title });
              })}
            />
          )}
        </div>
      )}

      {tab === "invoices" && manager && (
        <div className="ax-stack">
          {inv.length === 0 && <p className="ax-muted ax-small">Zatím žádné faktury.</p>}
          {inv.map((i: Invoice) => {
            const late = i.status !== "paid" && i.due_date && i.due_date < new Date().toISOString().slice(0, 10);
            return (
              <div key={i.id} className="ax-line">
                <span>
                  <b>{kc(Number(i.amount))}</b>{i.currency && i.currency !== "CZK" ? ` ${i.currency}` : ""}{" "}
                  <small className={late ? "ax-late" : "ax-muted"}>splatnost {dateCz(i.due_date)}{late ? " · po splatnosti" : ""}</small>
                </span>
                <span className="ax-row">
                  <button type="button" className={`ax-pill ${i.status === "paid" ? "ax-st-won" : "ax-st-new"}`} onClick={() => run(i.status === "paid" ? "Označeno jako nezaplacené" : "Označeno jako zaplacené", async () => {
                    const status = i.status === "paid" ? "unpaid" : "paid";
                    await update("invoices", i.id, { status });
                    logAudit("set_invoice_status", "invoices", i.id, { status });
                    patchDb("invoices", (r) => r.map((x) => (x.id === i.id ? { ...x, status } : x)));
                  })}>{i.status === "paid" ? "Zaplaceno" : "Nezaplaceno"}</button>
                  <button type="button" className="ax-x" aria-label="Smazat fakturu" onClick={() => {
                    if (!window.confirm("Smazat tuto fakturu?")) return;
                    void run("Faktura smazána", async () => {
                      await remove("invoices", i.id);
                      logAudit("delete_invoice", "invoices", i.id);
                      patchDb("invoices", (r) => r.filter((x) => x.id !== i.id));
                    });
                  }}>×</button>
                </span>
              </div>
            );
          })}
          <InlineForm
            fields={[
              { name: "amount", placeholder: "Částka v Kč", required: true, inputMode: "numeric" },
              { name: "due", type: "date" },
              { name: "status", options: { unpaid: "Nezaplaceno", paid: "Zaplaceno" } },
            ]}
            submit="Přidat fakturu"
            busy={busy}
            onSubmit={(v) => run("Faktura přidána", async () => {
              const row = await insertOne<Invoice>("invoices", { project_id: p.id, amount: Number(v.amount.replace(/[^0-9.]/g, "")), currency: "CZK", status: v.status || "unpaid", due_date: v.due || null });
              patchDb("invoices", (r) => [...r, row]);
              notifyClient(p.id, "invoice");
              logAudit("add_invoice", "invoices", row.id, { projectId: p.id, amount: row.amount });
            })}
          />
          <p className="ax-muted ax-small">Fakturu jako PDF nahrajte v sekci Dokumenty s kategorií Faktura.</p>
        </div>
      )}

      {tab === "weekly" && (
        <div className="ax-stack">
          {weekly.map((w: Weekly) => (
            <div key={w.id} className="ax-weekly">
              <div className="ax-line">
                <h3>Týden od {dateCz(w.week_start)}</h3>
                {manager && (
                  <button type="button" className="ax-x" aria-label="Smazat report" onClick={() => run("Report smazán", async () => {
                    await remove("weekly_updates", w.id);
                    logAudit("delete_weekly_update", "weekly_updates", w.id);
                    patchDb("weekly", (r) => r.filter((x) => x.id !== w.id));
                  })}>×</button>
                )}
              </div>
              {w.summary && <p>{w.summary}</p>}
              {w.client_todo && <p><b>Od klienta potřebujeme:</b> {w.client_todo}</p>}
              {w.internal_todo && <p className="ax-muted"><b>Interně:</b> {w.internal_todo}</p>}
              {w.loom_video_url && /^https?:\/\//i.test(w.loom_video_url) && <p><a href={w.loom_video_url} target="_blank" rel="noopener noreferrer">Video ↗</a></p>}
            </div>
          ))}
          {canEdit && (
            <InlineForm
              stacked
              fields={[
                { name: "week", type: "date", label: "Týden od", initial: mondayOf() },
                { name: "summary", label: "Co se udělalo (uvidí klient)", textarea: true, required: true },
                { name: "client", label: "Co potřebujeme od klienta", textarea: true },
                { name: "internal", label: "Interní poznámka (klient neuvidí)", textarea: true },
                { name: "loom", label: "Odkaz na Loom video (nepovinné)" },
              ]}
              submit="Uložit týdenní report"
              busy={busy}
              onSubmit={(v) => run("Report uložen a klient dostal e-mail", async () => {
                const row = await insertOne<Weekly>("weekly_updates", {
                  project_id: p.id, week_start: v.week || mondayOf(), summary: v.summary, client_todo: v.client || null, internal_todo: v.internal || null,
                  loom_video_url: v.loom ? v.loom.replace("loom.com/share/", "loom.com/embed/") : null, created_by: me?.id || null,
                });
                patchDb("weekly", (r) => [row, ...r]);
                notifyClient(p.id, "weekly_update");
                logAudit("add_weekly_update", "weekly_updates", row.id, { projectId: p.id });
              })}
            />
          )}
          {manager && (
            <div className="ax-sub">
              <h3>Reporty pro klienta (samostatná stránka)</h3>
              {reports.map((r) => (
                <div key={r.id} className="ax-line">
                  <span>{r.title} <small className="ax-muted">{dateCz(r.created_at)}</small></span>
                  <button type="button" className="ax-x" aria-label="Smazat report" onClick={() => run("Report smazán", async () => {
                    await remove("project_reports", r.id);
                    patchDb("reports", (x) => x.filter((y) => y.id !== r.id));
                  })}>×</button>
                </div>
              ))}
              <InlineForm
                fields={[{ name: "title", placeholder: "Název reportu, např. Výsledky za listopad", required: true }]}
                submit="Vytvořit report"
                busy={busy}
                onSubmit={(v) => run("Report vytvořen", async () => {
                  const data = await serverCall<{ url?: string }>("/api/portal-document-url?kind=create-report", { projectId: p.id, title: v.title });
                  await reload();
                  if (data.url) window.open(data.url, "_blank", "noopener");
                })}
              />
            </div>
          )}
        </div>
      )}

      {tab === "team" && <Crew projectId={p.id} crew={crew} canEdit={manager} />}

      {tab === "offer" && manager && (
        <form
          className="ax-stack"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const visible = f.get("visible") === "on";
            const summary = String(f.get("summary") || "");
            void run("Nabídka uložena", async () => {
              await update("projects", p.id, { phase_0_visible: visible, offer_summary: summary || null });
              setProject({ phase_0_visible: visible, offer_summary: summary || null });
            });
          }}
        >
          <label className="ax-check"><input type="checkbox" name="visible" defaultChecked={!!p.phase_0_visible} /> Klient vidí nabídku v portálu a může ji schválit</label>
          <label className="ax-field">Shrnutí nabídky<textarea name="summary" rows={6} defaultValue={p.offer_summary || ""} placeholder="Co dodáme, za kolik, v jakém termínu…" /></label>
          <div className="ax-row">
            <button className="ax-btn ax-btn-dark" disabled={busy}>Uložit nabídku</button>
            <button type="button" className="ax-btn" onClick={async () => { await copyText(`https://www.aerisq.cz/offer?id=${p.id}`); }}>Kopírovat odkaz na nabídku</button>
          </div>
        </form>
      )}

      {tab === "settings" && manager && (
        <form
          className="ax-grid-form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const patch = {
              name: String(f.get("name") || p.name),
              phase: Number(f.get("phase")),
              target_date: String(f.get("target") || "") || null,
              trello_board_id: String(f.get("trello") || "").trim() || null,
              ...("engineer_id" in p ? { engineer_id: String(f.get("engineer") || "") || null } : {}),
            };
            void run("Projekt uložen", async () => {
              await update("projects", p.id, patch);
              logAudit("edit_project", "projects", p.id, patch);
              setProject(patch);
            });
          }}
        >
          <label className="ax-field">Název<input name="name" defaultValue={p.name} /></label>
          <label className="ax-field">Fáze<select name="phase" defaultValue={p.phase}>{PHASES.map((l, i) => <option key={i} value={i}>{i}: {l}</option>)}</select></label>
          <label className="ax-field">Termín<input type="date" name="target" defaultValue={p.target_date || ""} /></label>
          <label className="ax-field">Trello board ID (živý postup v portálu)<input name="trello" defaultValue={p.trello_board_id || ""} /></label>
          {"engineer_id" in p ? (
            <label className="ax-field">Inženýr<select name="engineer" defaultValue={p.engineer_id || ""}><option value="">Nepřiřazen</option>{engineers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}</select></label>
          ) : (
            <p className="ax-muted ax-small">Přiřazení inženýra se zapne po spuštění SQL ze SETUP.md.</p>
          )}
          <div className="ax-row ax-span">
            <button className="ax-btn ax-btn-dark" disabled={busy}>Uložit</button>
            <button type="button" className="ax-link-btn ax-danger" onClick={() => {
              if (!window.confirm(`Smazat projekt „${p.name}“ včetně milníků, faktur a zpráv? Nejde to vrátit.`)) return;
              void run("Projekt smazán", async () => {
                await remove("projects", p.id);
                logAudit("delete_project", "projects", p.id);
                patchDb("projects", (r) => r.filter((x) => x.id !== p.id));
              });
            }}>Smazat projekt</button>
          </div>
        </form>
      )}
    </article>
  );
}

function Messages({ projectId, msgs, canEdit }: { projectId: string; msgs: Message[]; canEdit: boolean }) {
  const { patchDb } = useAdmin();
  const { run, busy } = useRun();
  const [text, setText] = useState("");
  return (
    <div className="ax-stack">
      <div className="ax-thread">
        {msgs.length === 0 && <p className="ax-muted ax-small">Zatím žádné zprávy. Klient píše z portálu, odpověď uvidí tam a dostane e-mail.</p>}
        {msgs.map((m) => (
          <div key={m.id} className={`ax-msg ${m.sender === "client" ? "is-client" : ""}`}>
            <p>{m.body}</p>
            <small>{m.sender === "client" ? "Klient" : "Tým"} · {new Date(m.created_at).toLocaleString("cs-CZ", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })}</small>
          </div>
        ))}
      </div>
      {canEdit && (
        <form
          className="ax-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            void run("Odesláno klientovi", async () => {
              const row = await insertOne<Message>("messages", { project_id: projectId, sender: "team", body: text.trim() });
              patchDb("messages", (r) => [...r, row]);
              notifyClient(projectId, "message");
              setText("");
            });
          }}
        >
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Odpověď klientovi…" />
          <button className="ax-btn ax-btn-dark" disabled={busy || !text.trim()}>Odeslat</button>
        </form>
      )}
    </div>
  );
}

function Crew({ projectId, crew, canEdit }: { projectId: string; crew: ProjectTeam[]; canEdit: boolean }) {
  const { patchDb, reload } = useAdmin();
  const { run, busy } = useRun();
  const [file, setFile] = useState<File | null>(null);
  return (
    <div className="ax-stack">
      <p className="ax-muted ax-small">Lidé, které klient vidí ve svém portálu jako svůj tým.</p>
      <div className="ax-crew">
        {crew.map((t) => (
          <div key={t.id} className="ax-crew-item">
            {t.photo_path ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`${SUPABASE_URL}/storage/v1/object/public/team-photos/${t.photo_path}`} alt="" />
            ) : <span className="ax-avatar">{t.name.slice(0, 1)}</span>}
            <div><b>{t.name}</b><small>{t.role_label}</small></div>
            {canEdit && (
              <button type="button" className="ax-x" aria-label="Odebrat" onClick={() => run("Odebráno", async () => {
                await remove("project_team", t.id);
                logAudit("delete_team_member", "project_team", t.id);
                patchDb("projectTeam", (r) => r.filter((x) => x.id !== t.id));
              })}>×</button>
            )}
          </div>
        ))}
      </div>
      {canEdit && (
        <form
          className="ax-row ax-wrap"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            const name = String(f.get("name") || "").trim();
            const roleLabel = String(f.get("role") || "").trim();
            if (!name || !roleLabel) return;
            if (file && (file.size > 3 * 1024 * 1024 || !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type))) {
              window.alert("Fotka musí být PNG, JPEG, WebP nebo GIF do 3 MB.");
              return;
            }
            void run("Člen týmu přidán", async () => {
              let photo: string | null = null;
              if (file) {
                photo = `${projectId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
                await uploadFile("team-photos", photo, file);
              }
              await insert("project_team", { project_id: projectId, name, role_label: roleLabel, photo_path: photo, sort_order: crew.length });
              logAudit("add_team_member", "project_team", null, { projectId, name });
              form.reset();
              setFile(null);
              await reload();
            });
          }}
        >
          <input name="name" placeholder="Jméno" required />
          <input name="role" placeholder="Role, např. Hlavní inženýr" required />
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <button className="ax-btn" disabled={busy}>Přidat</button>
        </form>
      )}
    </div>
  );
}

interface FieldDef {
  name: string;
  placeholder?: string;
  label?: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  initial?: string;
  inputMode?: "numeric" | "text";
  options?: Record<string, string>;
}

/** Tiny form that resets itself after a successful submit. */
export function InlineForm({ fields, submit, onSubmit, busy, stacked }: { fields: FieldDef[]; submit: string; onSubmit: (v: Record<string, string>) => Promise<boolean>; busy?: boolean; stacked?: boolean }) {
  return (
    <form
      className={stacked ? "ax-stack" : "ax-row ax-wrap"}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const f = new FormData(form);
        const v: Record<string, string> = {};
        fields.forEach((x) => (v[x.name] = String(f.get(x.name) || "").trim()));
        if (await onSubmit(v)) form.reset();
      }}
    >
      {fields.map((x) => {
        const el = x.options ? (
          <select name={x.name} defaultValue={x.initial}>{Object.entries(x.options).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        ) : x.textarea ? (
          <textarea name={x.name} rows={3} placeholder={x.placeholder} required={x.required} defaultValue={x.initial} />
        ) : (
          <input name={x.name} type={x.type || "text"} placeholder={x.placeholder} required={x.required} defaultValue={x.initial} inputMode={x.inputMode} />
        );
        return x.label ? <label key={x.name} className="ax-field">{x.label}{el}</label> : <span key={x.name} className="ax-grow">{el}</span>;
      })}
      <button className="ax-btn ax-btn-dark" disabled={busy}>{submit}</button>
    </form>
  );
}
