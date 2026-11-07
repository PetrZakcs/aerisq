"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Front-desk queue for the resort case study: guest messages in their languages, what the system
 * recognised and checked in the PMS, and the reply it drafted. Guests and bookings are fictional.
 * One message is a complaint, which the system hands to a manager instead of answering.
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
    channel: "Booking",
    language: "DE",
    received: { cs: "dnes 06:12", en: "today 6:12 am" },
    original: "Guten Tag, können wir am Freitag schon gegen 11 Uhr einchecken? Wir reisen mit unserem Hund.",
    gloss: {
      cs: "Můžeme se v pátek ubytovat už kolem 11:00? Přijedeme se psem.",
      en: "Can we check in on Friday around 11 am? We are travelling with our dog.",
    },
    facts: [
      { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-48211 · pokoj 214", en: "BK-48211 · room 214" } },
      { label: { cs: "Požadavek", en: "Request" }, value: { cs: "Dřívější příjezd v pátek 11:00", en: "Early check-in Friday 11 am" } },
      { label: { cs: "Ověřeno v PMS", en: "Checked in PMS" }, value: { cs: "Pokoj volný od 10:00", en: "Room free from 10 am" } },
      { label: { cs: "Ceník", en: "Price list" }, value: { cs: "Pes 300 Kč za noc", en: "Dog 300 CZK per night" } },
    ],
    draft:
      "Guten Tag Familie Becker,\n\nvielen Dank für Ihre Nachricht. Ein früher Check-in am Freitag um 11:00 Uhr ist möglich, Ihr Zimmer ist ab 10:00 Uhr bereit. Ihr Hund ist herzlich willkommen, der Aufpreis beträgt 300 CZK pro Nacht.\n\nWir freuen uns auf Sie!\nIhre Rezeption",
  },
  {
    key: "carter",
    guest: "James Carter",
    channel: "E-mail",
    language: "EN",
    received: { cs: "dnes 06:47", en: "today 6:47 am" },
    original: "Hi, is there a free slot in the spa on Saturday afternoon for two people?",
    gloss: {
      cs: "Je v sobotu odpoledne volný termín ve wellness pro dva?",
      en: "Is there a free spa slot on Saturday afternoon for two?",
    },
    facts: [
      { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-48302 · 2 osoby", en: "BK-48302 · 2 guests" } },
      { label: { cs: "Požadavek", en: "Request" }, value: { cs: "Wellness, sobota odpoledne", en: "Spa, Saturday afternoon" } },
      { label: { cs: "Ověřeno v rezervacích", en: "Checked in bookings" }, value: { cs: "Volno 15:00 a 16:30", en: "Free at 3 pm and 4:30 pm" } },
    ],
    draft:
      "Hello Mr Carter,\n\nthank you for your message. On Saturday afternoon we have two free spa slots for two people, at 3:00 pm and at 4:30 pm. Shall we book one of them for you?\n\nKind regards,\nFront desk",
  },
  {
    key: "nowak",
    guest: "Anna Nowak",
    channel: "WhatsApp",
    language: "PL",
    received: { cs: "dnes 07:05", en: "today 7:05 am" },
    original: "Dzień dobry, czy w restauracji macie dania bezglutenowe? Przyjeżdżamy w niedzielę.",
    gloss: {
      cs: "Máte v restauraci bezlepková jídla? Přijedeme v neděli.",
      en: "Does the restaurant have gluten-free dishes? We arrive on Sunday.",
    },
    facts: [
      { label: { cs: "Rezervace", en: "Booking" }, value: { cs: "BK-48355 · příjezd v neděli", en: "BK-48355 · arriving Sunday" } },
      { label: { cs: "Požadavek", en: "Request" }, value: { cs: "Bezlepková jídla", en: "Gluten-free dishes" } },
      { label: { cs: "Ověřeno v menu", en: "Checked in menu" }, value: { cs: "4 jídla označená bez lepku", en: "4 dishes marked gluten-free" } },
      { label: { cs: "Restaurace", en: "Restaurant" }, value: { cs: "Volný stůl v neděli 19:00", en: "Free table Sunday 7 pm" } },
    ],
    draft:
      "Dzień dobry Pani Anno,\n\ndziękujemy za wiadomość. Tak, w naszej restauracji są dania bezglutenowe, oznaczone w menu. Czy zarezerwować dla Państwa stolik w niedzielę na 19:00?\n\nPozdrawiamy serdecznie,\nRecepcja",
  },
  {
    key: "svoboda",
    guest: "Petr Svoboda",
    channel: "E-mail",
    language: "CZ",
    received: { cs: "dnes 07:31", en: "today 7:31 am" },
    original: "Dobrý den, při minulém pobytu nám celý týden nefungovala klimatizace. Chtěl bych za to slevu.",
    gloss: {
      cs: "Reklamace minulého pobytu, host žádá slevu.",
      en: "During our last stay the air conditioning did not work all week. I would like a discount for it.",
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

const ROTATE_MS = 9000;
const DRAFT_DELAY_MS = 900;

export default function GuestInboxDemo({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const [drafted, setDrafted] = useState<string>("");
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const message = MESSAGES[index];
  const text = (value: Text) => (isEn ? value.en : value.cs);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // The draft appears a moment after the message, the way it would arrive from the system
  useEffect(() => {
    if (!visible) return;
    const key = message.key;
    const timer = window.setTimeout(() => setDrafted(key), DRAFT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [message.key, visible]);

  useEffect(() => {
    if (touched || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % MESSAGES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [touched, visible]);

  // On phones the list is a horizontal row; keep the selected item in view without moving the page
  useEffect(() => {
    const list = rootRef.current?.querySelector<HTMLElement>(".sm-list");
    const active = list?.querySelector<HTMLElement>(".sm-item.is-active");
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: active.offsetLeft - list.offsetLeft - 12, behavior: "smooth" });
  }, [index]);

  const pick = (next: number) => {
    setTouched(true);
    setIndex(next);
  };

  const ready = drafted === message.key;
  const isSent = Boolean(sent[message.key]);

  return (
    <div className="sd sm gi" ref={rootRef}>
      <div className="sd-window">
        <div className="sd-bar">
          <span className="sd-bar-title">{isEn ? "Front desk · guest messages" : "Recepce · zprávy hostů"}</span>
          <span className="sm-sample">{isEn ? "Sample · fictional guests" : "Ukázka · fiktivní hosté"}</span>
        </div>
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
                    <span className="gi-sent">
                      ✓ {message.handoff
                        ? isEn ? "Sent and passed to the manager" : "Odesláno a předáno vedoucí"
                        : isEn ? "Approved and sent by the front desk" : "Schváleno a odesláno recepcí"}
                    </span>
                  ) : (
                    <button type="button" className="gi-approve" onClick={() => { setTouched(true); setSent((current) => ({ ...current, [message.key]: true })); }}>
                      {message.handoff
                        ? isEn ? "Send and pass to manager" : "Odeslat a předat vedoucí"
                        : isEn ? "Approve and send" : "Schválit a odeslat"}
                    </button>
                  )}
                  <span className="gi-hint">{isEn ? "Nothing leaves without a person" : "Bez člověka nic neodejde"}</span>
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
      </div>
    </div>
  );
}
