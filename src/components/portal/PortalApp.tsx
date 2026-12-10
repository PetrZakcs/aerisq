"use client";

// New client portal (/portal). Shows only what is really tracked for the client's projects:
// phase, milestones, weekly update, offer, invoices, documents, messages and team.
// The old public/portal.html stays reachable at /portal.html until this one is approved.

import { useCallback, useEffect, useState } from "react";
import type { Client, Doc, Invoice, Message, Milestone, Project, ProjectTeam, Report } from "@/lib/admin/data";
import { AuthError, api, changePassword, loadSession, loginWithPassword, logout, requestLink, rows, sessionFromHash, setMode, type Mode } from "@/lib/portal/api";
import PortalProject from "./PortalProject";

export interface LiveInvoice { id?: string | number; number?: string; total?: number; amount?: number; currency?: string; status?: string; due_date?: string; public_html_url?: string; pdf_url?: string }
export interface TrelloItem { name: string; status?: string; date?: string }
export interface ClientWeekly { week_start: string; summary: string | null; client_todo: string | null; loom_video_url: string | null }

export interface PortalData {
  client: Client;
  projects: Project[];
  milestones: Milestone[];
  invoices: Invoice[];
  documents: Doc[];
  messages: Message[];
  team: ProjectTeam[];
  reports: (Report & { google_doc_url?: string | null })[];
  liveInvoices: LiveInvoice[];
  progress: Record<string, TrelloItem[]>;
  weekly: Record<string, ClientWeekly | null>;
}

type Phase = "boot" | "login" | "app" | "suspended" | "error";

export default function PortalApp() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [mode, setModeState] = useState<Mode>("client");
  const [data, setData] = useState<PortalData | null>(null);
  const [error, setError] = useState("");
  const [showAccount, setShowAccount] = useState(false);

  const load = useCallback(async (m: Mode) => {
    try {
      const previewId = m === "staff" ? new URLSearchParams(window.location.search).get("client_id") || "" : "";
      const clientFilter = previewId ? `&id=eq.${encodeURIComponent(previewId)}` : "";
      const clients = await rows<Client>("clients", clientFilter);
      const client = clients[0];
      if (!client) {
        setPhase("suspended");
        return;
      }
      const projects = (await rows<Project>("projects", `&client_id=eq.${client.id}&order=created_at.desc`)) || [];
      const ids = projects.map((p) => p.id);
      const inIds = ids.length ? `&project_id=in.(${ids.join(",")})` : "&project_id=eq.00000000-0000-0000-0000-000000000000";
      const [milestones, invoices, documents, messages, team, reports] = await Promise.all([
        rows<Milestone>("milestones", `${inIds}&order=due_date.asc`),
        rows<Invoice>("invoices", `${inIds}&order=due_date.asc`),
        rows<Doc>("documents", `${inIds}&order=created_at.desc`),
        rows<Message>("messages", `${inIds}&order=created_at.asc`),
        rows<ProjectTeam>("project_team", `${inIds}&order=sort_order.asc`),
        rows<Report>("project_reports", `${inIds}&order=created_at.desc`),
      ]);
      // Fakturoid invoices, Trello cards and the client's weekly update come through the server,
      // which checks ownership; for a staff preview they simply stay empty.
      const [live, progressList, weeklyList] = await Promise.all([
        m === "client" ? api<{ invoices?: LiveInvoice[] }>("/api/portal-document-url?kind=invoices").catch(() => ({ invoices: [] })) : Promise.resolve({ invoices: [] }),
        Promise.all(ids.map((id) => api<{ items?: TrelloItem[] }>(`/api/portal-document-url?kind=progress&projectId=${encodeURIComponent(id)}`).catch(() => ({ items: [] })))),
        Promise.all(ids.map((id) => (m === "client" ? api<{ update?: ClientWeekly | null }>(`/api/portal-document-url?kind=weekly-update&projectId=${encodeURIComponent(id)}`).catch(() => ({ update: null })) : Promise.resolve({ update: null })))),
      ]);
      setData({
        client,
        projects,
        milestones,
        invoices,
        documents,
        messages,
        team,
        reports,
        liveInvoices: Array.isArray(live.invoices) ? live.invoices : [],
        progress: Object.fromEntries(ids.map((id, i) => [id, Array.isArray(progressList[i].items) ? progressList[i].items! : []])),
        weekly: Object.fromEntries(ids.map((id, i) => [id, weeklyList[i].update || null])),
      });
      setPhase("app");
    } catch (e) {
      if (e instanceof AuthError) {
        logout();
        setPhase("login");
      } else {
        setError("Portál se nepodařilo načíst. Zkuste stránku obnovit.");
        setPhase("error");
      }
    }
  }, []);

  useEffect(() => {
    (async () => {
      const params = new URLSearchParams(window.location.search);
      // Team preview from the admin: read-only, with the admin login.
      const m: Mode = params.get("client_id") && loadSession("staff") ? "staff" : "client";
      setMode(m);
      setModeState(m);
      if (m === "client" && window.location.hash.includes("access_token=")) {
        try {
          await sessionFromHash(window.location.hash);
        } catch (e) {
          setError((e as Error).message);
        }
        // Never leave the token in the address bar or browser history.
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      if (loadSession(m)) await load(m);
      else setPhase("login");
    })();
  }, [load]);

  const signOut = () => {
    logout();
    setData(null);
    setShowAccount(false);
    setPhase("login");
  };

  if (phase === "boot") return <div className="ax-app pt-app pt-center"><p className="ax-muted">Načítám portál…</p></div>;
  if (phase === "login") return <Login initialError={error} onDone={() => load("client")} />;

  return (
    <div className="ax-app pt-app">
      {mode === "staff" && (
        <div className="pt-staffbar">
          Náhled pro tým: takhle portál vidí klient. Odesílání je tady vypnuté.
          <a href="/admin">← Zpět do adminu</a>
        </div>
      )}
      <header className="pt-top">
        <div className="pt-top-in">
          <div className="pt-brand">
            {data?.client.logo_url && /^https:\/\//i.test(data.client.logo_url) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.client.logo_url} alt="" />
            ) : null}
            <span className="ax-logo">Aeris<b>Q</b><span>portál</span></span>
          </div>
          {phase === "app" && mode === "client" && (
            <div className="ax-row">
              <button className="ax-btn ax-btn-sm" onClick={() => setShowAccount((v) => !v)} aria-expanded={showAccount}>Můj účet</button>
              <button className="ax-link-btn" onClick={signOut}>Odhlásit</button>
            </div>
          )}
        </div>
      </header>

      <main className="pt-main">
        {phase === "error" && <p className="ax-banner ax-banner-err">{error}</p>}
        {phase === "suspended" && (
          <div className="ax-empty">
            {mode === "staff"
              ? "Tohoto klienta se nepodařilo načíst."
              : "K vašemu účtu teď není přiřazený žádný aktivní klientský profil. Ozvěte se prosím svému kontaktu v AerisQ."}
            {mode === "client" && <p><button className="ax-link-btn" onClick={signOut}>Odhlásit</button></p>}
          </div>
        )}
        {phase === "app" && data && (
          <>
            {showAccount && <Account client={data.client} onClose={() => setShowAccount(false)} onSaved={() => load(mode)} />}
            <PortalProject data={data} readOnly={mode === "staff"} reload={() => load(mode)} />
          </>
        )}
      </main>
    </div>
  );
}

function Login({ initialError, onDone }: { initialError: string; onDone: () => void }) {
  const [tab, setTab] = useState<"link" | "password">("link");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hp, setHp] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      if (tab === "link") {
        await requestLink(email.trim(), hp);
        setSent(true);
      } else {
        await loginWithPassword(email.trim(), password);
        onDone();
      }
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  };

  return (
    <div className="ax-app pt-app pt-center">
      <form className="ax-login pt-login" onSubmit={submit}>
        <div className="ax-logo">Aeris<b>Q</b><span>portál pro klienty</span></div>
        {sent ? (
          <>
            <h1>Zkontrolujte e-mail</h1>
            <p className="ax-muted">Pokud je {email} u nás vedený jako klient, přijde vám za chvíli odkaz pro přihlášení. Platí jednu hodinu.</p>
            <p className="ax-muted ax-small">Nic nepřišlo? Podívejte se do spamu, nebo <button type="button" className="ax-link-btn" onClick={() => setSent(false)}>to zkuste znovu</button>.</p>
          </>
        ) : (
          <>
            <h1>Přihlášení</h1>
            <div className="ax-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={tab === "link"} className={tab === "link" ? "is-on" : ""} onClick={() => setTab("link")}>Odkaz e-mailem</button>
              <button type="button" role="tab" aria-selected={tab === "password"} className={tab === "password" ? "is-on" : ""} onClick={() => setTab("password")}>Heslo</button>
            </div>
            <label className="ax-field">
              E-mail, na který přišla pozvánka
              <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            {tab === "password" && (
              <label className="ax-field">
                Heslo
                <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </label>
            )}
            {/* Bots fill every field; people never see this one. */}
            <input className="pt-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} />
            {error && <p className="ax-err">{error}</p>}
            <button className="ax-btn ax-btn-dark" disabled={busy}>{busy ? "Moment…" : tab === "link" ? "Poslat přihlašovací odkaz" : "Přihlásit se"}</button>
            <p className="ax-muted ax-small">{tab === "link" ? "Bez hesla: pošleme vám odkaz, kterým se přihlásíte jedním kliknutím." : "Heslo si nastavíte v portálu v sekci Můj účet."}</p>
          </>
        )}
      </form>
    </div>
  );
}

function Account({ client, onClose, onSaved }: { client: Client; onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState(client.name || "");
  const [phone, setPhone] = useState(client.phone || "");
  const [pw, setPw] = useState("");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    setNote(null);
    try {
      await fn();
      setNote({ ok: true, text: ok });
    } catch (e) {
      setNote({ ok: false, text: (e as Error).message });
    }
    setBusy(false);
  };

  return (
    <section className="ax-panel pt-account">
      <div className="ax-section-head">
        <h2>Můj účet</h2>
        <button className="ax-link-btn" onClick={onClose}>Zavřít</button>
      </div>
      <div className="ax-grid-2">
        <form className="ax-stack" onSubmit={(e) => { e.preventDefault(); run(async () => { await api("/api/portal-document-url?kind=update-my-profile", { name, phone }); onSaved(); }, "Kontakt je uložený."); }}>
          <label className="ax-field">Jméno<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
          <label className="ax-field">Telefon<input value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
          <button className="ax-btn" disabled={busy}>Uložit kontakt</button>
        </form>
        <form className="ax-stack" onSubmit={(e) => { e.preventDefault(); if (pw.length < 8) { setNote({ ok: false, text: "Heslo musí mít aspoň 8 znaků." }); return; } run(async () => { await changePassword(pw); setPw(""); }, "Heslo je nastavené. Příště se můžete přihlásit i heslem."); }}>
          <label className="ax-field">Nové heslo<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" placeholder="Aspoň 8 znaků" /></label>
          <button className="ax-btn" disabled={busy}>Nastavit heslo</button>
          <p className="ax-muted ax-small">Nepovinné. Bez hesla se dál přihlásíte odkazem z e-mailu.</p>
        </form>
      </div>
      {note && <p className={note.ok ? "ax-banner" : "ax-banner ax-banner-err"}>{note.text}</p>}
    </section>
  );
}
