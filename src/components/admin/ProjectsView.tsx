"use client";

import { useState } from "react";
import { PHASES, dateCz } from "@/lib/admin/data";
import { isEngineer, isManager } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin } from "./AdminApp";
import ProjectCard from "./ProjectCard";

type PhaseFilter = "running" | "all" | "0" | "1" | "2" | "3";

/** All projects across clients. Engineers see only theirs (RLS) and land on the weekly report. */
export default function ProjectsView() {
  const { db, role, focus } = useAdmin();
  const [phase, setPhase] = useState<PhaseFilter>("running");
  const [q, setQ] = useState("");
  const manager = isManager(role);
  const engineer = isEngineer(role);
  const clientName = (id: string) => {
    const c = db.clients.find((x) => x.id === id);
    return c ? c.company || c.name : "Klient";
  };

  const list = db.projects.filter((p) => {
    if (focus && p.id === focus) return true;
    if (phase === "running" && (p.phase || 0) === 0) return false;
    if (phase !== "running" && phase !== "all" && String(p.phase || 0) !== phase) return false;
    if (q && !`${p.name} ${clientName(p.client_id)}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  // Internal to-dos from the latest weekly report of every project: "what is on us this week".
  const digest = db.projects
    .map((p) => ({ p, w: db.weekly.find((w) => w.project_id === p.id && w.internal_todo) }))
    .filter((x) => x.w);

  return (
    <>
      <PageHead
        title={engineer ? "Moje projekty" : "Projekty"}
        sub={engineer ? "Projekty, na kterých pracujete. Týdenní report vidí klient v portálu." : "Všechny projekty klientů: zprávy, milníky, faktury, týdenní reporty."}
      />

      {manager && digest.length > 0 && (
        <section className="ax-panel">
          <h2>Co je na nás tento týden</h2>
          <ul className="ax-checklist">
            {digest.map(({ p, w }) => (
              <li key={p.id}>
                <b>{clientName(p.client_id)} · {p.name}</b> <small className="ax-muted">týden od {dateCz(w!.week_start)}</small>
                <div className="ax-small ax-pre">{w!.internal_todo}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="ax-filters">
        <input type="search" placeholder="Hledat projekt nebo klienta…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <Tabs<PhaseFilter>
        value={phase}
        onChange={setPhase}
        items={[
          { key: "running", label: `Běžící (${db.projects.filter((p) => (p.phase || 0) > 0).length})` },
          ...PHASES.map((l, i) => ({ key: String(i) as PhaseFilter, label: `${l} (${db.projects.filter((p) => (p.phase || 0) === i).length})` })),
          { key: "all", label: `Vše (${db.projects.length})` },
        ]}
      />

      {list.length === 0 && <div className="ax-empty">Žádné projekty pro tenhle filtr.</div>}
      <div className="ax-stack">
        {list.map((p) => (
          <div key={p.id}>
            <span className="ax-eyebrow">{clientName(p.client_id)}</span>
            <ProjectCard project={p} defaultTab={engineer ? "weekly" : "messages"} />
          </div>
        ))}
      </div>
    </>
  );
}
