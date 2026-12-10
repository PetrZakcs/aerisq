"use client";

import { dateCz, kc } from "@/lib/admin/data";
import { PageHead, useAdmin } from "./AdminApp";

/** A sales rep's own rewards and what is in their pipeline (RLS returns only their rows). */
export default function RewardsView() {
  const { db, leads, me } = useAdmin();
  const mine = db.rewards.filter((r) => !me || r.team_member_id === me.id);
  const total = mine.reduce((s, r) => s + Number(r.amount || 0), 0);
  const thisMonth = mine.filter((r) => new Date(r.created_at).getMonth() === new Date().getMonth() && new Date(r.created_at).getFullYear() === new Date().getFullYear());
  const myLeads = leads.filter((l) => l.assigned_to === me?.id);

  return (
    <>
      <PageHead title="Moje odměny" sub="Co jste dostali vyplaceno a co máte rozjednané." />
      <div className="ax-kpis">
        <div className="ax-kpi"><span>Tento měsíc</span><b>{kc(thisMonth.reduce((s, r) => s + Number(r.amount || 0), 0))}</b></div>
        <div className="ax-kpi"><span>Celkem</span><b>{kc(total)}</b></div>
        <div className="ax-kpi"><span>Rozjednané poptávky</span><b>{myLeads.filter((l) => l.stage !== "won" && l.stage !== "lost").length}</b></div>
        <div className="ax-kpi"><span>Vyhrané</span><b>{myLeads.filter((l) => l.stage === "won").length}</b></div>
      </div>
      <section className="ax-panel">
        <h2>Výplaty</h2>
        {mine.length === 0 && <p className="ax-muted">Zatím žádná výplata.</p>}
        <div className="ax-stack">
          {mine.map((r) => (
            <div key={r.id} className="ax-line">
              <span><b>{kc(Number(r.amount))}</b> <small className="ax-muted">{dateCz(r.created_at)}{r.note ? ` · ${r.note}` : ""}</small></span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
