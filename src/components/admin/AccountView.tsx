"use client";

import { useEffect, useState } from "react";
import { authCall, serverCall } from "@/lib/admin/api";
import { ROLE_LABEL } from "@/lib/admin/model";
import { PageHead, useAdmin, useRun } from "./AdminApp";

interface Factor { id: string; factor_type: string; status: string; friendly_name?: string }

/** Own profile, password and two-factor login (Supabase MFA, TOTP). */
export default function AccountView() {
  const { me, role, session, reload } = useAdmin();
  const { run, busy } = useRun();
  const [name, setName] = useState(me?.full_name || "");
  const [phone, setPhone] = useState(me?.phone || "");
  const [pw, setPw] = useState({ a: "", b: "" });
  const [factors, setFactors] = useState<Factor[]>([]);
  const [enroll, setEnroll] = useState<{ id: string; qr: string; secret: string } | null>(null);
  const [code, setCode] = useState("");

  useEffect(() => {
    let alive = true;
    authCall<{ factors?: Factor[] }>("user", "GET").then((u) => alive && setFactors(u.factors || [])).catch(() => {});
    return () => { alive = false; };
  }, []);
  const verified = factors.filter((f) => f.status === "verified");

  return (
    <>
      <PageHead title="Můj účet" sub={`${session.email} · ${ROLE_LABEL[role]}`} />

      {me && (
        <section className="ax-panel">
          <h2>Profil</h2>
          <div className="ax-grid-form">
            <label className="ax-field">Jméno<input value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="ax-field">Telefon (uvidí ho klienti u svého obchodníka)<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          </div>
          <button type="button" className="ax-btn ax-btn-dark" disabled={busy} onClick={() => void run("Profil uložen", async () => {
            await serverCall("/api/portal-document-url?kind=update-my-profile", { name: name.trim(), phone: phone.trim() });
            await reload();
          })}>Uložit</button>
        </section>
      )}

      <section className="ax-panel">
        <h2>Heslo</h2>
        <div className="ax-grid-form">
          <label className="ax-field">Nové heslo (min. 10 znaků)<input type="password" autoComplete="new-password" value={pw.a} onChange={(e) => setPw({ ...pw, a: e.target.value })} /></label>
          <label className="ax-field">Znovu<input type="password" autoComplete="new-password" value={pw.b} onChange={(e) => setPw({ ...pw, b: e.target.value })} /></label>
        </div>
        {pw.b && pw.a !== pw.b && <p className="ax-err">Hesla se neshodují.</p>}
        <button type="button" className="ax-btn ax-btn-dark" disabled={busy || pw.a.length < 10 || pw.a !== pw.b} onClick={() => void run("Heslo změněno", async () => {
          await authCall("user", "PUT", { password: pw.a });
          setPw({ a: "", b: "" });
        })}>Změnit heslo</button>
      </section>

      <section className="ax-panel">
        <h2>Dvoufázové přihlášení</h2>
        {verified.length > 0 ? (
          <>
            <p>Zapnuto ({verified.map((f) => f.friendly_name || "aplikace").join(", ")}). Při přihlášení zadáte kód z aplikace.</p>
            <button type="button" className="ax-btn" disabled={busy} onClick={() => {
              if (!confirm("Vypnout dvoufázové přihlášení? Účet pak chrání jen heslo.")) return;
              void run("Dvoufázové přihlášení vypnuto", async () => {
                for (const f of verified) await authCall(`factors/${f.id}`, "DELETE");
                setFactors([]);
              });
            }}>Vypnout</button>
          </>
        ) : enroll ? (
          <div className="ax-stack">
            <p>Naskenujte QR kód v aplikaci (Google Authenticator, 1Password…) a opište 6místný kód.</p>
            {/* Supabase returns the QR as an SVG data URL. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={enroll.qr} alt="QR kód pro dvoufázové přihlášení" width={180} height={180} />
            <small className="ax-muted">Nebo zadejte klíč ručně: <code>{enroll.secret}</code></small>
            <div className="ax-row">
              <input inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" />
              <button type="button" className="ax-btn ax-btn-dark" disabled={busy || code.length !== 6} onClick={() => void run("Dvoufázové přihlášení zapnuto", async () => {
                const ch = await authCall<{ id: string }>(`factors/${enroll.id}/challenge`, "POST", {});
                await authCall(`factors/${enroll.id}/verify`, "POST", { challenge_id: ch.id, code });
                setEnroll(null);
                setCode("");
                const u = await authCall<{ factors?: Factor[] }>("user", "GET");
                setFactors(u.factors || []);
              })}>Ověřit</button>
            </div>
          </div>
        ) : (
          <>
            <p className="ax-muted">Doporučeno pro všechny, kdo vidí finance nebo klienty.</p>
            <button type="button" className="ax-btn ax-btn-dark" disabled={busy} onClick={() => void run("", async () => {
              // Clean up unfinished enrollments first, Supabase refuses a second unverified factor.
              for (const f of factors.filter((x) => x.status !== "verified")) await authCall(`factors/${f.id}`, "DELETE").catch(() => {});
              const r = await authCall<{ id: string; totp: { qr_code: string; secret: string } }>("factors", "POST", { factor_type: "totp", friendly_name: `AerisQ ${Date.now().toString(36)}` });
              setEnroll({ id: r.id, qr: r.totp.qr_code, secret: r.totp.secret });
            })}>Zapnout</button>
          </>
        )}
      </section>
    </>
  );
}
