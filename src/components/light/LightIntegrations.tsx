import type { ReactNode } from "react";
import type { IndustryId } from "./lightPersonalization";

/** Two counter-moving rows filtered strictly to the active industry so visitors only see relevant systems. */

type Chip = { cs: string; en?: string; icon: ReactNode; s?: string[] };

const I = (d: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const IC = {
  hotel: I(<><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21v-6h6v6" /></>),
  food: I(<><path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" /><path d="M8 4v4M12 4v4M16 4v4" /></>),
  box: I(<><path d="M3 8l9-5 9 5v9l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v9" /></>),
  doc: I(<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>),
  map: I(<><path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z" /><path d="M9 3v15M15 6v15" /></>),
  cart: I(<><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.5 12h11L21 7H6" /></>),
  truck: I(<><rect x="2" y="5" width="13" height="11" rx="1.5" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>),
  users: I(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" /></>),
  mail: I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  clock: I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: I(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 10h8M8 14h5" /></>),
  cam: I(<><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="12" cy="12.5" r="3" /></>),
  cube: I(<><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></>),
  roof: I(<><path d="M3 12l9-7 9 7" /><path d="M5 10v9h14v-9" /></>),
  card: I(<><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></>),
  grid: I(<><rect x="3" y="3" width="8" height="8" /><rect x="13" y="3" width="8" height="8" /><rect x="3" y="13" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /></>),
};

/* `s` = spec ids the chip belongs to (omitted = relevant to every focus of that sector). */
const ROWS_BY_SECTOR: Record<IndustryId, { top: Chip[]; bottom: Chip[] }> = {
  resort: {
    top: [
      { cs: "Odpovědi hostům v 5 jazycích", en: "Guest replies in 5 languages", icon: IC.mail, s: ["reception"] },
      { cs: "Volné pokoje a ceny z rezervačního systému", en: "Availability & rates from PMS", icon: IC.hotel, s: ["reception"] },
      { cs: "Noční dotazy připravené na ráno", en: "Overnight requests ready by morning", icon: IC.clock, s: ["reception"] },
      { cs: "Nabídka wellness a stolu", en: "Spa & table offers", icon: IC.food, s: ["reception"] },
      { cs: "Svatby a firemní akce", en: "Weddings & corporate events", icon: IC.users, s: ["events"] },
      { cs: "Úkoly z přepisů hovorů", en: "Tasks from call transcripts", icon: IC.check, s: ["events"] },
      { cs: "Půjčený majetek a inventář", en: "Lent assets & inventory", icon: IC.box, s: ["events"] },
      { cs: "Nabídky a zálohy akcí", en: "Event quotes & deposits", icon: IC.card, s: ["events"] },
      { cs: "Sklad kuchyně", en: "Kitchen stock", icon: IC.box, s: ["ops"] },
      { cs: "Příjemka z fotky dodáku", en: "Delivery note from a photo", icon: IC.cam, s: ["ops"] },
      { cs: "Plán směn podle obsazenosti", en: "Shifts by occupancy", icon: IC.clock, s: ["ops"] },
      { cs: "Obsluha a obrátka stolů", en: "Table service & turnover", icon: IC.food, s: ["ops"] },
    ],
    bottom: [
      { cs: "Previo", icon: IC.hotel, s: ["reception", "ops"] },
      { cs: "Mews", icon: IC.check, s: ["reception", "ops"] },
      { cs: "HotelTime", icon: IC.clock, s: ["reception", "ops"] },
      { cs: "Booking.com", icon: IC.mail, s: ["reception"] },
      { cs: "WhatsApp", icon: IC.mail, s: ["reception", "events"] },
      { cs: "E-mail", icon: IC.mail },
      { cs: "Hovory a Google Meet", en: "Calls & Google Meet", icon: IC.users, s: ["events"] },
      { cs: "Kalendář akcí", en: "Event calendar", icon: IC.clock, s: ["events"] },
      { cs: "Pohoda", icon: IC.doc, s: ["events", "ops"] },
      { cs: "Pokladna restaurace", en: "Restaurant POS", icon: IC.card, s: ["ops"] },
    ],
  },
  developer: {
    top: [
      { cs: "Prověrka parcely do 2 minut", en: "Plot check in 2 minutes", icon: IC.map, s: ["parcels"] },
      { cs: "Vlastníci a zástavy", en: "Owners & liens", icon: IC.doc, s: ["parcels"] },
      { cs: "Záplavy a sklon terénu", en: "Floods & terrain slope", icon: IC.map, s: ["parcels"] },
      { cs: "Inženýrské sítě", en: "Utility lines", icon: IC.grid, s: ["parcels"] },
      { cs: "Územní plán a rizika", en: "Zoning & risks", icon: IC.check, s: ["parcels"] },
      { cs: "Akviziční podklad", en: "Acquisition memo", icon: IC.doc, s: ["parcels"] },
      { cs: "Stavby ve 3D z fotek", en: "3D builds from photos", icon: IC.cube, s: ["site3d"] },
      { cs: "Postup všech staveb", en: "Progress across builds", icon: IC.grid, s: ["site3d"] },
      { cs: "Fotky z mobilu do modelu", en: "Phone photos into the model", icon: IC.cam, s: ["site3d"] },
      { cs: "Nabídky subdodavatelů položku po položce", en: "Subcontractor quotes line by line", icon: IC.doc, s: ["build"] },
      { cs: "Faktury ke stavbě a etapě", en: "Invoices to site and stage", icon: IC.card, s: ["build"] },
      { cs: "Stavební deník hlasem", en: "Voice site diary", icon: IC.users, s: ["build"] },
      { cs: "Povolení, kolaudace a lhůty", en: "Permits, approvals & deadlines", icon: IC.clock, s: ["build"] },
    ],
    bottom: [
      { cs: "Katastr nemovitostí", en: "Land registry", icon: IC.map, s: ["parcels"] },
      { cs: "Insolvenční rejstřík", en: "Insolvency register", icon: IC.doc, s: ["parcels"] },
      { cs: "Geodata PhasQ", en: "PhasQ geodata", icon: IC.cube, s: ["parcels", "site3d"] },
      { cs: "Záplavové mapy", en: "Flood maps", icon: IC.map, s: ["parcels"] },
      { cs: "Územní plány", en: "Zoning plans", icon: IC.grid, s: ["parcels"] },
      { cs: "Fotky ze stavby", en: "Site photos", icon: IC.cam, s: ["site3d"] },
      { cs: "KROS a RTS", icon: IC.doc, s: ["build"] },
      { cs: "Excel a PDF rozpočty", en: "Excel & PDF budgets", icon: IC.grid, s: ["build"] },
      { cs: "Pohoda a Helios", en: "Pohoda & Helios", icon: IC.card, s: ["build"] },
    ],
  },
  makleri: {
    top: [
      { cs: "Zájemci seřazení podle vhodnosti", en: "Enquirers ranked by fit", icon: IC.users, s: ["buyers"] },
      { cs: "Ověření financování", en: "Financing checked", icon: IC.card, s: ["buyers"] },
      { cs: "Rychlá odpověď s otázkami", en: "Quick reply with questions", icon: IC.mail, s: ["buyers"] },
      { cs: "List vlastnictví do 60 s", en: "Title deed in 60 s", icon: IC.doc, s: ["deed"] },
      { cs: "Zástavy, břemena a exekuce", en: "Liens, easements & enforcement", icon: IC.check, s: ["deed"] },
      { cs: "Cena ze skutečných prodejů", en: "Price from real sales", icon: IC.map, s: ["deed"] },
      { cs: "Text inzerátu ke schválení", en: "Listing copy for approval", icon: IC.doc, s: ["listing"] },
      { cs: "Prohlídkový den", en: "Viewing day", icon: IC.clock, s: ["listing"] },
      { cs: "Předvyplněná rezervační smlouva", en: "Pre-filled reservation agreement", icon: IC.check, s: ["listing"] },
    ],
    bottom: [
      { cs: "Katastr nemovitostí", en: "Land registry", icon: IC.map, s: ["deed", "listing"] },
      { cs: "Cenové mapy prodejů", en: "Sale price maps", icon: IC.grid, s: ["deed"] },
      { cs: "Sreality", icon: IC.hotel, s: ["buyers", "listing"] },
      { cs: "Bezrealitky", icon: IC.hotel, s: ["buyers", "listing"] },
      { cs: "iDnes Reality", icon: IC.hotel, s: ["buyers", "listing"] },
      { cs: "E-mail", icon: IC.mail },
      { cs: "Kalendář prohlídek", en: "Viewing calendar", icon: IC.clock, s: ["listing"] },
      { cs: "Systém pro klienty", en: "Client system", icon: IC.users },
    ],
  },
  povrchy: {
    top: [
      { cs: "3D výměra střechy za 10 s", en: "3D roof sizing in 10 s", icon: IC.roof, s: ["lidar"] },
      { cs: "Sklon a okapové přesahy", en: "Pitch & overhangs", icon: IC.map, s: ["lidar"] },
      { cs: "Nabídka ještě po telefonu", en: "Quote while still on the phone", icon: IC.mail, s: ["lidar"] },
      { cs: "Příjezd pro techniku", en: "Truck access checks", icon: IC.truck, s: ["lidar", "dispatch"] },
      { cs: "Trasy part na týden", en: "Weekly crew routes", icon: IC.truck, s: ["dispatch"] },
      { cs: "Ubytování pro partu", en: "Lodging for the crew", icon: IC.hotel, s: ["dispatch"] },
      { cs: "Lešení a technika", en: "Scaffolding & rigs", icon: IC.box, s: ["dispatch", "jobs"] },
      { cs: "Fotky před a po", en: "Before & after photos", icon: IC.cam, s: ["jobs"] },
      { cs: "Zálohy a doplatky", en: "Deposits & final bills", icon: IC.card, s: ["jobs"] },
      { cs: "Nabídka impregnace po zakázce", en: "Impregnation offer after the job", icon: IC.mail, s: ["jobs"] },
    ],
    bottom: [
      { cs: "Katastr a parcely", en: "Land registry plots", icon: IC.map, s: ["lidar"] },
      { cs: "Letecké 3D měření", en: "Aerial 3D survey", icon: IC.cube, s: ["lidar"] },
      { cs: "Mapy", en: "Maps", icon: IC.map, s: ["lidar", "dispatch"] },
      { cs: "Poptávky z webu a telefonu", en: "Web & phone leads", icon: IC.mail, s: ["lidar"] },
      { cs: "Rozpis part", en: "Crew schedule", icon: IC.clock, s: ["dispatch"] },
      { cs: "Pohoda", icon: IC.doc, s: ["jobs"] },
      { cs: "Smlouvy a předávací protokoly", en: "Contracts & handover", icon: IC.check, s: ["jobs"] },
      { cs: "Váš ceník", en: "Your price list", icon: IC.card, s: ["lidar"] },
    ],
  },
  ecommerce: {
    top: [
      { cs: "Vratky online bez e-mailů", en: "Online returns without e-mails", icon: IC.box, s: ["returns"] },
      { cs: "Dobropisy ke schválení", en: "Credit notes for approval", icon: IC.doc, s: ["returns"] },
      { cs: "Kód pro dopravce", en: "Carrier code", icon: IC.truck, s: ["returns"] },
      { cs: "Popisy produktů z ceníků", en: "Product copy from price lists", icon: IC.check, s: ["catalog"] },
      { cs: "Začištěné fotky", en: "Cleaned-up photos", icon: IC.cam, s: ["catalog"] },
      { cs: "Schvalování po dávkách", en: "Approval in batches", icon: IC.grid, s: ["catalog"] },
      { cs: "Párování plateb z banky", en: "Bank payment matching", icon: IC.card, s: ["payments"] },
      { cs: "Faktury bez přepisování", en: "Invoices without retyping", icon: IC.doc, s: ["payments"] },
      { cs: "Výjimky na jednom místě", en: "Exceptions in one place", icon: IC.check, s: ["payments"] },
    ],
    bottom: [
      { cs: "Shoptet", icon: IC.cart },
      { cs: "Pohoda", icon: IC.doc },
      { cs: "Money S3", icon: IC.card },
      { cs: "Zásilkovna, DPD a GLS", en: "Packeta, DPD & GLS", icon: IC.truck, s: ["returns"] },
      { cs: "Bankovní výpisy", en: "Bank statements", icon: IC.card, s: ["payments"] },
      { cs: "E-mail zákazníků", en: "Customer inbox", icon: IC.mail, s: ["returns"] },
      { cs: "Ceníky dodavatelů", en: "Supplier price lists", icon: IC.check, s: ["catalog"] },
      { cs: "XML feedy", en: "XML feeds", icon: IC.grid, s: ["catalog"] },
    ],
  },
  all: {
    top: [
      { cs: "Hotelová recepce", en: "Hotel front desk", icon: IC.hotel },
      { cs: "Restaurace a pokladna", en: "Restaurant & POS", icon: IC.food },
      { cs: "Sklad a zásoby", en: "Warehouse & stock", icon: IC.box },
      { cs: "Účetnictví a faktury", en: "Accounting & invoicing", icon: IC.doc },
      { cs: "Katastr a registry", en: "Land registry & records", icon: IC.map },
      { cs: "E-shop a objednávky", en: "Online store & orders", icon: IC.cart },
      { cs: "Dopravci a balíky", en: "Carriers & parcels", icon: IC.truck },
      { cs: "E-mail a WhatsApp", en: "Email & WhatsApp", icon: IC.mail },
    ],
    bottom: [
      { cs: "Pohoda", icon: IC.doc },
      { cs: "Helios", icon: IC.check },
      { cs: "Money S3", icon: IC.card },
      { cs: "Previo", icon: IC.hotel },
      { cs: "Mews", icon: IC.check },
      { cs: "HotelTime", icon: IC.clock },
      { cs: "Shoptet", icon: IC.cart },
      { cs: "Balíkobot", icon: IC.truck },
    ],
  },
};

/** Keep only chips relevant to the chosen focus, then repeat them so a short list still fills a wide screen. */
function pick(chips: Chip[], focus?: string): { list: Chip[]; unique: number } {
  const own = focus ? chips.filter((c) => !c.s || c.s.includes(focus)) : chips;
  const base = own.length >= 3 ? own : chips;
  let list = base;
  while (list.length < 10) list = list.concat(base);
  return { list, unique: base.length };
}

function Row({
  chips,
  unique,
  en,
  reverse,
  slow,
}: {
  chips: Chip[];
  unique: number;
  en: boolean;
  reverse?: boolean;
  slow?: boolean;
}) {
  const cls = ["lx-mq-track", reverse ? "is-reverse" : "", slow ? "is-slow" : ""].filter(Boolean).join(" ");
  return (
    <div className="lx-mq-row">
      <ul className={cls}>
        {[0, 1].map((copy) =>
          chips.map((c, i) => (
            <li
              key={`${copy}-${i}`}
              className="lx-mq-chip"
              aria-hidden={copy === 1 || i >= unique ? true : undefined}
            >
              {c.icon}
              {en && c.en ? c.en : c.cs}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

export function LightIntegrations({
  en,
  sector = "all",
  focus,
  title,
}: {
  en: boolean;
  sector?: IndustryId;
  /** Active spec id (e.g. "reception"); filters the rows to what matters for it. */
  focus?: string;
  title?: string;
}) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  const rows = ROWS_BY_SECTOR[sector] ?? ROWS_BY_SECTOR.all;
  const top = pick(rows.top, focus);
  const bottom = pick(rows.bottom, focus);
  return (
    <section className="lx-section lx-integrations" aria-labelledby="lx-int-title">
      <div className="lx-wrap lx-int-head">
        <div>
          <span className="lx-eyebrow">{tx("Napojení na vaše programy", "Your existing tools")}</span>
          <h2 id="lx-int-title" className="lx-h2">
            {title || tx("Pracujeme v programech, které už vaše firma používá", "We plug into the software your company already runs")}
          </h2>
        </div>
        <ul className="lx-int-how">
          <li>
            <b>{tx("Napojíme", "We connect")}</b>
            {tx("bez výměny stávajících systémů", "without replacing your current software")}
          </li>
          <li>
            <b>{tx("Připravíme", "We draft")}</b>
            {tx("odpověď, nabídku nebo zápis jedním klikem", "replies, quotes or entries in one click")}
          </li>
          <li>
            <b>{tx("Schválíte", "You approve")}</b>
            {tx("nic neodejde bez vašeho potvrzení", "nothing sends without your sign-off")}
          </li>
        </ul>
      </div>
      <div className="lx-mq">
        <Row key={`t-${sector}-${focus}`} chips={top.list} unique={top.unique} en={en} />
        <Row key={`b-${sector}-${focus}`} chips={bottom.list} unique={bottom.unique} en={en} reverse slow />
      </div>
    </section>
  );
}
