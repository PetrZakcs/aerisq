"use client";

import { cohorts } from "@/lib/admin/business";
import { PHASES, kc, pct } from "@/lib/admin/data";
import { PageHead, useAdmin } from "./AdminApp";
import { useBiz } from "./FinanceView";

/** Company statistics: clients, projects by phase, invoices, cohort LTV and A/B tests. */
export default function StatsView() {
  const { db, leads } = useAdmin();
  const biz = useBiz();
  const paid = db.invoices.filter((i) => i.status === "paid").reduce((s, i) => s + Number(i.amount || 0), 0);
  const activeClients = db.clients.filter((c) => (c.status || "active") === "active");
  const payingClients = activeClients.filter((c) => {
    const ids = new Set(db.projects.filter((p) => p.client_id === c.id).map((p) => p.id));
    return db.invoices.some((i) => ids.has(i.project_id) && i.status === "paid");
  }).length;

  // A/B: exposures (demo reveal) vs leads that carry the same variant.
  const tests = new Map<string, Map<string, { exposures: number; leads: number }>>();
  for (const e of db.abEvents) {
    if (e.test_name === "vip_demo_open") continue;
    const t = tests.get(e.test_name) || new Map();
    const v = t.get(e.variant) || { exposures: 0, leads: 0 };
    if (e.event === "exposure") v.exposures++;
    else v.leads++;
    t.set(e.variant, v);
    tests.set(e.test_name, t);
  }
  const variantLeads = new Map<string, number>();
  for (const l of leads) if (l.variant) variantLeads.set(l.variant, (variantLeads.get(l.variant) || 0) + 1);

  return (
    <>
      <PageHead title="Statistiky a A/B" sub="Dlouhodobý pohled: klienti, projekty, peníze a testy webu." />
      <div className="ax-kpis">
        <div className="ax-kpi"><span>Aktivní klienti</span><b>{activeClients.length}</b></div>
        <div className="ax-kpi"><span>Platící klienti</span><b>{payingClients}</b></div>
        <div className="ax-kpi"><span>Zaplaceno celkem</span><b className="is-small">{kc(paid)}</b></div>
        <div className="ax-kpi"><span>Průměr na platícího klienta</span><b className="is-small">{payingClients ? kc(paid / payingClients) : "–"}</b></div>
        <div className="ax-kpi"><span>Poptávky celkem</span><b>{leads.length}</b></div>
        <div className="ax-kpi"><span>Poptávka → zakázka</span><b>{pct(leads.filter((l) => l.stage === "won").length, leads.length)}</b></div>
      </div>
      <div className="ax-grid-2">
        <section className="ax-panel">
          <h2>Projekty podle fáze</h2>
          <ul className="ax-bars">
            {PHASES.map((l, i) => <li key={l}><span>{l}</span><b>{db.projects.filter((p) => (p.phase || 0) === i).length}</b></li>)}
          </ul>
        </section>
        <section className="ax-panel">
          <h2>Kohorty (podle začátku spolupráce)</h2>
          {cohorts(biz).length === 0 ? <p className="ax-muted">Zatím žádní klienti.</p> : (
            <table className="ax-mini">
              <thead><tr><th>Měsíc</th><th>Klienti</th><th>Zaplaceno</th><th>Na klienta</th></tr></thead>
              <tbody>{cohorts(biz).map(([m, r]) => <tr key={m}><td>{m}</td><td>{r.clients}</td><td>{kc(r.revenue)}</td><td>{kc(r.revenue / Math.max(1, r.clients))}</td></tr>)}</tbody>
            </table>
          )}
        </section>
        <section className="ax-panel">
          <h2>A/B testy</h2>
          {tests.size === 0 ? <p className="ax-muted">Zatím žádná data z testů.</p> : [...tests.entries()].map(([name, vars]) => (
            <div key={name}>
              <h3 className="ax-sub">{name}</h3>
              <table className="ax-mini">
                <thead><tr><th>Varianta</th><th>Zobrazení</th><th>Poptávky s variantou</th><th>Konverze</th></tr></thead>
                <tbody>
                  {[...vars.entries()].map(([v, r]) => (
                    <tr key={v}><td>{v}</td><td>{r.exposures}</td><td>{variantLeads.get(v) || 0}</td><td>{pct(variantLeads.get(v) || 0, r.exposures)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <p className="ax-small ax-muted">Rozdíl pod ~30 poptávkami na variantu je většinou náhoda. Rozhodujte až s víc daty.</p>
        </section>
      </div>
    </>
  );
}
