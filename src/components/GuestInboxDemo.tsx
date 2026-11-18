"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Interactive showcase for the resort case study:
 * Comprehensive operations suite connecting Front Desk (PMS), Kitchen (Mobile Delivery OCR),
 * and Operations (Predictive Rostering, Purchasing & Wellness Upsell).
 * Fictional data and clients.
 */

type Text = { cs: string; en: string };

type Fact = { label: Text; value: Text; flag?: boolean };

type Message = {
  key: string;
  guest: string;
  channel: string;
  language: string;
  received: Text;
  original: string;
  gloss: Text;
  facts: Fact[];
  draft: string;
  handoff?: Text;
};

const MESSAGES: Message[] = [
  {
    key: "becker",
    guest: "Familie Becker",
    channel: "Booking.com",
    language: "DE",
    received: { cs: "dnes 22:47 (po zavírací době)", en: "today 10:47 pm (after hours)" },
    original: "Guten Tag, können wir am Freitag schon gegen 11 Uhr einchecken? Wir reisen mit unserem Hund.",
    gloss: {
      cs: "Dotaz přijatý ve 22:47 po odchodu recepce, v němčině. AI ověřila dostupnost v PMS za 3 sekundy, ráno recepce odešle jedním klikem.",
      en: "Inquiry received at 10:47 pm after the front desk left. AI verified live PMS availability in 3 seconds; front desk sends with one click.",
    },
    facts: [
      { label: { cs: "Příjem zprávy", en: "Received" }, value: { cs: "22:47 · Po zavírací době", en: "10:47 pm · After hours" } },
      { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-48211 · pokoj 214", en: "BK-48211 · room 214" } },
      { label: { cs: "Ověřeno v PMS za 3 s", en: "PMS Check (3s)" }, value: { cs: "Pokoj volný od 10:00 (v pořádku)", en: "Room free from 10 am (OK)" } },
      { label: { cs: "Ceník v PMS", en: "PMS Price list" }, value: { cs: "Pes 300 Kč za noc", en: "Dog 300 CZK per night" } },
    ],
    draft:
      "Guten Tag Familie Becker,\n\nvielen Dank für Ihre Nachricht. Ein früher Check-in am Freitag um 11:00 Uhr ist möglich, Ihr Zimmer ist ab 10:00 Uhr bereit. Ihr Hund ist herzlich willkommen, der Aufpreis beträgt 300 CZK pro Nacht.\n\nWir freuen uns auf Sie!\nIhre Rezeption",
  },
  {
    key: "b2b-teambuilding",
    guest: "Ing. Radek Novotný (TechSoft)",
    channel: "E-mail · B2B poptávka",
    language: "CZ",
    received: { cs: "dnes 08:20", en: "today 08:20 am" },
    original: "Dobrý den, poptáváme teambuilding pro 22 osob s ubytováním na 2 noci ve středu a čtvrtek (15.–17. dubna), pronájem sálu a degustační večeři.",
    gloss: {
      cs: "B2B poptávka na všední dny (středa–čtvrtek). AI ověřila kapacity v týdnu a předala obchodnímu oddělení.",
      en: "B2B inquiry for weekday capacity (Wed–Thu). AI verified open slots and routed straight to corporate sales.",
    },
    facts: [
      { label: { cs: "Kategorie zprávy", en: "Category" }, value: { cs: "Firemní akce & konference", en: "Corporate event & conference" } },
      { label: { cs: "Všední dny v PMS", en: "Weekday PMS Check" }, value: { cs: "Středa–Čtvrtek · volno 14 z 30 pokojů", en: "Wed–Thu · 14 of 30 rooms free" } },
      { label: { cs: "Konferenční sál", en: "Conference Hall" }, value: { cs: "Sál Panorama volný po oba dny", en: "Panorama hall open both days" } },
      { label: { cs: "Předběžná kalkulace", en: "Pre-budget" }, value: { cs: "112 000 Kč · postoupeno obchodu", en: "112,000 CZK · escalated to sales" }, flag: true },
    ],
    draft:
      "Dobrý den, pane Novotný,\n\nděkujeme za poptávku. Termín 15.–17. dubna máme volný včetně konferenčního sálu Panorama i degustační restaurace. Připravili jsme pro vás detailní kalkulaci a během dne se s vámi spojí naše obchodní oddělení k potvrzení detailů.\n\nS pozdravem,\nRecepce & Obchodní tým",
    handoff: { cs: "Firemní poptávka nad 50 000 Kč automaticky postoupena obchodnímu oddělení s připravenou kalkulací", en: "Corporate inquiry over 50,000 CZK escalated to corporate sales with staged proposal" },
  },
  {
    key: "reactivation",
    guest: "MUDr. Klára Dvořáková",
    channel: "WhatsApp · Reaktivace",
    language: "CZ",
    received: { cs: "dnes 09:05", en: "today 09:05 am" },
    original: "Dobrý den, přišla mi vaše nabídka na zvýhodněný wellness pobyt na úterý až čtvrtek. Ráda bych ji využila pro 2 osoby na příští týden.",
    gloss: {
      cs: "Reaktivace spící databáze: host reaguje na cílenou kampaň na slabší dny (Út–Čt).",
      en: "Dormant database reactivation: guest converts on targeted weekday off-peak campaign (Tue–Thu).",
    },
    facts: [
      { label: { cs: "Segment hosta", en: "Guest segment" }, value: { cs: "Host z vlastní databáze (pobyt před 10 měsíci)", en: "Returning guest (last stay 10 months ago)" } },
      { label: { cs: "Termín v týdnu", en: "Weekday slot" }, value: { cs: "Út–Čt · volný pokoj i wellness", en: "Tue–Thu · room and spa available" } },
      { label: { cs: "Ověřeno v PMS", en: "PMS Check" }, value: { cs: "Pokoj Deluxe #204 volný", en: "Deluxe #204 available" } },
      { label: { cs: "Přínos pro hotel", en: "Hotel gain" }, value: { cs: "+9 200 Kč přímá rezervace bez provize", en: "+9,200 CZK direct booking (0% OTA fee)" } },
    ],
    draft:
      "Dobrý den, paní doktorko,\n\nmáme velkou radost, že se k nám vracíte! Pokoj Deluxe #204 i masáže na úterý odpoledne pro vás máme připravené se zvýhodněnou sazbou. Rezervaci jsme založili přímo v systému, potvrzení vám dorazilo do e-mailu.\n\nTěšíme se na vás,\nRecepce resortu",
  },
  {
    key: "carter",
    guest: "James Carter",
    channel: "E-mail",
    language: "EN",
    received: { cs: "dnes 09:47", en: "today 09:47 am" },
    original: "Hi, is there a free slot in the spa on Saturday afternoon for two people?",
    gloss: {
      cs: "Předpříjezdový upsell: host poptává wellness na víkend, systém nabízí volná okna.",
      en: "Pre-arrival upsell: guest asks for Saturday spa slots, system offers open capacity.",
    },
    facts: [
      { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-48302 · 2 osoby", en: "BK-48302 · 2 guests" } },
      { label: { cs: "Požadavek", en: "Request" }, value: { cs: "Wellness, sobota odpoledne", en: "Spa, Saturday afternoon" } },
      { label: { cs: "Ověřeno v PMS", en: "Checked in PMS" }, value: { cs: "Volno 15:00 a 16:30 (+1 800 Kč upsell)", en: "Free at 3 pm & 4:30 pm (+1,800 CZK upsell)" } },
    ],
    draft:
      "Hello Mr Carter,\n\nthank you for your message. On Saturday afternoon we have two free spa slots for two people, at 3:00 pm and at 4:30 pm. Shall we book one of them for you?\n\nKind regards,\nFront desk",
  },
  {
    key: "svoboda",
    guest: "Petr Svoboda",
    channel: "E-mail",
    language: "CZ",
    received: { cs: "dnes 10:31", en: "today 10:31 am" },
    original: "Dobrý den, při minulém pobytu nám celý týden nefungovala klimatizace. Chtěl bych za to slevu.",
    gloss: {
      cs: "Reklamace minulého pobytu, host žádá slevu.",
      en: "Complaint about past stay, guest requests discount.",
    },
    facts: [
      { label: { cs: "Pobyt", en: "Stay" }, value: { cs: "BK-46970 · pokoj 108", en: "BK-46970 · room 108" } },
      { label: { cs: "Typ zprávy", en: "Message type" }, value: { cs: "Reklamace a žádost o slevu", en: "Complaint and discount request" }, flag: true },
      { label: { cs: "Záznam údržby", en: "Maintenance log" }, value: { cs: "Porucha klimatizace nahlášena", en: "AC fault reported" } },
    ],
    draft:
      "Dobrý den, pane Svobodo,\n\nděkujeme, že jste se nám ozval, a omlouváme se za potíže s klimatizací. Vaši zprávu jsme předali vedoucí recepce, která se vám ozve nejpozději zítra.\n\nS pozdravem\nrecepce",
    handoff: { cs: "O slevě rozhoduje vedoucí recepce, systém nic neslibuje", en: "The front-desk manager decides on any discount; the system promises nothing" },
  },
];

interface DeliveryItem {
  name: Text;
  qty: string;
  unitPrice: string;
  vat: string;
  total: string;
}

interface DeliveryNote {
  key: string;
  supplier: string;
  docNumber: string;
  date: Text;
  items: DeliveryItem[];
  subtotal: string;
  totalWithVat: string;
  storageTarget: Text;
  alert?: Text;
}

const DELIVERY_NOTES: DeliveryNote[] = [
  {
    key: "meat-order",
    supplier: "Velkoobchod Gastro Čerstvo s.r.o.",
    docNumber: "DL-2026/0842",
    date: { cs: "Dnes 06:45 · Závoz kuchyně", en: "Today 06:45 am · Kitchen delivery" },
    items: [
      { name: { cs: "Hovězí svíčková býk (chlad.)", en: "Beef tenderloin (chilled)" }, qty: "8,40 kg", unitPrice: "640 Kč", vat: "12 %", total: "5 376,00 Kč" },
      { name: { cs: "Vepřová panenka (vakuově)", en: "Pork tenderloin (vacuum)" }, qty: "12,50 kg", unitPrice: "225 Kč", vat: "12 %", total: "2 812,50 Kč" },
      { name: { cs: "Kuřecí prsa Supreme", en: "Chicken breast Supreme" }, qty: "18,00 kg", unitPrice: "165 Kč", vat: "12 %", total: "2 970,00 Kč" },
    ],
    subtotal: "11 158,50 Kč",
    totalWithVat: "12 497,50 Kč",
    storageTarget: { cs: "Chladicí box 02 · Maso a drůbež", en: "Cooler 02 · Meat & poultry" },
    alert: { cs: "Hovězí svíčková má o +0,9 kg vyšší váhu než původní předobjednávka — kuchař potvrzuje skutečný převzatý stav.", en: "Beef tenderloin is +0.9 kg over the purchase order — chef confirms actual delivered weight." },
  },
  {
    key: "produce-order",
    supplier: "Polabská Zelenina & Mléčné a.s.",
    docNumber: "DL-2026/0915",
    date: { cs: "Dnes 07:15 · Závoz kuchyně", en: "Today 07:15 am · Kitchen delivery" },
    items: [
      { name: { cs: "Brambory prané Agria", en: "Agria potatoes (washed)" }, qty: "100 kg", unitPrice: "18,50 Kč", vat: "12 %", total: "1 850,00 Kč" },
      { name: { cs: "Cibule žlutá výběrová", en: "Yellow onion premium" }, qty: "25 kg", unitPrice: "22,00 Kč", vat: "12 %", total: "550,00 Kč" },
      { name: { cs: "Smetana 33% Gastro", en: "Heavy cream 33% Gastro" }, qty: "20 litrů", unitPrice: "76,00 Kč", vat: "12 %", total: "1 520,00 Kč" },
      { name: { cs: "Máslo čerstvé 84%", en: "Fresh butter 84%" }, qty: "15 kg", unitPrice: "215,00 Kč", vat: "12 %", total: "3 225,00 Kč" },
    ],
    subtotal: "7 145,00 Kč",
    totalWithVat: "8 002,40 Kč",
    storageTarget: { cs: "Sklad suchý 01 & Mléčný box", en: "Dry storage 01 & Dairy cooler" },
    alert: { cs: "Cena smetany vzrostla o +4 Kč/l oproti ceníku dodavatele — systém automaticky přepočetl skladovou marži receptur.", en: "Cream unit cost rose +4 CZK/l vs contract — system automatically adjusted recipe cost margins." },
  },
];

interface OperationsDay {
  key: string;
  dayLabel: Text;
  hotelOccupancy: string;
  hotelRooms: string;
  restaurantCovers: string;
  peakHour: string;
  wellnessUsage: string;
  shifts: { role: Text; count: string; desc: Text }[];
  shoppingList: Text[];
  upsellConfirmed: Text;
}

const OPERATIONS_FORECAST: OperationsDay[] = [
  {
    key: "tuesday",
    dayLabel: { cs: "Úterý & Středa · Všední dny (Propad 47 % → nárůst na 65 %)", en: "Tue & Wed · Weekdays (Slump 47% → lifted to 65%)" },
    hotelOccupancy: "47 % → 65 %",
    hotelRooms: "33 z 50 pokojů (+9 prodaných)",
    restaurantCovers: "44 večeří",
    peakHour: "19:00 – 20:30",
    wellnessUsage: "68 % kapacit (před kampaní 32 %)",
    shifts: [
      { role: { cs: "Plac a obsluha restaurace", en: "Floor & service staff" }, count: "2 číšníci", desc: { cs: "Optimální obsluha bez prostojů a bez přesčasů", en: "Optimal shift coverage with zero idle overtime" } },
      { role: { cs: "Kuchyň a příprava", en: "Kitchen line & prep" }, count: "2 kuchaři", desc: { cs: "Příprava menu přesně na 44 večeří (odpad < 3 %)", en: "Menu prep scaled to 44 covers (food waste < 3%)" } },
      { role: { cs: "Úklid a pokoje", en: "Housekeeping" }, count: "2 pokojské", desc: { cs: "Plynulý úklid 33 pokojů bez nárazových špiček", en: "Smooth turnover of 33 occupied rooms" } },
    ],
    shoppingList: [
      { cs: "Suroviny pro všední dny: přesně dle 44 večeří (minimální odpisy)", en: "Weekday provisions: scaled to 44 covers (zero waste)" },
      { cs: "Snídaňové mléčné výrobky a čerstvé pečivo z lokální pekárny", en: "Breakfast dairy batches & fresh bakery deliveries" },
      { cs: "Degustační vína pro balíčky z databáze: 18 lahví naskladněno", en: "Selected tasting cellar bottles staged for campaigns" },
    ],
    upsellConfirmed: { cs: "V ukázce: nabídka vracejícím se hostům obsadila +3 pokoje v úterý a ve středu (+12 300 Kč).", en: "In this demo: an offer to returning guests booked +3 rooms on Tue–Wed (+12,300 CZK)." },
  },
  {
    key: "friday",
    dayLabel: { cs: "Pátek · Příjezdový den a víkendová špička", en: "Friday · Arrival day & weekend peak" },
    hotelOccupancy: "93 %",
    hotelRooms: "46 z 50 pokojů",
    restaurantCovers: "68 večeří",
    peakHour: "18:30 – 21:00",
    wellnessUsage: "88 % kapacit",
    shifts: [
      { role: { cs: "Plac a obsluha restaurace", en: "Floor & service staff" }, count: "4 číšníci", desc: { cs: "Pokrytí špičky 18:00–22:00, bez čekání hostů", en: "Peak coverage 6–10 pm, zero guest wait time" } },
      { role: { cs: "Kuchyň a příprava", en: "Kitchen line & prep" }, count: "3 kuchaři + 1 pomocník", desc: { cs: "Příprava večerního menu od 14:00", en: "Dinner prep commencing at 2 pm" } },
      { role: { cs: "Úklid a pokoje", en: "Housekeeping" }, count: "3 pokojské", desc: { cs: "Příprava pokojů na check-in v 14:00", en: "Room turnover ready for 2 pm check-in" } },
    ],
    shoppingList: [
      { cs: "Hovězí svíčková a panenka: 21 kg (rezerva +5 %)", en: "Beef & pork cuts: 21 kg (+5% buffer)" },
      { cs: "Čerstvé ryby: 16 porcí candáta (závoz pátek 11:00)", en: "Fresh fish: 16 pikeperch portions (del. 11 am)" },
      { cs: "Přílohová zelenina a brambory: 125 kg", en: "Side vegetables & potatoes: 125 kg" },
    ],
    upsellConfirmed: { cs: "18 hostům s příjezdem v pátek odeslána automatická nabídka wellness — 12 z nich si rezervovalo proceduru či degustaci (+24 500 Kč doplňkových tržeb).", en: "18 arriving guests received automated spa offers — 12 booked treatments or tastings (+24,500 CZK ancillary revenue)." },
  },
  {
    key: "saturday",
    dayLabel: { cs: "Sobota · Plná kapacita resortu (Strop 95 %)", en: "Saturday · Full capacity resort ceiling (95%)" },
    hotelOccupancy: "95 %",
    hotelRooms: "48 z 50 pokojů",
    restaurantCovers: "78 večeří",
    peakHour: "18:00 – 21:30",
    wellnessUsage: "96 % kapacit",
    shifts: [
      { role: { cs: "Plac a obsluha restaurace", en: "Floor & service staff" }, count: "5 číšníků + 1 barman", desc: { cs: "Posílená večerní směna a bar do 01:00", en: "Reinforced evening crew & bar until 1 am" } },
      { role: { cs: "Kuchyň a příprava", en: "Kitchen line & prep" }, count: "4 kuchaři + 2 pomocníci", desc: { cs: "Příprava degustačního menu a rautu", en: "Tasting menu & banquet prep" } },
      { role: { cs: "Wellness & recepce", en: "Spa & front desk" }, count: "2 recepční + 3 maséři", desc: { cs: "Plné obsazení privátních zón i procedur", en: "Full private spa & therapist schedule" } },
    ],
    shoppingList: [
      { cs: "Čerstvé pečivo z lokální pekárny: 160 ks (závoz 06:00)", en: "Fresh bakery batches: 160 pcs (del. 6 am)" },
      { cs: "Sezónní zelenina a bylinky: 40 kg", en: "Seasonal herbs & greens: 40 kg" },
      { cs: "Výběrová vína pro degustace: 24 lahví naskladněno", en: "Selected wine cellar bottles: 24 bottles staged" },
    ],
    upsellConfirmed: { cs: "Všechny ranní i odpolední wellness bloky obsazeny automatickou zprávou 48 h předem, 0 propadlých termínů.", en: "All morning & afternoon spa slots booked via automated pre-arrival SMS, zero wasted therapist slots." },
  },
];

const ROTATE_MS = 9000;
const DRAFT_DELAY_MS = 700;

export default function GuestInboxDemo({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const rootRef = useRef<HTMLDivElement>(null);

  // Top level operational module tabs
  const [activeModule, setActiveModule] = useState<"inbox" | "kitchen" | "ops">("inbox");

  // Tab 1 (Inbox) state
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const [drafted, setDrafted] = useState<string>("");
  const [sent, setSent] = useState<Record<string, boolean>>({});

  // Tab 2 (Kitchen delivery OCR) state
  const [deliveryIdx, setDeliveryIdx] = useState(0);
  const [deliveryConfirmed, setDeliveryConfirmed] = useState<Record<string, boolean>>({});

  // Tab 3 (Operations & Roster) state
  const [opsIdx, setOpsIdx] = useState(0);
  const [opsApproved, setOpsApproved] = useState<Record<string, boolean>>({});

  const message = MESSAGES[index];
  const activeDelivery = DELIVERY_NOTES[deliveryIdx];
  const activeOps = OPERATIONS_FORECAST[opsIdx];

  const text = (value: Text) => (isEn ? value.en : value.cs);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || activeModule !== "inbox") return;
    const key = message.key;
    const timer = window.setTimeout(() => setDrafted(key), DRAFT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [message.key, visible, activeModule]);

  useEffect(() => {
    if (touched || !visible || activeModule !== "inbox" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % MESSAGES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [touched, visible, activeModule]);

  const pick = (next: number) => {
    setTouched(true);
    setIndex(next);
  };

  const ready = drafted === message.key;
  const isSent = Boolean(sent[message.key]);
  const isDelivConfirmed = Boolean(deliveryConfirmed[activeDelivery.key]);
  const isOpsApproved = Boolean(opsApproved[activeOps.key]);

  return (
    <div className="sd sm gi" ref={rootRef} style={{ width: "100%" }}>
      <div className="sd-window" style={{ background: "#0b0f0d", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16 }}>
        {/* Top Window Bar with Operational Domain Tabs */}
        <div className="sd-bar" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
            <span className="sd-bar-title" style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, fontWeight: 700, color: "#fafafa" }}>
              {isEn ? "Resort Operations Suite · AerisQ" : "Operační systém resortu · AerisQ"}
            </span>
          </div>

          {/* Module Switcher Tabs */}
          <div className="demo-module-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", flexWrap: "nowrap", WebkitOverflowScrolling: "touch", maxWidth: "100%", paddingBottom: 2 }}>
            <button
              type="button"
              onClick={() => { setTouched(true); setActiveModule("inbox"); }}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 13px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: activeModule === "inbox" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: activeModule === "inbox" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: activeModule === "inbox" ? "#34d399" : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "1. Front Desk & Inbound (PMS)" : "1. Recepce & Zprávy hostů (PMS)"}
            </button>
            <button
              type="button"
              onClick={() => { setTouched(true); setActiveModule("kitchen"); }}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 13px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: activeModule === "kitchen" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: activeModule === "kitchen" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: activeModule === "kitchen" ? "#34d399" : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "2. Kitchen & Inventory (Mobile OCR)" : "2. Kuchyň & Sklad (Mobilní OCR dodáků)"}
            </button>
            <button
              type="button"
              onClick={() => { setTouched(true); setActiveModule("ops"); }}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 13px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: activeModule === "ops" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: activeModule === "ops" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: activeModule === "ops" ? "#34d399" : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "3. Shifts, Capacity & Upsell" : "3. Směny, Obsazenost & Wellness"}
            </button>
            <a
              href={isEn ? "/demo/resort?lang=en" : "/demo/resort"}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 13px",
                borderRadius: 8,
                border: "1px solid rgba(52,211,153,0.5)",
                background: "linear-gradient(135deg, rgba(52,211,153,0.18) 0%, rgba(16,185,129,0.08) 100%)",
                color: "#34d399",
                textDecoration: "none",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              <span>{isEn ? "Open full app (8 modules) ↗" : "Celá aplikace (8 modulů) ↗"}</span>
            </a>
          </div>
        </div>

        {/* Operational Benchmark Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 12,
            padding: "10px 18px",
            background: "linear-gradient(90deg, rgba(52,211,153,0.06) 0%, rgba(52,211,153,0.02) 100%)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em" }}>
              {isEn ? "Weddings & Events" : "Svatby & akce"}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#34d399" }}>{isEn ? "1 proposal" : "1 nabídka"}</span>
              <span style={{ fontSize: 11, color: "#8e8e98" }}>{isEn ? "right after the inquiry" : "hned po poptávce"}</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em" }}>
              {isEn ? "Resort Size" : "Velikost resortu"}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#fafafa" }}>{isEn ? "cca 30 rooms" : "cca 30 pokojů"}</span>
              <span style={{ fontSize: 11, color: "#8e8e98" }}>{isEn ? "Dining & halls" : "Restaurace & sály"}</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em" }}>
              {isEn ? "Response Time (PMS)" : "Doba návrhu odpovědi"}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#34d399" }}>3 sekundy</span>
              <span style={{ fontSize: 11, color: "#8e8e98" }}>{isEn ? "5 languages (EN, CS, DE, PL, IT)" : "5 jazyků (CS, EN, DE, PL, IT)"}</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".04em" }}>
              {isEn ? "Event Halls" : "Sály pro akce"}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14.5, fontWeight: 800, color: "#fafafa" }}>{isEn ? "up to 150" : "do 150"}</span>
              <span style={{ fontSize: 11, color: "#8e8e98" }}>{isEn ? "guests per event" : "lidí na akci"}</span>
            </div>
          </div>
        </div>

        {/* TAB 1: FRONT DESK & INBOUND QUEUE */}
        {activeModule === "inbox" && (
          <div className="sm-body">
            <div className="sm-list hide-scrollbar" role="tablist" aria-label={isEn ? "Guest messages" : "Zprávy hostů"}>
              {MESSAGES.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={i === index ? "sm-item is-active" : "sm-item"}
                  onClick={() => pick(i)}
                >
                  <span className={item.handoff ? "gi-lang is-flag" : "gi-lang"} aria-hidden="true">{item.language}</span>
                  <span className="sm-item-text">
                    <b>{item.guest}</b>
                    <small>{item.channel} · {text(item.received)}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="gi-view" onPointerDown={() => setTouched(true)}>
              <div className="gi-msg" key={`m-${message.key}`}>
                <div className="gi-label">
                  {isEn ? "Guest message" : "Zpráva hosta"} · {message.language}
                </div>
                <p className="gi-original">{message.original}</p>
                {message.language !== (isEn ? "EN" : "CZ") && (
                  <p className="gi-gloss">
                    <span>{isEn ? "Translation" : "Překlad pro recepci"}:</span> {text(message.gloss)}
                  </p>
                )}
              </div>

              <div className={message.handoff ? "gi-draft is-flag" : "gi-draft"} key={`d-${message.key}`}>
                <div className="gi-label">
                  {ready
                    ? message.handoff
                      ? isEn ? "Holding reply · no promises" : "Průběžná odpověď · bez slibů"
                      : isEn ? `Draft reply · ${message.language}` : `Návrh odpovědi · ${message.language}`
                    : isEn ? "Drafting a reply" : "Připravuji odpověď"}
                </div>
                {ready ? <p className="gi-draft-text">{message.draft}</p> : <div className="gi-typing" aria-hidden="true"><i /><i /><i /></div>}
                {ready && (
                  <div className="gi-actions">
                    {isSent ? (
                      <span className="gi-sent" style={{ color: "#34d399", fontWeight: 700 }}>
                        {message.handoff
                          ? isEn ? "Sent and passed to manager" : "Odesláno a předáno vedoucí recepce"
                          : isEn ? "Approved and sent by front desk" : "Schváleno a odesláno recepcí"}
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="gi-approve"
                        onClick={() => { setTouched(true); setSent((current) => ({ ...current, [message.key]: true })); }}
                        style={{
                          background: "#34d399",
                          color: "#04140d",
                          fontWeight: 700,
                          fontSize: 12.5,
                          padding: "8px 16px",
                          borderRadius: 8,
                          cursor: "pointer",
                          border: 0,
                        }}
                      >
                        {message.handoff
                          ? isEn ? "Send and pass to manager" : "Odeslat a předat vedoucí"
                          : isEn ? "Approve and send" : "Schválit a odeslat"}
                      </button>
                    )}
                    <span className="gi-hint">{isEn ? "Nothing leaves without human approval" : "Bez člověka nic neodejde"}</span>
                  </div>
                )}
              </div>
            </div>

            <dl className="sm-info" key={`i-${message.key}`}>
              <div className="sm-info-head">
                <dt className="sr-only">{isEn ? "Guest" : "Host"}</dt>
                <dd>
                  <b>{message.guest}</b>
                  <small>{message.channel} · {message.language}</small>
                </dd>
              </div>
              {message.facts.map((fact) => (
                <div key={fact.label.cs}>
                  <dt>{text(fact.label)}</dt>
                  <dd className={fact.flag ? "gi-fact is-flag" : "gi-fact"}>{text(fact.value)}</dd>
                </div>
              ))}
              {message.handoff && <div className="gi-handoff">{text(message.handoff)}</div>}
            </dl>
          </div>
        )}

        {/* TAB 2: KITCHEN INTAKE & DELIVERY NOTE OCR */}
        {activeModule === "kitchen" && (
          <div className="sm-body">
            {/* Delivery Note Selector */}
            <div className="sm-list hide-scrollbar" role="tablist" aria-label={isEn ? "Delivery notes" : "Dodací listy"}>
              {DELIVERY_NOTES.map((deliv, i) => (
                <button
                  key={deliv.key}
                  type="button"
                  role="tab"
                  aria-selected={i === deliveryIdx}
                  className={i === deliveryIdx ? "sm-item is-active" : "sm-item"}
                  onClick={() => setDeliveryIdx(i)}
                >
                  <span className="gi-lang" aria-hidden="true" style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}>
                    OCR
                  </span>
                  <span className="sm-item-text">
                    <b>{deliv.docNumber}</b>
                    <small>{deliv.supplier.split(" ")[0]} · {text(deliv.date).split("·")[0]}</small>
                  </span>
                </button>
              ))}
            </div>

            {/* Central OCR Scanned Document & Extraction */}
            <div className="gi-view" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 10 }}>
                <div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    {isEn ? "Mobile Camera OCR · POS Stock Intake" : "Mobilní fotoaparát kuchaře · Příjemka Gastro POS"}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#fafafa" }}>
                    {activeDelivery.supplier}
                  </div>
                </div>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", background: "rgba(255,255,255,0.05)", padding: "3px 8px", borderRadius: 4 }}>
                  {activeDelivery.docNumber}
                </span>
              </div>

              {/* Scanned Line Items Table */}
              <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
                <table style={{ width: "100%", minWidth: 490, borderCollapse: "collapse", fontSize: 12.5, fontFamily: "'Geist', sans-serif" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", color: "#a1a1aa", textAlign: "left" }}>
                      <th style={{ padding: "8px 12px", fontWeight: 600, whiteSpace: "nowrap" }}>{isEn ? "Item / Specification" : "Položka / Surovina"}</th>
                      <th style={{ padding: "8px 12px", fontWeight: 600, whiteSpace: "nowrap" }}>{isEn ? "Delivered" : "Množství"}</th>
                      <th style={{ padding: "8px 12px", fontWeight: 600, whiteSpace: "nowrap" }}>{isEn ? "Unit Price" : "Jedn. cena"}</th>
                      <th style={{ padding: "8px 12px", fontWeight: 600, whiteSpace: "nowrap" }}>{isEn ? "VAT" : "DPH"}</th>
                      <th style={{ padding: "8px 12px", fontWeight: 600, textAlign: "right", whiteSpace: "nowrap" }}>{isEn ? "Total (excl.)" : "Celkem (bez DPH)"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeDelivery.items.map((row, rIdx) => (
                      <tr key={rIdx} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ padding: "8px 12px", color: "#fafafa", fontWeight: 500, whiteSpace: "nowrap" }}>
                          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#34d399", marginRight: 8 }} />
                          {text(row.name)}
                        </td>
                        <td style={{ padding: "8px 12px", fontFamily: "'Geist Mono', monospace", color: "#e4e4e7", whiteSpace: "nowrap" }}>{row.qty}</td>
                        <td style={{ padding: "8px 12px", fontFamily: "'Geist Mono', monospace", color: "#a1a1aa", whiteSpace: "nowrap" }}>{row.unitPrice}</td>
                        <td style={{ padding: "8px 12px", fontFamily: "'Geist Mono', monospace", color: "#a1a1aa", whiteSpace: "nowrap" }}>{row.vat}</td>
                        <td style={{ padding: "8px 12px", fontFamily: "'Geist Mono', monospace", color: "#fafafa", textAlign: "right", fontWeight: 600, whiteSpace: "nowrap" }}>{row.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total & HITL Alert Box */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div style={{ display: "flex", gap: 14 }}>
                  <div>
                    <span style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Total excl. VAT" : "Celkem bez DPH"}: </span>
                    <strong style={{ fontFamily: "'Geist Mono', monospace", color: "#fafafa" }}>{activeDelivery.subtotal}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Total incl. VAT" : "Celkem s DPH"}: </span>
                    <strong style={{ fontFamily: "'Geist Mono', monospace", color: "#34d399" }}>{activeDelivery.totalWithVat}</strong>
                  </div>
                </div>
              </div>

              {activeDelivery.alert && (
                <div style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.25)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#fef3c7", lineHeight: 1.5 }}>
                  <strong style={{ color: "#fbbf24", marginRight: 6 }}>{isEn ? "Chef Check:" : "Upozornění pro kuchaře:"}</strong>
                  {text(activeDelivery.alert)}
                </div>
              )}

              {/* Action Button */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
                {isDelivConfirmed ? (
                  <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 700, color: "#34d399" }}>
                    {isEn ? "Stock receipt booked in POS · Quantities live for dining floor" : "Příjemka zaúčtována do skladu POS · Zásoby synchronizovány s placem"}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDeliveryConfirmed((c) => ({ ...c, [activeDelivery.key]: true }))}
                    style={{
                      background: "#34d399",
                      color: "#04140d",
                      fontWeight: 700,
                      fontSize: 12.5,
                      padding: "8px 18px",
                      borderRadius: 8,
                      cursor: "pointer",
                      border: 0,
                    }}
                  >
                    {isEn ? "Sign off receipt to POS inventory" : "Schválit příjemku k zápisu do pokladního skladu"}
                  </button>
                )}
                <span style={{ fontSize: 11.5, color: "#a1a1aa" }}>
                  {isEn ? "Chef signs off before inventory commit" : "Kuchař zkontroluje před zápisem do skladu"}
                </span>
              </div>
            </div>

            {/* Sidebar Meta */}
            <dl className="sm-info">
              <div className="sm-info-head">
                <dt className="sr-only">{isEn ? "Document" : "Doklad"}</dt>
                <dd>
                  <b>{activeDelivery.docNumber}</b>
                  <small>{text(activeDelivery.date)}</small>
                </dd>
              </div>
              <div>
                <dt>{isEn ? "Supplier" : "Dodavatel"}</dt>
                <dd>{activeDelivery.supplier}</dd>
              </div>
              <div>
                <dt>{isEn ? "Warehouse target" : "Cílový sklad"}</dt>
                <dd className="gi-fact">{text(activeDelivery.storageTarget)}</dd>
              </div>
              <div>
                <dt>{isEn ? "OCR Confidence" : "Spolehlivost vytěžení"}</dt>
                <dd style={{ color: "#34d399", fontWeight: 600 }}>100 % (čitelné řádky dokladu)</dd>
              </div>
              <div>
                <dt>{isEn ? "POS sync" : "Napojení na pokladnu"}</dt>
                <dd>{isEn ? "Automated recipe margin recalculation" : "Automatický přepočet marže pokrmů"}</dd>
              </div>
            </dl>
          </div>
        )}

        {/* TAB 3: SHIFTS, OCCUPANCY & UPSELL */}
        {activeModule === "ops" && (
          <div className="sm-body">
            {/* Day Selector */}
            <div className="sm-list hide-scrollbar" role="tablist" aria-label={isEn ? "Forecast days" : "Dny předpovědi"}>
              {OPERATIONS_FORECAST.map((day, i) => (
                <button
                  key={day.key}
                  type="button"
                  role="tab"
                  aria-selected={i === opsIdx}
                  className={i === opsIdx ? "sm-item is-active" : "sm-item"}
                  onClick={() => setOpsIdx(i)}
                >
                  <span className="gi-lang" aria-hidden="true" style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}>
                    RST
                  </span>
                  <span className="sm-item-text">
                    <b>{text(day.dayLabel).split("·")[0]}</b>
                    <small>{day.hotelOccupancy} · {day.restaurantCovers}</small>
                  </span>
                </button>
              ))}
            </div>

            {/* Central Capacity & Shift Dispatch Cockpit */}
            <div className="gi-view" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 10 }}>
                <div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    {isEn ? "Predictive Capacity & Roster Engine" : "Předpověď obsazenosti & Plánovač směn"}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 700, color: "#fafafa" }}>
                    {text(activeOps.dayLabel)}
                  </div>
                </div>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)", padding: "3px 8px", borderRadius: 4 }}>
                  {activeOps.hotelOccupancy} {isEn ? "Hotel Booked" : "Obsazenost hotelu"}
                </span>
              </div>

              {/* 3 Capacity Metric Chips */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8 }}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Room Booking" : "Rezervace pokojů"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 700, color: "#fafafa", marginTop: 2 }}>{activeOps.hotelRooms}</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Dining Covers" : "Restaurace večeře"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 700, color: "#fafafa", marginTop: 2 }}>{activeOps.restaurantCovers}</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Peak Service Window" : "Provozní špička"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 14, fontWeight: 700, color: "#34d399", marginTop: 2 }}>{activeOps.peakHour}</div>
                </div>
              </div>

              {/* Shift Roster Recommendations */}
              <div>
                <div style={{ fontSize: 11, fontFamily: "'Geist Mono', monospace", color: "#a1a1aa", textTransform: "uppercase", marginBottom: 6 }}>
                  {isEn ? "Algorithmic Shift Allocation (No Overtime / Zero Bottlenecks):" : "Navržený rozpis směn (optimální obsluha bez prostojů):"}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {activeOps.shifts.map((s, sIdx) => (
                    <div key={sIdx} style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <strong style={{ fontSize: 12.5, color: "#fafafa", marginRight: 8 }}>{text(s.role)}:</strong>
                        <span style={{ fontSize: 12, color: "#a1a1aa" }}>{text(s.desc)}</span>
                      </div>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 600, color: "#34d399", background: "rgba(52,211,153,0.1)", padding: "2px 8px", borderRadius: 4 }}>
                        {s.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pre-arrival Wellness & Ancillary Upsell Banner */}
              <div style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#d1fae5", lineHeight: 1.5 }}>
                <strong style={{ color: "#34d399", marginRight: 6 }}>{isEn ? "Automated Ancillary Upsell:" : "Chytrý upsell wellness & degustačních stolů:"}</strong>
                {text(activeOps.upsellConfirmed)}
              </div>

              {/* Action Button */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
                {isOpsApproved ? (
                  <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 700, color: "#34d399" }}>
                    {isEn ? "Shift roster published to team · Order draft sent to suppliers" : "Směny potvrzeny a rozeslány týmu · Nákupní seznam odeslán dodavatelům"}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpsApproved((o) => ({ ...o, [activeOps.key]: true }))}
                    style={{
                      background: "#34d399",
                      color: "#04140d",
                      fontWeight: 700,
                      fontSize: 12.5,
                      padding: "8px 18px",
                      borderRadius: 8,
                      cursor: "pointer",
                      border: 0,
                    }}
                  >
                    {isEn ? "Approve shifts and submit procurement list" : "Potvrdit rozpis směn a odeslat nákup surovin"}
                  </button>
                )}
                <span style={{ fontSize: 11.5, color: "#a1a1aa" }}>
                  {isEn ? "Manager signs off roster before staff notification" : "Vedoucí provozu autorizuje rozpis před odesláním"}
                </span>
              </div>
            </div>

            {/* Sidebar Meta */}
            <dl className="sm-info">
              <div className="sm-info-head">
                <dt className="sr-only">{isEn ? "Day" : "Den"}</dt>
                <dd>
                  <b>{text(activeOps.dayLabel).split("·")[0]}</b>
                  <small>{activeOps.hotelOccupancy} {isEn ? "capacity" : "obsazenost"}</small>
                </dd>
              </div>
              <div>
                <dt>{isEn ? "Procurement list" : "Doporučený nákup surovin"}</dt>
                <dd style={{ fontSize: 11.5, color: "#e4e4e7", lineHeight: 1.5 }}>
                  {activeOps.shoppingList.map((item, idx) => (
                    <div key={idx}>• {text(item)}</div>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{isEn ? "Zero-waste goal" : "Cíl kuchyně"}</dt>
                <dd className="gi-fact">{isEn ? "Zero food waste & balanced prep" : "Minimální odpisy potravin a klidná příprava"}</dd>
              </div>
              <div>
                <dt>{isEn ? "Wellness uptake" : "Využití wellness"}</dt>
                <dd style={{ color: "#34d399", fontWeight: 600 }}>{activeOps.wellnessUsage}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
