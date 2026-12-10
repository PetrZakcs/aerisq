import type { Lang } from "@/lib/i18n";

/** Three steps shown above the booking form, so visitors know what happens after they send it. */
export function NextSteps({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const steps = en
    ? [
        { t: "20-minute call", d: "We go through one process that eats your team's time." },
        { t: "Solution sketch", d: "We send what to build, what it connects to and what it saves. Free of charge." },
        { t: "14-day pilot", d: "Only if you decide. 25,000 CZK, credited if you continue." },
      ]
    : [
        { t: "Hovor na 20 minut", d: "Projdeme jeden proces, který vašemu týmu bere čas." },
        { t: "Náčrt řešení", d: "Pošleme, co postavit, s čím se propojí a co ušetří. Nic za něj neplatíte." },
        { t: "14denní pilot", d: "Jen pokud se rozhodnete. 25 000 Kč, při pokračování je odečteme." },
      ];
  return (
    <ol className="lx-next" aria-label={en ? "What happens next" : "Jak to probíhá"}>
      {steps.map((s, i) => (
        <li key={s.t}>
          <b>{i + 1}</b>
          <div>
            <strong>{s.t}</strong>
            <span>{s.d}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Plain comparison without prices: how the pilot differs from the two usual alternatives. */
export function PilotCompare({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const cols = en
    ? ["Custom development", "Off-the-shelf app", "AerisQ pilot"]
    : ["Klasický vývoj na zakázku", "Krabicová aplikace", "Pilot s AerisQ"];
  const rows: { k: string; v: [string, string, string] }[] = en
    ? [
        { k: "First working version", v: ["Months, after an analysis phase", "Right away, but generic", "14 business days, on your data"] },
        { k: "Your current systems", v: ["Often replaced or migrated", "You adapt to the app", "Stay as they are, we connect to them"] },
        { k: "Who owns the code", v: ["Depends on the contract", "The vendor", "You, after payment"] },
        { k: "Who approves outputs", v: ["Depends on the design", "Usually nobody", "Your person, in one click"] },
        { k: "If you don't continue", v: ["Analysis paid, nothing usable", "You keep paying the licence", "Roadmap and the tool stay with you"] },
      ]
    : [
        { k: "První funkční verze", v: ["Měsíce, po fázi analýzy", "Hned, ale obecná", "Za 14 pracovních dnů, na vašich datech"] },
        { k: "Vaše současné systémy", v: ["Často se mění nebo migrují", "Přizpůsobujete se aplikaci", "Zůstávají, napojíme se na ně"] },
        { k: "Komu patří kód", v: ["Podle smlouvy", "Dodavateli", "Vám, po zaplacení"] },
        { k: "Kdo schvaluje výstupy", v: ["Podle návrhu", "Většinou nikdo", "Váš člověk, jedním klikem"] },
        { k: "Když nepokračujete", v: ["Zaplacená analýza bez výsledku", "Platíte licenci dál", "Roadmapa i nástroj vám zůstávají"] },
      ];
  return (
    <section className="lx-section">
      <div className="lx-wrap">
        <div className="lx-head is-left">
          <span className="lx-eyebrow">{en ? "Comparison" : "Srovnání"}</span>
          <h2 className="lx-h2">{en ? "How the pilot differs" : "V čem se pilot liší"}</h2>
        </div>
        <div className="lx-compare" role="table">
          <div className="lx-compare-row lx-compare-head" role="row">
            <span role="columnheader" />
            {cols.map((c, i) => (
              <span role="columnheader" key={c} className={i === 2 ? "is-us" : ""}>{c}</span>
            ))}
          </div>
          {rows.map((r) => (
            <div className="lx-compare-row" role="row" key={r.k}>
              <span role="rowheader">{r.k}</span>
              {r.v.map((v, i) => (
                <span role="cell" key={i} className={i === 2 ? "is-us" : ""} data-col={cols[i]}>{v}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
