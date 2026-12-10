"use client";

import { useMemo, useState } from "react";
import { update } from "@/lib/admin/api";
import { dateCz, downloadCsv, type Application } from "@/lib/admin/data";
import { isManager } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin, useRun } from "./AdminApp";
import { ArticlesEditor, JobRolesEditor } from "./WebContent";

type Tab = "applications" | "roles" | "articles" | "bookings" | "newsletter";

const APP_STATUS: Record<string, string> = { new: "Nová", reviewing: "Prochází se", interview: "Pohovor", hired: "Přijat/a", rejected: "Zamítnuto" };

/** Only http(s) links are rendered as links: a CV link is typed by an applicant (stored XSS risk). */
const safeUrl = (u?: string | null) => (u && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);

/** Careers page roles, job applications, booked calls and newsletter. */
export default function WebView() {
  const { db } = useAdmin();
  const [tab, setTab] = useState<Tab>("applications");
  const fresh = db.applications.filter((a) => !a.status || a.status === "new").length;

  return (
    <>
      <PageHead title="Web a kariéra" sub="Pozice na stránce Kariéra, články na blogu, přihlášky uchazečů, domluvené hovory a odběratelé novinek." />
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        items={[
          { key: "applications", label: "Přihlášky", badge: fresh || undefined },
          { key: "roles", label: `Pozice na webu (${db.jobRoles.length})` },
          { key: "articles", label: `Články (${db.articles.length})` },
          { key: "bookings", label: `Domluvené hovory (${db.bookings.length})` },
          { key: "newsletter", label: `Newsletter (${db.subscribers.length})` },
        ]}
      />

      {tab === "applications" && <ApplicationsPanel />}

      {tab === "roles" && <JobRolesEditor />}
      {tab === "articles" && <ArticlesEditor />}

      {tab === "bookings" && (
        db.bookings.length === 0 ? <div className="ax-empty">Žádné hovory z Calendly.</div> : (
          <table className="ax-mini">
            <thead><tr><th>Kdy přišlo</th><th>Kdo</th><th>Služba</th><th>Kontext</th></tr></thead>
            <tbody>
              {db.bookings.map((b) => (
                <tr key={b.id}><td>{dateCz(b.created_at)}</td><td>{b.invitee_name}<br /><small className="ax-muted">{b.invitee_email}</small></td><td>{b.service}</td><td className="ax-small">{b.roi_context || b.notes || ""}</td></tr>
              ))}
            </tbody>
          </table>
        )
      )}

      {tab === "newsletter" && (
        <section className="ax-panel">
          <div className="ax-section-head">
            <h2>Odběratelé ({db.subscribers.length})</h2>
            <button type="button" className="ax-btn ax-btn-sm" onClick={() => downloadCsv("newsletter.csv", ["E-mail", "Přihlášen"], db.subscribers.map((s) => [s.email, dateCz(s.created_at)]))}>Export CSV</button>
          </div>
          <ul className="ax-checklist">
            {db.subscribers.slice(0, 200).map((s) => <li key={s.id}>{s.email} <small className="ax-muted">{dateCz(s.created_at)}</small></li>)}
          </ul>
        </section>
      )}
    </>
  );
}

const fmtMin = (sec?: number) => (sec == null ? "" : sec < 60 ? `${sec} s` : `${Math.round(sec / 60)} min`);

/** Applications grouped by position, with the 10-question test, knockout answers and paste/time signals. */
function ApplicationsPanel() {
  const { db, role, patchDb } = useAdmin();
  const { run } = useRun();
  const manager = isManager(role);
  const [pos, setPos] = useState<string>("all");
  const [hideKo, setHideKo] = useState(false);
  const [status, setStatus] = useState<string>("all");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const koOf = (a: Application) => a.test_meta?.koCount ?? (a.answers || []).filter((x) => x.ko).length;

  const positions = useMemo(() => {
    const m = new Map<string, number>();
    for (const a of db.applications) m.set(a.role_interest || "Bez pozice", (m.get(a.role_interest || "Bez pozice") || 0) + 1);
    return [...m.entries()].sort((x, y) => y[1] - x[1]);
  }, [db.applications]);

  const list = db.applications
    .filter((a) => pos === "all" || (a.role_interest || "Bez pozice") === pos)
    .filter((a) => status === "all" || (a.status || "new") === status)
    .filter((a) => !hideKo || koOf(a) === 0)
    // Candidates who pass the knockout questions first, newest first within each group.
    .sort((x, y) => Number(koOf(x) > 0) - Number(koOf(y) > 0) || (y.created_at || "").localeCompare(x.created_at || ""));

  function exportCsv() {
    const max = Math.max(0, ...list.map((a) => (a.answers || []).length));
    const qs = Array.from({ length: max }, (_, i) => `Otázka ${i + 1}`);
    downloadCsv(
      `prihlasky-${pos === "all" ? "vse" : pos.replace(/[^\p{L}\p{N}]+/gu, "-")}.csv`,
      ["Přišlo", "Pozice", "Jméno", "E-mail", "Stav", "Nesplňuje", "Doba testu", "Vloženo ze schránky", "Bez AI", "CV", "LinkedIn", "Představa", "Poznámka", ...qs],
      list.map((a) => [
        dateCz(a.created_at), a.role_interest, a.name, a.email, APP_STATUS[a.status || "new"], koOf(a) || "",
        fmtMin(a.test_meta?.seconds), a.test_meta?.pastes ?? "", a.test_meta ? (a.test_meta.noAi ? "ano" : "ne") : "",
        a.cv_link, a.linkedin, a.comp_expectation, a.notes,
        ...Array.from({ length: max }, (_, i) => {
          const x = (a.answers || [])[i];
          return x ? `${x.q} → ${x.a}${x.ko ? " [nesplňuje]" : ""}` : "";
        }),
      ]),
    );
  }

  if (db.applications.length === 0) return <div className="ax-empty">Zatím žádné přihlášky.</div>;

  return (
    <>
      <section className="ax-panel">
        <div className="ax-row ax-wrap" role="group" aria-label="Pozice">
          <button type="button" className={`ax-btn ax-btn-sm${pos === "all" ? " ax-btn-dark" : ""}`} onClick={() => setPos("all")}>Všechny ({db.applications.length})</button>
          {positions.map(([p, n]) => (
            <button key={p} type="button" className={`ax-btn ax-btn-sm${pos === p ? " ax-btn-dark" : ""}`} onClick={() => setPos(p)}>{p} ({n})</button>
          ))}
        </div>
        <div className="ax-row ax-wrap" style={{ marginTop: 10 }}>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Stav">
            <option value="all">Všechny stavy</option>
            {Object.entries(APP_STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <label className="ax-small" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
            <input type="checkbox" checked={hideKo} onChange={(e) => setHideKo(e.target.checked)} /> Skrýt ty, kdo nesplňují podmínky
          </label>
          <button type="button" className="ax-btn ax-btn-sm" onClick={exportCsv}>Export CSV ({list.length})</button>
        </div>
      </section>

      {list.length === 0 && <div className="ax-empty">Žádná přihláška neodpovídá filtru.</div>}

      <div className="ax-stack">
        {list.map((a) => {
          const cv = safeUrl(a.cv_link);
          const li = safeUrl(a.linkedin);
          const ko = koOf(a);
          const answers = a.answers || [];
          const meta = a.test_meta;
          const expanded = open[a.id] ?? false;
          return (
            <section key={a.id} className="ax-panel" style={ko ? { opacity: 0.75 } : undefined}>
              <div className="ax-section-head">
                <div>
                  <h2>{a.name} <small>{a.role_interest || ""}</small></h2>
                  <p className="ax-small ax-muted">{a.email} · {dateCz(a.created_at)}{a.comp_expectation ? ` · představa: ${a.comp_expectation}` : ""}</p>
                  <div className="ax-row ax-wrap" style={{ marginTop: 6 }}>
                    {ko > 0 ? <i className="ax-pill ax-banner-err">Nesplňuje podmínky ({ko})</i> : answers.length > 0 ? <i className="ax-pill ax-st-won-soft">Splňuje podmínky</i> : <i className="ax-pill">Bez testu</i>}
                    {meta && <i className="ax-pill">Test: {fmtMin(meta.seconds)}</i>}
                    {meta && meta.pastes > 0 && <i className="ax-pill ax-banner-err">Vloženo ze schránky: {meta.pastes}×</i>}
                    {meta && !meta.noAi && <i className="ax-pill ax-banner-err">Nepotvrdil/a „bez AI“</i>}
                  </div>
                </div>
                <select value={a.status || "new"} disabled={!manager} aria-label="Stav přihlášky" onChange={(e) => {
                  const st = e.target.value;
                  void run(`Stav: ${APP_STATUS[st]}`, async () => {
                    await update("applications", a.id, { status: st });
                    patchDb("applications", (r) => r.map((x) => (x.id === a.id ? { ...x, status: st } : x)));
                  });
                }}>
                  {Object.entries(APP_STATUS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </div>

              {answers.length > 0 && (
                <>
                  <button type="button" className="ax-link-btn" onClick={() => setOpen((o) => ({ ...o, [a.id]: !expanded }))}>
                    {expanded ? "Skrýt odpovědi" : `Zobrazit odpovědi (${answers.length})`}
                  </button>
                  {expanded && (
                    <ol className="ax-stack" style={{ paddingLeft: 18, margin: "10px 0" }}>
                      {answers.map((x, i) => (
                        <li key={i}>
                          <p className="ax-small ax-muted" style={{ margin: "0 0 2px" }}>{x.q}</p>
                          <p className={`ax-pre${x.ko ? " ax-danger" : ""}`} style={{ margin: 0 }}>
                            {x.a}{x.ko ? " · nesplňuje" : ""}{x.pasted ? ` · vloženo ${x.pasted}×` : ""}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}
                </>
              )}

              {a.message && <p className="ax-pre">{a.message}</p>}
              {a.why_us && <p className="ax-pre ax-small"><b>Proč my:</b> {a.why_us}</p>}
              <div className="ax-row ax-wrap">
                {cv && <a className="ax-btn ax-btn-sm" href={cv} target="_blank" rel="noopener noreferrer nofollow">Životopis ↗</a>}
                {li && <a className="ax-btn ax-btn-sm" href={li} target="_blank" rel="noopener noreferrer nofollow">LinkedIn ↗</a>}
                {a.cv_link && !cv && <span className="ax-small ax-muted">Odkaz na CV není http(s): {a.cv_link.slice(0, 60)}</span>}
                <a className="ax-btn ax-btn-sm" href={`mailto:${a.email}`}>Napsat e-mail</a>
              </div>
              {manager && (
                <textarea
                  className="ax-notes"
                  rows={2}
                  placeholder="Interní poznámka (pohovor, dojem, další krok)…"
                  defaultValue={a.notes || ""}
                  onBlur={(e) => {
                    const notes = e.target.value;
                    if (notes === (a.notes || "")) return;
                    void run("Poznámka uložena", async () => {
                      await update("applications", a.id, { notes });
                      patchDb("applications", (r) => r.map((x) => (x.id === a.id ? { ...x, notes } : x)));
                    });
                  }}
                />
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
