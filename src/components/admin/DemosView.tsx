"use client";

import { useEffect, useState } from "react";
import { serverCall } from "@/lib/admin/api";
import { copyText, dateCz } from "@/lib/admin/data";
import { PageHead, useAdmin, useRun } from "./AdminApp";

const SECTORS: Record<string, string> = {
  resort: "Resort (hotel, wellness a restaurace)",
  developer: "Rezidenční development",
  "cisteni-povrchu": "Renovace a čištění povrchů",
  ecommerce: "E-commerce a logistika",
  strojirenstvi: "Strojírenství a výroba",
};

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Private, time-limited demo links for a specific client. Same token format as the old admin. */
export default function DemosView() {
  const { db, me } = useAdmin();
  const { run, busy } = useRun();
  const [client, setClient] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState("resort");
  const [days, setDays] = useState(7);
  const [url, setUrl] = useState("");
  const [expStr, setExpStr] = useState("");

  const name = client.trim() || "Vážený klient";
  useEffect(() => {
    let alive = true;
    const exp = days === 0 ? 0 : Date.now() + days * 86400000;
    void sha256(`${sector.toLowerCase().trim()}|${name.toLowerCase().trim()}|${exp}|aerisq_vip_secret_2026`).then((h) => {
      if (!alive) return;
      setUrl(`https://www.aerisq.cz/demo/${sector}.html?vip=1&client=${encodeURIComponent(name)}&exp=${exp}&token=${h.slice(0, 24)}`);
      setExpStr(exp ? new Date(exp).toLocaleDateString("cs-CZ") : "neomezená");
    });
    return () => { alive = false; };
  }, [sector, name, days]);

  const subject = `Ukázka AerisQ pro ${name}: ${SECTORS[sector]}`;
  const msg = `Dobrý den,

jak jsme se domluvili, posílám odkaz na ukázku systému pro obor ${SECTORS[sector].toLowerCase()}:

${url}

Ukázka je pro vás odemčená, bez registrace. Odkaz platí do ${expStr}.

Až si ji projdete, můžeme si na 20 minut zavolat a projít, jak by to vypadalo u vás.

S pozdravem
${me?.full_name || "Tým AerisQ"}
AerisQ`;

  // Opens of VIP links are logged by the demo page as ab_test_events "vip_demo_open".
  const opens = db.abEvents.filter((e) => e.test_name === "vip_demo_open");

  return (
    <>
      <PageHead title="Ukázky pro klienty" sub="Soukromý odkaz na ukázku, odemčený bez formuláře a s omezenou platností." />
      <section className="ax-panel">
        <div className="ax-grid-form">
          <label className="ax-field">Firma nebo jméno klienta<input value={client} onChange={(e) => setClient(e.target.value)} placeholder="např. Hotel Horizont" /></label>
          <label className="ax-field">E-mail klienta (pro odeslání)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="ax-field">Obor
            <select value={sector} onChange={(e) => setSector(e.target.value)}>
              {Object.entries(SECTORS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
          <label className="ax-field">Platnost
            <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
              <option value={3}>3 dny</option><option value={7}>7 dní</option><option value={14}>14 dní</option><option value={30}>30 dní</option><option value={0}>Bez omezení</option>
            </select>
          </label>
        </div>
        <label className="ax-field">Odkaz<input readOnly value={url} onFocus={(e) => e.target.select()} /></label>
        <label className="ax-field">Zpráva<textarea readOnly rows={9} value={msg} /></label>
        <div className="ax-row ax-wrap">
          <button type="button" className="ax-btn ax-btn-dark" onClick={() => void copyText(url).then(() => alert("Odkaz zkopírován."))}>Kopírovat odkaz</button>
          <button type="button" className="ax-btn" onClick={() => void copyText(msg).then(() => alert("Zpráva zkopírována."))}>Kopírovat zprávu</button>
          <a className="ax-btn" href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`}>Otevřít v e-mailu</a>
          <a className="ax-btn" target="_blank" rel="noopener noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`}>Gmail</a>
          <a className="ax-btn" target="_blank" rel="noopener noreferrer" href={`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`}>WhatsApp</a>
          <button type="button" className="ax-btn" disabled={busy || !/^\S+@\S+\.\S+$/.test(email)} onClick={() => {
            if (!confirm(`Odeslat ukázku na ${email} z info@aerisq.cz?`)) return;
            void run("Ukázka odeslána e-mailem", () => serverCall("/api/send-vip-demo", { to: email.trim(), client: name, sector, sectorLabel: SECTORS[sector], url, expDateStr: expStr }));
          }}>Odeslat z AerisQ</button>
          <a className="ax-btn" href={url} target="_blank" rel="noopener noreferrer">Vyzkoušet ↗</a>
        </div>
      </section>

      <section className="ax-panel">
        <h2>Kdo si ukázku otevřel</h2>
        {opens.length === 0 ? <p className="ax-muted">Zatím žádné otevření soukromého odkazu.</p> : (
          <table className="ax-mini">
            <thead><tr><th>Kdy</th><th>Klient</th><th>Obor</th></tr></thead>
            <tbody>{opens.slice(0, 50).map((o) => <tr key={o.id}><td>{dateCz(o.created_at)}</td><td>{o.variant}</td><td>{o.sector || ""}</td></tr>)}</tbody>
          </table>
        )}
      </section>

      <section className="ax-panel">
        <h2>Veřejné ukázky</h2>
        <div className="ax-row ax-wrap">
          {Object.keys(SECTORS).map((s) => <a key={s} className="ax-btn ax-btn-sm" href={`/demo/${s}.html`} target="_blank" rel="noopener noreferrer">{s} ↗</a>)}
        </div>
      </section>
    </>
  );
}
