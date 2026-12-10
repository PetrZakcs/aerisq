"use client";

import { useMemo, useState } from "react";
import { PIPELINE, ago, isOverdue, stageLabel, type Lead, type Stage } from "@/lib/admin/model";
import { downloadCsv } from "@/lib/admin/data";
import { PageHead, useAdmin } from "./AdminApp";
import LeadDrawer from "./LeadDrawer";

/** All inquiries from every form, newest first, with filters. */
export default function LeadsView() {
  const { leads, team, loading, reload, focus, role } = useAdmin();
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<Stage | "all" | "open">("open");
  const [owner, setOwner] = useState<string>("all");
  const [source, setSource] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(focus);

  const sources = useMemo(() => Array.from(new Set(leads.map((l) => l.utmSource || "web"))), [leads]);
  const nameOf = (id: string | null) => team.find((t) => t.id === id)?.full_name || "";

  const rows = leads.filter((l) => {
    if (stage === "open" && (l.stage === "won" || l.stage === "lost")) return false;
    if (stage !== "open" && stage !== "all" && l.stage !== stage) return false;
    if (owner === "none" && l.assigned_to) return false;
    if (owner !== "all" && owner !== "none" && l.assigned_to !== owner) return false;
    if (source !== "all" && (l.utmSource || "web") !== source) return false;
    if (q) {
      const hay = `${l.name} ${l.email} ${l.phone} ${l.company} ${l.sector}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });
  const open = leads.find((l) => l.id === openId) || null;

  return (
    <>
      <PageHead
        title="Poptávky"
        sub="Všechny formuláře na jednom místě. Klikněte na řádek pro detail."
        actions={
          <>
            {role !== "viewer" && (
              <button type="button" className="ax-btn" onClick={() => downloadCsv(`poptavky-${new Date().toISOString().slice(0, 10)}.csv`,
                ["Přišla", "Jméno", "Firma", "E-mail", "Telefon", "Obor", "Stav", "Obchodník", "Zdroj", "Kampaň", "Reklama", "Varianta", "Poznámky"],
                rows.map((l) => [l.created_at, l.name, l.company, l.email, l.phone, l.sector, stageLabel(l.stage), nameOf(l.assigned_to), l.utmSource || "web", l.campaign, l.ad, l.variant, l.notes]))}>Export CSV</button>
            )}
            <button type="button" className="ax-btn" onClick={() => void reload()} disabled={loading}>{loading ? "Načítám…" : "Obnovit"}</button>
          </>
        }
      />
      <div className="ax-filters">
        <input type="search" placeholder="Hledat jméno, e-mail, telefon…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={stage} onChange={(e) => setStage(e.target.value as Stage | "all" | "open")}>
          <option value="open">Otevřené</option>
          <option value="all">Všechny stavy</option>
          {PIPELINE.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
        </select>
        <select value={owner} onChange={(e) => setOwner(e.target.value)}>
          <option value="all">Všichni obchodníci</option>
          <option value="none">Nepřidělené</option>
          {team.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="all">Všechny zdroje</option>
          {sources.map((s) => <option key={s} value={s}>{s === "web" ? "Web bez reklamy" : s}</option>)}
        </select>
      </div>

      {rows.length === 0 ? (
        <div className="ax-empty">{loading ? "Načítám poptávky…" : "Žádné poptávky pro tyhle filtry."}</div>
      ) : (
        <div className="ax-table" role="table">
          <div className="ax-tr ax-th" role="row">
            <span>Kdo</span><span>Obor</span><span>Zdroj</span><span>Stav</span><span>Obchodník</span><span>Přišla</span>
          </div>
          {rows.map((l: Lead) => (
            <button key={l.id} type="button" className={`ax-tr ${isOverdue(l) ? "is-late" : ""}`} role="row" onClick={() => setOpenId(l.id)}>
              <span className="ax-who"><strong>{l.name || l.email || "Bez jména"}</strong><small>{l.phone || l.email}</small></span>
              <span>{l.sector}</span>
              <span className="ax-small">{l.utmSource ? `${l.utmSource}${l.campaign ? " · " + l.campaign : ""}` : "Web"}{l.booked ? " · termín ✓" : ""}</span>
              <span><i className={`ax-pill ax-st-${l.stage}`}>{stageLabel(l.stage)}</i></span>
              <span className="ax-small">{nameOf(l.assigned_to) || <em className="ax-muted">nikdo</em>}</span>
              <span className="ax-small">{isOverdue(l) ? <b className="ax-late">{ago(l.created_at)}</b> : ago(l.created_at)}</span>
            </button>
          ))}
        </div>
      )}
      {open && <LeadDrawer lead={open} onClose={() => setOpenId(null)} />}
    </>
  );
}
