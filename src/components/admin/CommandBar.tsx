"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { stageLabel } from "@/lib/admin/model";
import { useAdmin, type SectionId } from "./AdminApp";

interface Item { key: string; label: string; hint: string; run: () => void }

/** Cmd+K: jump to any section, lead, client or project by typing. */
export default function CommandBar({ sections, onClose }: { sections: { id: SectionId; label: string }[]; onClose: () => void }) {
  const { leads, db, go } = useAdmin();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => input.current?.focus(), []);

  const items = useMemo<Item[]>(() => {
    const t = q.toLowerCase().trim();
    const hit = (s: string) => !t || s.toLowerCase().includes(t);
    const out: Item[] = sections.filter((s) => hit(s.label)).map((s) => ({ key: `s-${s.id}`, label: s.label, hint: "Sekce", run: () => go(s.id) }));
    if (t.length >= 2) {
      const canLeads = sections.some((s) => s.id === "leads" || s.id === "board");
      if (canLeads) {
        for (const l of leads.filter((x) => hit(`${x.name} ${x.email} ${x.phone} ${x.company}`)).slice(0, 8)) {
          out.push({ key: `l-${l.id}`, label: l.name || l.email, hint: `Poptávka · ${stageLabel(l.stage)}`, run: () => go(sections.some((s) => s.id === "leads") ? "leads" : "board", l.id) });
        }
      }
      for (const c of db.clients.filter((x) => hit(`${x.name} ${x.company} ${x.email}`)).slice(0, 6)) {
        out.push({ key: `c-${c.id}`, label: c.company || c.name, hint: "Klient", run: () => go("clients", c.id) });
      }
      for (const p of db.projects.filter((x) => hit(x.name)).slice(0, 6)) {
        out.push({ key: `p-${p.id}`, label: p.name, hint: "Projekt", run: () => go(sections.some((s) => s.id === "projects") ? "projects" : "clients", sections.some((s) => s.id === "projects") ? p.id : p.client_id) });
      }
    }
    return out.slice(0, 20);
  }, [q, sections, leads, db, go]);

  const sel = Math.min(idx, Math.max(0, items.length - 1));

  return (
    <div className="ax-cmd-backdrop" onClick={onClose} role="presentation">
      <div className="ax-cmd" role="dialog" aria-label="Hledat" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          placeholder="Hledat sekci, poptávku, klienta, projekt…"
          onChange={(e) => { setQ(e.target.value); setIdx(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") { e.preventDefault(); setIdx(Math.min(sel + 1, items.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setIdx(Math.max(sel - 1, 0)); }
            else if (e.key === "Enter" && items[sel]) items[sel].run();
          }}
        />
        <ul>
          {items.map((it, i) => (
            <li key={it.key}>
              <button type="button" className={i === sel ? "is-on" : ""} onMouseEnter={() => setIdx(i)} onClick={it.run}>
                <span>{it.label}</span><small>{it.hint}</small>
              </button>
            </li>
          ))}
          {items.length === 0 && <li className="ax-muted ax-small">Nic nenalezeno.</li>}
        </ul>
      </div>
    </div>
  );
}
