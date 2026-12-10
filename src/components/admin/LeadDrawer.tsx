"use client";

import { useEffect, useState } from "react";
import { insertOne, logAudit, remove, update } from "@/lib/admin/api";
import type { Client } from "@/lib/admin/data";
import { LOST_REASONS, PIPELINE, formatDate, isManager, stageLabel, type Lead, type Stage } from "@/lib/admin/model";
import { useAdmin } from "./AdminApp";

/** Side panel with everything needed to work one inquiry: contact, stage, owner, notes. */
export default function LeadDrawer({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const { role, team, me, patchLead, reload, toast, db, patchDb, go } = useAdmin();
  const [notes, setNotes] = useState(lead.notes);
  const [lostReason, setLostReason] = useState("");
  const [askLost, setAskLost] = useState(false);
  const [busy, setBusy] = useState(false);
  const canEdit = role !== "viewer";
  const manager = isManager(role);
  const reps = team.filter((t) => t.role === "sales" || t.role === "admin" || t.role === "super_admin");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(true);
    try {
      await fn();
      toast(label);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Změna se nepovedla.", "err");
    } finally {
      setBusy(false);
    }
  }

  function setStage(stage: Stage) {
    if (stage === "lost") {
      setAskLost(true);
      return;
    }
    void run(`Stav: ${stageLabel(stage)}`, async () => {
      await update(lead.table, lead.id, { status: stage });
      patchLead(lead.id, { stage, rawStatus: stage });
    });
  }

  function confirmLost() {
    if (!lostReason) return;
    const stamp = new Date().toLocaleDateString("cs-CZ");
    const nextNotes = `${notes ? notes + "\n" : ""}[${stamp}] Ztraceno – důvod: ${lostReason}`;
    void run("Označeno jako ztracené", async () => {
      await update(lead.table, lead.id, { status: "lost", notes: nextNotes });
      patchLead(lead.id, { stage: "lost", rawStatus: "lost", notes: nextNotes });
      setNotes(nextNotes);
      setAskLost(false);
    });
  }

  const existingClient = lead.email ? db.clients.find((c) => (c.email || "").toLowerCase() === lead.email.toLowerCase()) : undefined;

  function convertToClient() {
    void run("Klient založen, poptávka je vyhraná", async () => {
      const c = await insertOne<Client>("clients", {
        name: lead.name || lead.email,
        company: lead.company || null,
        email: lead.email || null,
        phone: lead.phone || null,
        notes: [`Z poptávky ${formatDate(lead.created_at)} (${lead.source})`, lead.notes].filter(Boolean).join("\n"),
        assigned_to: lead.assigned_to || me?.id || null,
        status: "active",
        collaboration_start_date: new Date().toISOString().slice(0, 10),
      });
      patchDb("clients", (rows) => [c, ...rows]);
      await update(lead.table, lead.id, { status: "won" });
      patchLead(lead.id, { stage: "won", rawStatus: "won" });
      logAudit("convert_lead_to_client", "clients", c.id, { lead: lead.id });
      go("clients", c.id);
    });
  }

  const firstName = (lead.name || "").split(" ")[0];
  const sketchMail = `mailto:${lead.email}?subject=${encodeURIComponent("Náčrt řešení pro váš provoz · AerisQ")}&body=${encodeURIComponent(
    `Dobrý den${firstName ? " " + firstName : ""},\n\ndíky za hovor. Posílám náčrt řešení, jak jsme se domluvili:\n\n1. Co postavit:\n2. S čím se to propojí:\n3. Co by to ušetřilo:\n4. Další krok: 14denní pilot (25 000 Kč, při pokračování odečteme z dalšího vývoje)\n\nS pozdravem\n${me?.full_name || "AerisQ"}`,
  )}`;

  return (
    <div className="ax-drawer-wrap" onClick={onClose}>
      <aside className="ax-drawer" role="dialog" aria-label={`Poptávka ${lead.name}`} onClick={(e) => e.stopPropagation()}>
        <header className="ax-drawer-head">
          <div>
            <h2>{lead.name || lead.email || "Bez jména"}</h2>
            <p>{[lead.company, lead.sector].filter(Boolean).join(" · ")}</p>
          </div>
          <button type="button" className="ax-icon-btn" onClick={onClose} aria-label="Zavřít">×</button>
        </header>

        <div className="ax-contact">
          {lead.phone && <a className="ax-btn ax-btn-dark" href={`tel:${lead.phone.replace(/\s/g, "")}`}>Zavolat {lead.phone}</a>}
          {lead.email && <a className="ax-btn" href={`mailto:${lead.email}`}>E-mail</a>}
          {lead.email && <a className="ax-btn" href={sketchMail}>Poslat náčrt</a>}
        </div>

        <dl className="ax-facts">
          <div><dt>Přišla</dt><dd>{formatDate(lead.created_at)}</dd></div>
          <div><dt>Zdroj</dt><dd>{lead.source}</dd></div>
          {lead.ad && <div><dt>Reklama</dt><dd>{lead.ad}</dd></div>}
          {lead.variant && <div><dt>Varianta webu</dt><dd>{lead.variant}</dd></div>}
          {lead.page && <div><dt>Stránka</dt><dd>{lead.page}</dd></div>}
          <div><dt>Termín v Calendly</dt><dd>{lead.booked ? "Ano, zarezervovaný" : "Zatím ne"}</dd></div>
          {lead.email && <div><dt>E-mail</dt><dd>{lead.email}</dd></div>}
        </dl>

        {lead.message && (
          <section className="ax-block">
            <h3>Co poslali</h3>
            <p className="ax-pre">{lead.message}</p>
          </section>
        )}

        <section className="ax-block">
          <h3>Stav</h3>
          <div className="ax-stages">
            {PIPELINE.map((p) => (
              <button
                key={p.key}
                type="button"
                className={p.key === lead.stage ? "is-on" : ""}
                disabled={!canEdit || busy}
                onClick={() => setStage(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>
          {askLost && (
            <div className="ax-lost">
              <label>
                Proč jsme ji ztratili?
                <select value={lostReason} onChange={(e) => setLostReason(e.target.value)}>
                  <option value="">Vyberte důvod</option>
                  {LOST_REASONS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <button type="button" className="ax-btn ax-btn-dark" disabled={!lostReason || busy} onClick={confirmLost}>Uložit</button>
              <button type="button" className="ax-link-btn" onClick={() => setAskLost(false)}>Zrušit</button>
            </div>
          )}
        </section>

        {canEdit && (
          <section className="ax-block">
            <h3>Klient</h3>
            {existingClient ? (
              <button type="button" className="ax-btn" onClick={() => go("clients", existingClient.id)}>Otevřít klienta {existingClient.company || existingClient.name}</button>
            ) : (
              <>
                <p className="ax-small ax-muted">Až klient kývne na pilot, založte ho: dostane portál, projekty a faktury.</p>
                <button type="button" className="ax-btn ax-btn-dark" disabled={busy} onClick={convertToClient}>Udělat z poptávky klienta</button>
              </>
            )}
          </section>
        )}

        {manager && (
          <section className="ax-block">
            <h3>Kdo se o ni stará</h3>
            <select
              value={lead.assigned_to || ""}
              disabled={busy}
              onChange={(e) => {
                const v = e.target.value || null;
                void run(v ? "Přiděleno" : "Přidělení zrušeno", async () => {
                  await update(lead.table, lead.id, { assigned_to: v });
                  patchLead(lead.id, { assigned_to: v });
                });
              }}
            >
              <option value="">Nikdo (zatím)</option>
              {reps.map((r) => <option key={r.id} value={r.id}>{r.full_name}</option>)}
            </select>
          </section>
        )}

        <section className="ax-block">
          <h3>Poznámky</h3>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} disabled={!canEdit} placeholder="Co padlo na hovoru, další krok…" />
          {canEdit && (
            <button
              type="button"
              className="ax-btn"
              disabled={busy || notes === lead.notes}
              onClick={() =>
                run("Poznámka uložena", async () => {
                  await update(lead.table, lead.id, { notes });
                  patchLead(lead.id, { notes });
                })
              }
            >
              Uložit poznámku
            </button>
          )}
        </section>

        {manager && (
          <footer className="ax-drawer-foot">
            <button
              type="button"
              className="ax-link-btn ax-danger"
              disabled={busy}
              onClick={() => {
                if (!window.confirm("Opravdu trvale smazat tuto poptávku? Nejde to vrátit.")) return;
                void run("Poptávka smazána", async () => {
                  await remove(lead.table, lead.id);
                  onClose();
                  await reload();
                });
              }}
            >
              Smazat poptávku
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
