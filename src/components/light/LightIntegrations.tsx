import type { ReactNode } from "react";

/** Two counter-moving rows of the systems we connect to. Static and wrapped when reduced motion is on. */

type Chip = { cs: string; en?: string; icon?: ReactNode; logo?: string };

const I = (d: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const SYSTEMS: Chip[] = [
  { cs: "Hotelové PMS", en: "Hotel PMS", icon: I(<><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21v-6h6v6" /></>) },
  { cs: "Restaurace a pokladny", en: "Restaurant POS", icon: I(<><path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" /><path d="M8 4v4M12 4v4M16 4v4" /></>) },
  { cs: "Podnikové ERP", en: "Enterprise ERP", icon: I(<><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>) },
  { cs: "Sklad a WMS", en: "Warehouse WMS", icon: I(<><path d="M3 8l9-5 9 5v9l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v9" /></>) },
  { cs: "Účetnictví a fakturace", en: "Accounting", icon: I(<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>) },
  { cs: "Katastr ČÚZK", en: "Land registry ČÚZK", icon: I(<><path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z" /><path d="M9 3v15M15 6v15" /></>) },
  { cs: "E-shopy", en: "E-shops", icon: I(<><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.5 12h11L21 7H6" /></>) },
  { cs: "Dopravci a balíky", en: "Carriers", icon: I(<><rect x="2" y="5" width="13" height="11" rx="1.5" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>) },
  { cs: "CRM a obchod", en: "CRM", icon: I(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" /></>) },
  { cs: "E-mail a WhatsApp", en: "Email & WhatsApp", icon: I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>) },
];

const TOOLS: Chip[] = [
  { cs: "Microsoft 365", icon: I(<><rect x="3" y="3" width="8" height="8" /><rect x="13" y="3" width="8" height="8" /><rect x="3" y="13" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /></>) },
  { cs: "Google Workspace", logo: "google" },
  { cs: "Anthropic Claude", logo: "anthropic" },
  { cs: "OpenAI a Azure", en: "OpenAI & Azure", icon: I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v10M7 12h10" /></>) },
  { cs: "n8n", logo: "n8n" },
  { cs: "Python", logo: "python" },
  { cs: "PostgreSQL", logo: "postgresql" },
  { cs: "Supabase", logo: "supabase" },
  { cs: "Docker a on-prem", en: "Docker & on-prem", logo: "docker" },
  { cs: "Cloudflare", logo: "cloudflare" },
];

function Row({ chips, en, reverse, slow }: { chips: Chip[]; en: boolean; reverse?: boolean; slow?: boolean }) {
  const cls = ["lx-mq-track", reverse ? "is-reverse" : "", slow ? "is-slow" : ""].filter(Boolean).join(" ");
  return (
    <div className="lx-mq-row">
      <ul className={cls}>
        {[0, 1].map((copy) =>
          chips.map((c) => (
            <li key={`${copy}-${c.cs}`} className="lx-mq-chip" aria-hidden={copy === 1 ? true : undefined}>
              {c.logo ? (
                // Monochrome brand marks keep the palette to one accent
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://cdn.simpleicons.org/${c.logo}/4b4b55`} alt="" width={18} height={18} loading="lazy" />
              ) : (
                c.icon
              )}
              {en && c.en ? c.en : c.cs}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export function LightIntegrations({ en }: { en: boolean }) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  return (
    <section className="lx-section lx-integrations" aria-labelledby="lx-int-title">
      <div className="lx-wrap lx-int-head">
        <div>
          <span className="lx-eyebrow">{tx("Napojení", "Integrations")}</span>
          <h2 id="lx-int-title" className="lx-h2">
            {tx("Napojíme se na to, co už ve firmě běží", "We connect to what already runs in your company")}
          </h2>
        </div>
        <ul className="lx-int-how">
          <li>
            <b>{tx("Čteme", "We read")}</b>
            {tx("přes API, databázi nebo export souborů", "via API, database or file export")}
          </li>
          <li>
            <b>{tx("Připravíme", "We draft")}</b>
            {tx("odpověď, záznam nebo objednávku", "the reply, record or order")}
          </li>
          <li>
            <b>{tx("Zapíšeme", "We write")}</b>
            {tx("až po schválení vaším člověkem", "only after your person approves")}
          </li>
        </ul>
      </div>
      <div className="lx-mq">
        <Row chips={SYSTEMS} en={en} />
        <Row chips={TOOLS} en={en} reverse slow />
      </div>
      <p className="lx-wrap lx-note">{tx("Bez výměny systémů a bez migrace dat. Nový systém nestavíme, když ten váš funguje.", "No system replacement and no data migration. We do not build a new system when yours works.")}</p>
    </section>
  );
}
