"use client";

import { useState } from "react";
import { mrr, pnl } from "@/lib/admin/business";
import { PERIOD_LABEL, dateCz, kc, todayIso, type Period } from "@/lib/admin/data";
import { PIPELINE, ROLE_LABEL, ago, hoursSince, isOverdue, type Lead } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin } from "./AdminApp";
import { useBiz } from "./FinanceView";
import LeadDrawer from "./LeadDrawer";

const STAGE_ORDER = PIPELINE.map((p) => p.key);
const reached = (l: Lead, key: string) => l.stage !== "lost" && STAGE_ORDER.indexOf(l.stage) >= STAGE_ORDER.indexOf(key as Lead["stage"]);
const gotCall = (l: Lead) => l.booked || reached(l, "call_booked");

function money(sum: Record<string, number>) {
  const parts = Object.entries(sum).filter(([, v]) => v > 0);
  if (!parts.length) return "0";
  return parts.map(([c, v]) => `${Math.round(v).toLocaleString("cs-CZ")} ${c === "CZK" ? "Kč" : c}`).join(" + ");
}

/** Groups leads and counts how far each group got in the pipeline. */
function funnel(leads: Lead[], keyOf: (l: Lead) => string) {
  const map = new Map<string, { leads: number; calls: number; pilots: number }>();
  for (const l of leads) {
    const k = keyOf(l);
    const row = map.get(k) || { leads: 0, calls: 0, pilots: 0 };
    row.leads++;
    if (gotCall(l)) row.calls++;
    if (reached(l, "pilot")) row.pilots++;
    map.set(k, row);
  }
  return [...map.entries()].sort((a, b) => b[1].leads - a[1].leads);
}

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)} %` : "–");

/** The CEO's page: what came in, what is waiting, what the ads bring, where the money is. */
export default function Overview() {
  const { leads, db, role, team, ceo, go } = useAdmin();
  const biz = useBiz();
  const [period, setPeriod] = useState<Period>("month");
  const [openId, setOpenId] = useState<string | null>(null);
  const { invoices, projects } = db;
  const money_ = role === "super_admin" || role === "admin";
  const p = pnl(biz, period);
  const target = period === "month" ? ceo.targets?.month : period === "quarter" ? ceo.targets?.quarter : period === "year" ? ceo.targets?.year : undefined;

  // Things that need someone today: stalled deals, offers nobody reacted to, overdue invoices, unanswered clients.
  const stalled = leads.filter((l) => l.stage === "contacted" && hoursSince(l.created_at) > 48);
  const staleOffers = projects.filter((x) => (x.phase || 0) === 0 && hoursSince(x.created_at) > 24 * 5);
  const overdueInv = invoices.filter((i) => i.status !== "paid" && i.due_date && i.due_date < todayIso());
  const waitingClients = projects.filter((x) => {
    const m = db.messages.filter((y) => y.project_id === x.id);
    return m.length > 0 && m[m.length - 1].sender === "client";
  });
  const projName = (id: string) => projects.find((x) => x.id === id)?.name || "projekt";

  // Sales leaderboard and team capacity (max 4 running projects per engineer).
  const reps = team.filter((t) => t.role === "sales" || leads.some((l) => l.assigned_to === t.id)).map((t) => {
    const mine = leads.filter((l) => l.assigned_to === t.id && (period === "all" || hoursSince(l.created_at) <= { week: 7, month: 31, quarter: 92, year: 366, all: 0 }[period] * 24));
    return { t, leads: mine.length, calls: mine.filter(gotCall).length, won: mine.filter((l) => reached(l, "pilot")).length };
  }).sort((x, y) => y.won - x.won || y.calls - x.calls);
  const engineers = team.filter((t) => t.role === "developer" || t.role === "product_manager").map((t) => ({ t, n: projects.filter((x) => x.engineer_id === t.id && (x.phase || 0) > 0).length }));

  const within = (days: number) => leads.filter((l) => hoursSince(l.created_at) <= days * 24);
  const today = leads.filter((l) => new Date(l.created_at).toDateString() === new Date().toDateString());
  const last30 = within(30);
  const overdue = leads.filter(isOverdue);
  const unpaid: Record<string, number> = {};
  const paid: Record<string, number> = {};
  for (const i of invoices) {
    const bucket = i.status === "paid" ? paid : unpaid;
    if (bucket) bucket[i.currency || "CZK"] = (bucket[i.currency || "CZK"] || 0) + Number(i.amount || 0);
  }
  const ads = funnel(last30, (l) => (l.utmSource ? [l.utmSource, l.campaign, l.ad].filter(Boolean).join(" · ") : "Web bez reklamy"));
  const variants = funnel(last30.filter((l) => l.variant), (l) => `Varianta ${l.variant}`);
  const lostReasons = funnel(
    leads.filter((l) => l.stage === "lost"),
    (l) => l.notes.match(/Ztraceno – důvod: ([^\n]+)/)?.[1] || "Bez důvodu",
  );
  const open = leads.find((l) => l.id === openId) || null;
  const alerts = stalled.length + staleOffers.length + overdueInv.length + waitingClients.length;

  return (
    <>
      <PageHead title="Přehled" sub="Poptávky, obchod a peníze na jedné stránce." />

      {money_ && (
        <>
          <Tabs<Period> value={period} onChange={setPeriod} items={(["week", "month", "quarter", "year", "all"] as Period[]).map((x) => ({ key: x, label: PERIOD_LABEL[x] }))} />
          <div className="ax-kpis">
            <Kpi label="Příjmy (zaplaceno)" value={kc(p.income)} small />
            <Kpi label="Náklady" value={kc(p.costs)} small />
            <Kpi label="Zisk" value={kc(p.profit)} small alert={p.profit < 0} />
            <Kpi label="Marže" value={p.margin === null ? "–" : `${p.margin} %`} />
            <Kpi label="MRR" value={kc(mrr(biz))} small />
            <Kpi label={target ? `Cíl ${kc(target)}` : "Cíl (nastavte ve Financích)"} value={target ? `${Math.round((p.income / target) * 100)} %` : "–"} />
          </div>
        </>
      )}

      {alerts > 0 && (
        <section className="ax-panel ax-panel-alert">
          <h2>Potřebuje pozornost ({alerts})</h2>
          <ul className="ax-checklist">
            {waitingClients.map((x) => <li key={`w${x.id}`}><button type="button" className="ax-link-btn" onClick={() => go("clients", x.client_id)}>Klient čeká na odpověď · {x.name}</button></li>)}
            {overdueInv.map((i) => <li key={`i${i.id}`}>Faktura po splatnosti: <b>{kc(Number(i.amount))}</b> · {projName(i.project_id)} · splatná {dateCz(i.due_date)}</li>)}
            {stalled.slice(0, 8).map((l) => <li key={`s${l.id}`}><button type="button" className="ax-link-btn" onClick={() => setOpenId(l.id)}>Kontaktováno, ale bez dalšího kroku 2+ dny · {l.name || l.email}</button></li>)}
            {staleOffers.map((x) => <li key={`o${x.id}`}><button type="button" className="ax-link-btn" onClick={() => go("clients", x.client_id)}>Nabídka bez reakce 5+ dní · {x.name}</button></li>)}
          </ul>
        </section>
      )}

      <div className="ax-kpis">
        <Kpi label="Poptávky dnes" value={today.length} />
        <Kpi label="Za 7 dní" value={within(7).length} />
        <Kpi label="Za 30 dní" value={last30.length} />
        <Kpi label="Čeká déle než 24 h" value={overdue.length} alert={overdue.length > 0} />
        <Kpi label="Hovory za 30 dní" value={last30.filter(gotCall).length} />
        <Kpi label="Piloty a zakázky" value={leads.filter((l) => reached(l, "pilot")).length} />
        <Kpi label="Aktivní projekty" value={projects.filter((p) => (p.phase || 0) > 0).length} />
        <Kpi label="Nezaplacené faktury" value={money(unpaid)} small />
      </div>

      {overdue.length > 0 && (
        <section className="ax-panel ax-panel-alert">
          <h2>Čeká na první kontakt</h2>
          <div className="ax-list">
            {overdue.slice(0, 6).map((l) => (
              <button key={l.id} type="button" onClick={() => setOpenId(l.id)}>
                <strong>{l.name || l.email}</strong>
                <span>{l.sector} · {l.phone}</span>
                <small>{ago(l.created_at)}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="ax-grid-2">
        <section className="ax-panel">
          <h2>Výsledky reklamy <small>posledních 30 dní</small></h2>
          <FunnelTable rows={ads} first="Zdroj · kampaň · reklama" />
        </section>
        <section className="ax-panel">
          <h2>Obchodní trychtýř</h2>
          <div className="ax-funnel">
            {PIPELINE.filter((p) => p.key !== "lost").map((p) => {
              const n = leads.filter((l) => reached(l, p.key)).length;
              const max = Math.max(1, leads.filter((l) => l.stage !== "lost").length);
              return (
                <div key={p.key} className="ax-funnel-row">
                  <span>{p.label}</span>
                  <i style={{ width: `${Math.max(2, (n / max) * 100)}%` }} />
                  <b>{n}</b>
                </div>
              );
            })}
            <div className="ax-funnel-row ax-muted"><span>Ztraceno</span><i className="is-lost" style={{ width: `${Math.max(2, (leads.filter((l) => l.stage === "lost").length / Math.max(1, leads.length)) * 100)}%` }} /><b>{leads.filter((l) => l.stage === "lost").length}</b></div>
          </div>
        </section>
        <section className="ax-panel">
          <h2>Varianty webu A/B <small>posledních 30 dní</small></h2>
          {variants.length ? <FunnelTable rows={variants} first="Varianta" /> : <p className="ax-muted">Zatím žádné poptávky s variantou.</p>}
        </section>
        <section className="ax-panel">
          <h2>Proč ztrácíme</h2>
          {lostReasons.length ? (
            <ul className="ax-bars">
              {lostReasons.map(([k, v]) => <li key={k}><span>{k}</span><b>{v.leads}</b></li>)}
            </ul>
          ) : <p className="ax-muted">Zatím žádná ztracená poptávka.</p>}
          {money_ && <p className="ax-muted ax-small">Zaplaceno celkem: {money(paid)}</p>}
        </section>
        <section className="ax-panel">
          <h2>Obchodníci <small>{PERIOD_LABEL[period].toLowerCase()}</small></h2>
          {reps.length === 0 ? <p className="ax-muted">Zatím nikdo nemá přidělené poptávky.</p> : (
            <table className="ax-mini">
              <thead><tr><th>Kdo</th><th>Poptávky</th><th>Hovory</th><th>Pilot/zakázka</th><th>Úspěšnost</th></tr></thead>
              <tbody>{reps.map((r) => <tr key={r.t.id}><td>{r.t.full_name}</td><td>{r.leads}</td><td>{r.calls}</td><td>{r.won}</td><td>{pct(r.won, r.leads)}</td></tr>)}</tbody>
            </table>
          )}
        </section>
        <section className="ax-panel">
          <h2>Vytížení týmu</h2>
          {engineers.length === 0 ? <p className="ax-muted">Žádní inženýři v týmu. Přidejte je v „Lidé a oprávnění“ a přiřaďte k projektům.</p> : (
            <ul className="ax-bars">
              {engineers.map(({ t, n }) => <li key={t.id}><span>{t.full_name} <small className="ax-muted">{ROLE_LABEL[t.role]}</small></span><b className={n >= 4 ? "ax-late" : ""}>{n} / 4</b></li>)}
            </ul>
          )}
        </section>
      </div>
      {open && <LeadDrawer lead={open} onClose={() => setOpenId(null)} />}
    </>
  );
}

function Kpi({ label, value, alert, small }: { label: string; value: number | string; alert?: boolean; small?: boolean }) {
  return (
    <div className={`ax-kpi ${alert ? "is-alert" : ""}`}>
      <span>{label}</span>
      <b className={small ? "is-small" : ""}>{value}</b>
    </div>
  );
}

function FunnelTable({ rows, first }: { rows: [string, { leads: number; calls: number; pilots: number }][]; first: string }) {
  if (!rows.length) return <p className="ax-muted">Zatím žádná data.</p>;
  return (
    <table className="ax-mini">
      <thead><tr><th>{first}</th><th>Poptávky</th><th>Hovor</th><th>Pilot</th><th>Poptávka → hovor</th></tr></thead>
      <tbody>
        {rows.map(([k, r]) => (
          <tr key={k}><td>{k}</td><td>{r.leads}</td><td>{r.calls}</td><td>{r.pilots}</td><td>{pct(r.calls, r.leads)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}
