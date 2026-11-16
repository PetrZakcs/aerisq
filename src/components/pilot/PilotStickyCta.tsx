"use client";

import { useEffect, useState } from "react";

interface PilotStickyCtaProps {
  isEn: boolean;
}

/**
 * Bottom bar on the pilot landing page that keeps the consultation CTA in reach once the
 * hero CTA has scrolled away, and hides again when the booking form itself is on screen.
 */
export default function PilotStickyCta({ isEn }: PilotStickyCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const audit = document.getElementById("audit");
    let pastHero = false;
    let formOnScreen = false;
    const update = () => setVisible(pastHero && !formOnScreen);

    const onScroll = () => {
      pastHero = window.scrollY > 560;
      update();
    };
    const observer = audit
      ? new IntersectionObserver(([entry]) => {
          formOnScreen = entry.isIntersecting;
          update();
        })
      : null;
    if (audit && observer) observer.observe(audit);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className={`pl-sticky${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <a href="#audit" className="pl-sticky-btn" tabIndex={visible ? 0 : -1}>
        <span>{isEn ? "Book 20 minutes" : "Domluvit 20 minut"}</span>
        <span aria-hidden="true">→</span>
        <span className="pl-sticker" aria-hidden="true">{isEn ? "20 MIN" : "20 MIN"}</span>
      </a>
    </div>
  );
}
