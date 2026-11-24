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
    guest: "Rodinný pobyt (DE)",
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
      "Guten Tag,\n\nvielen Dank für Ihre Nachricht. Ein früher Check-in am Freitag um 11:00 Uhr ist möglich, Ihr Zimmer ist ab 10:00 Uhr bereit. Ihr Hund ist herzlich willkommen, der Aufpreis beträgt 300 CZK pro Nacht.\n\nWir freuen uns auf Sie!\nIhre Rezeption",
  },
  {
    key: "b2b-teambuilding",
    guest: "Firemní poptávka · 22 osob",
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
      "Dobrý den,\n\nděkujeme za poptávku. Termín 15.–17. dubna máme volný včetně konferenčního sálu Panorama i degustační restaurace. Připravili jsme pro vás detailní kalkulaci a během dne se s vámi spojí naše obchodní oddělení k potvrzení detailů.\n\nS pozdravem,\nRecepce & Obchodní tým",
    handoff: { cs: "Firemní poptávka nad 50 000 Kč automaticky postoupena obchodnímu oddělení s připravenou kalkulací", en: "Corporate inquiry over 50,000 CZK escalated to corporate sales with staged proposal" },
  },
  {
    key: "reactivation",
    guest: "Stálý host · Deluxe #204",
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
      "Dobrý den,\n\nmáme velkou radost, že se k nám vracíte! Pokoj Deluxe #204 i masáže na úterý odpoledne pro vás máme připravené se zvýhodněnou sazbou. Rezervaci jsme založili přímo v systému, potvrzení vám dorazilo do e-mailu.\n\nTěšíme se na vás,\nRecepce resortu",
  },
  {
    key: "carter",
    guest: "Poptávka wellness (EN)",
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
      "Hello,\n\nthank you for your message. On Saturday afternoon we have two free spa slots for two people, at 3:00 pm and at 4:30 pm. Shall we book one of them for you?\n\nKind regards,\nFront desk",
  },
  {
    key: "svoboda",
    guest: "Host · Pokoj 108",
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
      "Dobrý den,\n\nděkujeme, že jste se nám ozval, a omlouváme se za potíže s klimatizací. Vaši zprávu jsme předali vedoucí recepce, která se vám ozve nejpozději zítra.\n\nS pozdravem\nrecepce",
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

interface EventChannelLog {
  channel: "call" | "meet" | "email" | "chat";
  channelTag: string;
  channelLabel: Text;
  timestamp: Text;
  sender: string;
  excerpt: Text;
  extractedTags: Text[];
}

interface EventDepartmentTask {
  deptCode: string;
  deptName: Text;
  items: { text: Text; highlight?: boolean; alert?: boolean }[];
}

interface EventChaosSim {
  triggerLabel: Text;
  resetLabel: Text;
  crisisTitle: Text;
  crisisDesc: Text;
  pmsAction: Text;
  kitchenAction: Text;
  billingAction: Text;
  guestSmsAction: Text;
  paxAfter: string;
  budgetAfter: string;
}

interface EventProject {
  key: string;
  badge: Text;
  client: string;
  contactPerson: string;
  eventType: Text;
  dateRange: Text;
  pax: string;
  roomsCount: string;
  budgetTotal: string;
  depositStatus: Text;
  summary: Text;
  aiChangeAlert?: Text;
  timeline: EventChannelLog[];
  tasks: EventDepartmentTask[];
  chaos?: EventChaosSim;
}

const EVENT_PROJECTS: EventProject[] = [
  {
    key: "skoda-workshop",
    badge: { cs: "Firemní workshop · 32 osob", en: "Corporate Workshop · 32 pax" },
    client: "Automobilový koncern · Strategický workshop vedení",
    contactPerson: "Asistentka vedení společnosti",
    eventType: { cs: "2denní výjezdní zasedání s ubytováním & večerní degustací vín", en: "2-day offsite meeting with lodging & evening wine tasting" },
    dateRange: { cs: "Čtvrtek 16. – Pátek 17. dubna 2026", en: "Thursday 16 – Friday 17 April 2026" },
    pax: "32 osob",
    roomsCount: "18 pokojů (14x Twin, 4x Single)",
    budgetTotal: "148 600 Kč bez DPH",
    depositStatus: { cs: "Záloha 50 % (74 300 Kč) spárována s bankou", en: "50% advance (74,300 CZK) matched in bank" },
    summary: {
      cs: "Multikanálové sjednocení: 2 telefonáty, zápis z online porady i e-maily automaticky přetaveny do provozního listu (BEO).",
      en: "Multichannel synthesis: 2 calls, online meeting notes and emails unified into binding Banquet Event Order.",
    },
    aiChangeAlert: {
      cs: "Změna z hovoru v 09:14: čas odpoledního coffee breaku posunut na 15:30 (místo 14:00) a doplněny 3 veganské porce na večeři — šéfkuchař i obsluha sálu notifikováni.",
      en: "Change from 09:14 call: afternoon coffee break shifted to 15:30 (was 14:00) and 3 vegan dinners added — head chef and staff notified.",
    },
    timeline: [
      {
        channel: "call",
        channelTag: "TEL",
        channelLabel: { cs: "Příchozí telefonát · Přepis hovoru", en: "Inbound Call · Audio Transcript" },
        timestamp: { cs: "Dnes 09:14 (délka 3:42 min)", en: "Today 09:14 am (3:42 min)" },
        sender: "Asistentka vedení klienta",
        excerpt: {
          cs: "„Dobrý den, potřebujeme posunout odpolední coffee break na 15:30 kvůli delší prezentaci. A 3 účastníci mají veganskou stravu, prosím zapsat do večeře.“",
          en: "\"Good morning, we need to move the afternoon coffee break to 15:30 due to a longer presentation. And 3 colleagues are vegan, please update dinner.\"",
        },
        extractedTags: [
          { cs: "F&B: Coffee break ➔ 15:30", en: "F&B: Coffee break ➔ 15:30" },
          { cs: "Dieta: 3x vegan (místo líček)", en: "Diet: 3x vegan (replaces beef)" },
        ],
      },
      {
        channel: "meet",
        channelTag: "MEET",
        channelLabel: { cs: "Videohovor · Zápis z online schůzky", en: "Video Call · Meeting Summary" },
        timestamp: { cs: "Včera 14:00 (délka 22 min)", en: "Yesterday 2:00 pm (22 min)" },
        sender: "Obchodní ředitel klienta & Asistentka vedení",
        excerpt: {
          cs: "„Schválen budget 150 tisíc. Zasedací sál Panorama uspořádání do U-shape pro 32 lidí, 2 bezdrátové mikrofony pro diskuzi a HDMI kabel s USB-C redukcí.“",
          en: "\"Budget approved up to 150k. Panorama hall in U-shape setup for 32 pax, 2 wireless mics and HDMI with USB-C adapter.\"",
        },
        extractedTags: [
          { cs: "Sál: Panorama (U-shape 32 osob)", en: "Hall: Panorama (U-shape 32 pax)" },
          { cs: "AV technika: 2x mikrofon + USB-C", en: "AV Tech: 2x mic + USB-C" },
          { cs: "Rozpočet schválen: 148 600 Kč", en: "Budget approved: 148,600 CZK" },
        ],
      },
      {
        channel: "email",
        channelTag: "MAIL",
        channelLabel: { cs: "E-mailové vlákno · Jmenný seznam pokojů", en: "Email Thread · Rooming List" },
        timestamp: { cs: "Včera 16:45", en: "Yesterday 4:45 pm" },
        sender: "Kancelář vedení společnosti <organizace@klient-b2b.cz>",
        excerpt: {
          cs: "„V příloze zasílám finální rozpis 32 účastníků. 14x Twin (oddělené postele), 4x Single. Pro vedení společnosti prosím tichý pokoj v nejvyšším patře.“",
          en: "\"Attached is final rooming list of 32 participants. 14x Twin, 4x Single. For the executive please allocate a quiet room on the top floor.\"",
        },
        extractedTags: [
          { cs: "Ubytování: 14x Twin, 4x Single", en: "Rooms: 14x Twin, 4x Single" },
          { cs: "VIP pokoj: #301 tichá zóna", en: "VIP Room: #301 quiet zone" },
        ],
      },
      {
        channel: "chat",
        channelTag: "BANK",
        channelLabel: { cs: "Fakturační kanál · Platební pravidla baru", en: "Billing Channel · Bar Policy" },
        timestamp: { cs: "Dnes 10:02", en: "Today 10:02 am" },
        sender: "Finanční účtárna klienta & Obchod resortu",
        excerpt: {
          cs: "„Zálohová faktura 74 300 Kč byla proplacena. Noční bar: firma hradí pivo a víno do limitu 15 000 Kč, tvrdý alkohol hradí hosté sami na místě.“",
          en: "\"Advance invoice 74,300 CZK paid. Bar policy: company covers beer & wine up to 15,000 CZK, spirits paid by guests directly.\"",
        },
        extractedTags: [
          { cs: "Záloha 50 % uhrazena", en: "50% Advance paid" },
          { cs: "Bar limit: 15 000 Kč na firmu", en: "Bar limit: 15,000 CZK master account" },
        ],
      },
    ],
    tasks: [
      {
        deptCode: "F&B",
        deptName: { cs: "Gastro & Kuchyň", en: "Kitchen & F&B Catering" },
        items: [
          { text: { cs: "Čt 12:30: 29x Hovězí líčka na víně, 3x Zauzený celer s pyré (vegan)", en: "Thu 12:30: 29x Braised beef cheeks, 3x Smoked celeriac (vegan)" }, highlight: true },
          { text: { cs: "Čt 15:30 (posun z 14:00): Coffee break s domácími koláči a kávou", en: "Thu 15:30 (shifted from 14:00): Coffee break with fresh pastries & coffee" }, highlight: true },
          { text: { cs: "Čt 19:30: Řízená degustace 5 vzorků vín z Moravy + sýrová a uzeninová prkna", en: "Thu 19:30: Wine tasting (5 Moravian labels) + artisanal cold cuts" } },
        ],
      },
      {
        deptCode: "ROOMS",
        deptName: { cs: "Pokoje & Housekeeping", en: "Housekeeping & Rooms" },
        items: [
          { text: { cs: "14x Twin: rozdělit manželská lůžka na samostatné postele před 13:00", en: "14x Twin: separate king beds into twin single beds before 1:00 pm" }, highlight: true },
          { text: { cs: "VIP Pokoj #301 (vedení společnosti): tichá zóna, uvítací minerálka & degustační pralinky", en: "VIP Room #301 (Executive): quiet zone, mineral water & chocolates" } },
          { text: { cs: "Pátek 10:00: hromadný check-out, úschova zavazadel do salonku", en: "Friday 10:00: group check-out, luggage held in lounge" } },
        ],
      },
      {
        deptCode: "CONF",
        deptName: { cs: "Sál Panorama & AV Technika", en: "Panorama Hall & AV" },
        items: [
          { text: { cs: "Uspořádání U-shape pro 32 osob, klima nastavena na 21 °C", en: "U-shape arrangement for 32 pax, AC set to 21 °C" } },
          { text: { cs: "Projektor 4K + HDMI a USB-C kabeláž otestována", en: "4K Projector + HDMI and USB-C connectivity verified" }, highlight: true },
          { text: { cs: "2x bezdrátový klopový/ruční mikrofon + flipchart", en: "2x wireless mics + flipchart ready" } },
        ],
      },
      {
        deptCode: "BILL",
        deptName: { cs: "Fakturace & Pohoda ERP", en: "Billing & Pohoda ERP" },
        items: [
          { text: { cs: "Záloha 50 %: 74 300 Kč spárována s bankou (VS 20260481)", en: "50% Advance: 74,300 CZK matched with bank (VS 20260481)" }, highlight: true },
          { text: { cs: "Noční bar: zastropováno 15 000 Kč na firmu · po překročení hotově / kartou", en: "Night bar: capped at 15,000 CZK master · overage on guest cards" }, highlight: true },
        ],
      },
    ],
    chaos: {
      triggerLabel: { cs: "Simulovat změnu 3 h před akcí (+4 lidé & alergie na ořechy)", en: "Simulate change 3h prior (+4 pax & nut allergy)" },
      resetLabel: { cs: "Vrátit na původní stav smlouvy", en: "Reset to original contract" },
      crisisTitle: { cs: "Krizový telefonát od asistentky (3 hodiny před příjezdem):", en: "Emergency call from organizer (3 hours prior to arrival):" },
      crisisDesc: {
        cs: "„Na poslední chvíli se připojují 4 ředitelé ze zahraničí. Potřebujeme 2 další pokoje a jeden z nich má těžkou alergii na vlašské ořechy u dezertu!“",
        en: "\"4 executive directors are joining last minute. We need 2 extra rooms and one has a severe walnut allergy in dessert!\"",
      },
      pmsAction: { cs: "Previo PMS: ověřena volná kapacita · okamžitě zarezervovány pokoje #215 a #216", en: "Previo PMS: verified capacity · rooms #215 & #216 booked instantly" },
      kitchenAction: { cs: "Kuchyň: navýšeno na 36 porcí líček · receptura dezertu změněna (odstraněn ořechový prach)", en: "Kitchen: scaled to 36 covers · dessert recipe modified (nut crumble removed)" },
      billingAction: { cs: "Pohoda ERP: kalkulace přepočtena na 162 800 Kč (+14 200 Kč) · zálohový dodatek vystaven", en: "Pohoda ERP: recalculation lifted to 162,800 CZK (+14,200 CZK) · advance addendum drafted" },
      guestSmsAction: { cs: "SMS asistentce: „Vše zařízeno. Pokoje 215 a 216 jsou připraveny, šéfkuchař o alergii ví, těšíme se na vás.“", en: "SMS to organizer: \"All set. Rooms 215 & 216 ready, head chef briefed on allergy, looking forward to hosting you.\"" },
      paxAfter: "36 osob (18 Twin + 2 Single)",
      budgetAfter: "162 800 Kč bez DPH (+14 200 Kč)",
    },
  },
  {
    key: "wedding-novak",
    badge: { cs: "Svatební akce · 55 hostů", en: "Resort Wedding · 55 guests" },
    client: "Svatební hostina & obřad · Celý resort vč. zahrady",
    contactPerson: "Svatební koordinátorka & snoubenci",
    eventType: { cs: "Celodenní svatební pronájem (obřad v altánu, hostina, večerní raut)", en: "All-day wedding buyout (ceremony in gazebo, banquet, late reception)" },
    dateRange: { cs: "Sobota 23. května 2026", en: "Saturday 23 May 2026" },
    pax: "55 hostů",
    roomsCount: "26 pokojů (celá kapacita hotelu)",
    budgetTotal: "285 000 Kč vč. DPH",
    depositStatus: { cs: "Záloha 140 000 Kč uhrazena", en: "Deposit 140,000 CZK matched" },
    summary: {
      cs: "Telefonát s nevěstou, e-maily agentury i koordinace hudby sjednoceny. Detekována celiakie a 6 dětských porcí.",
      en: "Phone call with bride, agency emails and sound limits mapped into one operational sheet.",
    },
    aiChangeAlert: {
      cs: "Detekována celiakie u 1 dospělého a 6 dětských porcí těstovin — receptura v kuchyni upravena na bezlepkovou jíšku.",
      en: "Celiac gluten-free diet detected for 1 adult and 6 kids pasta orders — kitchen soup base recipe switched to gluten-free.",
    },
    timeline: [
      {
        channel: "call",
        channelTag: "TEL",
        channelLabel: { cs: "Příchozí telefonát · Přepis", en: "Inbound Call · Audio Transcript" },
        timestamp: { cs: "Včera 18:20 (délka 6:15 min)", en: "Yesterday 6:20 pm (6:15 min)" },
        sender: "Nevěsta (Příchozí hovor)",
        excerpt: {
          cs: "„Dobrý večer, teta má celiakii (přísná bezlepková dieta) a pro děti budeme potřebovat 6 dětských porcí těstovin na 13:00.“",
          en: "\"Good evening, aunt has celiac disease (strict gluten-free) and we need 6 children's pasta portions for 1:00 pm.\"",
        },
        extractedTags: [
          { cs: "Alergen: 1x celiakie (bezlepkové)", en: "Diet: 1x Celiac gluten-free" },
          { cs: "Dětské menu: 6x těstoviny v 13:00", en: "Kids menu: 6x pasta at 13:00" },
        ],
      },
      {
        channel: "email",
        channelTag: "MAIL",
        channelLabel: { cs: "E-mail · Harmonogram obřadu", en: "Email · Ceremony Schedule" },
        timestamp: { cs: "Včera 10:15", en: "Yesterday 10:15 am" },
        sender: "Svatební agentura <koordinace@svatebni-agentura.cz>",
        excerpt: {
          cs: "„Harmonogram: 11:30 příjezd hostů na welcome drink, 12:00 obřad v zahradním altánu. V případě deště přesun do zimní zahrady.“",
          en: "\"Schedule: 11:30 guest arrival for welcome drink, 12:00 ceremony in gazebo. Wet-weather backup in winter garden.\"",
        },
        extractedTags: [
          { cs: "Mokrá varianta: zimní zahrada zálohována", en: "Rain backup: winter garden staged" },
          { cs: "Obřad: altán 12:00", en: "Ceremony: gazebo 12:00" },
        ],
      },
      {
        channel: "meet",
        channelTag: "MEET",
        channelLabel: { cs: "Online hovor · Hudba a noční klid", en: "Video Call · Sound Limits & DJ" },
        timestamp: { cs: "Pondělí 16:00", en: "Monday 4:00 pm" },
        sender: "Svatební koordinátorka & DJ",
        excerpt: {
          cs: "„Živá kapela v sále do 22:00, od 22:00 DJ v uzavřeném baru do 03:00.“",
          en: "\"Live band in hall until 22:00, then DJ indoors in the closed cellar bar until 03:00.\"",
        },
        extractedTags: [
          { cs: "Hlukový limit: přesun do baru ve 22:00", en: "Noise curfew: move to bar at 22:00" },
        ],
      },
    ],
    tasks: [
      {
        deptCode: "F&B",
        deptName: { cs: "Kuchyň & Svatební catering", en: "Kitchen & Wedding Banquet" },
        items: [
          { text: { cs: "Svatební oběd (13:00): 48x Hovězí vývar s játrovými knedlíčky, Svíčková na smetaně, 1x bezlepková, 6x dětské těstoviny", en: "Banquet 13:00: 48x Traditional beef roast, 1x gluten-free, 6x kids pasta" }, highlight: true },
          { text: { cs: "Večerní gril (18:30): Porchetta, pstruh na bylinkách, salátový bar", en: "Evening grill 18:30: Porchetta, herb trout, salad bar" } },
        ],
      },
      {
        deptCode: "ROOMS",
        deptName: { cs: "Recepce & Pokoje resortu", en: "Reception & Resort Rooms" },
        items: [
          { text: { cs: "Celý resort (26 pokojů): přednostní check-in pro rodinu od 10:30", en: "Full buyout (26 rooms): priority check-in for family from 10:30 am" }, highlight: true },
          { text: { cs: "Svatební apartmá #101: prosecco a květinová výzdoba připraveny", en: "Bridal Suite #101: prosecco and floral setup ready" } },
        ],
      },
      {
        deptCode: "CONF",
        deptName: { cs: "Zahrada & Ozvučení", en: "Garden & Sound Setup" },
        items: [
          { text: { cs: "Altán: 40 židlí s bílými potahy, ozvučení oddávajícího bezdrátovým mikrofonem", en: "Gazebo: 40 covered chairs, wireless mic for officiant" } },
          { text: { cs: "Mokrá varianta: zimní zahrada vytopena a připravena jako záloha", en: "Rain backup: winter garden heated and ready" } },
        ],
      },
      {
        deptCode: "BILL",
        deptName: { cs: "Fakturace & Smlouva", en: "Billing & Contract" },
        items: [
          { text: { cs: "Záloha 140 000 Kč připsána · Doplatek 145 000 Kč + konzumace baru", en: "Deposit 140,000 CZK booked · Balance 145,000 CZK + bar tabs" }, highlight: true },
        ],
      },
    ],
  },
  {
    key: "avast-hackathon",
    badge: { cs: "Vývojářský Hackathon · 22 osob", en: "Dev Hackathon · 22 pax" },
    client: "Technologická společnost · Vývojářský tým",
    contactPerson: "Engineering Lead / Manažer vývoje",
    eventType: { cs: "3denní hackathon 24/7 s nočním cateringem a wellness relaxem", en: "3-day 24/7 hackathon with midnight catering & spa recharge" },
    dateRange: { cs: "Úterý 28. – Čtvrtek 30. dubna 2026", en: "Tuesday 28 – Thursday 30 April 2026" },
    pax: "22 osob",
    roomsCount: "12 pokojů (Double Single-use)",
    budgetTotal: "96 400 Kč bez DPH",
    depositStatus: { cs: "Zálohová faktura odeslána v Pohodě", en: "50% advance issued in Pohoda" },
    summary: {
      cs: "Požadavky z hovoru a e-mailů: dedikovaná Wi-Fi 500 Mbps, noční pizza v 01:00 a 2x odvoz mikrobusem z nádraží.",
      en: "Requirements from call & emails: dedicated 500Mbps Wi-Fi, 1:00 am midnight pizza and 2 shuttle pick-ups.",
    },
    aiChangeAlert: {
      cs: "Požadavek z ranního e-mailu: zajištění dedikované Wi-Fi sítě bez hotelového captive portálu pro 40 zařízení — IT správce nastaven.",
      en: "Morning email requirement: dedicated Wi-Fi network without guest portal for 40 devices — IT admin notified.",
    },
    timeline: [
      {
        channel: "email",
        channelTag: "MAIL",
        channelLabel: { cs: "E-mail od CTO · Technické nároky", en: "Email from CTO · Technical Specs" },
        timestamp: { cs: "Pondělí 11:20", en: "Monday 11:20 am" },
        sender: "Manažer vývoje <vyvoj@technologie.cz>",
        excerpt: {
          cs: "„Prioritou je pro nás absolutně spolehlivá oddělená Wi-Fi síť 500 Mbps bez nutnosti přihlašovat se přes hotelovou stránku a stálý přísun kávy a energetických nápojů do zasedačky 24/7.“",
          en: "\"Top priority for us is bulletproof dedicated 500 Mbps Wi-Fi without guest splash page, and endless coffee & energy drinks 24/7.\"",
        },
        extractedTags: [
          { cs: "Wi-Fi: Dedikovaná SSID 500 Mbps", en: "Wi-Fi: Dedicated SSID 500 Mbps" },
          { cs: "Catering: Káva & snacky 24/7", en: "Catering: Coffee & snacks 24/7" },
        ],
      },
      {
        channel: "call",
        channelTag: "TEL",
        channelLabel: { cs: "Telefonát z recepce · Transfery", en: "Reception Call · Shuttles" },
        timestamp: { cs: "Dnes 08:30", en: "Today 08:30 am" },
        sender: "Manažer vývoje (Telefonát)",
        excerpt: {
          cs: "„Účastníci dorazí vlakem na nádraží v 10:15 a 10:45, prosíme o vyzvednutí hotelovým mikrobusem.“",
          en: "\"Team arrives by train at 10:15 and 10:45 am, please stage guesthouse shuttle pickups.\"",
        },
        extractedTags: [
          { cs: "Transfer: Mikrobus 10:15 a 10:45", en: "Transfer: Shuttle 10:15 & 10:45" },
        ],
      },
    ],
    tasks: [
      {
        deptCode: "F&B",
        deptName: { cs: "Noční catering & Občerstvení", en: "Night Catering & Snacks" },
        items: [
          { text: { cs: "Nepřetržitý kávový koutek v zasedačce (výběrová zrnková káva, energetické nápoje, ovoce)", en: "Continuous coffee bar in conference room (specialty beans, energy drinks, fruit)" } },
          { text: { cs: "Noční závoz (01:00): 8x čerstvá pizza z pece pro vývojáře", en: "Midnight delivery (1:00 am): 8x artisan pizza for dev team" }, highlight: true },
        ],
      },
      {
        deptCode: "CONF",
        deptName: { cs: "IT Infrastruktura & Salonek", en: "IT Infrastructure & Lounge" },
        items: [
          { text: { cs: "Zřízena dedikovaná VLAN síť 'Resort_Hackathon' s propustností 500 Mbps (WPA2)", en: "Dedicated VLAN 'Resort_Hackathon' 500 Mbps staged (WPA2)" }, highlight: true },
          { text: { cs: "Rozvody 230V ke každému stolu (připraveny 4x prodlužovací bubny s přepěťovou ochranou)", en: "Power strips at every table with surge protection" } },
        ],
      },
      {
        deptCode: "ROOMS",
        deptName: { cs: "Hotelové transfery & Pokoje", en: "Shuttles & Accommodations" },
        items: [
          { text: { cs: "Mikrobus: 2x výjezd na nádraží (10:15 a 10:45) potvrzen řidičem", en: "Shuttle: 2 station pickups (10:15 & 10:45 am) confirmed" }, highlight: true },
          { text: { cs: "12 pokojů: ubytování po jedné osobě, klíče předpřipraveny v obálkách", en: "12 rooms: single-occupancy, keycards staged in envelopes" } },
        ],
      },
    ],
  },
];

const ZELIV_MESSAGE: Message = {
  key: "zeliv-spa",
  guest: "Poptávka pobytu (DE) · Klášterní lázně Želiv",
  channel: "Booking.com",
  language: "DE",
  received: { cs: "dnes 21:15 (mimo provoz recepce)", en: "today 9:15 pm (after hours)" },
  original: "Guten Tag, wir reisen am Freitag an. Haben Sie noch freie Plätze in den Klosterbierbädern und können wir an einer Führung durch die Klosterbrauerei teilnehmen?",
  gloss: {
    cs: "Zahraniční host poptává Klášterní pivní lázně a prohlídku pivovaru. AI ověřila volnou dubovou káď v PMS a za 3 s sestavila odpověď.",
    en: "Guest requests Monastery Beer Baths and brewery tour. AI checked open oak tub slots in PMS and drafted reply in 3 seconds.",
  },
  facts: [
    { label: { cs: "Příjem zprávy", en: "Received" }, value: { cs: "21:15 · Po zavíračce recepce", en: "9:15 pm · After hours" } },
    { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-49210 · Pokoj Superior", en: "BK-49210 · Superior Room" } },
    { label: { cs: "Pivní lázně Želiv", en: "Beer Baths" }, value: { cs: "Volná káď v So 10:30 (+1 800 Kč upsell)", en: "Free tub Sat 10:30 am (+1,800 CZK)" } },
    { label: { cs: "Exkurze pivovaru", en: "Brewery Tour" }, value: { cs: "Varna So 14:00 (vč. degustace Siard Falco)", en: "Brewery Sat 2:00 pm (tasting included)" } },
  ],
  draft:
    "Guten Tag,\n\nvielen Dank für Ihre Anfrage. Sehr gerne reservieren wir für Sie die Klosterbierbäder am Samstag um 10:30 Uhr sowie die Führung durch unsere historische Klosterbrauerei Želiv um 14:00 Uhr inklusive Verkostung unserer Klosterbiere (Siard Falco und Castulus). Die Reservierung ist in unserem System hinterlegt.\n\nWir freuen uns auf Ihren Besuch im Kloster Želiv!\nRezeption Resort Klášter Želiv",
};

const ZELIV_DELIVERY_NOTE: DeliveryNote = {
  key: "zeliv-brewery-kitchen",
  supplier: "Sladovny & Pivovarské suroviny a.s.",
  docNumber: "DL-2026/0914-ŽEL",
  date: { cs: "Dnes 06:15 · Závoz varna & restaurace", en: "Today 06:15 am · Brewery & kitchen delivery" },
  items: [
    { name: { cs: "Slad Plzeňský humnový (pytle 50 kg)", en: "Floor-malted Pilsner malt (50 kg)" }, qty: "500,00 kg", unitPrice: "24 Kč", vat: "12 %", total: "12 000,00 Kč" },
    { name: { cs: "Chmel Žatecký poloraný červeňák (pelety)", en: "Saaz hops pellets (vacuum pack)" }, qty: "10,00 kg", unitPrice: "890 Kč", vat: "12 %", total: "8 900,00 Kč" },
    { name: { cs: "Zvěřina na klášterní kančí guláš (chlaz.)", en: "Wild boar haunch (chilled)" }, qty: "25,00 kg", unitPrice: "320 Kč", vat: "12 %", total: "8 000,00 Kč" },
    { name: { cs: "Čerstvé máslo a smetana z Vysočiny", en: "Fresh local butter & cream" }, qty: "15,00 kg", unitPrice: "185 Kč", vat: "12 %", total: "2 775,00 Kč" },
  ],
  subtotal: "31 675,00 Kč",
  totalWithVat: "35 476,00 Kč",
  storageTarget: { cs: "Varna klášterního pivovaru + Chladicí box restaurace", en: "Monastery brewery mash house + Restaurant walk-in fridge" },
  alert: {
    cs: "Surovina 'Slad Plzeňský' spárována s varným listem ležáku Siard Falco. Zvěřina zapsána na sklad restaurace pro sál České nebe.",
    en: "Malt matched with Siard Falco brew sheet. Wild boar posted to kitchen inventory for 'České nebe' banquet.",
  },
};

const ZELIV_OPERATIONS_DAY: OperationsDay = {
  key: "zeliv-saturday",
  dayLabel: { cs: "Sobota · Sál České nebe (65 osob) + Pivní lázně 100 %", en: "Saturday · České nebe hall (65 pax) + Beer Baths 100%" },
  hotelOccupancy: "98 %",
  hotelRooms: "28 z 29 pokojů",
  restaurantCovers: "86 večeří",
  peakHour: "17:30 – 21:00",
  wellnessUsage: "100 % (všechny kádě obsazeny)",
  shifts: [
    { role: { cs: "Obsluha sálu České nebe & restaurace", en: "Hall & restaurant service" }, count: "5 číšníků + 1 barman", desc: { cs: "Raut v sále České nebe + provoz pivovarského baru", en: "Banquet in hall + brewery bar" } },
    { role: { cs: "Kuchyň a příprava zvěřiny", en: "Kitchen line & prep" }, count: "4 kuchaři + 2 pomocníci", desc: { cs: "Klášterní kančí guláš na pivu a večerní pečená kolena", en: "Wild boar goulash and roast pork knuckles" } },
    { role: { cs: "Pivovar & Pivní lázně", en: "Brewery & Beer Baths" }, count: "1 sládek + 2 lázeňští", desc: { cs: "2 řízené prohlídky varny s degustací + plný provoz kádí", en: "2 guided tastings + full beer bath schedule" } },
  ],
  shoppingList: [
    { cs: "Slad a chmel pro várku ležáku Siard Falco: naskladněno", en: "Malt & hops for Siard Falco batch: staged" },
    { cs: "Čerstvé pečivo a karlovarské knedlíky z pekárny: 140 ks", en: "Fresh bakery dumplings: 140 pcs" },
    { cs: "Degustační sklenice a dárková balení piva: 80 ks", en: "Tasting beer glasses & gift 3-packs: 80 pcs" },
  ],
  upsellConfirmed: { cs: "Všechny termíny v Pivních lázních i prohlídky pivovaru obsazeny automatickou zprávou před příjezdem.", en: "All beer bath slots and brewery tours booked via automated pre-arrival SMS, zero wasted slots." },
};

const ZELIV_EVENT_PROJECT: EventProject = {
  key: "zeliv-conference",
  badge: { cs: "Krajská konference & Teambuilding · 65 osob", en: "Regional Conference & Retreat · 65 pax" },
  client: "Výjezdní zasedání v Klášteře Želiv · Sál České nebe",
  contactPerson: "Eventová a svatební koordinátorka kláštera",
  eventType: { cs: "2denní výjezdní zasedání s ubytováním v opatském křídle, exkurzí do Klášterního pivovaru a večerními Pivními lázněmi", en: "2-day conference retreat with Abbey lodging, Monastery brewery tour and evening Beer Baths" },
  dateRange: { cs: "Čtvrtek 21. – Pátek 22. května 2026", en: "Thursday 21 – Friday 22 May 2026" },
  pax: "65 osob",
  roomsCount: "28 pokojů (Superior & De Luxe v opatském křídle)",
  budgetTotal: "198 500 Kč bez DPH",
  depositStatus: { cs: "Záloha 50 % (99 250 Kč) spárována s bankou", en: "50% advance (99,250 CZK) matched in bank" },
  summary: {
    cs: "Multikanálové sjednocení: 2 telefonáty, videokonference o technice v sále České nebe a rooming list pro 28 pokojů opatského křídla.",
    en: "Multichannel synthesis: 2 calls, video conference AV notes for 'České nebe' hall and rooming list for 28 Abbey wing rooms.",
  },
  aiChangeAlert: {
    cs: "Změna z hovoru v 10:20: exkurze do varny Klášterního pivovaru Želiv posunuta na 16:00 a doplněna nealko degustace pro řidiče — sládek i průvodce notifikováni.",
    en: "Change from 10:20 call: Želiv Brewery tour moved to 16:00 with non-alcoholic tasting added for drivers — brewmaster and guide notified.",
  },
  timeline: [
    {
      channel: "call",
      channelTag: "TEL",
      channelLabel: { cs: "Příchozí telefonát · Přepis hovoru", en: "Inbound Call · Audio Transcript" },
      timestamp: { cs: "Dnes 10:20 (délka 4:10 min)", en: "Today 10:20 am (4:10 min)" },
      sender: "Asistentka vedení klienta",
      excerpt: {
        cs: "„Dobrý den, potřebujeme posunout prohlídku klášterního pivovaru na 16:00, protože dopolední blok v sále České nebe se protáhne. A prosím pro 6 lidí připravit nealko degustaci.“",
        en: "\"Good morning, please move the monastery brewery tour to 16:00 as the morning session in 'České nebe' hall will run longer. And please provide non-alcoholic tasting for 6 drivers.\"",
      },
      extractedTags: [
        { cs: "Pivovar: Exkurze ➔ 16:00", en: "Brewery: Tour ➔ 16:00" },
        { cs: "Degustace: 6x nealko sladový nápoj", en: "Tasting: 6x non-alcoholic malt" },
      ],
    },
    {
      channel: "meet",
      channelTag: "MEET",
      channelLabel: { cs: "Videohovor · Zápis požadavků na sál", en: "Video Call · Hall Requirements" },
      timestamp: { cs: "Včera 15:30 (délka 25 min)", en: "Yesterday 3:30 pm (25 min)" },
      sender: "Organizátor akce & Event manažerka Želiv",
      excerpt: {
        cs: "„Sál České nebe (124 m²) uspořádání do U-shape pro 65 osob. Promítací plátno, 2 bezdrátové mikrofony a večer od 19:30 privátní rezervace Klášterních pivních lázní.“",
        en: "\"'České nebe' hall (124 m²) in U-shape for 65 pax. Projection screen, 2 wireless mics and private Monastery Beer Baths from 19:30.\"",
      },
      extractedTags: [
        { cs: "Sál: České nebe (U-shape 65 osob)", en: "Hall: České nebe (U-shape 65 pax)" },
        { cs: "Wellness: Pivní lázně od 19:30", en: "Wellness: Beer Baths from 19:30" },
        { cs: "Rozpočet schválen: 198 500 Kč", en: "Budget approved: 198,500 CZK" },
      ],
    },
    {
      channel: "email",
      channelTag: "MAIL",
      channelLabel: { cs: "E-mail · Jmenný seznam pokojů v klášteře", en: "Email · Abbey Rooming List" },
      timestamp: { cs: "Včera 17:10", en: "Yesterday 5:10 pm" },
      sender: "Kancelář organizátora <akce@firma.cz>",
      excerpt: {
        cs: "„V příloze zasílám rozdělení 28 pokojů. 24x Superior (oddělená lůžka), 4x De Luxe v opatském křídle. Pro ředitele prosím klidný pokoj s výhledem na klášterní zahradu.“",
        en: "\"Attached rooming for 28 rooms: 24x Superior (twin), 4x De Luxe in Abbey wing. Quiet room facing monastery garden for director.\"",
      },
      extractedTags: [
        { cs: "Ubytování: 24x Superior, 4x De Luxe", en: "Rooms: 24x Superior, 4x De Luxe" },
        { cs: "VIP pokoj: Opatské křídlo (zahrada)", en: "VIP Room: Abbey wing (garden view)" },
      ],
    },
    {
      channel: "chat",
      channelTag: "BANK",
      channelLabel: { cs: "Fakturační kanál · Úhrada zálohy", en: "Billing Channel · Advance Payment" },
      timestamp: { cs: "Dnes 09:00", en: "Today 09:00 am" },
      sender: "Finanční účtárna klienta & Recepce Želiv",
      excerpt: {
        cs: "„Zálohová faktura 99 250 Kč uhrazena. Noční pivovarský bar: firma hradí klášterní ležáky Siard Falco a Castulus do limitu 20 000 Kč.“",
        en: "\"Advance invoice 99,250 CZK paid. Night brewery bar: company covers Siard Falco and Castulus beers up to 20,000 CZK limit.\"",
      },
      extractedTags: [
        { cs: "Záloha 50 % uhrazena", en: "50% Advance paid" },
        { cs: "Pivovarský bar limit: 20 000 Kč", en: "Brewery bar limit: 20,000 CZK" },
      ],
    },
  ],
  tasks: [
    {
      deptCode: "F&B",
      deptName: { cs: "Klášterní restaurace & Pivovar", en: "Monastery Restaurant & Brewery" },
      items: [
        { text: { cs: "Čt 13:00: Klášterní kančí guláš na želivském pivu, karlovarský knedlík (59x klasický, 6x bezlepkový)", en: "Thu 13:00: Monastery wild boar goulash on dark beer (59x standard, 6x gluten-free)" }, highlight: true },
        { text: { cs: "Čt 16:00: Řízená degustace pivovaru (ležák Siard Falco, Castulus, svrchně kvašený speciál)", en: "Thu 16:00: Guided brewery tasting (Siard Falco, Castulus lagers, Abbey ale)" }, highlight: true },
        { text: { cs: "Čt 19:30: Večerní raut – pečená vepřová kolena na pivu, uzeniny z Vysočiny, lokální sýry", en: "Thu 19:30: Evening buffet – roast pork knuckles, Vysočina charcuterie, local cheeses" } },
      ],
    },
    {
      deptCode: "ROOMS",
      deptName: { cs: "Opatské křídlo & Pokoje", en: "Abbey Wing & Rooms" },
      items: [
        { text: { cs: "24x Superior: rozdělení lůžek na samostatné postele připraveno před 12:00", en: "24x Superior: twin single beds arranged before 12:00 pm" }, highlight: true },
        { text: { cs: "4x De Luxe (opatské křídlo): uvítací dárková láhev klášterního speciálu & minerálka", en: "4x De Luxe (Abbey wing): welcome bottle of monastery special & mineral water" } },
        { text: { cs: "Pátek 10:30: hromadný check-out, úschova zavazadel v hudebním salónku", en: "Friday 10:30: group check-out, luggage stored in music lounge" } },
      ],
    },
    {
      deptCode: "CONF",
      deptName: { cs: "Sál České nebe (124 m²)", en: "České nebe Hall (124 m²)" },
      items: [
        { text: { cs: "Uspořádání U-shape pro 65 osob, plátno, 4K projektor, HDMI & bezdrátová prezentace", en: "U-shape setup for 65 pax, screen, 4K projector, wireless clicker" }, highlight: true },
        { text: { cs: "2x bezdrátový klopový mikrofon, audio přenos do přísálí vyzkoušen", en: "2x wireless lapel mic, sound system verified" } },
      ],
    },
    {
      deptCode: "LÁZNĚ",
      deptName: { cs: "Klášterní pivní lázně", en: "Monastery Beer Baths" },
      items: [
        { text: { cs: "Čt 18:00 – 21:00: privátní blok pro 4 skupiny (horké pivní kádě, neomezené pivo na čepu)", en: "Thu 18:00 – 21:00: private block for 4 groups (oak beer tubs, self-service tap)" }, highlight: true },
        { text: { cs: "Froté osušky, bylinné čaje a odpočinková zóna s relaxační hudbou připraveny", en: "Towels, herbal tea and relaxation loungers staged" } },
      ],
    },
  ],
  chaos: {
    triggerLabel: { cs: "Simulovat změnu 3 h před akcí (+8 lidí ze zahraničí & 2x celiakie)", en: "Simulate change 3h prior (+8 pax & 2x celiac)" },
    resetLabel: { cs: "Vrátit na původní stav smlouvy", en: "Reset to original contract" },
    crisisTitle: { cs: "Krizový telefonát od organizátorky (3 hodiny před příjezdem do Želiva):", en: "Emergency call from organizer (3 hours prior to arrival in Želiv):" },
    crisisDesc: {
      cs: "„Na poslední chvíli dorazí dalších 8 účastníků včetně zahraničních hostů. Potřebujeme doalokovat 4 pokoje v opatském křídle a 2 lidé mají přísnou bezlepkovou dietu (celiakii) u kančího guláše!“",
      en: "\"8 extra attendees arriving last minute including foreign executives. We need 4 extra rooms in Abbey wing and 2 people have severe celiac gluten-free diet for the wild boar goulash!\"",
    },
    pmsAction: { cs: "Previo PMS: ověřena kapacita · okamžitě zarezervovány pokoje #310 až #313 v opatském křídle", en: "Previo PMS: verified capacity · rooms #310–313 in Abbey wing booked instantly" },
    kitchenAction: { cs: "Klášterní kuchyň: navýšeno na 73 porcí guláše · 2 porce připraveny se speciální bezlepkovou jíškou", en: "Kitchen: scaled to 73 goulash portions · 2 portions switched to certified gluten-free base" },
    billingAction: { cs: "Pohoda ERP: rozpočet navýšen na 223 300 Kč (+24 800 Kč) · vystaven zálohový dodatek", en: "Pohoda ERP: budget recalculated to 223,300 CZK (+24,800 CZK) · addendum invoice drafted" },
    guestSmsAction: { cs: "SMS koordinátorce: „Vše v Želivě zajištěno. Pokoje 310–313 jsou připraveny, šéfkuchař o celiakii ví, v pivovaru je pro ně připraveno místo. Těšíme se na vás.“", en: "SMS to organizer: \"All set in Želiv. Rooms 310–313 ready, chef briefed on celiac meals, extra brewery seats reserved.\"" },
    paxAfter: "73 osob (28 Superior + 4 De Luxe)",
    budgetAfter: "223 300 Kč bez DPH (+24 800 Kč)",
  },
};

const ROTATE_MS = 9000;
const DRAFT_DELAY_MS = 700;

export default function GuestInboxDemo({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const rootRef = useRef<HTMLDivElement>(null);

  // Demo client preset mode ("default" | "zeliv" | "custom")
  const [activePreset, setActivePreset] = useState<"default" | "zeliv" | "custom">("default");
  const [customConfig, setCustomConfig] = useState<any>(null);

  // Top level operational module tabs
  const [activeModule, setActiveModule] = useState<"inbox" | "kitchen" | "ops" | "events">("inbox");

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

  // Tab 4 (B2B Event Planning & Chaos Simulator) state
  const [eventIdx, setEventIdx] = useState(0);
  const [eventApproved, setEventApproved] = useState<Record<string, boolean>>({});
  const [eventChaosActive, setEventChaosActive] = useState<Record<string, boolean>>({});

  // Load custom preset from URL search query (?client=zeliv) or localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const client = params.get("client") || params.get("preset");
      if (client === "zeliv") {
        setActivePreset("zeliv");
        return;
      }
      try {
        const raw = localStorage.getItem("aerisq_resort_custom_config");
        if (raw) {
          const cfg = JSON.parse(raw);
          if (cfg && (cfg.clientName || cfg.eventName)) {
            setCustomConfig(cfg);
            if (client === "custom" || cfg.autoApply) {
              setActivePreset("custom");
            }
          }
        }
      } catch (e) {
        // ignore storage error
      }
    }
  }, []);

  const customMessage: Message | null =
    activePreset === "custom" && customConfig?.guestMsg
      ? {
          key: "custom-inbox",
          guest: customConfig.guestName || (isEn ? "Guest Inquiry" : "Poptávka hosta"),
          channel: "E-mail",
          language: "CZ",
          received: { cs: "dnes 11:30", en: "today 11:30 am" },
          original: customConfig.guestMsg,
          gloss: {
            cs: "Dotaz hosta zadaný na míru v administraci AerisQ.",
            en: "Custom client inquiry configured in AerisQ admin.",
          },
          facts: [
            { label: { cs: "Klient", en: "Client" }, value: { cs: customConfig.clientName || "Resort", en: customConfig.clientName || "Resort" } },
            { label: { cs: "Kapacita", en: "Capacity" }, value: { cs: customConfig.capacity || "Ověřeno v PMS", en: customConfig.capacity || "PMS verified" } },
          ],
          draft: customConfig.guestReply || "Dobrý den, děkujeme za zprávu. Vše pro vás máme připraveno. Těšíme se na vaši návštěvu!",
        }
      : null;

  // Compute active datasets based on preset
  const messagesList: Message[] =
    activePreset === "zeliv"
      ? [ZELIV_MESSAGE, ...MESSAGES]
      : customMessage
      ? [customMessage, ...MESSAGES]
      : MESSAGES;

  const deliveryList = activePreset === "zeliv" ? [ZELIV_DELIVERY_NOTE, ...DELIVERY_NOTES] : DELIVERY_NOTES;
  const opsList = activePreset === "zeliv" ? [ZELIV_OPERATIONS_DAY, ...OPERATIONS_FORECAST] : OPERATIONS_FORECAST;

  const customEventProject: EventProject | null =
    activePreset === "custom" && customConfig
      ? {
          key: "custom-event",
          badge: {
            cs: `${customConfig.eventPax || "60"} osob · ${customConfig.clientName || "Klient"}`,
            en: `${customConfig.eventPax || "60"} pax · ${customConfig.clientName || "Client"}`,
          },
          client: customConfig.eventName || "Konference na míru",
          contactPerson: customConfig.contactPerson || "Event koordinátor",
          eventType: {
            cs: customConfig.eventType || "Výjezdní zasedání s ubytováním a cateringem",
            en: customConfig.eventType || "Offsite conference with catering",
          },
          dateRange: {
            cs: customConfig.eventDate || "Květen 2026",
            en: customConfig.eventDate || "May 2026",
          },
          pax: `${customConfig.eventPax || "60"} osob`,
          roomsCount: customConfig.eventRooms || "25 pokojů",
          budgetTotal: `${customConfig.eventBudget || "180 000"} Kč bez DPH`,
          depositStatus: { cs: "Záloha 50 % uhrazena", en: "50% advance matched" },
          summary: {
            cs: `Konfigurace na míru: ${customConfig.clientName || "Resort"}. Sjednoceno z hovorů i mailů.`,
            en: `Custom setup: ${customConfig.clientName || "Resort"}. Unified communications.`,
          },
          aiChangeAlert: customConfig.crisisDesc
            ? { cs: customConfig.crisisDesc, en: customConfig.crisisDesc }
            : undefined,
          timeline: [
            {
              channel: "call",
              channelTag: "TEL",
              channelLabel: { cs: "Telefonát · Požadavky na sál", en: "Call · Hall Setup" },
              timestamp: { cs: "Dnes 10:00", en: "Today 10:00 am" },
              sender: customConfig.contactPerson || "Koordinátorka akce",
              excerpt: {
                cs: customConfig.callExcerpt || "„Dobrý den, potřebujeme zajistit sál a večerní raut.“",
                en: "Need hall and evening banquet setup.",
              },
              extractedTags: [{ cs: "Kapacita potvrzena", en: "Capacity confirmed" }],
            },
          ],
          tasks: [
            {
              deptCode: "F&B",
              deptName: { cs: "Gastro & Kuchyň", en: "Kitchen & F&B" },
              items: [{ text: { cs: customConfig.cateringNote || "Raut a oběd pro účastníky akce", en: "Banquet catering" }, highlight: true }],
            },
            {
              deptCode: "ROOMS",
              deptName: { cs: "Pokoje & Ubytování", en: "Rooms & Lodging" },
              items: [{ text: { cs: `${customConfig.eventRooms || "25"} pokojů připraveno na check-in`, en: "Rooms ready" }, highlight: true }],
            },
          ],
          chaos: {
            triggerLabel: { cs: "Simulovat změnu 3 h před akcí (+8 lidí & speciální dieta)", en: "Simulate change 3h prior" },
            resetLabel: { cs: "Vrátit původní stav", en: "Reset" },
            crisisTitle: { cs: "Krizový telefonát před akcí:", en: "Emergency call:" },
            crisisDesc: { cs: customConfig.crisisDesc || "Dorazí více účastníků na poslední chvíli.", en: "More attendees arriving." },
            pmsAction: { cs: "PMS: doalokovány další pokoje", en: "PMS: extra rooms booked" },
            kitchenAction: { cs: "Kuchyň: navýšeny porce a upravena receptura", en: "Kitchen: portions increased" },
            billingAction: { cs: "Pohoda ERP: kalkulace přepočtena a vystaven dodatek", en: "ERP: addendum drafted" },
            guestSmsAction: { cs: "SMS koordinátorce: „Vše zajištěno, těšíme se na vás.“", en: "SMS: All set." },
            paxAfter: `${(parseInt(customConfig.eventPax || "60", 10) || 60) + 8} osob`,
            budgetAfter: `${(parseInt(customConfig.eventBudget?.replace(/\D/g, "") || "180000", 10) || 180000) + 24000} Kč bez DPH`,
          },
        }
      : null;

  const eventsList =
    activePreset === "zeliv"
      ? [ZELIV_EVENT_PROJECT, ...EVENT_PROJECTS]
      : customEventProject
      ? [customEventProject, ...EVENT_PROJECTS]
      : EVENT_PROJECTS;

  const message = messagesList[index] || messagesList[0];
  const activeDelivery = deliveryList[deliveryIdx] || deliveryList[0];
  const activeOps = opsList[opsIdx] || opsList[0];
  const activeEvent = eventsList[eventIdx] || eventsList[0];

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
  const isEventApproved = Boolean(eventApproved[activeEvent.key]);
  const isEventChaos = Boolean(eventChaosActive[activeEvent.key]);

  return (
    <div className="sd sm gi" ref={rootRef} style={{ width: "100%" }}>
      <div className="sd-window" style={{ background: "#0b0f0d", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16 }}>
        {/* Top Window Bar with Operational Domain Tabs & Preset Switcher */}
        <div className="sd-bar" style={{ display: "flex", flexDirection: "column", gap: 12, padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
          {/* Top Tier: Title & Client Preset Selector */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
              <span className="sd-bar-title" style={{ fontFamily: "'Geist', sans-serif", fontSize: 13.5, fontWeight: 700, color: "#fafafa" }}>
                {isEn ? "Resort Operations Suite · AerisQ" : "Operační systém resortu · AerisQ"}
              </span>
            </div>

            {/* Client Preset Switcher */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.06em", marginRight: 2 }}>
                {isEn ? "Data Profile:" : "Profil dat:"}
              </span>
              <button
                type="button"
                onClick={() => { setActivePreset("default"); setIndex(0); setDeliveryIdx(0); setOpsIdx(0); setEventIdx(0); }}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  padding: "5px 10px",
                  borderRadius: 6,
                  border: "1px solid",
                  borderColor: activePreset === "default" ? "rgba(52,211,153,0.5)" : "rgba(255,255,255,0.1)",
                  background: activePreset === "default" ? "rgba(52,211,153,0.14)" : "rgba(255,255,255,0.02)",
                  color: activePreset === "default" ? "#34d399" : "#a1a1aa",
                  cursor: "pointer",
                  fontWeight: activePreset === "default" ? 700 : 500,
                  transition: "all .15s ease",
                }}
              >
                {isEn ? "Standard Model" : "Výchozí model"}
              </button>
              <button
                type="button"
                onClick={() => { setActivePreset("zeliv"); setIndex(0); setDeliveryIdx(0); setOpsIdx(0); setEventIdx(0); }}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 11,
                  padding: "5px 10px",
                  borderRadius: 6,
                  border: "1px solid",
                  borderColor: activePreset === "zeliv" ? "rgba(52,211,153,0.6)" : "rgba(255,255,255,0.1)",
                  background: activePreset === "zeliv" ? "rgba(52,211,153,0.18)" : "rgba(255,255,255,0.02)",
                  color: activePreset === "zeliv" ? "#34d399" : "#a1a1aa",
                  cursor: "pointer",
                  fontWeight: activePreset === "zeliv" ? 700 : 500,
                  transition: "all .15s ease",
                }}
              >
                🏨 {isEn ? "Monastery Želiv (Brewery, Hall)" : "Klášter Želiv (Pivovar & Sál)"}
              </button>
              {customConfig && (
                <button
                  type="button"
                  onClick={() => { setActivePreset("custom"); setIndex(0); setDeliveryIdx(0); setOpsIdx(0); setEventIdx(0); }}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: 11,
                    padding: "5px 10px",
                    borderRadius: 6,
                    border: "1px solid",
                    borderColor: activePreset === "custom" ? "rgba(52,211,153,0.6)" : "rgba(255,255,255,0.1)",
                    background: activePreset === "custom" ? "rgba(52,211,153,0.18)" : "rgba(255,255,255,0.02)",
                    color: activePreset === "custom" ? "#34d399" : "#a1a1aa",
                    cursor: "pointer",
                    fontWeight: activePreset === "custom" ? 700 : 500,
                    transition: "all .15s ease",
                  }}
                >
                  ⚙️ {customConfig.clientName || (isEn ? "Custom (Admin)" : "Vlastní (Admin)")}
                </button>
              )}
            </div>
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
            <button
              type="button"
              onClick={() => { setTouched(true); setActiveModule("events"); }}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 11.5,
                padding: "7px 13px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: activeModule === "events" ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.08)",
                background: activeModule === "events" ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.02)",
                color: activeModule === "events" ? "#34d399" : "#a1a1aa",
                cursor: "pointer",
                fontWeight: 600,
                whiteSpace: "nowrap",
                flexShrink: 0,
                minHeight: 34,
                transition: "all .15s ease",
              }}
            >
              {isEn ? "4. B2B Event Hub (Calls, Meet, Emails)" : "4. Plánování akcí & Event Hub (Hovory, Meet, E-maily)"}
            </button>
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

        {/* TAB 4: B2B EVENT PLANNING & MULTICHANNEL HUB */}
        {activeModule === "events" && (
          <div className="sm-body">
            {/* Event Project Selector */}
            <div className="sm-list hide-scrollbar" role="tablist" aria-label={isEn ? "Event projects" : "Akce a projekty"}>
              {EVENT_PROJECTS.map((ev, i) => (
                <button
                  key={ev.key}
                  type="button"
                  role="tab"
                  aria-selected={i === eventIdx}
                  className={i === eventIdx ? "sm-item is-active" : "sm-item"}
                  onClick={() => setEventIdx(i)}
                >
                  <span
                    className="gi-lang"
                    aria-hidden="true"
                    style={{
                      background: i === 0 ? "rgba(52,211,153,0.15)" : i === 1 ? "rgba(244,114,182,0.15)" : "rgba(96,165,250,0.15)",
                      color: i === 0 ? "#34d399" : i === 1 ? "#f472b6" : "#60a5fa",
                      fontSize: 10,
                      fontWeight: 800,
                    }}
                  >
                    {ev.key === "skoda-workshop" ? "B2B" : ev.key === "wedding-novak" ? "SVATBA" : "TECH"}
                  </span>
                  <span className="sm-item-text">
                    <b>{ev.client.split("·")[0].trim()}</b>
                    <small>{text(ev.badge)}</small>
                  </span>
                </button>
              ))}
            </div>

            {/* Central Event Orchestration Workspace */}
            <div className="gi-view" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Event Header Card */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 10, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    {text(activeEvent.badge)} · {text(activeEvent.dateRange)}
                  </div>
                  <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 700, color: "#fafafa" }}>
                    {activeEvent.client}
                  </div>
                  <div style={{ fontSize: 12, color: "#a1a1aa", marginTop: 2 }}>
                    {isEn ? "Lead contact: " : "Objednatel / kontakt: "}<span style={{ color: "#e4e4e7" }}>{activeEvent.contactPerson}</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)", padding: "4px 8px", borderRadius: 4 }}>
                    {text(activeEvent.depositStatus)}
                  </span>
                </div>
              </div>

              {/* Live Metric Strip (Dynamic with Chaos Sim) */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8 }}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Guests / Covers" : "Počet hostů"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 700, color: isEventChaos && activeEvent.chaos ? "#fbbf24" : "#fafafa", marginTop: 2 }}>
                    {isEventChaos && activeEvent.chaos ? activeEvent.chaos.paxAfter : activeEvent.pax}
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Room allotment" : "Kapacita pokojů"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 700, color: isEventChaos && activeEvent.chaos ? "#fbbf24" : "#fafafa", marginTop: 2 }}>
                    {isEventChaos && activeEvent.chaos ? "20 pokojů (+2)" : activeEvent.roomsCount}
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "Calculated budget" : "Rozpočet akce"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 13.5, fontWeight: 700, color: isEventChaos && activeEvent.chaos ? "#34d399" : "#fafafa", marginTop: 2 }}>
                    {isEventChaos && activeEvent.chaos ? activeEvent.chaos.budgetAfter : activeEvent.budgetTotal}
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10.5, color: "#a1a1aa", textTransform: "uppercase" }}>{isEn ? "BEO Status" : "Stav schválení"}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, fontWeight: 700, color: isEventApproved ? "#34d399" : "#f59e0b", marginTop: 3 }}>
                    {isEventApproved ? (isEn ? "APPROVED" : "SCHVÁLENO") : (isEn ? "DRAFT PENDING" : "K AUTORIZACI")}
                  </div>
                </div>
              </div>

              {/* Interactive Last-Minute Crisis Simulator */}
              {activeEvent.chaos && (
                <div
                  style={{
                    background: isEventChaos ? "rgba(245,158,11,0.08)" : "rgba(255,255,255,0.02)",
                    border: isEventChaos ? "1px solid rgba(245,158,11,0.4)" : "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: 14,
                    transition: "all .2s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          fontFamily: "'Geist Mono', monospace",
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: "2px 7px",
                          borderRadius: 4,
                          background: isEventChaos ? "rgba(245,158,11,0.25)" : "rgba(255,255,255,0.06)",
                          color: isEventChaos ? "#fbbf24" : "#a1a1aa",
                          border: isEventChaos ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(255,255,255,0.1)",
                        }}
                      >
                        [TEST KRIZOVÉ ZMĚNY · 3 HODINY PŘED AKCÍ]
                      </span>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: "#fafafa" }}>
                        {text(activeEvent.chaos.crisisTitle)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEventChaosActive((c) => ({ ...c, [activeEvent.key]: !c[activeEvent.key] }))}
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "6px 14px",
                        borderRadius: 6,
                        cursor: "pointer",
                        border: isEventChaos ? "1px solid rgba(245,158,11,0.4)" : "1px solid rgba(52,211,153,0.4)",
                        background: isEventChaos ? "rgba(245,158,11,0.18)" : "rgba(52,211,153,0.12)",
                        color: isEventChaos ? "#fbbf24" : "#34d399",
                        transition: "all .15s ease",
                      }}
                    >
                      {isEventChaos ? text(activeEvent.chaos.resetLabel) : text(activeEvent.chaos.triggerLabel)}
                    </button>
                  </div>

                  <p style={{ fontSize: 12, color: "#a1a1aa", margin: "8px 0 0 0", lineHeight: 1.45 }}>
                    {text(activeEvent.chaos.crisisDesc)}
                  </p>

                  {/* Operational cascade breakdown when crisis is triggered */}
                  {isEventChaos && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px dashed rgba(245,158,11,0.3)", display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#fbbf24", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 2 }}>
                        {isEn ? "Automatic real-time sync across departments (3 seconds):" : "Automatická synchronizace hotelových středisek v reálném čase (3 sekundy):"}
                      </div>
                      <div style={{ fontSize: 11.5, color: "#e4e4e7", display: "flex", alignItems: "flex-start", gap: 8, background: "rgba(0,0,0,0.25)", padding: "6px 10px", borderRadius: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", color: "#34d399", fontWeight: 700, flexShrink: 0 }}>[PMS PREVIO]</span>
                        <span>{text(activeEvent.chaos.pmsAction)}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: "#e4e4e7", display: "flex", alignItems: "flex-start", gap: 8, background: "rgba(0,0,0,0.25)", padding: "6px 10px", borderRadius: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", color: "#fbbf24", fontWeight: 700, flexShrink: 0 }}>[KUCHYŇ F&B]</span>
                        <span>{text(activeEvent.chaos.kitchenAction)}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: "#e4e4e7", display: "flex", alignItems: "flex-start", gap: 8, background: "rgba(0,0,0,0.25)", padding: "6px 10px", borderRadius: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", color: "#60a5fa", fontWeight: 700, flexShrink: 0 }}>[POHODA ERP]</span>
                        <span>{text(activeEvent.chaos.billingAction)}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: "#e4e4e7", display: "flex", alignItems: "flex-start", gap: 8, background: "rgba(0,0,0,0.25)", padding: "6px 10px", borderRadius: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", color: "#a78bfa", fontWeight: 700, flexShrink: 0 }}>[SMS KLIENT]</span>
                        <span>{text(activeEvent.chaos.guestSmsAction)}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Alert pill if present and not simulating chaos */}
              {!isEventChaos && activeEvent.aiChangeAlert && (
                <div style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#34d399", fontWeight: 700 }}>[AUTODETEKCE ZMĚN]</span>
                  <span style={{ fontSize: 12, color: "#d1fae5" }}>{text(activeEvent.aiChangeAlert)}</span>
                </div>
              )}

              {/* Section 1: Multichannel Chrono-Stream (Calls, Meet, Emails) */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    {isEn ? "1. Multichannel Communication Stream (Calls, Meet, Emails)" : "1. Sjednocená komunikace z hovorů, Meetu a e-mailů"}
                  </div>
                  <span style={{ fontSize: 11, color: "#8e8e98" }}>
                    {isEn ? "Audio transcriptions & rooming lists" : "Přepisy audia & rooming listy"}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {activeEvent.timeline.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: "rgba(0,0,0,0.3)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 8,
                        padding: "10px 12px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span
                            style={{
                              fontFamily: "'Geist Mono', monospace",
                              fontSize: 10,
                              fontWeight: 800,
                              padding: "2px 6px",
                              borderRadius: 4,
                              background:
                                item.channelTag === "TEL" ? "rgba(52,211,153,0.15)"
                                : item.channelTag === "MEET" ? "rgba(96,165,250,0.15)"
                                : item.channelTag === "BANK" ? "rgba(245,158,11,0.15)"
                                : "rgba(255,255,255,0.08)",
                              color:
                                item.channelTag === "TEL" ? "#34d399"
                                : item.channelTag === "MEET" ? "#60a5fa"
                                : item.channelTag === "BANK" ? "#fbbf24"
                                : "#e4e4e7",
                            }}
                          >
                            [{item.channelTag}]
                          </span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#fafafa" }}>
                            {text(item.channelLabel)}
                          </span>
                          <span style={{ fontSize: 11, color: "#a1a1aa" }}>
                            ({item.sender})
                          </span>
                        </div>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#8e8e98" }}>
                          {text(item.timestamp)}
                        </span>
                      </div>

                      <p style={{ fontSize: 12, color: "#d4d4d8", margin: 0, fontStyle: "italic", lineHeight: 1.4 }}>
                        {text(item.excerpt)}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
                        {item.extractedTags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            style={{
                              fontFamily: "'Geist Mono', monospace",
                              fontSize: 10.5,
                              color: "#34d399",
                              background: "rgba(52,211,153,0.08)",
                              border: "1px solid rgba(52,211,153,0.2)",
                              padding: "1px 6px",
                              borderRadius: 4,
                            }}
                          >
                            ✓ {text(tag)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Department BEO Breakdown (F&B, Rooms, Conference, Billing) */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: ".06em" }}>
                    {isEn ? "2. Department Action Sheet (BEO / Function Sheet)" : "2. Rozpis pro střediska (BEO příkaz pro směny)"}
                  </div>
                  <span style={{ fontSize: 11, color: "#8e8e98" }}>
                    {isEn ? "Synced to POS & Housekeeping" : "Synchronizováno s POS a pokoji"}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }}>
                  {activeEvent.tasks.map((task, tIdx) => (
                    <div
                      key={tIdx}
                      style={{
                        background: "rgba(0,0,0,0.25)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 8,
                        padding: "10px 12px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: 6 }}>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, fontWeight: 700, color: "#34d399", background: "rgba(52,211,153,0.12)", padding: "2px 5px", borderRadius: 3 }}>
                          [{task.deptCode}]
                        </span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#fafafa" }}>
                          {text(task.deptName)}
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {task.items.map((it, itIdx) => (
                          <div
                            key={itIdx}
                            style={{
                              fontSize: 11.5,
                              lineHeight: 1.4,
                              color: it.alert ? "#fca5a5" : it.highlight ? "#34d399" : "#d4d4d8",
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 6,
                            }}
                          >
                            <span style={{ color: it.alert ? "#ef4444" : "#34d399", flexShrink: 0 }}>•</span>
                            <span>{text(it.text)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button: BEO Sign-off */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
                {isEventApproved ? (
                  <span style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 700, color: "#34d399" }}>
                    {isEn ? "BEO Sheet signed off · Operating instructions pushed to all departments" : "BEO příkaz autorizován · Pokyny odeslány do kuchyně, na pokoje, sál i recepci"}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEventApproved((a) => ({ ...a, [activeEvent.key]: true }))}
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
                    {isEn ? "Sign off BEO & distribute to departments" : "Autorizovat BEO příkaz a rozeslat střediskům"}
                  </button>
                )}
                <span style={{ fontSize: 11.5, color: "#a1a1aa" }}>
                  {isEn ? "Event manager approval publishes function sheet to POS & displays" : "Autorizace manažerem propíše instrukce do POS terminálů a kuchyňského KDS"}
                </span>
              </div>
            </div>

            {/* Sidebar Meta */}
            <dl className="sm-info">
              <div className="sm-info-head">
                <dt className="sr-only">{isEn ? "Event" : "Akce"}</dt>
                <dd>
                  <b>{activeEvent.client.split("·")[0]}</b>
                  <small>{text(activeEvent.eventType)}</small>
                </dd>
              </div>
              <div>
                <dt>{isEn ? "Multichannel ingestion" : "Sloučení komunikačních kanálů"}</dt>
                <dd style={{ fontSize: 11.5, color: "#e4e4e7", lineHeight: 1.5 }}>
                  {text(activeEvent.summary)}
                </dd>
              </div>
              <div>
                <dt>{isEn ? "Zero communication chaos" : "Řešení rozporů a chaosu"}</dt>
                <dd className="gi-fact">
                  {isEn ? "Rooming list & phone calls cross-checked in seconds, zero missed dietary requirements." : "Rooming list z Excelu, hovory i maily se okamžitě porovnávají — nula zapomenutých diet či pokojů."}
                </dd>
              </div>
              <div>
                <dt>{isEn ? "PMS & ERP integration" : "Integrace systémů"}</dt>
                <dd style={{ color: "#34d399", fontWeight: 600, fontSize: 11.5 }}>
                  Previo / Mews PMS · Pohoda ERP · Dotykačka / Vectron POS · KDS
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
