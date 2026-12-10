"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { AuthError, loadSession, login, logout, pendingMfaFactor, saveCeoTools, select, selectSoft, verifyMfa, type Session } from "@/lib/admin/api";
import {
  ROLE_LABEL,
  isEngineer,
  isOverdue,
  leadFromAudit,
  leadFromDemo,
  resolveRole,
  type Lead,
  type Role,
  type TeamMember,
} from "@/lib/admin/model";
import type {
  AbEvent,
  ArticleRow,
  Application,
  AuditEntry,
  Booking,
  CeoTools,
  Client,
  Doc,
  Invoice,
  JobRole,
  Message,
  Milestone,
  Project,
  ProjectTeam,
  Report,
  Reward,
  ServerError,
  Subscriber,
  Weekly,
} from "@/lib/admin/data";
import Overview from "./Overview";
import LeadsView from "./LeadsView";
import SalesBoard from "./SalesBoard";
import ProjectsView from "./ProjectsView";
import ClientsView from "./ClientsView";
import DocumentsView from "./DocumentsView";
import FinanceView from "./FinanceView";
import TeamPayView from "./TeamPayView";
import UsersView from "./UsersView";
import StatsView from "./StatsView";
import DemosView from "./DemosView";
import WebView from "./WebView";
import AuditView from "./AuditView";
import AccountView from "./AccountView";
import RewardsView from "./RewardsView";
import CommandBar from "./CommandBar";

/** Everything loaded from Supabase. RLS decides what each role actually gets back. */
export interface Db {
  clients: Client[];
  projects: Project[];
  milestones: Milestone[];
  invoices: Invoice[];
  messages: Message[];
  documents: Doc[];
  projectTeam: ProjectTeam[];
  weekly: Weekly[];
  reports: Report[];
  rewards: Reward[];
  auditLog: AuditEntry[];
  serverErrors: ServerError[];
  abEvents: AbEvent[];
  applications: Application[];
  bookings: Booking[];
  subscribers: Subscriber[];
  jobRoles: JobRole[];
  articles: ArticleRow[];
  settings: Record<string, unknown>;
  ceo: CeoTools;
}

const EMPTY_DB: Db = {
  clients: [], projects: [], milestones: [], invoices: [], messages: [], documents: [], projectTeam: [], weekly: [],
  reports: [], rewards: [], auditLog: [], serverErrors: [], abEvents: [], applications: [], bookings: [], subscribers: [],
  jobRoles: [], articles: [], settings: {}, ceo: {},
};

interface AdminData {
  session: Session;
  role: Role;
  me: TeamMember | null;
  team: TeamMember[];
  leads: Lead[];
  db: Db;
  ceo: CeoTools;
  loading: boolean;
  reload: () => Promise<void>;
  /** Replaces one lead locally after a successful change, without refetching everything. */
  patchLead: (id: string, patch: Partial<Lead>) => void;
  /** Local edit of any loaded table (after the server confirmed the change). */
  patchDb: <K extends keyof Db>(key: K, fn: (rows: Db[K]) => Db[K]) => void;
  /** Saves the CEO tools blob into site_settings and keeps the rest of the settings intact. */
  saveCeo: (patch: Partial<CeoTools>) => Promise<void>;
  go: (s: SectionId, focus?: string) => void;
  focus: string | null;
  toast: (msg: string, kind?: "ok" | "err") => void;
}

const Ctx = createContext<AdminData | null>(null);
export function useAdmin() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAdmin outside AdminApp");
  return v;
}

export type SectionId =
  | "overview" | "leads" | "board" | "today" | "clients" | "projects" | "documents" | "finance" | "payouts"
  | "users" | "stats" | "demos" | "web" | "audit" | "account" | "rewards";

interface Section {
  id: SectionId;
  label: string;
  group: string;
  badge?: number;
}

function sectionsFor(role: Role, leads: Lead[], db: Db, meId: string | null): Section[] {
  const overdue = leads.filter(isOverdue).length;
  const waiting = new Set(
    db.messages.filter((m, i, all) => all.filter((x) => x.project_id === m.project_id).at(-1)?.id === m.id && m.sender === "client").map((m) => m.project_id),
  ).size;
  const mineNew = leads.filter((l) => l.assigned_to === meId && (l.stage === "new" || l.stage === "contacted")).length;
  const account: Section = { id: "account", label: "Můj účet", group: "Účet" };

  if (role === "sales") {
    return [
      { id: "today", label: "Dnes", group: "Obchod", badge: mineNew || undefined },
      { id: "board", label: "Moje poptávky", group: "Obchod" },
      { id: "clients", label: "Moji klienti", group: "Obchod" },
      { id: "demos", label: "Ukázky pro klienty", group: "Obchod" },
      { id: "rewards", label: "Moje odměny", group: "Účet" },
      account,
    ];
  }
  if (isEngineer(role)) {
    return [{ id: "projects", label: "Moje projekty", group: "Práce" }, account];
  }
  if (role === "viewer") {
    return [
      { id: "overview", label: "Přehled", group: "Firma" },
      { id: "leads", label: "Poptávky", group: "Obchod" },
      { id: "clients", label: "Klienti", group: "Klienti" },
      { id: "stats", label: "Statistiky", group: "Firma" },
      account,
    ];
  }
  if (role === "editor") {
    return [
      { id: "leads", label: "Poptávky", group: "Obchod", badge: overdue || undefined },
      { id: "board", label: "Obchod", group: "Obchod" },
      { id: "clients", label: "Klienti", group: "Klienti", badge: waiting || undefined },
      { id: "documents", label: "Dokumenty", group: "Klienti" },
      { id: "web", label: "Web a kariéra", group: "Nastavení" },
      account,
    ];
  }
  return [
    { id: "overview", label: "Přehled", group: "Firma" },
    { id: "finance", label: "Finance a plán", group: "Firma" },
    { id: "stats", label: "Statistiky a A/B", group: "Firma" },
    { id: "leads", label: "Poptávky", group: "Obchod", badge: overdue || undefined },
    { id: "board", label: "Obchod", group: "Obchod" },
    { id: "demos", label: "Ukázky pro klienty", group: "Obchod" },
    { id: "clients", label: "Klienti", group: "Klienti", badge: waiting || undefined },
    { id: "projects", label: "Projekty", group: "Klienti" },
    { id: "documents", label: "Dokumenty", group: "Klienti" },
    { id: "payouts", label: "Tým a odměny", group: "Tým" },
    { id: "users", label: "Lidé a oprávnění", group: "Tým" },
    { id: "web", label: "Web a kariéra", group: "Nastavení" },
    { id: "audit", label: "Záznam změn", group: "Nastavení" },
    account,
  ];
}

export default function AdminApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Reading localStorage must wait for the browser; the first render matches the server.
    const s = loadSession();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(s && !s.mfaPending ? s : null);
    setReady(true);
  }, []);

  if (!ready) return <div className="ax-app ax-center" />;
  if (!session) return <LoginScreen onLogin={setSession} />;
  return <Shell session={session} onLogout={() => { logout(); setSession(null); }} />;
}

function LoginScreen({ onLogin }: { onLogin: (s: Session) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [factor, setFactor] = useState<string | null>(null);
  const [code, setCode] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      if (factor) {
        onLogin(await verifyMfa(factor, code));
        return;
      }
      const s = await login(email.trim(), password);
      const f = await pendingMfaFactor();
      if (f) setFactor(f);
      else onLogin(s);
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Přihlášení se nepovedlo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ax-app ax-center">
      <form className="ax-login" onSubmit={submit}>
        <div className="ax-logo">Aeris<b>Q</b> <span>admin</span></div>
        <h1>Přihlášení</h1>
        {factor ? (
          <label>
            Kód z ověřovací aplikace
            <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} required autoFocus />
          </label>
        ) : (<>
        <label>
          E-mail
          <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Heslo
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        </>)}
        {err && <p className="ax-err">{err}</p>}
        <button className="ax-btn ax-btn-dark" disabled={busy}>{busy ? "Přihlašuji…" : factor ? "Ověřit" : "Přihlásit se"}</button>
        <p className="ax-muted ax-small">Klienti se přihlašují do <a href="/portal">klientského portálu</a>.</p>
      </form>
    </div>
  );
}

function Shell({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [db, setDb] = useState<Db>(EMPTY_DB);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [section, setSection] = useState<SectionId | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string; kind: "ok" | "err" }[]>([]);

  const toast = useCallback((msg: string, kind: "ok" | "err" = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const soft = <T,>(t: string, q = "") => selectSoft<T>(t, q);
      const [tm, audit, demo, clients, projects, milestones, invoices, messages, documents, projectTeam, weekly, reports, rewards, auditLog, serverErrors, abEvents, applications, bookings, subscribers, jobRoles, settingsRows, ceoRows, articles] =
        await Promise.all([
          select<TeamMember>("team_members", "&order=full_name.asc"),
          soft<Record<string, unknown>>("audit_requests", "&order=created_at.desc&limit=1000"),
          soft<Record<string, unknown>>("demo_leads", "&order=created_at.desc&limit=1000"),
          soft<Client>("clients", "&order=created_at.desc"),
          soft<Project>("projects", "&order=created_at.desc"),
          soft<Milestone>("milestones", "&order=due_date.asc.nullslast"),
          soft<Invoice>("invoices", "&order=due_date.asc.nullslast"),
          soft<Message>("messages", "&order=created_at.asc"),
          soft<Doc>("documents", "&order=created_at.desc"),
          soft<ProjectTeam>("project_team", "&order=sort_order.asc"),
          soft<Weekly>("weekly_updates", "&order=week_start.desc"),
          soft<Report>("project_reports", "&order=created_at.desc"),
          soft<Reward>("rep_rewards", "&order=created_at.desc"),
          soft<AuditEntry>("audit_log", "&order=created_at.desc&limit=200"),
          soft<ServerError>("server_errors", "&order=created_at.desc&limit=50"),
          soft<AbEvent>("ab_test_events", "&order=created_at.desc&limit=5000"),
          soft<Application>("applications", "&order=created_at.desc"),
          soft<Booking>("bookings", "&order=created_at.desc"),
          soft<Subscriber>("newsletter_subscribers", "&order=created_at.desc"),
          soft<JobRole>("job_roles", "&order=created_at.asc"),
          soft<{ settings: Record<string, unknown> }>("site_settings", "&id=eq.main"),
          soft<{ data: CeoTools }>("ceo_tools", "&id=eq.main"),
          soft<ArticleRow>("articles", "&order=published.desc.nullslast"),
        ]);
      setTeam(tm);
      setLeads(
        [...audit.map(leadFromAudit), ...demo.map(leadFromDemo)].sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        ),
      );
      setDb({
        clients, projects, milestones, invoices, messages, documents, projectTeam, weekly, reports, rewards, auditLog,
        serverErrors, abEvents, applications, bookings, subscribers, jobRoles, articles, settings: settingsRows[0]?.settings || {},
        // Until the SQL moves it, the CEO data may still sit in the public site_settings row.
        ceo: ceoRows[0]?.data || ((settingsRows[0]?.settings || {}).ceo_tools as CeoTools) || {},
      });
    } catch (e) {
      if (e instanceof AuthError) onLogout();
      else setError("Data se nepodařilo načíst. Zkuste obnovit stránku.");
    } finally {
      setLoading(false);
    }
  }, [onLogout]);

  useEffect(() => {
    // Initial data load after login.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const { role, me } = useMemo(() => resolveRole(session.email, team), [session.email, team]);
  const sections = sectionsFor(role, leads, db, me?.id || null);
  const current = section && sections.some((s) => s.id === section) ? section : sections[0]?.id;
  const ceo = db.ceo;

  const patchLead = useCallback((id: string, patch: Partial<Lead>) => {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);
  const patchDb = useCallback(<K extends keyof Db>(key: K, fn: (rows: Db[K]) => Db[K]) => {
    setDb((d) => ({ ...d, [key]: fn(d[key]) }));
  }, []);
  const saveCeo = useCallback(
    async (patch: Partial<CeoTools>) => {
      const next = { ...db.ceo, ...patch };
      await saveCeoTools(next as Record<string, unknown>);
      setDb((d) => ({ ...d, ceo: next }));
    },
    [db.ceo],
  );
  const go = useCallback((s: SectionId, f?: string) => {
    setSection(s);
    setFocus(f || null);
    setMenuOpen(false);
    setCmdOpen(false);
    window.scrollTo({ top: 0 });
  }, []);

  const value: AdminData = { session, role, me, team, leads, db, ceo, loading, reload, patchLead, patchDb, saveCeo, go, focus, toast };
  const groups = sections.reduce<Record<string, Section[]>>((acc, s) => ((acc[s.group] = acc[s.group] || []).push(s), acc), {});

  return (
    <Ctx.Provider value={value}>
      <div className={`ax-app ${menuOpen ? "is-menu" : ""}`}>
        <aside className="ax-side">
          <div className="ax-side-top">
            <div className="ax-logo">Aeris<b>Q</b></div>
            <button type="button" className="ax-search-btn" onClick={() => setCmdOpen(true)} aria-label="Hledat (Cmd+K)">
              Hledat… <kbd>⌘K</kbd>
            </button>
            <button type="button" className="ax-menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-label="Menu">
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
          <nav aria-label="Sekce">
            {Object.entries(groups).map(([g, list]) => (
              <div key={g} className="ax-nav-group">
                <span>{g}</span>
                {list.map((s) => (
                  <button key={s.id} type="button" className={s.id === current ? "is-on" : ""} onClick={() => go(s.id)}>
                    {s.label}
                    {s.badge ? <em>{s.badge}</em> : null}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <div className="ax-side-foot">
            <a href="/portal" className="ax-side-link" target="_blank" rel="noopener noreferrer">Klientský portál ↗</a>
            {(role === "super_admin" || role === "admin") && <a href="/admin.html" className="ax-side-link">Starý admin ↗</a>}
            <div className="ax-me">
              <strong>{me?.full_name || session.email}</strong>
              <span>{ROLE_LABEL[role]}</span>
            </div>
            <button type="button" className="ax-link-btn" onClick={onLogout}>Odhlásit</button>
          </div>
        </aside>
        <main className="ax-main">
          {error && <div className="ax-banner ax-banner-err">{error}</div>}
          {role === "viewer" && <div className="ax-banner">Máte přístup jen pro čtení.</div>}
          {current === "overview" && <Overview />}
          {current === "leads" && <LeadsView />}
          {current === "board" && <SalesBoard />}
          {current === "today" && <SalesBoard todayOnly />}
          {current === "clients" && <ClientsView />}
          {current === "projects" && <ProjectsView />}
          {current === "documents" && <DocumentsView />}
          {current === "finance" && <FinanceView />}
          {current === "payouts" && <TeamPayView />}
          {current === "users" && <UsersView />}
          {current === "stats" && <StatsView />}
          {current === "demos" && <DemosView />}
          {current === "web" && <WebView />}
          {current === "audit" && <AuditView />}
          {current === "account" && <AccountView />}
          {current === "rewards" && <RewardsView />}
        </main>
        {cmdOpen && <CommandBar sections={sections} onClose={() => setCmdOpen(false)} />}
        <div className="ax-toasts" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`ax-toast ${t.kind === "err" ? "is-err" : ""}`}>{t.msg}</div>
          ))}
        </div>
      </div>
    </Ctx.Provider>
  );
}

export function PageHead({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <header className="ax-head">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {actions && <div className="ax-head-actions">{actions}</div>}
    </header>
  );
}

/** Small sub-navigation used inside a section (Finance, Poptávky, …). */
export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { key: T; label: string; badge?: number }[] }) {
  return (
    <div className="ax-tabs" role="tablist">
      {items.map((i) => (
        <button key={i.key} type="button" role="tab" aria-selected={i.key === value} className={i.key === value ? "is-on" : ""} onClick={() => onChange(i.key)}>
          {i.label}
          {i.badge ? <em>{i.badge}</em> : null}
        </button>
      ))}
    </div>
  );
}

/** Runs an async change with a toast for the result. Returns true on success. */
export function useRun() {
  const { toast } = useAdmin();
  const [busy, setBusy] = useState(false);
  const run = useCallback(
    async (ok: string, fn: () => Promise<unknown>) => {
      setBusy(true);
      try {
        await fn();
        if (ok) toast(ok);
        return true;
      } catch (e) {
        toast(e instanceof Error ? e.message : "Změna se nepovedla.", "err");
        return false;
      } finally {
        setBusy(false);
      }
    },
    [toast],
  );
  return { run, busy };
}
