"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { heroLiveFor } from "./heroLiveData";

const RM = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReduced() {
  return window.matchMedia(RM).matches;
}

/**
 * Hero card that plays one request through the system:
 * incoming request → checks → prepared draft → a person approves.
 */
export function LightHeroLive({ en, specId }: { en: boolean; specId: string }) {
  const scenarios = heroLiveFor(specId);
  const [idx, setIdx] = useState(0);
  const [rawPhase, setPhase] = useState(0);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const sc = scenarios[idx % scenarios.length];
  const L = (v: { cs: string; en: string }) => (en ? v.en : v.cs);
  const lastCheckPhase = sc.checks.length;
  // phases: 0 input · 1..n checks · n+1 typing · n+2 draft · n+3 approved
  const typingPhase = lastCheckPhase + 1;
  const draftPhase = lastCheckPhase + 2;
  const donePhase = lastCheckPhase + 3;

  const phase = reduced ? donePhase : rawPhase;

  useEffect(() => {
    if (reduced) return;
    const delay = phase === 0 ? 1100 : phase <= lastCheckPhase ? 650 : phase === typingPhase ? 1200 : phase === draftPhase ? 1600 : 3200;
    const id = window.setTimeout(() => {
      if (phase >= donePhase) {
        setIdx((i) => i + 1);
        setPhase(0);
      } else setPhase((p) => p + 1);
    }, delay);
    return () => window.clearTimeout(id);
  }, [phase, idx, reduced, lastCheckPhase, typingPhase, draftPhase, donePhase]);

  return (
    <div className="lx-live" aria-live="off">
      <div className="lx-live-top">
        <span className="lx-live-dot" aria-hidden="true" />
        <span>{L(sc.source)}</span>
        <time>{sc.time}</time>
      </div>

      <div key={`in-${idx}`} className="lx-live-in">
        {sc.input[en ? "en" : "cs"]}
      </div>

      <ul className="lx-live-checks">
        {sc.checks.map((c, i) => (
          <li key={`${idx}-${i}`} className={phase > i ? "is-on" : undefined}>
            {L(c)}
          </li>
        ))}
      </ul>

      <div className={`lx-live-out${phase >= draftPhase ? " is-on" : ""}`}>
        <small>{en ? "Prepared by AerisQ" : "Připravil AerisQ"}</small>
        {phase === typingPhase ? (
          <span className="lx-live-typing" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <p>{phase >= draftPhase ? L(sc.output) : " "}</p>
        )}
      </div>

      <div className="lx-live-foot">
        <button type="button" tabIndex={-1} className={phase >= donePhase ? "is-done" : undefined}>
          {phase >= donePhase ? `✓ ${en ? "Approved" : "Schváleno"}` : L(sc.action)}
        </button>
        <span className={phase >= donePhase ? "is-on" : undefined}>{L(sc.done)}</span>
      </div>
      <p className="lx-live-note">{en ? "Illustrative data" : "Ukázková data"}</p>
    </div>
  );
}
