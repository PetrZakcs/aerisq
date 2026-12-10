"use client";

import { useMemo, useState } from "react";
import { insertOne, logAudit, remove, serverCall, update } from "@/lib/admin/api";
import { PHASES, dateCz, downloadCsv, kc, todayIso, type Client, type Project } from "@/lib/admin/data";
import { isManager } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin, useRun } from "./AdminApp";
import ProjectCard, { InlineForm } from "./ProjectCard";

type Filter = "active" | "archived" | "all";

/** Health score from the same signals the old admin used: overdue invoice, unanswered client, silence. */
function useHealth() {
  const { db } = useAdmin();
  return useMemo(() => {
    const today = todayIso();
    return (c: Client) => {
      const projects = db.projects.filter((p) => p.client_id === c.id);
      const ids = new Set(projects.map((p) => p.id));
      const overdue = db.invoices.some((i) => ids.has(i.project_id) && i.status !== "paid" && i.due_date && i.due_date < today);
      const waiting = projects.filter((p) => {
        const m = db.messages.filter((x) => x.project_id === p.id);
        return m.length > 0 && m[m.length - 1].sender === "client";
      }).length;
      const last = Math.max(0, ...projects.map((p) => {
        const m = db.messages.filter((x) => x.project_id === p.id);
        return new Date(m.length ? m[m.length - 1].created_at : p.created_at).getTime();
      }));
      const stale = c.status !== "archived" && projects.length > 0 && Date.now() - last > 30 * 86400000;
      const score = Math.max(0, 100 - (overdue ? 40 : 0) - (waiting ? 30 : 0) - (stale ? 25 : 0));
      return { score, overdue, waiting, stale, projects };
    };
  }, [db]);
}

export default function ClientsView() {
  const { db, role, me, team, focus, go, patchDb } = useAdmin();
  const { run, busy } = useRun();
  const [filter, setFilter] = useState<Filter>("active");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(focus);
  const health = useHealth();
  const manager = isManager(role);
  const reps = team.filter((t) => ["sales", "admin", "super_admin"].includes(t.role));

  const list = db.clients.filter((c) => {
    const st = c.status || "active";
    if (filter !== "all" && st !== filter) return false;
    if (!q) return true;
    return `${c.name} ${c.company} ${c.email} ${c.phone} ${c.website} ${c.notes}`.toLowerCase().includes(q.toLowerCase());
  });
  const open = db.clients.find((c) => c.id === openId);
  if (open) return <ClientDetail client={open} onBack={() => setOpenId(null)} />;

  const counts = { active: db.clients.filter((c) => (c.status || "active") === "active").length, archived: db.clients.filter((c) => c.status === "archived").length, all: db.clients.length };

  return (
    <>
      <PageHead
        title={role === "sales" ? "Moji klienti" : "Klienti"}
        sub="Klienti, jejich projekty a vše, co vidí v portálu."
        actions={manager ? (
          <button type="button" className="ax-btn" onClick={() => {
            const rep = Object.fromEntries(team.map((t) => [t.id, t.full_name]));
            downloadCsv(`aerisq_klienti_${todayIso()}.csv`, ["Název", "Firma", "E-mail", "Telefon", "Web", "Stav", "Obchodník", "Zahájení", "Fakturoid ID", "Měsíční paušál", "Poznámky", "Vytvořeno"],
              db.clients.map((c) => [c.name, c.company, c.email, c.phone, c.website, c.status || "active", rep[c.assigned_to || ""] || "", c.collaboration_start_date, c.fakturoid_subject_id, c.monthly_retainer ?? "", (c.notes || "").replace(/\s+/g, " "), c.created_at]));
          }}>Export CSV</button>
        ) : undefined}
      />
      <div className="ax-filters ax-filters-2">
        <input type="search" placeholder="Hledat klienta…" value={q} onChange={(e) => setQ(e.target.value)} />
        <Tabs<Filter> value={filter} onChange={setFilter} items={[{ key: "active", label: `Aktivní (${counts.active})` }, { key: "archived", label: `Archiv (${counts.archived})` }, { key: "all", label: `Vše (${counts.all})` }]} />
      </div>

      {role !== "viewer" && (
        <details className="ax-panel ax-collapse">
          <summary>+ Nový klient</summary>
          <InlineForm
            fields={[{ name: "name", placeholder: "Jméno kontaktu", required: true }, { name: "company", placeholder: "Firma" }, { name: "email", placeholder: "E-mail", type: "email" }, { name: "phone", placeholder: "Telefon" }]}
            submit="Založit klienta"
            busy={busy}
            onSubmit={(v) => run("Klient založen", async () => {
              const row = await insertOne<Client>("clients", { name: v.name, company: v.company || null, email: v.email || null, phone: v.phone || null, status: "active", assigned_to: role === "sales" ? me?.id || null : null });
              patchDb("clients", (r) => [row, ...r]);
              logAudit("create_client", "clients", row.id, { name: v.name });
              setOpenId(row.id);
            })}
          />
        </details>
      )}

      {list.length === 0 ? (
        <div className="ax-empty">Žádní klienti. Vyhranou poptávku převedete na klienta tlačítkem v detailu poptávky.</div>
      ) : (
        <div className="ax-cards">
          {list.map((c) => {
            const h = health(c);
            const rep = team.find((t) => t.id === c.assigned_to)?.full_name;
            return (
              <button key={c.id} type="button" className="ax-client" onClick={() => setOpenId(c.id)}>
                <div className="ax-client-top">
                  {c.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo_url} alt="" />
                  ) : <span className="ax-avatar" style={c.brand_color ? { background: c.brand_color, color: "#fff" } : undefined}>{(c.company || c.name).slice(0, 1)}</span>}
                  <div>
                    <strong>{c.company || c.name}</strong>
                    <small>{c.company ? c.name : c.email}</small>
                  </div>
                </div>
                <div className="ax-row ax-wrap">
                  <i className={`ax-pill ${h.score >= 80 ? "ax-st-won-soft" : h.score >= 50 ? "ax-st-new" : "ax-st-bad"}`}>{h.score >= 80 ? "V pořádku" : h.score >= 50 ? "Vyžaduje péči" : "Riziko odchodu"}</i>
                  <i className="ax-pill">{c.status === "archived" ? "Archiv" : c.auth_user_id ? "V portálu" : "Nepozvaný"}</i>
                  {h.waiting > 0 && <i className="ax-pill ax-st-new">Čeká na odpověď</i>}
                  {h.overdue && <i className="ax-pill ax-st-bad">Faktura po splatnosti</i>}
                </div>
                <small className="ax-muted">{h.projects.length} {h.projects.length === 1 ? "projekt" : "projekty"}{c.monthly_retainer ? ` · paušál ${kc(Number(c.monthly_retainer))}/měs.` : ""}{rep && manager ? ` · ${rep}` : ""}</small>
              </button>
            );
          })}
        </div>
      )}
      {manager && reps.length === 0 && <p className="ax-muted ax-small">Tip: obchodníky přidáte v sekci Lidé a oprávnění.</p>}
      {role === "sales" && <p className="ax-muted ax-small">Vidíte jen klienty, které máte přidělené. <button type="button" className="ax-link-btn" onClick={() => go("board")}>Zpět na poptávky</button></p>}
    </>
  );
}

function ClientDetail({ client: c, onBack }: { client: Client; onBack: () => void }) {
  const { db, role, team, patchDb } = useAdmin();
  const { run, busy } = useRun();
  const [pw, setPw] = useState("");
  const manager = isManager(role);
  const canEdit = role !== "viewer";
  const projects = db.projects.filter((p) => p.client_id === c.id);
  const ids = new Set(projects.map((p) => p.id));
  const reps = team.filter((t) => ["sales", "admin", "super_admin"].includes(t.role));
  const setClient = (patch: Partial<Client>) => patchDb("clients", (r) => r.map((x) => (x.id === c.id ? { ...x, ...patch } : x)));
  const paid = db.invoices.filter((i) => ids.has(i.project_id) && i.status === "paid").reduce((s, i) => s + Number(i.amount || 0), 0);
  const open = db.invoices.filter((i) => ids.has(i.project_id) && i.status !== "paid").reduce((s, i) => s + Number(i.amount || 0), 0);

  const checklist = [
    { label: "Projekt založen", done: projects.length > 0 },
    { label: "Tým v portálu", done: db.projectTeam.some((t) => ids.has(t.project_id)) },
    { label: "Logo a barva", done: !!(c.brand_color || c.logo_url) },
    { label: "Fakturoid propojen", done: !!c.fakturoid_subject_id },
    { label: "Pozván do portálu", done: !!c.auth_user_id },
    { label: "První týdenní report", done: db.weekly.some((w) => ids.has(w.project_id)) },
  ];

  return (
    <>
      <button type="button" className="ax-link-btn" onClick={onBack}>← Všichni klienti</button>
      <PageHead
        title={c.company || c.name}
        sub={[c.company ? c.name : "", c.email, c.phone].filter(Boolean).join(" · ")}
        actions={canEdit ? (
          <>
            {(c.status || "active") === "active" && (
              <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !c.email} onClick={() => run(c.auth_user_id ? "Pozvánka poslána znovu" : "Pozvánka do portálu odeslána", async () => {
                await serverCall("/api/invite-client", { clientId: c.id });
                setClient({ auth_user_id: c.auth_user_id || "pending" });
              })}>{c.auth_user_id ? "Poslat pozvánku znovu" : "Pozvat do portálu"}</button>
            )}
            <a className="ax-btn" href={`/portal?client_id=${encodeURIComponent(c.id)}`} target="_blank" rel="noopener noreferrer">Náhled portálu ↗</a>
          </>
        ) : undefined}
      />

      <div className="ax-kpis">
        <div className="ax-kpi"><span>Zaplaceno celkem</span><b className="is-small">{kc(paid)}</b></div>
        <div className="ax-kpi"><span>K zaplacení</span><b className="is-small">{kc(open)}</b></div>
        <div className="ax-kpi"><span>Projekty</span><b>{projects.length}</b></div>
        <div className="ax-kpi"><span>Spolupráce od</span><b className="is-small">{dateCz(c.collaboration_start_date)}</b></div>
      </div>

      <div className="ax-steps" aria-label="Onboarding klienta">
        {checklist.map((s) => <span key={s.label} className={s.done ? "is-done" : ""}>{s.done ? "✓" : "○"} {s.label}</span>)}
      </div>

      <div className="ax-grid-2">
        <section className="ax-panel">
          <h2>Kontakt a spolupráce</h2>
          <form
            className="ax-grid-form"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const patch: Partial<Client> = {
                name: String(f.get("name") || c.name),
                company: String(f.get("company") || "") || null,
                email: String(f.get("email") || "") || null,
                phone: String(f.get("phone") || "") || null,
                collaboration_start_date: String(f.get("start") || "") || null,
                notes: String(f.get("notes") || "") || null,
              };
              if (manager) patch.assigned_to = String(f.get("rep") || "") || null;
              if (manager && "monthly_retainer" in c) patch.monthly_retainer = Number(String(f.get("retainer") || "").replace(/[^0-9]/g, "")) || null;
              void run("Klient uložen", async () => {
                await update("clients", c.id, patch as Record<string, unknown>);
                logAudit("edit_client", "clients", c.id);
                setClient(patch);
              });
            }}
          >
            <label className="ax-field">Kontaktní osoba<input name="name" defaultValue={c.name} disabled={!canEdit} /></label>
            <label className="ax-field">Firma<input name="company" defaultValue={c.company || ""} disabled={!canEdit} /></label>
            <label className="ax-field">E-mail (přihlášení do portálu)<input name="email" type="email" defaultValue={c.email || ""} disabled={!canEdit} /></label>
            <label className="ax-field">Telefon<input name="phone" defaultValue={c.phone || ""} disabled={!canEdit} /></label>
            <label className="ax-field">Spolupráce od<input name="start" type="date" defaultValue={c.collaboration_start_date || ""} disabled={!canEdit} /></label>
            {manager && (
              <label className="ax-field">Obchodník<select name="rep" defaultValue={c.assigned_to || ""}><option value="">Nikdo</option>{reps.map((r) => <option key={r.id} value={r.id}>{r.full_name}</option>)}</select></label>
            )}
            {manager && (
              "monthly_retainer" in c
                ? <label className="ax-field">Měsíční paušál (Kč)<input name="retainer" inputMode="numeric" defaultValue={c.monthly_retainer ?? ""} /></label>
                : <p className="ax-muted ax-small">Měsíční paušál půjde zadat po spuštění SQL ze SETUP.md.</p>
            )}
            <label className="ax-field ax-span">Poznámky<textarea name="notes" rows={3} defaultValue={c.notes || ""} disabled={!canEdit} /></label>
            {canEdit && <div className="ax-span"><button className="ax-btn ax-btn-dark" disabled={busy}>Uložit</button></div>}
          </form>
        </section>

        {manager && (
          <section className="ax-panel">
            <h2>Portál klienta</h2>
            <form
              className="ax-grid-form"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const patch = {
                  website: String(f.get("website") || "").trim() || null,
                  brand_color: String(f.get("color") || "") || null,
                  logo_url: String(f.get("logo") || "").trim() || null,
                  fakturoid_subject_id: Number(String(f.get("fakturoid") || "").trim()) || null,
                };
                void run("Uloženo", async () => {
                  await update("clients", c.id, patch);
                  setClient(patch);
                });
              }}
            >
              <label className="ax-field">Web<input name="website" defaultValue={c.website || ""} placeholder="firma.cz" /></label>
              <label className="ax-field">Barva značky<input name="color" type="color" defaultValue={c.brand_color || "#047857"} /></label>
              <label className="ax-field ax-span">
                Logo (URL)
                <span className="ax-row">
                  <input name="logo" defaultValue={c.logo_url || ""} />
                  <button type="button" className="ax-btn" onClick={(e) => {
                    const form = (e.currentTarget as HTMLButtonElement).form!;
                    const site = String((form.elements.namedItem("website") as HTMLInputElement).value || c.company || "").replace(/^https?:\/\//i, "").split("/")[0].replace(/^www\./i, "");
                    if (site.includes(".")) (form.elements.namedItem("logo") as HTMLInputElement).value = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(site)}&sz=128`;
                  }}>Načíst z webu</button>
                </span>
              </label>
              <label className="ax-field">Fakturoid ID odběratele<input name="fakturoid" inputMode="numeric" defaultValue={c.fakturoid_subject_id ?? ""} /></label>
              <div className="ax-span"><button className="ax-btn ax-btn-dark" disabled={busy}>Uložit</button></div>
            </form>
            <div className="ax-sub">
              <h3>Heslo do portálu (když nedorazí e-mail)</h3>
              <div className="ax-row">
                <input type="password" autoComplete="new-password" placeholder="Nové heslo, aspoň 8 znaků" value={pw} onChange={(e) => setPw(e.target.value)} />
                <button type="button" className="ax-btn" disabled={busy || pw.length < 8} onClick={() => run("Heslo nastaveno. Pošlete ho klientovi bezpečnou cestou.", async () => {
                  await serverCall("/api/portal-document-url?kind=set-client-password", { clientId: c.id, password: pw });
                  setPw("");
                })}>Nastavit</button>
              </div>
            </div>
            <div className="ax-sub ax-row ax-wrap">
              <button type="button" className="ax-btn" disabled={busy} onClick={() => run(c.status === "archived" ? "Klient obnoven" : "Klient archivován", async () => {
                const status = c.status === "archived" ? "active" : "archived";
                await update("clients", c.id, { status });
                logAudit("edit_client", "clients", c.id, { status });
                setClient({ status });
              })}>{c.status === "archived" ? "Obnovit klienta" : "Archivovat (ukončit spolupráci)"}</button>
              <button type="button" className="ax-link-btn ax-danger" onClick={() => {
                if (!window.confirm("Trvale smazat klienta včetně projektů, faktur, dokumentů a zpráv? Nejde to vrátit. Pro ukončení spolupráce použijte Archivovat.")) return;
                void run("Klient smazán", async () => {
                  await remove("clients", c.id);
                  logAudit("delete_client", "clients", c.id);
                  patchDb("clients", (r) => r.filter((x) => x.id !== c.id));
                  onBack();
                });
              }}>Smazat klienta</button>
            </div>
          </section>
        )}
      </div>

      <div className="ax-section-head">
        <h2>Projekty</h2>
      </div>
      {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      {projects.length === 0 && <div className="ax-empty">Zatím žádný projekt.</div>}
      {manager && (
        <section className="ax-panel">
          <h3>Nový projekt</h3>
          <InlineForm
            fields={[
              { name: "name", placeholder: "Název, např. Asistent recepce", required: true },
              { name: "phase", options: Object.fromEntries(PHASES.map((l, i) => [String(i), `${i}: ${l}`])), initial: "1" },
              { name: "target", type: "date" },
            ]}
            submit="Založit projekt"
            busy={busy}
            onSubmit={(v) => run("Projekt založen", async () => {
              const row = await insertOne<Project>("projects", { name: v.name, client_id: c.id, phase: Number(v.phase || 1), target_date: v.target || null });
              patchDb("projects", (r) => [row, ...r]);
              logAudit("create_project", "projects", row.id, { name: v.name, client_id: c.id });
            })}
          />
        </section>
      )}
    </>
  );
}
