"use client";

import { useState } from "react";
import { logAudit, remove, serverCall, update } from "@/lib/admin/api";
import { kc, num } from "@/lib/admin/data";
import { ROLE_LABEL, type Role, type TeamMember } from "@/lib/admin/model";
import { PageHead, useAdmin, useRun } from "./AdminApp";

const ROLES: Role[] = ["super_admin", "admin", "editor", "sales", "developer", "product_manager", "viewer"];

/** What each role can do. Shown as a matrix so nobody has to guess. Enforced by RLS + server checks. */
const MATRIX: { what: string; roles: Role[] }[] = [
  { what: "Vidí čísla firmy, finance, ROI a zisk", roles: ["super_admin", "admin"] },
  { what: "Přidává lidi a mění oprávnění", roles: ["super_admin", "admin"] },
  { what: "Vidí všechny poptávky a přiděluje je", roles: ["super_admin", "admin", "editor", "viewer"] },
  { what: "Pracuje s vlastními poptávkami a klienty", roles: ["super_admin", "admin", "editor", "sales"] },
  { what: "Zakládá klienty a zve je do portálu", roles: ["super_admin", "admin", "editor", "sales"] },
  { what: "Faktury a nabídky klientům", roles: ["super_admin", "admin"] },
  { what: "Projekty, milníky, týdenní reporty", roles: ["super_admin", "admin", "editor", "developer", "product_manager"] },
  { what: "Dokumenty do portálu", roles: ["super_admin", "admin", "editor"] },
  { what: "Web, kariéra, přihlášky", roles: ["super_admin", "admin", "editor"] },
  { what: "Vlastní odměny", roles: ["sales"] },
  { what: "Jen čtení (nic nemění)", roles: ["viewer"] },
];

function randomPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const a = new Uint32Array(14);
  crypto.getRandomValues(a);
  return Array.from(a, (n) => chars[n % chars.length]).join("");
}

export default function UsersView() {
  const { team, role: myRole, me, session, reload, leads, db } = useAdmin();
  const { run, busy } = useRun();
  const [form, setForm] = useState({ fullName: "", email: "", role: "sales" as Role, password: "" });
  const [created, setCreated] = useState<{ email: string; password: string } | null>(null);
  const isCeo = myRole === "super_admin";
  const canManage = myRole === "super_admin" || myRole === "admin";

  async function create() {
    const password = form.password || randomPassword();
    const ok = await run(`Účet pro ${form.fullName} vytvořen`, async () => {
      await serverCall("/api/admin-create-user", { fullName: form.fullName.trim(), email: form.email.trim(), role: form.role, password });
      logAudit("create_team_member", "team_members", null, { email: form.email, role: form.role });
      await reload();
    });
    if (ok) {
      setCreated({ email: form.email.trim(), password });
      setForm({ fullName: "", email: "", role: "sales", password: "" });
    }
  }

  const stats = (t: TeamMember) => {
    const mine = leads.filter((l) => l.assigned_to === t.id);
    const clients = db.clients.filter((c) => c.assigned_to === t.id).length;
    const projects = db.projects.filter((p) => p.engineer_id === t.id).length;
    return { leads: mine.length, won: mine.filter((l) => l.stage === "won").length, clients, projects };
  };

  return (
    <>
      <PageHead title="Lidé a oprávnění" sub="Kdo má přístup do adminu, s jakou rolí a co ta role smí." />

      {canManage && (
        <section className="ax-panel">
          <h2>Přidat člověka</h2>
          <div className="ax-grid-form">
            <label className="ax-field">Jméno a příjmení<input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></label>
            <label className="ax-field">E-mail (přihlášení)<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="ax-field">Role
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
                {ROLES.filter((r) => r !== "super_admin").map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
              </select>
            </label>
            <label className="ax-field">Heslo (prázdné = vygeneruje se)<input type="text" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} minLength={8} /></label>
          </div>
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !form.fullName.trim() || !/^\S+@\S+\.\S+$/.test(form.email)} onClick={() => void create()}>
            {busy ? "Vytvářím…" : "Vytvořit účet"}
          </button>
          {created && (
            <div className="ax-banner">
              Účet je hotový. Pošlete člověku přihlašovací údaje bezpečně (ne do skupinového chatu): <b>{created.email}</b> · heslo <code>{created.password}</code>.
              Odkaz na přihlášení: <code>https://www.aerisq.cz/admin</code>. Po přihlášení si heslo změní v „Můj účet“.
              <button type="button" className="ax-link-btn" onClick={() => setCreated(null)}>Skrýt</button>
            </div>
          )}
        </section>
      )}

      <section className="ax-panel">
        <h2>Tým ({team.length})</h2>
        <div className="ax-stack">
          {team.map((t) => {
            const s = stats(t);
            const self = t.email.toLowerCase() === session.email.toLowerCase();
            return (
              <div key={t.id} className="ax-line">
                <span>
                  <b>{t.full_name}</b> <small className="ax-muted">{t.email}{t.phone ? ` · ${t.phone}` : ""}</small>
                  <span className="ax-sub">
                    {s.leads ? `${s.leads} poptávek (${s.won} vyhraných) · ` : ""}
                    {s.clients ? `${s.clients} klientů · ` : ""}
                    {s.projects ? `${s.projects} projektů · ` : ""}
                    {t.monthly_salary ? `náklad ${kc(Number(t.monthly_salary))}/měs.` : ""}
                  </span>
                </span>
                <span className="ax-row ax-wrap">
                  {canManage && !self && (isCeo || t.role !== "super_admin") ? (
                    <select
                      value={t.role}
                      aria-label={`Role ${t.full_name}`}
                      onChange={(e) => {
                        const next = e.target.value as Role;
                        void run(`${t.full_name}: ${ROLE_LABEL[next]}`, async () => {
                          await update("team_members", t.id, { role: next });
                          logAudit("change_role", "team_members", t.id, { from: t.role, to: next });
                          await reload();
                        });
                      }}
                    >
                      {ROLES.filter((r) => r !== "super_admin").map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                    </select>
                  ) : (
                    <i className="ax-pill">{ROLE_LABEL[t.role] || t.role}{self ? " · vy" : ""}</i>
                  )}
                  {canManage && (
                    <button type="button" className="ax-btn ax-btn-sm" onClick={() => {
                      const v = prompt(`Měsíční náklad na ${t.full_name} v Kč (mzda/fakturace). Používá se pro výpočet zisku.`, String(t.monthly_salary || ""));
                      if (v === null) return;
                      void run("Náklad uložen", async () => {
                        await update("team_members", t.id, { monthly_salary: num(v) || null });
                        await reload();
                      });
                    }}>Náklad</button>
                  )}
                  {canManage && !self && (isCeo || t.role !== "super_admin") && (
                    <button type="button" className="ax-x" aria-label={`Odebrat ${t.full_name}`} onClick={() => {
                      if (!confirm(`Odebrat ${t.full_name} z týmu? Ztratí přístup do adminu. Přihlašovací účet zůstane, jen bez role.`)) return;
                      void run("Odebráno z týmu", async () => {
                        await remove("team_members", t.id);
                        logAudit("remove_team_member", "team_members", t.id, { email: t.email });
                        await reload();
                      });
                    }}>×</button>
                  )}
                </span>
              </div>
            );
          })}
          {me === null && <p className="ax-small ax-muted">Váš účet je vlastnický (CEO) a nemá řádek v týmu, proto tu nejste.</p>}
        </div>
      </section>

      <section className="ax-panel">
        <h2>Co která role smí</h2>
        <div className="ax-scroll">
          <table className="ax-mini ax-matrix">
            <thead><tr><th />{ROLES.map((r) => <th key={r}>{ROLE_LABEL[r]}</th>)}</tr></thead>
            <tbody>
              {MATRIX.map((m) => (
                <tr key={m.what}><td>{m.what}</td>{ROLES.map((r) => <td key={r}>{m.roles.includes(r) ? "✓" : ""}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ax-small ax-muted">Oprávnění hlídá databáze (RLS), ne jen menu. Obchodník tak opravdu nevidí cizí poptávky ani finance.</p>
      </section>
    </>
  );
}
