"use client";

import { useState } from "react";
import { insertOne, logAudit, remove } from "@/lib/admin/api";
import { PERIOD_LABEL, dateCz, downloadCsv, inPeriod, kc, num, type Period, type Reward } from "@/lib/admin/data";
import { ROLE_LABEL } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin, useRun } from "./AdminApp";

/** Payouts and rewards per person (rep_rewards), with totals for the period. */
export default function TeamPayView() {
  const { team, db, patchDb, leads } = useAdmin();
  const { run, busy } = useRun();
  const [period, setPeriod] = useState<Period>("month");
  const [form, setForm] = useState({ member: "", amount: "", note: "" });

  const rows = db.rewards.filter((r) => inPeriod(r.created_at, period));
  const total = rows.reduce((s, r) => s + Number(r.amount || 0), 0);
  const name = (id: string) => team.find((t) => t.id === id)?.full_name || "Neznámý";

  return (
    <>
      <PageHead
        title="Tým a odměny"
        sub="Provize obchodníkům a odměny vývojářům. Započítávají se do nákladů a zisku."
        actions={<button type="button" className="ax-btn" onClick={() => downloadCsv("odmeny.csv", ["Datum", "Kdo", "Částka", "Měna", "Poznámka"], rows.map((r) => [dateCz(r.created_at), name(r.team_member_id), r.amount, r.currency, r.note]))}>Export CSV</button>}
      />
      <Tabs<Period> value={period} onChange={setPeriod} items={(["month", "quarter", "year", "all"] as Period[]).map((p) => ({ key: p, label: PERIOD_LABEL[p] }))} />

      <div className="ax-kpis">
        <div className="ax-kpi"><span>Vyplaceno za období</span><b>{kc(total)}</b></div>
        <div className="ax-kpi"><span>Počet výplat</span><b>{rows.length}</b></div>
        <div className="ax-kpi"><span>Měsíční fixní náklady týmu</span><b className="is-small">{kc(team.reduce((s, t) => s + Number(t.monthly_salary || 0), 0))}</b></div>
      </div>

      <section className="ax-panel">
        <h2>Přidat výplatu</h2>
        <div className="ax-grid-form">
          <label className="ax-field">Komu
            <select value={form.member} onChange={(e) => setForm({ ...form, member: e.target.value })}>
              <option value="">Vyberte…</option>
              {team.map((t) => <option key={t.id} value={t.id}>{t.full_name} · {ROLE_LABEL[t.role]}</option>)}
            </select>
          </label>
          <label className="ax-field">Částka (Kč)<input inputMode="numeric" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label>
          <label className="ax-field ax-span">Za co (název projektu nebo klienta se započítá do marže projektu)<input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="např. Provize – pilot hotel" /></label>
        </div>
        <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !form.member || !num(form.amount)} onClick={() => void run("Výplata zapsána", async () => {
          const row = await insertOne<Reward>("rep_rewards", { team_member_id: form.member, amount: num(form.amount), currency: "CZK", note: form.note.trim() || null });
          patchDb("rewards", (r) => [row, ...r]);
          logAudit("add_reward", "rep_rewards", row.id, { amount: row.amount });
          setForm({ member: "", amount: "", note: "" });
        })}>Zapsat</button>
      </section>

      <section className="ax-panel">
        <h2>Podle lidí</h2>
        <table className="ax-mini">
          <thead><tr><th>Kdo</th><th>Role</th><th>Vyhrané poptávky</th><th>Vyplaceno</th><th>Fixní náklad/měs.</th></tr></thead>
          <tbody>
            {team.map((t) => (
              <tr key={t.id}>
                <td>{t.full_name}</td>
                <td>{ROLE_LABEL[t.role]}</td>
                <td>{leads.filter((l) => l.assigned_to === t.id && l.stage === "won").length}</td>
                <td>{kc(rows.filter((r) => r.team_member_id === t.id).reduce((s, r) => s + Number(r.amount || 0), 0))}</td>
                <td>{t.monthly_salary ? kc(Number(t.monthly_salary)) : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="ax-panel">
        <h2>Historie</h2>
        {rows.length === 0 && <p className="ax-muted">Za tohle období nic.</p>}
        <div className="ax-stack">
          {rows.map((r) => (
            <div key={r.id} className="ax-line">
              <span><b>{kc(Number(r.amount))}</b> {name(r.team_member_id)} <small className="ax-muted">{dateCz(r.created_at)}{r.note ? ` · ${r.note}` : ""}</small></span>
              <button type="button" className="ax-x" aria-label="Smazat výplatu" onClick={() => {
                if (!confirm("Smazat tenhle záznam o výplatě?")) return;
                void run("Smazáno", async () => {
                  await remove("rep_rewards", r.id);
                  patchDb("rewards", (x) => x.filter((y) => y.id !== r.id));
                });
              }}>×</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
