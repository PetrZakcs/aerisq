"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PHASES, dateCz, type Doc, type Milestone } from "@/lib/admin/data";
import { SUPABASE_URL, api } from "@/lib/portal/api";
import type { LiveInvoice, PortalData } from "./PortalApp";

const CALENDLY_URL = "https://calendly.com/petr-aerisq/aerisq";
const DOC_STATUS: Record<string, string> = { pending_review: "Ke schválení", approved: "Schváleno", changes_requested: "Potřebuje úpravy" };
const DOC_CATEGORY: Record<string, string> = { offer: "Nabídka", contract: "Smlouva", deliverable: "Výstup", invoice_file: "Faktura", general: "Dokument" };
const isHttp = (u?: string | null) => !!u && /^https?:\/\//i.test(u);
const money = (n: number, cur = "CZK") => `${Math.round(n || 0).toLocaleString("cs-CZ")} ${cur === "CZK" ? "Kč" : cur}`;

type Tab = "overview" | "billing" | "messages";
type MsState = "past" | "now" | "later";

/** Milestones carry only a date, so their state is read from it and labelled as a date, not as "done". */
function milestoneState(m: Milestone, today: number): MsState {
  if (!m.due_date) return "later";
  const due = new Date(m.due_date).setHours(0, 0, 0, 0);
  if (due < today) return "past";
  return (due - today) / 86400000 <= 14 ? "now" : "later";
}

interface Props { data: PortalData; readOnly: boolean; reload: () => Promise<void> | void }

export default function PortalProject({ data, readOnly, reload }: Props) {
  const [projectId, setProjectId] = useState(data.projects[0]?.id || "");
  const [tab, setTab] = useState<Tab>("overview");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    try {
      // Shown once per browser; same flag as the old portal so returning clients don't see it again.
      if (!readOnly && localStorage.getItem("aerisq_seen_welcome") !== "1") setWelcome(true); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
  }, [readOnly]);

  const project = data.projects.find((p) => p.id === projectId) || data.projects[0];
  const today = new Date().setHours(0, 0, 0, 0);

  const view = useMemo(() => {
    if (!project) return null;
    const of = <T extends { project_id: string }>(list: T[]) => list.filter((x) => x.project_id === project.id);
    const milestones = of(data.milestones).map((m) => ({ ...m, state: milestoneState(m, today) }));
    const documents = of(data.documents);
    const manual = of(data.invoices);
    // Fakturoid invoices belong to the client, not to one project; when there are any they win.
    const invoices: LiveInvoice[] = data.liveInvoices.length
      ? data.liveInvoices
      : manual.map((i) => ({ id: i.id, amount: Number(i.amount), currency: i.currency, status: i.status, due_date: i.due_date || undefined }));
    return {
      milestones,
      next: milestones.find((m) => m.state !== "past"),
      documents,
      invoices,
      messages: of(data.messages),
      team: of(data.team),
      reports: of(data.reports),
      progress: data.progress[project.id] || [],
      weekly: data.weekly[project.id] || null,
      pendingDocs: documents.filter((d) => (d.status || "pending_review") === "pending_review"),
    };
  }, [data, project, today]);

  if (!project || !view) {
    return <div className="ax-empty">Zatím u vás nemáme založený žádný projekt. Jakmile ho založíme, uvidíte tady jeho postup.</div>;
  }

  const offerOpen = !!(project.phase_0_visible && project.offer_summary);
  const unpaid = view.invoices.filter((i) => i.status !== "paid");
  const overdue = unpaid.filter((i) => i.due_date && new Date(i.due_date).setHours(0, 0, 0, 0) < today);
  const firstName = (data.client.name || "").split(" ")[0];
  const phaseIndex = offerOpen ? 0 : Math.min(Math.max(Number(project.phase) || 0, 0), PHASES.length - 1);

  const writeAbout = (text: string) => {
    setDraft(text);
    setTab("messages");
  };

  const send = async (body: string) => {
    if (!body.trim() || busy || readOnly) return false;
    setBusy(true);
    setNote(null);
    try {
      await api("/api/portal-send-message", { projectId: project.id, body: body.trim() });
      await reload();
      return true;
    } catch (e) {
      setNote({ ok: false, text: (e as Error).message });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const todo: { text: string; action?: () => void; label?: string }[] = [];
  if (offerOpen) todo.push({ text: "Projít a schválit nabídku", action: () => document.getElementById("pt-offer")?.scrollIntoView({ behavior: "smooth", block: "start" }), label: "Zobrazit" });
  view.pendingDocs.forEach((d) => todo.push({ text: `Zkontrolovat dokument „${d.title}“`, action: () => setTab("billing"), label: "Otevřít" }));
  if (view.weekly?.client_todo) todo.push({ text: view.weekly.client_todo });
  if (overdue.length) todo.push({ text: `Uhradit ${overdue.length === 1 ? "fakturu po splatnosti" : `${overdue.length} faktury po splatnosti`}`, action: () => setTab("billing"), label: "Faktury" });

  return (
    <>
      {welcome && (
        <section className="ax-panel pt-welcome">
          <h2>Vítejte v portálu{firstName ? `, ${firstName}` : ""}</h2>
          <p>Tady uvidíte, v jaké fázi je váš projekt, co od vás potřebujeme, faktury a dokumenty. Můžete nám sem i rovnou psát, zprávy čte celý tým.</p>
          <button className="ax-btn ax-btn-dark" onClick={() => { setWelcome(false); try { localStorage.setItem("aerisq_seen_welcome", "1"); } catch {} }}>Rozumím</button>
        </section>
      )}

      {data.projects.length > 1 && (
        <div className="pt-projects" role="tablist" aria-label="Projekty">
          {data.projects.map((p) => (
            <button key={p.id} role="tab" aria-selected={p.id === project.id} className={p.id === project.id ? "is-on" : ""} onClick={() => { setProjectId(p.id); setTab("overview"); setDraft(""); }}>{p.name}</button>
          ))}
        </div>
      )}

      <section className="pt-hero">
        <p className="ax-eyebrow">{data.client.company || data.client.name}</p>
        <h1>{project.name}</h1>
        <ol className="pt-phases" aria-label="Fáze projektu">
          {PHASES.map((label, i) => (
            <li key={label} className={i < phaseIndex ? "is-done" : i === phaseIndex ? "is-now" : ""} aria-current={i === phaseIndex ? "step" : undefined}>
              <span>{i < phaseIndex ? "✓" : i + 1}</span>{label}
            </li>
          ))}
        </ol>
        <div className="pt-facts">
          {view.next && <span>Další milník: <b>{view.next.title}</b>{view.next.due_date ? ` · ${dateCz(view.next.due_date)}` : ""}</span>}
          {project.target_date && <span>Cílový termín: <b>{dateCz(project.target_date)}</b></span>}
        </div>
      </section>

      <div className="ax-tabs pt-tabs" role="tablist">
        <button role="tab" aria-selected={tab === "overview"} className={tab === "overview" ? "is-on" : ""} onClick={() => setTab("overview")}>Přehled{todo.length > 0 && <em>{todo.length}</em>}</button>
        <button role="tab" aria-selected={tab === "billing"} className={tab === "billing" ? "is-on" : ""} onClick={() => setTab("billing")}>Faktury a dokumenty{view.pendingDocs.length > 0 && <em>{view.pendingDocs.length}</em>}</button>
        <button role="tab" aria-selected={tab === "messages"} className={tab === "messages" ? "is-on" : ""} onClick={() => setTab("messages")}>Zprávy</button>
      </div>

      {note && <p className={note.ok ? "ax-banner" : "ax-banner ax-banner-err"}>{note.text}</p>}

      {tab === "overview" && (
        <div className="pt-grid">
          <div>
            {todo.length > 0 && (
              <section className="ax-panel pt-todo">
                <h2>Co od vás teď potřebujeme</h2>
                <ul>
                  {todo.map((t, i) => (
                    <li key={i}>
                      <span>{t.text}</span>
                      {t.action && <button className="ax-btn ax-btn-sm" onClick={t.action}>{t.label}</button>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {offerOpen && (
              <section className="ax-panel pt-offer" id="pt-offer">
                <h2>Nabídka</h2>
                <p className="pt-pre">{project.offer_summary}</p>
                {view.documents.find((d) => d.category === "offer") && (
                  <p><DocOpen doc={view.documents.find((d) => d.category === "offer")!} label="Otevřít nabídku (PDF)" /></p>
                )}
                {!readOnly && (
                  <div className="ax-row">
                    <button className="ax-btn ax-btn-dark" onClick={() => writeAbout(`Dobrý den, schvaluji nabídku k projektu ${project.name}. Můžeme pokračovat podpisem a zahájením prací.`)}>Schválit nabídku</button>
                    <button className="ax-btn" onClick={() => writeAbout("Dobrý den, k nabídce mám dotaz: ")}>Mám dotaz</button>
                  </div>
                )}
              </section>
            )}

            {view.weekly && (
              <section className="ax-panel">
                <div className="ax-section-head">
                  <h2>Co se tento týden stalo</h2>
                  <span className="ax-muted ax-small">týden od {dateCz(view.weekly.week_start)}</span>
                </div>
                {view.weekly.summary && <p className="pt-pre">{view.weekly.summary}</p>}
                {isHttp(view.weekly.loom_video_url) && <p><a className="ax-btn ax-btn-sm" href={view.weekly.loom_video_url!} target="_blank" rel="noopener noreferrer">Pustit video ↗</a></p>}
              </section>
            )}

            <section className="ax-panel">
              <h2>Milníky</h2>
              {view.milestones.length === 0 ? (
                <p className="ax-muted">Milníky doplníme po úvodní analýze.</p>
              ) : (
                <ol className="pt-timeline">
                  {view.milestones.map((m) => (
                    <li key={m.id} className={`is-${m.state}`}>
                      <div>
                        <b>{m.title}</b>
                        <span className="ax-muted ax-small">{m.due_date ? dateCz(m.due_date) : "termín upřesníme"} · {m.state === "past" ? "termín proběhl" : m.state === "now" ? "právě probíhá" : "plánováno"}</span>
                      </div>
                      {!readOnly && m.state !== "later" && (
                        <div className="ax-row">
                          {m.state === "past" && (
                            <button className="ax-btn ax-btn-sm" disabled={busy} onClick={async () => {
                              if (!confirm(`Potvrdit, že výstup milníku „${m.title}“ přebíráte bez výhrad?`)) return;
                              if (await send(`Schvaluji a přebírám výstup milníku „${m.title}“.`)) setNote({ ok: true, text: "Díky, převzetí jsme zaznamenali ve zprávách." });
                            }}>Převzít výstup</button>
                          )}
                          <button className="ax-btn ax-btn-sm" onClick={() => writeAbout(`K milníku „${m.title}“: `)}>Napsat k tomu</button>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {view.progress.length > 0 && (
              <section className="ax-panel">
                <h2>Na čem právě pracujeme</h2>
                <div className="ax-stack">
                  {view.progress.map((it, i) => (
                    <div className="ax-line" key={i}>
                      <span>{it.name}</span>
                      <span className="ax-row">{it.date && <span className="ax-muted ax-small">{it.date}</span>}{it.status && <i className="ax-pill">{it.status}</i>}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside>
            {view.team.length > 0 && (
              <section className="ax-panel">
                <h2>Váš tým</h2>
                <ul className="pt-team">
                  {view.team.map((t) => (
                    <li key={t.id}>
                      {t.photo_path ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`${SUPABASE_URL}/storage/v1/object/public/team-photos/${t.photo_path}`} alt="" />
                      ) : (
                        <span className="ax-avatar">{t.name.slice(0, 1)}</span>
                      )}
                      <div><b>{t.name}</b><span className="ax-muted ax-small">{t.role_label}</span></div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="ax-panel">
              <h2>Potřebujete něco probrat?</h2>
              <p className="ax-muted ax-small">Napište nám do zpráv, odpovídáme v pracovní dny. Když je to na delší debatu, domluvte si hovor.</p>
              <div className="ax-stack">
                {!readOnly && <button className="ax-btn ax-btn-dark" onClick={() => setTab("messages")}>Napsat zprávu</button>}
                <a className="ax-btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Domluvit hovor ↗</a>
              </div>
            </section>

            {view.reports.length > 0 && (
              <section className="ax-panel">
                <h2>Reporty</h2>
                <div className="ax-stack">
                  {view.reports.map((r) => {
                    const href = r.google_doc_url || r.url;
                    return (
                      <div className="ax-line" key={r.id}>
                        <span>{r.title}</span>
                        {isHttp(href) ? <a href={href!} target="_blank" rel="noopener noreferrer">Otevřít ↗</a> : <span className="ax-muted ax-small">{dateCz(r.created_at)}</span>}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </aside>
        </div>
      )}

      {tab === "billing" && <Billing invoices={view.invoices} documents={view.documents} readOnly={readOnly} reload={reload} onAsk={writeAbout} />}

      {tab === "messages" && (
        <Messages
          messages={view.messages}
          draft={draft}
          setDraft={setDraft}
          busy={busy}
          readOnly={readOnly}
          onSend={async () => { if (await send(draft)) setDraft(""); }}
        />
      )}
    </>
  );
}

function DocOpen({ doc, label }: { doc: Doc; label?: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <button className="ax-btn ax-btn-sm" disabled={busy} onClick={async () => {
      setBusy(true);
      // Open the tab right away (popup blockers), then point it at the short-lived signed link.
      const w = window.open("", "_blank");
      try {
        const r = await api<{ url?: string }>(`/api/portal-document-url?documentId=${encodeURIComponent(doc.id)}`);
        if (r.url && w) w.location.href = r.url;
        else w?.close();
      } catch {
        w?.close();
        alert("Dokument se nepodařilo otevřít. Zkuste to prosím znovu.");
      }
      setBusy(false);
    }}>{label || "Otevřít"}</button>
  );
}

function Billing({ invoices, documents, readOnly, reload, onAsk }: { invoices: LiveInvoice[]; documents: Doc[]; readOnly: boolean; reload: () => Promise<void> | void; onAsk: (t: string) => void }) {
  const total = invoices.reduce((s, i) => s + Number(i.total ?? i.amount ?? 0), 0);
  const paid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + Number(i.total ?? i.amount ?? 0), 0);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState("");

  const setStatus = async (d: Doc, status: string, note?: string) => {
    setBusyId(d.id);
    try {
      await api("/api/portal-document-url?kind=set-document-status", { documentId: d.id, status, note: note ?? d.client_note ?? "" });
      await reload();
    } catch (e) {
      alert((e as Error).message);
    }
    setBusyId("");
  };

  return (
    <div className="pt-grid pt-grid-even">
      <section className="ax-panel">
        <h2>Faktury</h2>
        {invoices.length === 0 ? (
          <p className="ax-muted">Zatím jsme nevystavili žádnou fakturu.</p>
        ) : (
          <>
            <div className="ax-kpis pt-kpis">
              <div className="ax-kpi"><span>Vystaveno</span><b className="is-small">{money(total)}</b></div>
              <div className="ax-kpi"><span>Uhrazeno</span><b className="is-small">{money(paid)}</b></div>
              <div className="ax-kpi"><span>Zbývá</span><b className="is-small">{money(total - paid)}</b></div>
            </div>
            <div className="ax-stack">
              {invoices.map((i, idx) => {
                const href = i.public_html_url || i.pdf_url;
                const amount = money(Number(i.total ?? i.amount ?? 0), i.currency || "CZK");
                const late = i.status !== "paid" && (i.status === "overdue" || (!!i.due_date && new Date(i.due_date).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0)));
                return (
                  <div className="ax-line pt-invoice" key={String(i.id ?? idx)}>
                    <span>
                      <b>{i.number ? `Faktura ${i.number}` : "Faktura"}</b>
                      <span className="ax-muted ax-small"> · {amount} · splatnost {i.due_date ? dateCz(i.due_date) : "–"}</span>
                    </span>
                    <span className="ax-row">
                      <i className={`ax-pill ${i.status === "paid" ? "pt-ok" : late ? "pt-late" : ""}`}>{i.status === "paid" ? "Zaplaceno" : late ? "Po splatnosti" : "Čeká na úhradu"}</i>
                      {isHttp(href) && <a className="ax-btn ax-btn-sm" href={href!} target="_blank" rel="noopener noreferrer">PDF ↗</a>}
                      {!readOnly && <button className="ax-link-btn" onClick={() => onAsk(`K faktuře ${i.number || ""} (${amount}): `)}>Dotaz</button>}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="ax-muted ax-small">Číslo účtu a QR platbu najdete přímo na faktuře.</p>
          </>
        )}
      </section>

      <section className="ax-panel">
        <h2>Dokumenty</h2>
        {documents.length === 0 ? (
          <p className="ax-muted">Zatím tu nejsou žádné dokumenty.</p>
        ) : (
          <div className="ax-stack">
            {documents.map((d) => {
              const status = d.status || "pending_review";
              const noteVal = notes[d.id] ?? d.client_note ?? "";
              return (
                <div className="pt-doc" key={d.id}>
                  <div className="pt-doc-top">
                    <span><b>{d.title}</b><span className="ax-muted ax-small"> · {DOC_CATEGORY[d.category] || "Dokument"} · {dateCz(d.created_at)}</span></span>
                    <DocOpen doc={d} />
                  </div>
                  {readOnly ? (
                    <i className="ax-pill">{DOC_STATUS[status]}</i>
                  ) : (
                    <>
                      <div className="pt-seg" role="group" aria-label={`Stav dokumentu ${d.title}`}>
                        {Object.entries(DOC_STATUS).map(([k, label]) => (
                          <button key={k} className={k === status ? "is-on" : ""} aria-pressed={k === status} disabled={busyId === d.id} onClick={() => k !== status && setStatus(d, k, noteVal)}>{label}</button>
                        ))}
                      </div>
                      {(status === "changes_requested" || noteVal) && (
                        <div className="ax-row pt-doc-note">
                          <input placeholder="Co je potřeba upravit?" value={noteVal} onChange={(e) => setNotes((n) => ({ ...n, [d.id]: e.target.value }))} />
                          <button className="ax-btn ax-btn-sm" disabled={busyId === d.id} onClick={() => setStatus(d, status, noteVal)}>Uložit</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Messages({ messages, draft, setDraft, busy, readOnly, onSend }: { messages: PortalData["messages"]; draft: string; setDraft: (v: string) => void; busy: boolean; readOnly: boolean; onSend: () => void }) {
  const end = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);
  useEffect(() => {
    if (draft && box.current) {
      box.current.focus();
      box.current.setSelectionRange(draft.length, draft.length);
    }
    // Only when a prepared text arrives from another tab, not on every keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="ax-panel pt-messages">
      <h2>Zprávy s týmem</h2>
      <div className="ax-thread pt-thread">
        {messages.length === 0 && <p className="ax-muted">Zatím žádné zprávy. Napište nám, s čím můžeme pomoct.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`ax-msg ${m.sender === "client" ? "pt-mine" : "pt-theirs"}`}>
            {m.body}
            <small>{m.sender === "client" ? "Vy" : "AerisQ"} · {new Date(m.created_at).toLocaleString("cs-CZ", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })}</small>
          </div>
        ))}
        <div ref={end} />
      </div>
      {readOnly ? (
        <p className="ax-muted ax-small">V náhledu se zprávy neodesílají. Klientovi odpovězte v adminu u projektu.</p>
      ) : (
        <form className="pt-compose" onSubmit={(e) => { e.preventDefault(); onSend(); }}>
          <label className="ax-field">
            Vaše zpráva
            <textarea ref={box} rows={4} maxLength={4000} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Dotaz, připomínka nebo odkaz na podklady (Figma, Google Drive…)" />
          </label>
          <div className="ax-row">
            <button className="ax-btn ax-btn-dark" disabled={busy || !draft.trim()}>{busy ? "Odesílám…" : "Odeslat"}</button>
            <span className="ax-muted ax-small">Zprávu dostane celý tým. Odpovídáme v pracovní dny.</span>
          </div>
        </form>
      )}
    </section>
  );
}
