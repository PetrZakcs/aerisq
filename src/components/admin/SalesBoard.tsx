"use client";

import { useState } from "react";
import { PIPELINE, ago, hoursSince, isManager, isOverdue, type Lead } from "@/lib/admin/model";
import { PageHead, useAdmin } from "./AdminApp";
import LeadDrawer from "./LeadDrawer";

interface Task {
  lead: Lead;
  why: string;
}

/** What a sales person should do today, most urgent first. */
function todayTasks(leads: Lead[]): Task[] {
  const tasks: Task[] = [];
  for (const l of leads) {
    const h = hoursSince(l.created_at);
    if (l.stage === "new") tasks.push({ lead: l, why: h > 24 ? `Zavolat – čeká ${ago(l.created_at).replace("před ", "")}` : "Zavolat – nová poptávka" });
    else if (l.stage === "call_booked" && !l.booked) tasks.push({ lead: l, why: "Potvrdit termín hovoru" });
    else if (l.stage === "contacted" && h > 48) tasks.push({ lead: l, why: "Ozvat se znovu" });
    else if (l.stage === "sketch_sent" && h > 120) tasks.push({ lead: l, why: "Zeptat se na náčrt" });
  }
  return tasks.sort((a, b) => Number(isOverdue(b.lead)) - Number(isOverdue(a.lead)));
}

/** Pipeline board. Sales people see only their own inquiries (RLS does the same on the server). */
export default function SalesBoard({ todayOnly = false }: { todayOnly?: boolean }) {
  const { leads, me, role, team, focus } = useAdmin();
  const [openId, setOpenId] = useState<string | null>(focus);
  const manager = isManager(role);
  const [who, setWho] = useState<string>("all");

  const mine = manager ? leads.filter((l) => who === "all" || (who === "none" ? !l.assigned_to : l.assigned_to === who)) : leads.filter((l) => l.assigned_to === me?.id);
  const open = leads.find((l) => l.id === openId) || null;
  const nameOf = (id: string | null) => team.find((t) => t.id === id)?.full_name || "";

  if (todayOnly) {
    const tasks = todayTasks(mine);
    return (
      <>
        <PageHead title={`Dobrý den${me?.full_name ? ", " + me.full_name.split(" ")[0] : ""}`} sub={tasks.length ? `Na dnešek: ${tasks.length} ${tasks.length === 1 ? "úkol" : tasks.length < 5 ? "úkoly" : "úkolů"}.` : "Na dnešek nic nečeká."} />
        <div className="ax-tasks">
          {tasks.map((t) => (
            <button key={t.lead.id} type="button" className={`ax-task ${isOverdue(t.lead) ? "is-late" : ""}`} onClick={() => setOpenId(t.lead.id)}>
              <strong>{t.why}</strong>
              <span>{t.lead.name || t.lead.email} · {t.lead.sector}</span>
              {t.lead.phone && <small>{t.lead.phone}</small>}
            </button>
          ))}
          {tasks.length === 0 && <div className="ax-empty">Všechno je vyřízené. Nové poptávky se tu objeví, jakmile vám je někdo přidělí.</div>}
        </div>
        {open && <LeadDrawer lead={open} onClose={() => setOpenId(null)} />}
      </>
    );
  }

  return (
    <>
      <PageHead
        title={manager ? "Obchod" : "Moje poptávky"}
        sub="Každá poptávka prochází sloupci zleva doprava. Klikněte na kartu a změňte stav."
        actions={
          manager ? (
            <select value={who} onChange={(e) => setWho(e.target.value)}>
              <option value="all">Celý tým</option>
              <option value="none">Nepřidělené</option>
              {team.filter((t) => t.role === "sales" || t.role === "admin" || t.role === "super_admin").map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}
            </select>
          ) : undefined
        }
      />
      <div className="ax-board">
        {PIPELINE.map((p) => {
          const cards = mine.filter((l) => l.stage === p.key);
          return (
            <section key={p.key} className="ax-col">
              <h3>{p.label} <span>{cards.length}</span></h3>
              {cards.map((l) => (
                <button key={l.id} type="button" className={`ax-card ${isOverdue(l) ? "is-late" : ""}`} onClick={() => setOpenId(l.id)}>
                  <strong>{l.name || l.email || "Bez jména"}</strong>
                  <span>{l.sector}</span>
                  <small>{ago(l.created_at)}{manager && l.assigned_to ? ` · ${nameOf(l.assigned_to)}` : ""}{l.booked ? " · termín ✓" : ""}</small>
                </button>
              ))}
            </section>
          );
        })}
      </div>
      {open && <LeadDrawer lead={open} onClose={() => setOpenId(null)} />}
    </>
  );
}
