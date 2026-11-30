"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * "One day at the resort": vertical scroll drives the day sideways and a clock runs with it.
 * Desktop with motion allowed: sticky stage + translateX. Otherwise: a plain swipeable row.
 */

type Row = { k: string; v: string; warn?: boolean };
type Moment = { t: string; title: string; text: string; rows: Row[]; status: string };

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
        { k: tx("Sobota, pokoje", "Saturday, rooms"), v: tx("26 z 29", "26 of 29") },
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
        { k: tx("Pokoje zítra", "Rooms tomorrow"), v: tx("24 z 29", "24 of 29") },
        { k: tx("Wellness rezervace", "Wellness bookings"), v: tx("+6 dnes", "+6 today") },
        { k: tx("Otevřené úkoly", "Open tasks"), v: "3" },
      ],
      status: tx("Odesláno e-mailem", "Sent by email"),
    },
  ];
}

export function LightDayScroll({ en }: { en: boolean }) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  const items = moments(en);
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
  }, [live]);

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
            <span className="lx-eyebrow">{tx("Jeden den v resortu", "One day at the resort")}</span>
            <h2 id="lx-day-title" className="lx-h2">
              {tx("Co asistent připraví, než si o to někdo řekne", "What the assistant prepares before anyone asks")}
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
              <li key={m.t} className={`lx-day-card${live && i === active ? " is-active" : ""}`}>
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
              <Link href={en ? "/case-studies/resort?lang=en" : "/case-studies/resort"} className="lx-btn lx-btn-light">
                {tx("Celé řešení pro resort", "The full resort solution")}
              </Link>
            </li>
          </ol>
        </div>
        <p className="lx-wrap lx-note">
          {tx(
            "Ukázkový den. Čísla jsou ilustrační, funkce odpovídají systému, který běží v resortu s 29 pokoji.",
            "A sample day. Figures are illustrative; the features match the system running at a 29-room resort.",
          )}
        </p>
      </div>
    </section>
  );
}
