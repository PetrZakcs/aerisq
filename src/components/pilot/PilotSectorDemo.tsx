"use client";

import { useState, type FormEvent } from "react";
import Link from "@/components/LangLink";
import type { Lang } from "@/lib/i18n";
import SectorIntegratedShowcase, { type ShowcaseSector } from "@/components/pages/SectorIntegratedShowcase";
import { attributionNote, captureUtm, currentVariant, postToApi, trackEvent } from "@/lib/auditFunnel";

const DB_SECTOR: Partial<Record<ShowcaseSector, string>> = {
  hosp: "hospitality_case_study",
  real: "developer_case_study",
  dispatch: "surface_dispatch_case_study",
  ecom: "ecommerce_case_study",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SECTORS: { id: ShowcaseSector; cs: string; en: string; hint: { cs: string; en: string } }[] = [
  { id: "hosp", cs: "Hotel a resort", en: "Hotel & resort", hint: { cs: "Odpovědi hostům z vašeho rezervačního systému", en: "Guest replies from your booking system" } },
  { id: "real", cs: "Developer", en: "Developer", hint: { cs: "Prověrka parcely: katastr, záplavy a terén", en: "Plot check: cadastre, flood risk and terrain" } },
  { id: "dispatch", cs: "Renovace povrchů", en: "Surface restoration", hint: { cs: "Výměra střechy a nabídka podle ceníku", en: "Roof measurement and a quote from your price list" } },
  { id: "ecom", cs: "E-shop", en: "Online store", hint: { cs: "Kontrola vratek a dobropisy ke schválení", en: "Return checks and credit notes to approve" } },
];

/** Cold visitors from social ads pick their own field and see a working example right away. */
export default function PilotSectorDemo({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const [sector, setSector] = useState<ShowcaseSector>("hosp");
  const current = SECTORS.find((s) => s.id === sector)!;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim()) || phone.replace(/\D/g, "").length < 9) {
      setErr(en ? "Please enter a valid e-mail and your phone." : "Zadejte prosím platný e-mail a telefon.");
      return;
    }
    setErr("");
    setState("sending");
    const utm = captureUtm();
    const details = [
      "Formulář: /pilot pod ukázkou",
      `Ukázka: ${current.cs}`,
      attributionNote(utm),
      currentVariant() && `Varianta webu: ${currentVariant().toUpperCase()}`,
    ].filter(Boolean).join(" | ");
    const res = await postToApi("/api/submit-demo-lead", {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      sector: DB_SECTOR[sector] || "general",
      scenario: "pilot_demo_quick",
      lang,
      utmSource: utm.source || "",
      utmMedium: utm.medium || "",
      utmCampaign: utm.campaign || "",
      details,
      demoHp: hp,
    });
    if (!res.ok) {
      setState("error");
      setErr(en ? "Sending failed. Please try again or write to petr@aerisq.cz." : "Odeslání se nepovedlo. Zkuste to znovu, nebo napište na petr@aerisq.cz.");
      return;
    }
    setState("done");
    trackEvent("audit_lead_submitted", { form: "pilot_demo_quick", sector });
  }

  return (
    <section className="lx-section lx-pilot-demo" id="ukazka">
      <div className="lx-wrap">
        <div className="lx-head is-left">
          <span className="lx-eyebrow">{en ? "Try it" : "Vyzkoušejte si to"}</span>
          <h2 className="lx-h2">{en ? "What a first product looks like in your field" : "Jak vypadá první produkt ve vašem oboru"}</h2>
        </div>
        <div className="lx-pilot-tabs" role="tablist" aria-label={en ? "Choose your field" : "Vyberte obor"}>
          {SECTORS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === sector}
              className={s.id === sector ? "is-on" : ""}
              onClick={() => {
                setSector(s.id);
                trackEvent("pilot_demo_sector", { sector: s.id });
              }}
            >
              {en ? s.en : s.cs}
            </button>
          ))}
        </div>
        <p className="lx-pilot-hint">
          {en ? current.hint.en : current.hint.cs} · <span>{en ? "Sample data" : "Ukázková data"}</span>
        </p>
        <div className="lx-pg-demo">
          <SectorIntegratedShowcase key={sector} sector={sector} lang={lang} />
        </div>

        <div className="lx-pilot-quick">
          {state === "done" ? (
            <div className="lx-pilot-quick-done" role="status">
              <strong>{en ? "Thanks, we have your contact." : "Díky, kontakt máme."}</strong>
              <span>
                {en ? "We will get in touch by e-mail. Want to pick a time right away?" : "Ozveme se vám e-mailem. Chcete si rovnou vybrat termín?"}{" "}
                <a href="#audit">{en ? "Choose a time ↓" : "Vybrat termín ↓"}</a>
              </span>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="lx-pilot-quick-text">
                <strong>{en ? "Want this for your operations?" : "Chcete tohle pro svůj provoz?"}</strong>
                <span>{en ? "Leave your contact and we will send a sketch after a short call." : "Nechte kontakt, po krátkém hovoru vám pošleme náčrt řešení."}</span>
              </div>
              <input type="text" name="name" autoComplete="name" placeholder={en ? "Name" : "Jméno"} value={name} onChange={(e) => setName(e.target.value)} maxLength={120} aria-label={en ? "Name" : "Jméno"} />
              <input type="email" name="email" autoComplete="email" required placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} aria-label="E-mail" />
              <input type="tel" name="tel" autoComplete="tel" inputMode="tel" required placeholder={en ? "Phone" : "Telefon"} value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={40} aria-label={en ? "Phone" : "Telefon"} />
              <input type="text" tabIndex={-1} autoComplete="off" className="lx-hp" value={hp} onChange={(e) => setHp(e.target.value)} aria-hidden="true" />
              <button type="submit" className="lx-btn lx-btn-dark" disabled={state === "sending"}>
                {state === "sending" ? (en ? "Sending…" : "Odesílám…") : en ? "Send" : "Odeslat"} <i aria-hidden="true">→</i>
              </button>
              {err && <p className="lx-pilot-quick-err" role="alert">{err}</p>}
              <p className="lx-pilot-quick-note">
                {en ? "We use your contact only to arrange the call. " : "Kontakt použijeme jen k domluvě hovoru. "}
                <Link href="/privacy">{en ? "Privacy" : "Zásady soukromí"}</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
