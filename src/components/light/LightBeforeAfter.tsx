"use client";

import { useEffect, useRef, useState } from "react";

type Row = { area: string; before: string; after: string };

/** Full-width dark band: a Today / With AerisQ switch that flips every row. Flips on its own the first time it scrolls into view. */
export function LightBeforeAfter({
  en,
  title,
  sub,
  rows,
}: {
  en: boolean;
  title: string;
  sub?: string;
  rows: Row[];
}) {
  const tx = (cs: string, e: string) => (en ? e : cs);
  const [after, setAfter] = useState(false);
  const touched = useRef(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let t: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !touched.current) {
          t = window.setTimeout(() => {
            if (!touched.current) setAfter(true);
          }, 1400);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (t) window.clearTimeout(t);
    };
  }, []);

  const pick = (v: boolean) => {
    touched.current = true;
    setAfter(v);
  };

  return (
    <section ref={ref} className={`lx-flip${after ? " is-after" : ""}`} aria-labelledby="lx-flip-title">
      <div className="lx-wrap lx-flip-grid">
        <div className="lx-flip-head">
          <span className="lx-eyebrow">{tx("Co se změní", "What changes")}</span>
          <h2 id="lx-flip-title" className="lx-h2">{title}</h2>
          <div className="lx-flip-switch" role="group" aria-label={tx("Porovnání", "Compare")}>
            <button type="button" aria-pressed={!after} onClick={() => pick(false)}>
              {tx("Dnes", "Today")}
            </button>
            <button type="button" aria-pressed={after} onClick={() => pick(true)}>
              {tx("S AerisQ", "With AerisQ")}
            </button>
            <i aria-hidden="true" />
          </div>
          {sub && <p className="lx-flip-sub">{sub}</p>}
        </div>
        <ol className="lx-flip-rows">
          {rows.map((r, i) => (
            <li key={r.area} style={{ ["--d" as string]: `${i * 70}ms` }}>
              <strong>{r.area}</strong>
              <span className="lx-flip-txt">
                <span className="is-before" aria-hidden={after}>{r.before}</span>
                <span className="is-after" aria-hidden={!after}>{r.after}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
