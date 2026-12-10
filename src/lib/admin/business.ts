// Business numbers for the CEO: revenue, costs, profit, MRR, ROI per ad channel, runway.
// Only real data from the database and from what the CEO typed in (ceo_tools). Nothing estimated.

import type { Lead, TeamMember } from "./model";
import { inPeriod, periodMonths, todayIso, type CeoTools, type Client, type Invoice, type Period, type Project, type Reward } from "./data";

export interface BizInput {
  invoices: Invoice[];
  projects: Project[];
  clients: Client[];
  rewards: Reward[];
  team: TeamMember[];
  leads: Lead[];
  ceo: CeoTools;
}

/** Invoices have no paid_at column, so the due date (or creation) stands in for "when the money came". */
const invoiceDate = (i: Invoice) => i.due_date || i.created_at || null;
const amount = (v: unknown) => Number(v || 0);

export function channelOf(utmSource: string) {
  const s = utmSource.toLowerCase();
  if (!s) return "web";
  if (/(facebook|fb|meta|instagram|ig)/.test(s)) return "meta";
  if (s.includes("linkedin")) return "linkedin";
  if (s.includes("google") || s.includes("adwords")) return "google";
  return "other";
}

export function pnl(b: BizInput, period: Period) {
  const revenue = b.invoices.filter((i) => i.status === "paid" && inPeriod(invoiceDate(i), period)).reduce((s, i) => s + amount(i.amount), 0);
  const customIncome = (b.ceo.cashflowCustomIncomes || []).filter((x) => inPeriod(x.date || null, period)).reduce((s, x) => s + amount(x.amount), 0);
  const unpaid = b.invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + amount(i.amount), 0);
  const overdue = b.invoices.filter((i) => i.status !== "paid" && i.due_date && i.due_date < todayIso());

  const first = [...b.invoices.map(invoiceDate), ...b.rewards.map((r) => r.created_at)].filter(Boolean).sort()[0] || undefined;
  const months = periodMonths(period, first || undefined);

  const rewards = b.rewards.filter((r) => inPeriod(r.created_at, period)).reduce((s, r) => s + amount(r.amount), 0);
  const salaries = b.team.reduce((s, t) => s + amount(t.monthly_salary), 0) * months;
  const expenses = b.ceo.cashflowCustomExpenses || [];
  const recurring = expenses.filter((e) => e.recurring).reduce((s, e) => s + amount(e.amount), 0) * months;
  const oneOff = expenses.filter((e) => !e.recurring && inPeriod(e.date || null, period)).reduce((s, e) => s + amount(e.amount), 0);
  const costs = rewards + salaries + recurring + oneOff;
  const income = revenue + customIncome;
  const profit = income - costs;
  return {
    revenue, customIncome, income, unpaid, overdue, rewards, salaries, recurring, oneOff, costs, profit,
    margin: income ? Math.round((profit / income) * 100) : null,
    vatReserve: Math.round(income * 0.21),
    taxReserve: Math.round(Math.max(0, profit) * 0.15),
  };
}

/** Monthly recurring revenue: client retainers plus custom incomes marked as retainer. */
export function mrr(b: BizInput) {
  const fromClients = b.clients.filter((c) => (c.status || "active") === "active").reduce((s, c) => s + amount(c.monthly_retainer), 0);
  const custom = (b.ceo.cashflowCustomIncomes || []).filter((x) => x.type === "retainer").reduce((s, x) => s + amount(x.amount), 0);
  return fromClients + custom;
}

export function monthlyBurn(b: BizInput) {
  const salaries = b.team.reduce((s, t) => s + amount(t.monthly_salary), 0);
  const recurring = (b.ceo.cashflowCustomExpenses || []).filter((e) => e.recurring).reduce((s, e) => s + amount(e.amount), 0);
  // Average rewards over the last 3 months.
  const since = Date.now() - 91 * 86400000;
  const rewards = b.rewards.filter((r) => new Date(r.created_at).getTime() >= since).reduce((s, r) => s + amount(r.amount), 0) / 3;
  return salaries + recurring + rewards;
}

/**
 * ROI per ad channel: ad spend (expenses with category "ads") against paid invoices of clients whose
 * e-mail matches a lead that came from that channel. Attribution is by e-mail only, so it is a floor.
 */
export function roiByChannel(b: BizInput, period: Period) {
  const spend: Record<string, number> = {};
  for (const e of b.ceo.cashflowCustomExpenses || []) {
    if (e.category !== "ads") continue;
    if (!e.recurring && !inPeriod(e.date || null, period)) continue;
    const ch = e.channel || "other";
    spend[ch] = (spend[ch] || 0) + amount(e.amount) * (e.recurring ? Math.max(1, periodMonths(period)) : 1);
  }
  const leadChannel = new Map<string, string>();
  for (const l of b.leads) if (l.email) leadChannel.set(l.email.toLowerCase(), channelOf(l.utmSource));

  const rows: Record<string, { leads: number; won: number; spend: number; revenue: number }> = {};
  const row = (ch: string) => (rows[ch] = rows[ch] || { leads: 0, won: 0, spend: 0, revenue: 0 });
  for (const l of b.leads.filter((x) => inPeriod(x.created_at, period))) {
    const r = row(channelOf(l.utmSource));
    r.leads++;
    if (l.stage === "won" || l.stage === "pilot") r.won++;
  }
  for (const [ch, v] of Object.entries(spend)) row(ch).spend += v;
  for (const c of b.clients) {
    const ch = c.email ? leadChannel.get(c.email.toLowerCase()) : undefined;
    if (!ch) continue;
    const ids = new Set(b.projects.filter((p) => p.client_id === c.id).map((p) => p.id));
    row(ch).revenue += b.invoices.filter((i) => ids.has(i.project_id) && i.status === "paid" && inPeriod(invoiceDate(i), period)).reduce((s, i) => s + amount(i.amount), 0);
  }
  return Object.entries(rows).map(([ch, r]) => ({
    channel: ch,
    ...r,
    cpl: r.leads && r.spend ? r.spend / r.leads : null,
    cac: r.won && r.spend ? r.spend / r.won : null,
    roi: r.spend ? Math.round(((r.revenue - r.spend) / r.spend) * 100) : null,
  })).sort((a, b2) => b2.leads - a.leads);
}

/** Paid revenue per client, grouped by the month the collaboration started (cohort LTV). */
export function cohorts(b: BizInput) {
  const map = new Map<string, { clients: number; revenue: number }>();
  for (const c of b.clients) {
    const key = (c.collaboration_start_date || c.created_at || "").slice(0, 7) || "?";
    const ids = new Set(b.projects.filter((p) => p.client_id === c.id).map((p) => p.id));
    const rev = b.invoices.filter((i) => ids.has(i.project_id) && i.status === "paid").reduce((s, i) => s + amount(i.amount), 0);
    const r = map.get(key) || { clients: 0, revenue: 0 };
    r.clients++;
    r.revenue += rev;
    map.set(key, r);
  }
  return [...map.entries()].sort((a, b2) => b2[0].localeCompare(a[0]));
}

export const CHANNEL_LABEL: Record<string, string> = { meta: "Meta (FB/IG)", linkedin: "LinkedIn", google: "Google", other: "Jiné", web: "Web bez reklamy" };
