import type { QuizAnswer, QuizMeta, QuizQuestion } from "@/lib/careersQuiz";
// Row types for every table the admin works with, plus shared number helpers.
// Columns mirror what the old public/admin.html reads and writes, so both admins stay compatible.

export interface Client {
  id: string;
  created_at: string;
  name: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  logo_url: string | null;
  brand_color: string | null;
  status: string | null;
  notes: string | null;
  assigned_to: string | null;
  auth_user_id: string | null;
  fakturoid_subject_id: number | null;
  collaboration_start_date: string | null;
  monthly_retainer?: number | null;
}

export interface Project {
  id: string;
  created_at: string;
  client_id: string;
  name: string;
  phase: number;
  target_date: string | null;
  phase_0_visible: boolean | null;
  offer_summary: string | null;
  trello_board_id: string | null;
  engineer_id?: string | null;
}

export interface Milestone { id: string; project_id: string; title: string; due_date: string | null; created_at?: string }
export interface Invoice { id: string; project_id: string; amount: number; currency: string; status: string; due_date: string | null; created_at?: string }
export interface Message { id: string; project_id: string; sender: string; body: string; created_at: string }
export interface Doc { id: string; project_id: string; title: string; category: string; storage_path: string; created_at: string; status?: string | null; client_note?: string | null }
export interface ProjectTeam { id: string; project_id: string; name: string; role_label: string; photo_path: string | null; sort_order: number }
export interface Weekly { id: string; project_id: string; week_start: string; summary: string | null; client_todo: string | null; internal_todo: string | null; loom_video_url: string | null; created_by: string | null }
export interface Report { id: string; project_id: string; title: string; created_at: string; url?: string | null; slug?: string | null }
export interface Reward { id: string; team_member_id: string; amount: number; currency: string; note: string | null; created_at: string }
export interface AuditEntry { id: string; created_at: string; action: string; table_name: string | null; record_id: string | null; actor_type?: string | null; actor_id?: string | null; detail?: unknown }
export interface ServerError { id: string; created_at: string; source: string; message: string }
export interface AbEvent { id: string; created_at: string; test_name: string; variant: string; event: string; sector?: string | null }
export interface Application { id: string; created_at: string; name: string; email: string; role_interest?: string | null; message?: string | null; why_us?: string | null; cv_link?: string | null; linkedin?: string | null; comp_expectation?: string | null; status?: string | null; notes?: string | null; answers?: QuizAnswer[] | null; test_meta?: QuizMeta | null; role_id?: string | null }
export interface Booking { id: string; created_at: string; service?: string | null; invitee_name?: string | null; invitee_email?: string | null; roi_context?: string | null; notes?: string | null }
export interface Subscriber { id: string; created_at: string; email: string }
export interface JobRole { id: string; created_at: string; title: string; stack: string | null; description: string | null; title_en?: string | null; stack_en?: string | null; active?: boolean | null; sort_order?: number | null; questions?: QuizQuestion[] | null }
export interface ArticleRow {
  id: string;
  created_at?: string;
  updated_at?: string;
  slug: string;
  title: string;
  description: string | null;
  sector: string | null;
  published: string | null;
  read_minutes: number | null;
  related_label: string | null;
  related_href: string | null;
  body: unknown;
  status: string;
}

/** Everything the CEO tools keep in site_settings.main.settings.ceo_tools. */
export interface CeoTools {
  runwayCashBalance?: number;
  runwaySimRetainerDeltaPct?: number;
  runwaySimNewClientsKczk?: number;
  runwaySimMarketingKczk?: number;
  cashflowCustomIncomes?: { id: string; title: string; amount: number; type?: string; clientName?: string; date?: string }[];
  cashflowCustomExpenses?: { id: string; title: string; amount: number; category: string; channel?: string; recurring?: boolean; date?: string }[];
  hiringPositions?: { id: string; title: string; monthlyCost: number }[];
  hiringCandidates?: Candidate[];
  ceoPriorities?: { id: string; title: string; completed: boolean; owner?: string; visibleTo?: string[]; createdById?: string | null }[];
  ceoBlockers?: { id: string; project: string; issue: string; resolved: boolean; resolvedNote?: string; visibleTo?: string[]; createdById?: string | null }[];
  targets?: { month?: number; quarter?: number; year?: number };
  pricingServices?: PricingService[];
  /** Per team member: how many running projects they can carry and whether they are available. */
  teamCapacity?: Record<string, { capacity?: number; status?: "available" | "busy" | "away"; freeFrom?: string; note?: string }>;
}

export interface Candidate {
  id: string;
  decision?: string;
  name: string;
  role: string;
  stage: string;
  techScore: number;
  cultureScore: number;
  commsScore: number;
  valueScore: number;
  salary: number;
  notes: string;
}

export interface PricingService {
  id: string;
  name: string;
  discoveryDays: number;
  discoveryRate: number;
  devsCount: number;
  devDays: number;
  devRateCost: number;
  devRateSell: number;
  uiUxDays: number;
  uiUxRate: number;
  aiDays: number;
  aiRate: number;
  pmDays: number;
  pmRate: number;
  aiComputeOneOff: number;
  aiComputeMonthly: number;
  retainerDevHours: number;
  retainerDevRate: number;
  category?: string;
  includeDiscovery?: boolean;
  includeUiUx?: boolean;
  includeAi?: boolean;
  includePm?: boolean;
  hasSupport?: boolean;
}

export const PHASES = ["Nabídka", "Analýza", "Vývoj", "Provoz"];
export const DOC_CATEGORIES: Record<string, string> = { general: "Obecný dokument", offer: "Nabídka", contract: "Smlouva", invoice_file: "Faktura" };
export const EXPENSE_CATEGORIES: Record<string, string> = {
  salaries: "Mzdy a odměny",
  servers: "Servery a cloud",
  ai_tokens: "AI tokeny",
  tools: "Software",
  rent: "Kancelář",
  legal: "Účetní a právník",
  ads: "Reklama",
  other: "Ostatní",
};
export const AD_CHANNELS: Record<string, string> = { meta: "Meta (FB/IG)", linkedin: "LinkedIn", google: "Google", other: "Jiné" };

export const kc = (n: number) => `${Math.round(n || 0).toLocaleString("cs-CZ")} Kč`;
export const num = (v: string | number | null | undefined) => Number(String(v ?? "").replace(/[^0-9.-]/g, "")) || 0;
export const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)} %` : "–");
export const uid = (p: string) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const dateCz = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString("cs-CZ") : "–");
export const todayIso = () => new Date().toISOString().slice(0, 10);

export type Period = "week" | "month" | "quarter" | "year" | "all";
export const PERIOD_LABEL: Record<Period, string> = { week: "Tento týden", month: "Tento měsíc", quarter: "Tento kvartál", year: "Tento rok", all: "Celkově" };

/** Start of the period, or null for "all". */
export function periodStart(p: Period, now = new Date()): Date | null {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  if (p === "week") d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  else if (p === "month") d.setDate(1);
  else if (p === "quarter") d.setMonth(Math.floor(d.getMonth() / 3) * 3, 1);
  else if (p === "year") d.setMonth(0, 1);
  else return null;
  return d;
}

export function inPeriod(iso: string | null | undefined, p: Period) {
  const start = periodStart(p);
  if (!start) return true;
  if (!iso) return false;
  return new Date(iso) >= start;
}

/** How many months of fixed costs fall into the period (for profit = revenue − costs). */
export function periodMonths(p: Period, firstActivity?: string) {
  if (p === "week") return 7 / 30.4;
  if (p === "month") return new Date().getDate() / 30.4;
  if (p === "quarter") {
    const s = periodStart("quarter")!;
    return (Date.now() - s.getTime()) / (30.4 * 86400000);
  }
  if (p === "year") return (new Date().getMonth() + new Date().getDate() / 30.4);
  if (!firstActivity) return 0;
  return Math.max(0, (Date.now() - new Date(firstActivity).getTime()) / (30.4 * 86400000));
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number | null | undefined)[][]) {
  const csv = "﻿" + [headers, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
