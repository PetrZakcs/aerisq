"use client";

import { useMemo, useState } from "react";
import { insert, insertOne, logAudit } from "@/lib/admin/api";
import { CHANNEL_LABEL, monthlyBurn, mrr, pnl, roiByChannel, type BizInput } from "@/lib/admin/business";
import {
  AD_CHANNELS,
  EXPENSE_CATEGORIES,
  PERIOD_LABEL,
  dateCz,
  kc,
  num,
  todayIso,
  uid,
  type Candidate,
  type CeoTools,
  type Period,
  type PricingService,
  type Project,
} from "@/lib/admin/data";
import { ROLE_LABEL } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin, useRun } from "./AdminApp";

type Tab = "pnl" | "cashflow" | "runway" | "targets" | "pricing" | "hiring" | "plan";

export function useBiz(): BizInput {
  const { db, team, leads, ceo } = useAdmin();
  return useMemo(() => ({ invoices: db.invoices, projects: db.projects, clients: db.clients, rewards: db.rewards, team, leads, ceo }), [db, team, leads, ceo]);
}

/** CEO finance: profit, ROI per channel, cashflow, runway, targets, pricing, hiring, weekly plan. */
export default function FinanceView() {
  const [tab, setTab] = useState<Tab>("pnl");
  return (
    <>
      <PageHead title="Finance a plán" sub="Skutečná čísla z faktur, výplat a nákladů, které sem zapíšete. Nic se neodhaduje." />
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        items={[
          { key: "pnl", label: "Zisk a ROI" },
          { key: "cashflow", label: "Příjmy a náklady" },
          { key: "runway", label: "Runway" },
          { key: "targets", label: "Cíle" },
          { key: "pricing", label: "Ceník a nabídka" },
          { key: "hiring", label: "Nábor" },
          { key: "plan", label: "Týdenní plán" },
        ]}
      />
      {tab === "pnl" && <Pnl />}
      {tab === "cashflow" && <Cashflow />}
      {tab === "runway" && <Runway />}
      {tab === "targets" && <Targets />}
      {tab === "pricing" && <Pricing />}
      {tab === "hiring" && <Hiring />}
      {tab === "plan" && <WeeklyPlan />}
    </>
  );
}

function Kpi({ label, value, note, alert }: { label: string; value: string | number; note?: string; alert?: boolean }) {
  return (
    <div className={`ax-kpi ${alert ? "is-alert" : ""}`}>
      <span>{label}</span>
      <b className={String(value).length > 6 ? "is-small" : ""}>{value}</b>
      {note && <small className="ax-muted">{note}</small>}
    </div>
  );
}

function Pnl() {
  const biz = useBiz();
  const [period, setPeriod] = useState<Period>("month");
  const p = pnl(biz, period);
  const roi = roiByChannel(biz, period);
  const m = mrr(biz);
  const noCosts = !biz.team.some((t) => t.monthly_salary) && !(biz.ceo.cashflowCustomExpenses || []).length;

  return (
    <>
      <Tabs<Period> value={period} onChange={setPeriod} items={(["month", "quarter", "year", "all"] as Period[]).map((x) => ({ key: x, label: PERIOD_LABEL[x] }))} />
      <div className="ax-kpis">
        <Kpi label="Příjmy (zaplaceno)" value={kc(p.income)} note={p.customIncome ? `z toho mimo faktury ${kc(p.customIncome)}` : undefined} />
        <Kpi label="Náklady" value={kc(p.costs)} />
        <Kpi label="Zisk" value={kc(p.profit)} alert={p.profit < 0} />
        <Kpi label="Marže" value={p.margin === null ? "–" : `${p.margin} %`} />
        <Kpi label="MRR (paušály)" value={kc(m)} note="aktivní klienti s měsíčním paušálem" />
        <Kpi label="Nezaplacené faktury" value={kc(p.unpaid)} note={p.overdue.length ? `${p.overdue.length} po splatnosti` : undefined} alert={p.overdue.length > 0} />
        <Kpi label="Odložit na DPH (21 %)" value={kc(p.vatReserve)} />
        <Kpi label="Odložit na daň (15 %)" value={kc(p.taxReserve)} />
      </div>
      {noCosts && (
        <div className="ax-banner">Zisk je zatím jen příjem: chybí náklady. Zadejte měsíční náklad u lidí v „Lidé a oprávnění“ a pravidelné náklady v záložce „Příjmy a náklady“.</div>
      )}
      <div className="ax-grid-2">
        <section className="ax-panel">
          <h2>Skladba nákladů</h2>
          <ul className="ax-bars">
            <li><span>Mzdy a fixní náklady týmu</span><b>{kc(p.salaries)}</b></li>
            <li><span>Provize a odměny</span><b>{kc(p.rewards)}</b></li>
            <li><span>Pravidelné náklady (software, servery, reklama…)</span><b>{kc(p.recurring)}</b></li>
            <li><span>Jednorázové náklady</span><b>{kc(p.oneOff)}</b></li>
          </ul>
        </section>
        <section className="ax-panel">
          <h2>ROI reklamy podle kanálu</h2>
          {roi.length === 0 ? <p className="ax-muted">Zatím žádné poptávky ani výdaje na reklamu.</p> : (
            <table className="ax-mini">
              <thead><tr><th>Kanál</th><th>Výdaj</th><th>Poptávky</th><th>Cena za poptávku</th><th>Pilot/zakázka</th><th>Tržby</th><th>ROI</th></tr></thead>
              <tbody>
                {roi.map((r) => (
                  <tr key={r.channel}>
                    <td>{CHANNEL_LABEL[r.channel] || r.channel}</td>
                    <td>{r.spend ? kc(r.spend) : "–"}</td>
                    <td>{r.leads}</td>
                    <td>{r.cpl ? kc(r.cpl) : "–"}</td>
                    <td>{r.won}</td>
                    <td>{kc(r.revenue)}</td>
                    <td className={r.roi !== null && r.roi < 0 ? "ax-late" : ""}>{r.roi === null ? "–" : `${r.roi} %`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="ax-small ax-muted">Výdaje zadáte v „Příjmy a náklady“ jako kategorii Reklama s kanálem. Tržby se přiřazují podle e-mailu klienta a poptávky, takže jsou spíš spodní odhad.</p>
        </section>
      </div>
    </>
  );
}

function Cashflow() {
  const { ceo, saveCeo, role } = useAdmin();
  const { run, busy } = useRun();
  const [inc, setInc] = useState({ title: "", amount: "", type: "one_off", date: todayIso() });
  const [exp, setExp] = useState({ title: "", amount: "", category: "tools", channel: "meta", recurring: true, date: todayIso() });
  const incomes = ceo.cashflowCustomIncomes || [];
  const expenses = ceo.cashflowCustomExpenses || [];
  const readOnly = role !== "super_admin" && role !== "admin";

  return (
    <div className="ax-grid-2">
      <section className="ax-panel">
        <h2>Náklady</h2>
        {!readOnly && (
          <div className="ax-grid-form">
            <label className="ax-field">Co<input value={exp.title} onChange={(e) => setExp({ ...exp, title: e.target.value })} placeholder="např. Vercel Pro" /></label>
            <label className="ax-field">Kč<input inputMode="numeric" value={exp.amount} onChange={(e) => setExp({ ...exp, amount: e.target.value })} /></label>
            <label className="ax-field">Kategorie
              <select value={exp.category} onChange={(e) => setExp({ ...exp, category: e.target.value })}>
                {Object.entries(EXPENSE_CATEGORIES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            {exp.category === "ads" && (
              <label className="ax-field">Kanál
                <select value={exp.channel} onChange={(e) => setExp({ ...exp, channel: e.target.value })}>
                  {Object.entries(AD_CHANNELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </label>
            )}
            <label className="ax-check"><input type="checkbox" checked={exp.recurring} onChange={(e) => setExp({ ...exp, recurring: e.target.checked })} /> Každý měsíc</label>
            {!exp.recurring && <label className="ax-field">Datum<input type="date" value={exp.date} onChange={(e) => setExp({ ...exp, date: e.target.value })} /></label>}
            <button type="button" className="ax-btn ax-btn-dark ax-span" disabled={busy || !exp.title || !num(exp.amount)} onClick={() => void run("Náklad uložen", async () => {
              await saveCeo({ cashflowCustomExpenses: [...expenses, { id: uid("exp"), title: exp.title.trim(), amount: num(exp.amount), category: exp.category, channel: exp.category === "ads" ? exp.channel : undefined, recurring: exp.recurring, date: exp.recurring ? undefined : exp.date }] });
              setExp({ ...exp, title: "", amount: "" });
            })}>Přidat náklad</button>
          </div>
        )}
        <div className="ax-stack">
          {expenses.length === 0 && <p className="ax-muted">Zatím žádné náklady.</p>}
          {expenses.map((e) => (
            <div key={e.id} className="ax-line">
              <span><b>{kc(e.amount)}</b>{e.recurring ? "/měs." : ""} {e.title} <small className="ax-muted">{EXPENSE_CATEGORIES[e.category] || e.category}{e.channel ? ` · ${AD_CHANNELS[e.channel]}` : ""}{e.date ? ` · ${dateCz(e.date)}` : ""}</small></span>
              {!readOnly && <button type="button" className="ax-x" aria-label="Smazat" onClick={() => void run("Smazáno", () => saveCeo({ cashflowCustomExpenses: expenses.filter((x) => x.id !== e.id) }))}>×</button>}
            </div>
          ))}
        </div>
        <p className="ax-small ax-muted">Mzdy lidí se berou z „Lidé a oprávnění → Náklad“, provize z „Tým a odměny“. Nezadávejte je sem podruhé.</p>
      </section>

      <section className="ax-panel">
        <h2>Příjmy mimo faktury</h2>
        <p className="ax-small ax-muted">Faktury z projektů se počítají samy. Sem patří jen příjmy, které nejsou v projektech (např. paušál fakturovaný jinde).</p>
        {!readOnly && (
          <div className="ax-grid-form">
            <label className="ax-field">Co<input value={inc.title} onChange={(e) => setInc({ ...inc, title: e.target.value })} /></label>
            <label className="ax-field">Kč<input inputMode="numeric" value={inc.amount} onChange={(e) => setInc({ ...inc, amount: e.target.value })} /></label>
            <label className="ax-field">Typ
              <select value={inc.type} onChange={(e) => setInc({ ...inc, type: e.target.value })}>
                <option value="one_off">Jednorázový</option><option value="retainer">Měsíční paušál</option>
              </select>
            </label>
            <label className="ax-field">Datum<input type="date" value={inc.date} onChange={(e) => setInc({ ...inc, date: e.target.value })} /></label>
            <button type="button" className="ax-btn ax-btn-dark ax-span" disabled={busy || !inc.title || !num(inc.amount)} onClick={() => void run("Příjem uložen", async () => {
              await saveCeo({ cashflowCustomIncomes: [...incomes, { id: uid("inc"), title: inc.title.trim(), amount: num(inc.amount), type: inc.type, date: inc.date }] });
              setInc({ ...inc, title: "", amount: "" });
            })}>Přidat příjem</button>
          </div>
        )}
        <div className="ax-stack">
          {incomes.map((x) => (
            <div key={x.id} className="ax-line">
              <span><b>{kc(x.amount)}</b>{x.type === "retainer" ? "/měs." : ""} {x.title} <small className="ax-muted">{dateCz(x.date)}</small></span>
              {!readOnly && <button type="button" className="ax-x" aria-label="Smazat" onClick={() => void run("Smazáno", () => saveCeo({ cashflowCustomIncomes: incomes.filter((y) => y.id !== x.id) }))}>×</button>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Runway() {
  const biz = useBiz();
  const { ceo, saveCeo } = useAdmin();
  const { run, busy } = useRun();
  const [cash, setCash] = useState(String(ceo.runwayCashBalance || ""));
  const [sim, setSim] = useState({ retainer: ceo.runwaySimRetainerDeltaPct || 0, newClients: ceo.runwaySimNewClientsKczk || 0, marketing: ceo.runwaySimMarketingKczk || 0 });
  const [hires, setHires] = useState<string[]>([]);
  const positions = ceo.hiringPositions || [];
  const [pos, setPos] = useState({ title: "", cost: "" });

  const burn = monthlyBurn(biz);
  const income = mrr(biz);
  const simIncome = income * (1 + sim.retainer / 100) + sim.newClients * 1000;
  const simBurn = burn + sim.marketing * 1000 + positions.filter((p) => hires.includes(p.id)).reduce((s, p) => s + p.monthlyCost, 0);
  const net = income - burn;
  const simNet = simIncome - simBurn;
  const balance = num(cash);
  const months = (n: number) => (n >= 0 ? "∞ (v plusu)" : balance ? `${(balance / -n).toFixed(1)} měsíce` : "–");

  return (
    <>
      <section className="ax-panel">
        <h2>Peníze na účtu</h2>
        <div className="ax-row">
          <input inputMode="numeric" value={cash} onChange={(e) => setCash(e.target.value)} placeholder="Zůstatek v Kč" />
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy} onClick={() => void run("Uloženo", () => saveCeo({ runwayCashBalance: num(cash) }))}>Uložit</button>
        </div>
      </section>
      <div className="ax-kpis">
        <Kpi label="Měsíční pravidelný příjem" value={kc(income)} note="paušály klientů" />
        <Kpi label="Měsíční výdaje" value={kc(burn)} note="mzdy + pravidelné + průměr odměn" />
        <Kpi label="Měsíčně čistého" value={kc(net)} alert={net < 0} />
        <Kpi label="Vydržíme" value={months(net)} alert={net < 0 && balance / -net < 6} />
      </div>
      <section className="ax-panel">
        <h2>Co kdyby…</h2>
        <div className="ax-grid-form">
          <label className="ax-field">Změna paušálů (%)<input type="number" value={sim.retainer} onChange={(e) => setSim({ ...sim, retainer: Number(e.target.value) })} /></label>
          <label className="ax-field">Nový měsíční příjem (tis. Kč)<input type="number" value={sim.newClients} onChange={(e) => setSim({ ...sim, newClients: Number(e.target.value) })} /></label>
          <label className="ax-field">Marketing navíc (tis. Kč/měs.)<input type="number" value={sim.marketing} onChange={(e) => setSim({ ...sim, marketing: Number(e.target.value) })} /></label>
        </div>
        <h3 className="ax-sub">Nábor</h3>
        {positions.map((p) => (
          <label key={p.id} className="ax-check">
            <input type="checkbox" checked={hires.includes(p.id)} onChange={(e) => setHires(e.target.checked ? [...hires, p.id] : hires.filter((x) => x !== p.id))} />
            {p.title} ({kc(p.monthlyCost)}/měs.)
            <button type="button" className="ax-x" aria-label="Smazat pozici" onClick={() => void run("", () => saveCeo({ hiringPositions: positions.filter((x) => x.id !== p.id) }))}>×</button>
          </label>
        ))}
        <div className="ax-row ax-wrap">
          <input placeholder="Pozice" value={pos.title} onChange={(e) => setPos({ ...pos, title: e.target.value })} />
          <input placeholder="Náklad/měs." inputMode="numeric" value={pos.cost} onChange={(e) => setPos({ ...pos, cost: e.target.value })} />
          <button type="button" className="ax-btn" disabled={!pos.title || !num(pos.cost)} onClick={() => void run("Pozice přidána", async () => {
            await saveCeo({ hiringPositions: [...positions, { id: uid("pos"), title: pos.title.trim(), monthlyCost: num(pos.cost) }] });
            setPos({ title: "", cost: "" });
          })}>Přidat pozici</button>
        </div>
        <div className="ax-kpis">
          <Kpi label="Příjem po změně" value={kc(simIncome)} />
          <Kpi label="Výdaje po změně" value={kc(simBurn)} />
          <Kpi label="Čistého měsíčně" value={kc(simNet)} alert={simNet < 0} />
          <Kpi label="Vydržíme" value={months(simNet)} />
        </div>
        <button type="button" className="ax-btn" disabled={busy} onClick={() => void run("Scénář uložen", () => saveCeo({ runwaySimRetainerDeltaPct: sim.retainer, runwaySimNewClientsKczk: sim.newClients, runwaySimMarketingKczk: sim.marketing }))}>Uložit scénář</button>
      </section>
    </>
  );
}

function Targets() {
  const biz = useBiz();
  const { ceo, saveCeo } = useAdmin();
  const { run, busy } = useRun();
  const t = ceo.targets || {};
  const [v, setV] = useState({ month: String(t.month || ""), quarter: String(t.quarter || ""), year: String(t.year || "") });
  const rows: [keyof NonNullable<CeoTools["targets"]>, Period, string][] = [["month", "month", "Měsíc"], ["quarter", "quarter", "Kvartál"], ["year", "year", "Rok"]];

  return (
    <section className="ax-panel">
      <h2>Cíle tržeb</h2>
      <div className="ax-stack">
        {rows.map(([key, period, label]) => {
          const target = num(v[key]);
          const done = pnl(biz, period).income;
          const share = target ? Math.min(100, Math.round((done / target) * 100)) : 0;
          return (
            <div key={key} className="ax-target">
              <label className="ax-field">{label} (Kč)<input inputMode="numeric" value={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.value })} /></label>
              <div className="ax-progress"><i style={{ width: `${share}%` }} /></div>
              <small>{kc(done)} z {target ? kc(target) : "–"} {target ? `· ${share} %` : ""}</small>
            </div>
          );
        })}
      </div>
      <button type="button" className="ax-btn ax-btn-dark" disabled={busy} onClick={() => void run("Cíle uloženy", () => saveCeo({ targets: { month: num(v.month), quarter: num(v.quarter), year: num(v.year) } }))}>Uložit cíle</button>
      <p className="ax-small ax-muted">Cíle se ukládají do databáze, takže je uvidíte na každém zařízení (ve starém adminu byly jen v prohlížeči).</p>
    </section>
  );
}

const DEFAULT_SERVICE: PricingService = {
  id: "", name: "", discoveryDays: 2, discoveryRate: 1800, devsCount: 1, devDays: 8, devRateCost: 950, devRateSell: 1900,
  uiUxDays: 2, uiUxRate: 1200, aiDays: 2, aiRate: 1600, pmDays: 2, pmRate: 1100, aiComputeOneOff: 2000, aiComputeMonthly: 2500,
  retainerDevHours: 8, retainerDevRate: 1600,
};

/** Same formulas as the old admin: build price = 3× direct cost, floor 1.45×, discovery and retainer ±. */
function quote(s: PricingService) {
  const h = (d: number) => d * 8;
  const discovery = h(s.discoveryDays) * s.discoveryRate;
  const direct = h(s.devDays) * s.devsCount * s.devRateCost + h(s.uiUxDays) * s.uiUxRate + h(s.aiDays) * s.aiRate + h(s.pmDays) * s.pmRate + s.aiComputeOneOff;
  const build = Math.round(direct * 3);
  const buildFloor = Math.round(direct * 1.45);
  const retainer = Math.round(s.retainerDevHours * s.retainerDevRate + s.aiComputeMonthly * 1.5 + 2500);
  return {
    discovery, direct, build, buildFloor, retainer,
    retainerFloor: Math.round(retainer * 0.75),
    tcv: discovery + build + retainer * 12,
    tcvFloor: Math.round(discovery * 0.75) + buildFloor + Math.round(retainer * 0.75) * 12,
    hours: h(s.devDays) * s.devsCount + h(s.uiUxDays) + h(s.aiDays) + h(s.pmDays),
  };
}

function Pricing() {
  const { ceo, saveCeo, db, patchDb, go } = useAdmin();
  const { run, busy } = useRun();
  const services = ceo.pricingServices || [];
  const [s, setS] = useState<PricingService>(services[0] || { ...DEFAULT_SERVICE, id: uid("srv"), name: "Nová služba" });
  const [clientId, setClientId] = useState("");
  const [projectName, setProjectName] = useState("");
  const q = quote(s);
  const field = (k: keyof PricingService, label: string) => (
    <label className="ax-field" key={k}>{label}<input type="number" value={Number(s[k]) || 0} onChange={(e) => setS({ ...s, [k]: Number(e.target.value) })} /></label>
  );
  const pitch = `Nabídka: ${s.name}
Analýza a návrh: ${kc(q.discovery)} bez DPH
Vývoj a nasazení: ${kc(q.build)} bez DPH (${q.hours} hodin práce)
Provoz a rozvoj: ${kc(q.retainer)} měsíčně bez DPH
Celkem za první rok: ${kc(q.tcv)} bez DPH`;

  return (
    <div className="ax-grid-2">
      <section className="ax-panel">
        <div className="ax-section-head">
          <h2>Kalkulace</h2>
          <select value={s.id} onChange={(e) => { const x = services.find((y) => y.id === e.target.value); if (x) setS(x); }}>
            {!services.some((x) => x.id === s.id) && <option value={s.id}>{s.name || "Nová"} (neuloženo)</option>}
            {services.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </div>
        <label className="ax-field">Název služby<input value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} /></label>
        <div className="ax-grid-form">
          {field("discoveryDays", "Analýza (dny)")}{field("discoveryRate", "Analýza Kč/h")}
          {field("devsCount", "Vývojáři (počet)")}{field("devDays", "Vývoj (dny)")}
          {field("devRateCost", "Vývoj náklad Kč/h")}{field("devRateSell", "Vývoj prodej Kč/h")}
          {field("uiUxDays", "Design (dny)")}{field("uiUxRate", "Design Kč/h")}
          {field("aiDays", "AI specialista (dny)")}{field("aiRate", "AI Kč/h")}
          {field("pmDays", "PM a testování (dny)")}{field("pmRate", "PM Kč/h")}
          {field("aiComputeOneOff", "AI výpočty jednorázově")}{field("aiComputeMonthly", "AI výpočty měsíčně")}
          {field("retainerDevHours", "Provoz hodin/měs.")}{field("retainerDevRate", "Provoz Kč/h")}
        </div>
        <div className="ax-row ax-wrap">
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !s.name} onClick={() => void run("Služba uložena do ceníku", () => saveCeo({ pricingServices: services.some((x) => x.id === s.id) ? services.map((x) => (x.id === s.id ? s : x)) : [...services, s] }))}>Uložit do ceníku</button>
          <button type="button" className="ax-btn" onClick={() => setS({ ...DEFAULT_SERVICE, id: uid("srv"), name: "Nová služba" })}>Nová služba</button>
          {services.some((x) => x.id === s.id) && <button type="button" className="ax-btn" onClick={() => { if (confirm(`Smazat „${s.name}“ z ceníku?`)) void run("Smazáno", () => saveCeo({ pricingServices: services.filter((x) => x.id !== s.id) })); }}>Smazat</button>}
        </div>
      </section>
      <section className="ax-panel">
        <h2>Cena</h2>
        <ul className="ax-bars">
          <li><span>Přímé náklady vývoje</span><b>{kc(q.direct)}</b></li>
          <li><span>Analýza</span><b>{kc(q.discovery)}</b></li>
          <li><span>Vývoj: cílová cena (3× náklad)</span><b>{kc(q.build)}</b></li>
          <li><span>Vývoj: nejníž (1,45× náklad)</span><b>{kc(q.buildFloor)}</b></li>
          <li><span>Měsíční provoz</span><b>{kc(q.retainer)}</b></li>
          <li><span>Hodnota za 1. rok</span><b>{kc(q.tcv)}</b></li>
          <li><span>Hodnota za 1. rok, nejníž</span><b>{kc(q.tcvFloor)}</b></li>
        </ul>
        <label className="ax-field">Text pro klienta<textarea readOnly rows={6} value={pitch} /></label>
        <h3 className="ax-sub">Klient souhlasí? Založit projekt</h3>
        <div className="ax-grid-form">
          <label className="ax-field">Klient
            <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
              <option value="">Vyberte…</option>
              {db.clients.map((c) => <option key={c.id} value={c.id}>{c.company || c.name}</option>)}
            </select>
          </label>
          <label className="ax-field">Název projektu<input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder={s.name} /></label>
        </div>
        <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !clientId} onClick={() => {
          if (!confirm(`Založit projekt se 3 milníky a 2 fakturami (50/50 z ${kc(q.build)})? Klient je uvidí v portálu.`)) return;
          void run("Projekt založen", async () => {
            const day = (n: number) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
            const p = await insertOne<Project>("projects", { client_id: clientId, name: projectName.trim() || s.name, phase: 1, phase_0_visible: true, offer_summary: pitch });
            for (const [title, d] of [["Analýza a technický návrh", 7], ["Vývoj a napojení", 28], ["Testování, předání a spuštění", 45]] as const) {
              await insert("milestones", { project_id: p.id, title, due_date: day(d) });
            }
            const half = Math.round(q.build / 2);
            await insert("invoices", { project_id: p.id, amount: half, currency: "CZK", status: "unpaid", due_date: day(7) });
            await insert("invoices", { project_id: p.id, amount: q.build - half, currency: "CZK", status: "unpaid", due_date: day(45) });
            patchDb("projects", (r) => [p, ...r]);
            logAudit("create_project_from_offer", "projects", p.id, { price: q.build });
            go("clients", clientId);
          });
        }}>Založit projekt</button>
      </section>
    </div>
  );
}

const verdict = (c: Candidate) => {
  const score = c.techScore * 0.35 + c.cultureScore * 0.25 + c.commsScore * 0.2 + c.valueScore * 0.2;
  const label = score >= 4.2 ? "Určitě vzít" : score >= 3.5 ? "Vzít" : score < 2.8 ? "Nebrat" : "Prověřit";
  return { score: score.toFixed(1), label, cls: score >= 3.5 ? "ax-st-won" : score < 2.8 ? "ax-st-bad" : "ax-st-new" };
};

function Hiring() {
  const { ceo, saveCeo, db, go } = useAdmin();
  const { run, busy } = useRun();
  const list = ceo.hiringCandidates || [];
  const blank: Candidate = { id: "", name: "", role: "", stage: "screening", techScore: 3, cultureScore: 3, commsScore: 3, valueScore: 3, salary: 0, notes: "" };
  const [c, setC] = useState<Candidate>(blank);
  const score = (k: keyof Candidate, label: string) => (
    <label className="ax-field" key={k}>{label}
      <select value={Number(c[k])} onChange={(e) => setC({ ...c, [k]: Number(e.target.value) })}>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}</select>
    </label>
  );
  return (
    <>
      <section className="ax-panel">
        <h2>Ohodnotit kandidáta</h2>
        <p className="ax-small ax-muted">Přihlášky z webu najdete ve „Web a kariéra“ ({db.applications.length}). <button type="button" className="ax-link-btn" onClick={() => go("web")}>Otevřít</button></p>
        <div className="ax-grid-form">
          <label className="ax-field">Jméno<input value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /></label>
          <label className="ax-field">Pozice<input value={c.role} onChange={(e) => setC({ ...c, role: e.target.value })} /></label>
          {score("techScore", "Odbornost (35 %)")}{score("cultureScore", "Sedí k nám (25 %)")}
          {score("commsScore", "Komunikace (20 %)")}{score("valueScore", "Cena/přínos (20 %)")}
          <label className="ax-field">Představa Kč/měs.<input inputMode="numeric" value={c.salary || ""} onChange={(e) => setC({ ...c, salary: num(e.target.value) })} /></label>
          <label className="ax-field ax-span">Poznámka<input value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} /></label>
        </div>
        <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !c.name} onClick={() => void run("Kandidát uložen", async () => {
          const next = c.id ? list.map((x) => (x.id === c.id ? c : x)) : [...list, { ...c, id: uid("cand") }];
          await saveCeo({ hiringCandidates: next });
          setC(blank);
        })}>{c.id ? "Uložit změny" : "Přidat"}</button>
      </section>
      <section className="ax-panel">
        <h2>Kandidáti ({list.length})</h2>
        {list.length === 0 && <p className="ax-muted">Zatím nikdo.</p>}
        <div className="ax-stack">
          {[...list].sort((a, b) => Number(verdict(b).score) - Number(verdict(a).score)).map((x) => {
            const v = verdict(x);
            return (
              <div key={x.id} className="ax-line">
                <span><b>{x.name}</b> <small className="ax-muted">{x.role}{x.salary ? ` · ${kc(x.salary)}/měs.` : ""}</small>{x.notes && <span className="ax-sub">{x.notes}</span>}</span>
                <span className="ax-row">
                  <i className={`ax-pill ${v.cls}`}>{v.score} · {v.label}</i>
                  <button type="button" className="ax-btn ax-btn-sm" onClick={() => setC(x)}>Upravit</button>
                  <button type="button" className="ax-x" aria-label="Smazat" onClick={() => void run("Smazáno", () => saveCeo({ hiringCandidates: list.filter((y) => y.id !== x.id) }))}>×</button>
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

const VISIBLE_ROLES = ["admin", "editor", "sales", "developer", "product_manager"] as const;

function WeeklyPlan() {
  const { ceo, saveCeo, me, role } = useAdmin();
  const { run, busy } = useRun();
  const pri = ceo.ceoPriorities || [];
  const blk = ceo.ceoBlockers || [];
  const [title, setTitle] = useState("");
  const [vis, setVis] = useState<string[]>([]);
  const [b, setB] = useState({ project: "", issue: "" });
  const canEdit = role === "super_admin" || role === "admin";

  return (
    <div className="ax-grid-2">
      <section className="ax-panel">
        <h2>Priority týdne</h2>
        {canEdit && (
          <>
            <div className="ax-row"><input className="ax-grow" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Co musí být tento týden hotové" />
              <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !title.trim()} onClick={() => void run("Přidáno", async () => {
                await saveCeo({ ceoPriorities: [...pri, { id: uid("pri"), title: title.trim(), completed: false, visibleTo: vis, createdById: me?.id || null }] });
                setTitle("");
              })}>Přidat</button>
            </div>
            <div className="ax-row ax-wrap ax-small">Uvidí i:
              {VISIBLE_ROLES.map((r) => <label key={r} className="ax-check"><input type="checkbox" checked={vis.includes(r)} onChange={(e) => setVis(e.target.checked ? [...vis, r] : vis.filter((x) => x !== r))} />{ROLE_LABEL[r]}</label>)}
            </div>
          </>
        )}
        <ul className="ax-checklist">
          {pri.map((p) => (
            <li key={p.id} className={p.completed ? "is-done" : ""}>
              <label className="ax-check">
                <input type="checkbox" checked={p.completed} disabled={!canEdit} onChange={() => void run("", () => saveCeo({ ceoPriorities: pri.map((x) => (x.id === p.id ? { ...x, completed: !x.completed } : x)) }))} />
                {p.title}
              </label>
              {canEdit && <button type="button" className="ax-x" aria-label="Smazat" onClick={() => void run("", () => saveCeo({ ceoPriorities: pri.filter((x) => x.id !== p.id) }))}>×</button>}
            </li>
          ))}
        </ul>
      </section>
      <section className="ax-panel">
        <h2>Co nás brzdí</h2>
        {canEdit && (
          <div className="ax-row ax-wrap">
            <input placeholder="Projekt / oblast" value={b.project} onChange={(e) => setB({ ...b, project: e.target.value })} />
            <input className="ax-grow" placeholder="Problém" value={b.issue} onChange={(e) => setB({ ...b, issue: e.target.value })} />
            <button type="button" className="ax-btn ax-btn-dark" disabled={busy || !b.issue.trim()} onClick={() => void run("Přidáno", async () => {
              await saveCeo({ ceoBlockers: [...blk, { id: uid("blk"), project: b.project.trim(), issue: b.issue.trim(), resolved: false, visibleTo: vis, createdById: me?.id || null }] });
              setB({ project: "", issue: "" });
            })}>Přidat</button>
          </div>
        )}
        <ul className="ax-checklist">
          {blk.map((x) => (
            <li key={x.id} className={x.resolved ? "is-done" : ""}>
              <label className="ax-check">
                <input type="checkbox" checked={x.resolved} disabled={!canEdit} onChange={() => void run("", () => saveCeo({ ceoBlockers: blk.map((y) => (y.id === x.id ? { ...y, resolved: !y.resolved } : y)) }))} />
                <b>{x.project}</b> {x.issue}
              </label>
              {canEdit && <button type="button" className="ax-x" aria-label="Smazat" onClick={() => void run("", () => saveCeo({ ceoBlockers: blk.filter((y) => y.id !== x.id) }))}>×</button>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
