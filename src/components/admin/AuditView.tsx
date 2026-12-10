"use client";

import { useState } from "react";
import { formatDate } from "@/lib/admin/model";
import { PageHead, Tabs, useAdmin } from "./AdminApp";

type Tab = "audit" | "errors";

/** Who changed what (audit_log) and what broke on the server (server_errors). */
export default function AuditView() {
  const { db, team } = useAdmin();
  const [tab, setTab] = useState<Tab>("audit");
  const [q, setQ] = useState("");
  const who = (type?: string | null, id?: string | null) => {
    if (type === "client") return `Klient ${db.clients.find((c) => c.id === id || c.auth_user_id === id)?.name || ""}`.trim();
    return team.find((t) => t.id === id)?.full_name || (type === "system" ? "Systém" : "Tým");
  };
  const audit = db.auditLog.filter((a) => !q || `${a.action} ${a.table_name} ${JSON.stringify(a.detail || "")}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHead title="Záznam změn" sub="Citlivé akce (role, hesla, faktury, dokumenty) a chyby serveru. Posledních 200 záznamů." />
      <Tabs<Tab> value={tab} onChange={setTab} items={[{ key: "audit", label: `Změny (${db.auditLog.length})` }, { key: "errors", label: "Chyby serveru", badge: db.serverErrors.length || undefined }]} />
      {tab === "audit" && (
        <>
          <div className="ax-filters"><input type="search" placeholder="Hledat akci…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          {audit.length === 0 ? <div className="ax-empty">Žádné záznamy (nebo k nim nemáte přístup).</div> : (
            <table className="ax-mini">
              <thead><tr><th>Kdy</th><th>Kdo</th><th>Akce</th><th>Tabulka</th><th>Detail</th></tr></thead>
              <tbody>
                {audit.map((a) => (
                  <tr key={a.id}>
                    <td>{formatDate(a.created_at)}</td>
                    <td>{who(a.actor_type, a.actor_id)}</td>
                    <td>{a.action}</td>
                    <td>{a.table_name || ""}</td>
                    <td className="ax-small ax-muted">{a.detail ? JSON.stringify(a.detail).slice(0, 140) : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
      {tab === "errors" && (
        db.serverErrors.length === 0 ? <div className="ax-empty">Žádné chyby. 👍</div> : (
          <div className="ax-stack">
            {db.serverErrors.map((e) => (
              <div key={e.id} className="ax-line">
                <span><b>{e.source}</b> <small className="ax-muted">{formatDate(e.created_at)}</small><span className="ax-sub">{e.message}</span></span>
              </div>
            ))}
          </div>
        )
      )}
    </>
  );
}
