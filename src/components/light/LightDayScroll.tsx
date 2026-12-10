"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { DaySectorId } from "./lightPersonalization";

/**
 * "One day in operations": vertical scroll drives the day sideways and a clock runs with it.
 * Desktop with motion allowed: sticky stage + translateX. Otherwise: a plain swipeable row.
 */

type Row = { k: string; v: string; warn?: boolean };
type Moment = { t: string; title: string; text: string; rows: Row[]; status: string };

interface DayPreset {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  note: string;
  items: Moment[];
}

const DAY_START = 6 * 60; // 06:00
const DAY_END = 22 * 60; // 22:00
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fmt = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(Math.round(min % 60)).padStart(2, "0")}`;

function moments(en: boolean): Moment[] {
  const tx = (cs: string, e: string) => (en ? e : cs);
  return [
    {
      t: "06:50",
      title: tx("Pošta z noci je roztříděná", "Overnight mail is sorted"),
      text: tx("Recepce přijde k hotovým návrhům odpovědí v jazyce hosta.", "Reception arrives to ready replies in the guest's language."),
      rows: [
        { k: tx("Nových zpráv", "New messages"), v: "38" },
        { k: tx("Návrhů odpovědí", "Draft replies"), v: "31" },
        { k: tx("Němčina · angličtina", "German · English"), v: "9 · 6" },
      ],
      status: tx("Recepce schvaluje", "Reception approves"),
    },
    {
      t: "08:20",
      title: tx("Směny na víkend", "Weekend shifts"),
      text: tx("Plán podle obsazenosti pokojů a rezervací stolů.", "A plan based on room occupancy and table bookings."),
      rows: [
        { k: tx("Sobota, pokoje", "Saturday, rooms"), v: tx("26 z 30", "26 of 30") },
        { k: tx("Restaurace večer", "Restaurant evening"), v: tx("+1 číšník", "+1 waiter") },
        { k: tx("Konflikt v rozpisu", "Roster conflict"), v: tx("1 člověk", "1 person"), warn: true },
      ],
      status: tx("Vedoucí schvaluje", "Manager approves"),
    },
    {
      t: "10:10",
      title: tx("Nabídka wellness", "Wellness offer"),
      text: tx("Jde jen hostům, kteří proceduru ještě nemají koupenou.", "Goes only to guests who have not booked a treatment yet."),
      rows: [
        { k: tx("Příjezd v pátek", "Arriving Friday"), v: tx("22 hostů", "22 guests") },
        { k: tx("Už mají koupeno", "Already booked"), v: tx("4 vynecháni", "4 skipped") },
        { k: tx("Připraveno k odeslání", "Ready to send"), v: "18" },
      ],
      status: tx("Odejde po schválení", "Sent after approval"),
    },
    {
      t: "12:30",
      title: tx("Polední restaurace", "Lunch service"),
      text: tx("Obsluha vidí, který stůl čeká déle, než má.", "Staff see which table has waited too long."),
      rows: [
        { k: tx("Obsazené stoly", "Tables taken"), v: tx("10 z 19", "10 of 19") },
        { k: tx("Objednávka → výdej", "Order → served"), v: "12 min" },
        { k: tx("Stůl 7 čeká", "Table 7 waiting"), v: "18 min", warn: true },
      ],
      status: tx("Upozornění pro směnu", "Alert for the shift"),
    },
    {
      t: "15:40",
      title: tx("Co dojde do neděle", "What runs out by Sunday"),
      text: tx("Odhad ze skladu, rezervací a víkendového menu.", "Estimated from stock, bookings and the weekend menu."),
      rows: [
        { k: tx("Smetana", "Cream"), v: tx("do pátku", "by Friday"), warn: true },
        { k: tx("Hovězí svíčková", "Beef tenderloin"), v: tx("sobota večer", "Saturday evening") },
        { k: tx("Návrh objednávky", "Draft order"), v: tx("7 položek", "7 items") },
      ],
      status: tx("Kuchař potvrzuje", "Chef confirms"),
    },
    {
      t: "21:30",
      title: tx("Večerní přehled", "Evening summary"),
      text: tx("Majitel dostane jednu stránku místo pěti tabulek.", "The owner gets one page instead of five spreadsheets."),
      rows: [
        { k: tx("Pokoje zítra", "Rooms tomorrow"), v: tx("24 z 30", "24 of 30") },
        { k: tx("Wellness rezervace", "Wellness bookings"), v: tx("+6 dnes", "+6 today") },
        { k: tx("Otevřené úkoly", "Open tasks"), v: "3" },
      ],
      status: tx("Odesláno e-mailem", "Sent by email"),
    },
  ];
}

function presetFor(sector: DaySectorId, en: boolean): DayPreset {
  const tx = (cs: string, e: string) => (en ? e : cs);
  if (sector === "developer") {
    return {
      eyebrow: tx("Jeden den v developmentu", "One day in development"),
      heading: tx("Od nového inzerátu přes parcelu až po 3D pohled stavby", "From listing alert through plot check to live 3D site"),
      ctaLabel: tx("Celé řešení pro developera", "The full developer solution"),
      ctaHref: "/case-studies/developer",
      note: tx(
        "Ukázkový den v investičním a stavebním provozu. Funkce odpovídají řešení nasazenému na 4 stavbách.",
        "A sample investment and construction day. Capabilities match the system live on 4 sites.",
      ),
      items: [
        {
          t: "07:10",
          title: tx("Ranní výběr inzerátů a insolvencí", "Morning listing & insolvency scan"),
          text: tx("Systém vytáhne jen pozemky a domy odpovídající vašim kritériím.", "Filters only plots and buildings matching your investment profile."),
          rows: [
            { k: tx("Nových nabídek v ČR", "New listings parsed"), v: "46" },
            { k: tx("Odpovídá zadání", "Matches criteria"), v: "4" },
            { k: tx("Záznam v insolvencích", "Insolvency flag"), v: tx("1 vyřazen", "1 excluded"), warn: true },
          ],
          status: tx("Připraveno k prověrce", "Ready to check"),
        },
        {
          t: "08:45",
          title: tx("Prověrka parcely do 2 minut", "Plot check under 2 min"),
          text: tx("Katastr, insolvence, záplavy, sklon terénu, územní plán, sítě a bezpečnost lokality.", "Land registry, insolvency, floods, slope, zoning, utilities and location safety."),
          rows: [
            { k: tx("List vlastnictví", "Title deed"), v: tx("čisté LV", "clean title") },
            { k: tx("Inženýrské sítě", "Utility lines"), v: tx("v dosahu 18 m", "within 18 m") },
            { k: tx("Ochranné pásmo", "Buffer zone"), v: tx("1 zjištěno", "1 flagged"), warn: true },
          ],
          status: tx("Analytik kontroluje", "Analyst reviews"),
        },
        {
          t: "11:00",
          title: tx("Akviziční podklad pro vedení", "Investment memo drafted"),
          text: tx("Výnosový výpočet a posouzení proveditelnosti stavby bez ručního skládání.", "Yield model and civil engineering check compiled automatically."),
          rows: [
            { k: tx("Odhad marže", "Est. margin"), v: "24 %" },
            { k: tx("Limit výstavby", "Zoning limit"), v: tx("4 NP / 35 %", "4 fl. / 35%") },
            { k: tx("Podklad v PDF", "Memo PDF"), v: tx("hotovo", "ready") },
          ],
          status: tx("Rozhoduje vedení", "Leadership decides"),
        },
        {
          t: "14:20",
          title: tx("Fotky ze stavby ve 3D", "Site photos into 3D view"),
          text: tx("Stavbyvedoucí nahraje fotky z mobilu, do minuty vidíte 3D stav lokality.", "Manager snaps phone photos; 3D view renders in under a minute."),
          rows: [
            { k: tx("Aktivní stavby", "Active builds"), v: tx("4 lokality", "4 sites") },
            { k: tx("Zpracování 3D", "3D rendering"), v: "< 60 s" },
            { k: tx("Skluz proti plánu", "Schedule slip"), v: tx("0 dnů", "0 days") },
          ],
          status: tx("V mapě projektů", "Live on project map"),
        },
        {
          t: "17:00",
          title: tx("Faktury a rozpočet stavby", "Invoices and the site budget"),
          text: tx("Faktury z fotek se přiřadí ke stavbě a etapě a porovnají s nabídkou subdodavatele.", "Invoices from photos are matched to the site and stage and compared with the subcontractor quote."),
          rows: [
            { k: tx("Nové faktury", "New invoices"), v: "6" },
            { k: tx("Čerpání rozpočtu", "Budget used"), v: "82 %" },
            { k: tx("Dražší než nabídka", "Above the quote"), v: tx("1 položka", "1 item"), warn: true },
          ],
          status: tx("Schvaluje stavbyvedoucí", "Site manager approves"),
        },
        {
          t: "20:00",
          title: tx("Večerní přehled projektů", "Evening portfolio brief"),
          text: tx("Jedna stránka se všemi 4 stavbami a vybranými parcelami na zítra.", "One brief covering all 4 builds and tomorrow's priority plots."),
          rows: [
            { k: tx("Parcely v užším výběru", "Shortlisted plots"), v: "2" },
            { k: tx("Kontrola fotodokumentace", "Photo logs synced"), v: "4 / 4" },
            { k: tx("Otevřená upozornění", "Open alerts"), v: "1" },
          ],
          status: tx("V e-mailu vedení", "Delivered to team"),
        },
      ],
    };
  }

  if (sector === "makleri") {
    return {
      eyebrow: tx("Jeden den v realitní kanceláři", "One day at an estate agency"),
      heading: tx("Od nových dotazů přes náběr až po prohlídky", "From new enquiries through the listing meeting to viewings"),
      ctaLabel: tx("Celé řešení pro makléře", "The full estate agent solution"),
      ctaHref: "/case-studies/makleri",
      note: tx(
        "Ukázkový den. Čísla jsou ilustrační, funkce odpovídají systému, který běží v realitní kanceláři.",
        "A sample day. Figures are illustrative; the features match the system running at an estate agency.",
      ),
      items: [
        {
          t: "08:00",
          title: tx("Dotazy z noci mají odpověď", "Night enquiries have a reply"),
          text: tx("Každý zájemce dostal rychlou odpověď s pár otázkami podle šablony, kterou makléř schválil.", "Every enquirer got a quick reply with a few questions from a template the agent approved."),
          rows: [
            { k: tx("Nových dotazů", "New enquiries"), v: "23" },
            { k: tx("Odpověděli na otázky", "Answered the questions"), v: "16" },
            { k: tx("Bez kontaktu", "No contact details"), v: "2", warn: true },
          ],
          status: tx("Šablonu schválil makléř", "Template approved by the agent"),
        },
        {
          t: "09:30",
          title: tx("Prověrka před náběrem", "Check before the listing meeting"),
          text: tx("List vlastnictví stažený a přečtený, než makléř vyjede.", "The title deed pulled and read before the agent leaves."),
          rows: [
            { k: tx("Věcná břemena", "Easements"), v: tx("žádná", "none") },
            { k: tx("Zástava", "Lien"), v: tx("1 banka", "1 bank"), warn: true },
            { k: tx("Exekuce", "Enforcement"), v: tx("žádné", "none") },
          ],
          status: tx("Makléř kontroluje", "Agent reviews"),
        },
        {
          t: "11:00",
          title: tx("Odhad ceny pro prodávajícího", "Price estimate for the seller"),
          text: tx("Rozpětí podle zapsaných prodejů v okolí, ne podle inzerátů.", "A range from recorded sales nearby, not from listings."),
          rows: [
            { k: tx("Prodeje v okolí", "Sales nearby"), v: "9" },
            { k: tx("Rozpětí", "Range"), v: tx("4,9–5,3 mil. Kč", "4.9–5.3 m CZK") },
            { k: tx("Inzeráty v okolí", "Listings nearby"), v: "+8 %", warn: true },
          ],
          status: tx("Podklad na schůzku", "Pack for the meeting"),
        },
        {
          t: "13:30",
          title: tx("Text inzerátu", "Listing copy"),
          text: tx("Z parametrů, fotek a okolí vznikne návrh, který makléř upraví.", "Details, photos and surroundings become a draft the agent edits."),
          rows: [
            { k: tx("Výměra", "Floor area"), v: "74 m²" },
            { k: tx("Okolí", "Nearby"), v: tx("MHD, škola, obchod", "tram, school, shop") },
            { k: tx("Návrh textu", "Draft copy"), v: tx("hotovo", "ready") },
          ],
          status: tx("Makléř upravuje", "Agent edits"),
        },
        {
          t: "16:00",
          title: tx("Zájemci seřazení podle vhodnosti", "Enquirers ranked by fit"),
          text: tx("Financování, rozpočet, dispozice a termín stěhování u každého zájemce.", "Financing, budget, layout and moving date for every enquirer."),
          rows: [
            { k: tx("Vhodní", "Good fit"), v: "5" },
            { k: tx("Bez financování", "No financing yet"), v: "9", warn: true },
            { k: tx("Pozvaní na prohlídku", "Invited to view"), v: "4" },
          ],
          status: tx("Rozhoduje makléř", "Agent decides"),
        },
        {
          t: "19:00",
          title: tx("Večerní přehled", "Evening summary"),
          text: tx("Jedna stránka: zítřejší prohlídky, rezervace a otevřené úkoly.", "One page: tomorrow's viewings, reservations and open tasks."),
          rows: [
            { k: tx("Prohlídky zítra", "Viewings tomorrow"), v: "4" },
            { k: tx("Rezervace k podpisu", "Reservations to sign"), v: "1" },
            { k: tx("Otevřené úkoly", "Open tasks"), v: "2" },
          ],
          status: tx("V e-mailu makléře", "In the agent's inbox"),
        },
      ],
    };
  }

  if (sector === "povrchy") {
    return {
      eyebrow: tx("Jeden den v sezóně", "One day in the season"),
      heading: tx("Od poptávky po přesnou výměru střechy a trasu pro partu", "From phone inquiry to exact roof sizing and routed field crews"),
      ctaLabel: tx("Celé řešení pro renovace", "The full surface solution"),
      ctaHref: "/case-studies/renovace-povrchu",
      note: tx(
        "Ukázkový den. Čísla jsou ilustrační, funkce odpovídají systému, který běžel celou sezónu u firmy na renovace.",
        "A sample day. Figures are illustrative; the features match the system that ran all season at a restoration company.",
      ),
      items: [
        {
          t: "07:10",
          title: tx("Poptávky z webu a telefonu", "Morning web & phone leads"),
          text: tx("Každá adresa se ihned spáruje s parcelou v katastru.", "Every address maps straight to its land-registry parcel."),
          rows: [
            { k: tx("Nových poptávek", "New leads"), v: "14" },
            { k: tx("Spárováno s mapou", "Mapped to plot"), v: "14 / 14" },
            { k: tx("Chybějící foto domu", "Missing house photo"), v: "2", warn: true },
          ],
          status: tx("Připraveno k výměře", "Ready to size"),
        },
        {
          t: "08:30",
          title: tx("Přesná výměra střechy do 10 s", "Exact roof area within 10 s"),
          text: tx("3D model terénu a střechy dopočítá sklon, přesahy i skutečné metry bez výjezdu.", "Aerial 3D scan calculates pitch, eaves and true m² remotely."),
          rows: [
            { k: tx("2D půdorys", "Flat footprint"), v: "184 m²" },
            { k: tx("Skutečná střecha", "True 3D roof"), v: "225 m²" },
            { k: tx("Uchráněná marže", "Saved margin"), v: "+41 m²" },
          ],
          status: tx("Obchodník odesílá", "Sales rep sends"),
        },
        {
          t: "10:40",
          title: tx("Kontrola příjezdu techniky", "Truck access & wash volume"),
          text: tx("Systém ověří vjezd pro plošinu nebo soupravu a spočítá spotřebu nátěru.", "Checks vehicle staging access and estimates required coating."),
          rows: [
            { k: tx("Typ krytiny", "Roof material"), v: tx("betonová taška", "concrete tile") },
            { k: tx("Příjezd dodávky", "Truck access"), v: tx("ověřit šířku 3 m", "check 3 m gate"), warn: true },
            { k: tx("Odhad nátěru", "Coating needed"), v: "78 l" },
          ],
          status: tx("Dispečer schvaluje", "Dispatcher confirms"),
        },
        {
          t: "13:15",
          title: tx("Seskupení zakázek na trasu", "Regional route batching"),
          text: tx("Zakázky v jednom okrese poskládané za sebou bez zbytečných přejezdů.", "Nearby jobs grouped together to avoid empty cross-region miles."),
          rows: [
            { k: tx("Okruh Brno-venkov", "Brno-region loop"), v: tx("3 domy / 2 dny", "3 homes / 2 days") },
            { k: tx("Úspora přejezdů", "Transit saved"), v: "190 km" },
            { k: tx("Vytížení posádky", "Crew utilization"), v: "94 %" },
          ],
          status: tx("Rozpis v mobilu party", "Synced to crew"),
        },
        {
          t: "16:20",
          title: tx("Předání hotové zakázky", "Site handover & billing"),
          text: tx("Posádka nahraje fotky po zásahu a v Pohodě čeká finální faktura.", "Crew snaps after-photos; final invoice awaits sign-off in Pohoda."),
          rows: [
            { k: tx("Před/Po fotky", "Before/After"), v: "8 / 8" },
            { k: tx("Protokol zákazníka", "Client sign-off"), v: tx("podepsáno", "signed") },
            { k: tx("Faktura v Pohodě", "Pohoda invoice"), v: tx("připravena", "staged") },
          ],
          status: tx("Účetní potvrzuje", "Accounting approves"),
        },
        {
          t: "19:30",
          title: tx("Souhrn marží a volných dnů", "Daily margin & capacity summary"),
          text: tx("Majitel vidí reálné metry, stav záloh i volné kapacity na příští týden.", "Owner sees true m², deposits and next week's crew slots."),
          rows: [
            { k: tx("Naceněno dnes", "Quoted today"), v: "294 000 Kč" },
            { k: tx("Volná okna", "Open crew slots"), v: tx("čtvrtek 1 parta", "Thu 1 crew") },
            { k: tx("Odsouhlasené nabídky", "Signed quotes"), v: "5" },
          ],
          status: tx("V přehledu vedení", "Sent to management"),
        },
      ],
    };
  }

  if (sector === "ecommerce") {
    return {
      eyebrow: tx("Jeden den v provozu e-shopu", "One day in online retail"),
      heading: tx("Od nočních objednávek přes vratky až po pořádek v účetnictví", "From overnight orders through returns to clean accounting"),
      ctaLabel: tx("Celé řešení pro e-shop", "The full e-commerce solution"),
      ctaHref: "/case-studies/ecommerce",
      note: tx(
        "Ukázkový den. Čísla jsou ilustrační. Systém je v e-shopu spuštěný, výsledky vyhodnotíme po sezóně (Black Friday a Vánoce).",
        "A sample day. Figures are illustrative. The system is launched at an online store; results will be evaluated after Black Friday and Christmas.",
      ),
      items: [
        {
          t: "07:00",
          title: tx("Novinky od dodavatelů", "Supplier updates ready"),
          text: tx("Nové položky z ceníků mají připravené popisy a fotky ke schválení.", "New supplier items get drafted copy and photos ready for review."),
          rows: [
            { k: tx("Aktualizací z ceníků", "Price updates"), v: "184" },
            { k: tx("Připravené popisy", "Drafted copy"), v: "29" },
            { k: tx("Zdražení u dodavatele", "Supplier price hike"), v: "3", warn: true },
          ],
          status: tx("Manažer schvaluje", "Manager approves"),
        },
        {
          t: "09:20",
          title: tx("Vratka bez e-mailování", "A return without e-mails"),
          text: tx("Zákazník zadá objednávku a důvod, dostane kód pro dopravce a dobropis čeká v účetnictví.", "The customer enters the order and reason, gets a carrier code, and the credit note waits in accounting."),
          rows: [
            { k: tx("Ověřená lhůta", "Deadline checked"), v: tx("8 z 14 dní", "day 8 of 14") },
            { k: tx("Kód pro dopravce", "Carrier code"), v: tx("vytvořen", "created") },
            { k: tx("Poškozený obal", "Damaged box"), v: tx("vyfotil klient", "photo attached"), warn: true },
          ],
          status: tx("Skladník potvrzuje", "Warehouse confirms"),
        },
        {
          t: "12:15",
          title: tx("Fotky novinek začištěné", "New product photos cleaned"),
          text: tx("Fotky od dodavatele oříznuté a na čistém pozadí, připravené k popisům.", "Supplier photos cropped onto a clean background, ready next to the copy."),
          rows: [
            { k: tx("Fotek ke kontrole", "Photos to review"), v: "58" },
            { k: tx("Schváleno", "Approved"), v: "52" },
            { k: tx("Nízké rozlišení", "Low resolution"), v: "6", warn: true },
          ],
          status: tx("Manažer schvaluje", "Manager approves"),
        },
        {
          t: "15:10",
          title: tx("Párování plateb", "Payment matching"),
          text: tx("Platby z výpisu spárované s objednávkami a fakturami bez ručního klikání.", "Payments from the statement matched to orders and invoices without manual clicking."),
          rows: [
            { k: tx("Spárovaných plateb", "Matched payments"), v: "212" },
            { k: tx("Nejasná platba", "Unmatched ref."), v: "2", warn: true },
            { k: tx("Dobropisy k podpisu", "Credit notes"), v: "7" },
          ],
          status: tx("Účetní kontroluje", "Accountant verifies"),
        },
        {
          t: "17:45",
          title: tx("Vrácené zboží přijaté", "Returned goods received"),
          text: tx("Skladník potvrdí stav zboží a dobropis jde účetní ke schválení.", "The warehouse confirms the condition and the credit note goes to accounting."),
          rows: [
            { k: tx("Přijato vratek", "Returns received"), v: "9" },
            { k: tx("Dobropisy ke schválení", "Credit notes to approve"), v: "9" },
            { k: tx("Poškozené zboží", "Damaged item"), v: "1", warn: true },
          ],
          status: tx("Účetní schvaluje", "Accountant approves"),
        },
        {
          t: "20:30",
          title: tx("Večerní přehled pro majitele", "Daily fulfillment summary"),
          text: tx("Jedna stránka: vratky, schválené novinky a platby, které nesedí.", "One page: returns, approved new items and payments that do not fit."),
          rows: [
            { k: tx("Vyřízeno vratek", "Returns settled"), v: "11" },
            { k: tx("Schválené novinky", "Approved new items"), v: "29" },
            { k: tx("Výjimky v platbách", "Payment exceptions"), v: "2" },
          ],
          status: tx("V přehledu vedení", "Sent to owner"),
        },
      ],
    };
  }

  return {
    eyebrow: tx("Jeden den v hotelu", "One day at the hotel"),
    heading: tx("Co asistent připraví, než si o to někdo řekne", "What the assistant prepares before anyone asks"),
    ctaLabel: tx("Celé řešení pro hotel", "The full hotel solution"),
    ctaHref: "/case-studies/resort",
    note: tx(
      "Ukázkový den. Čísla jsou ilustrační, funkce odpovídají systému, který běží v butikovém hotelu s wellness.",
      "A sample day. Figures are illustrative; the features match the system running at a boutique hotel with a spa.",
    ),
    items: moments(en),
  };
}

export function LightDayScroll({ en, sector = "resort" }: { en: boolean; sector?: DaySectorId }) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  const preset = presetFor(sector, en);
  const items = preset.items;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [live, setLive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const update = () => setLive(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (!live) {
      section.style.height = "";
      track.style.transform = "";
      return;
    }
    let raf = 0;
    const layout = () => {
      const distance = Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      section.style.height = `${window.innerHeight + distance}px`;
      return distance;
    };
    let distance = layout();
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const span = section.offsetHeight - window.innerHeight;
        const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
        track.style.transform = `translate3d(${-p * distance}px,0,0)`;
        setProgress(p);
      });
    };
    const onResize = () => {
      distance = layout();
      onScroll();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [live, sector]);

  // Clock follows the cards: piecewise between neighbouring moments, so time and highlighted card agree
  const pos = progress * (items.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.min(items.length - 1, lo + 1);
  const now = toMin(items[lo].t) + (toMin(items[hi].t) - toMin(items[lo].t)) * (pos - lo);
  const active = Math.round(pos);
  const marker = ((now - DAY_START) / (DAY_END - DAY_START)) * 100;

  return (
    <section ref={sectionRef} className={`lx-day${live ? " is-live" : ""}`} aria-labelledby="lx-day-title">
      <div className="lx-day-stage">
        <div className="lx-wrap lx-day-head">
          <div>
            <span className="lx-eyebrow">{preset.eyebrow}</span>
            <h2 id="lx-day-title" className="lx-h2">
              {preset.heading}
            </h2>
          </div>
          <div className="lx-day-clock" aria-hidden="true">
            <span className="lx-day-time">{live ? fmt(now) : `${items[0].t} – ${items[items.length - 1].t}`}</span>
            <span className="lx-day-bar">
              <span style={{ width: `${live ? marker : ((toMin(items[items.length - 1].t) - DAY_START) / (DAY_END - DAY_START)) * 100}%` }} />
              {items.map((m) => (
                <i key={m.t} style={{ left: `${((toMin(m.t) - DAY_START) / (DAY_END - DAY_START)) * 100}%` }} />
              ))}
            </span>
            <span className="lx-day-scale">
              <span>06:00</span>
              <span>22:00</span>
            </span>
          </div>
        </div>
        <div className="lx-day-viewport">
          <ol ref={trackRef} className="lx-day-track">
            {items.map((m, i) => (
              <li key={`${sector}-${m.t}`} className={`lx-day-card${live && i === active ? " is-active" : ""}`}>
                <time className="lx-day-t">{m.t}</time>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <dl>
                  {m.rows.map((r) => (
                    <div key={r.k} className={r.warn ? "is-warn" : undefined}>
                      <dt>{r.k}</dt>
                      <dd>{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <span className="lx-day-status">{m.status}</span>
              </li>
            ))}
            <li className="lx-day-end">
              <p>{tx("Každý krok připraví AI. Rozhoduje váš člověk.", "AI prepares every step. Your person decides.")}</p>
              <Link href={en ? `${preset.ctaHref}?lang=en` : preset.ctaHref} className="lx-btn lx-btn-light">
                {preset.ctaLabel}
              </Link>
            </li>
          </ol>
        </div>
        <p className="lx-wrap lx-note">{preset.note}</p>
      </div>
    </section>
  );
}
