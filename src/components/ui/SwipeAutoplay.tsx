"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Same list as the swipeable rows in globals.css, which only exist at this width.
const ROW_SELECTOR = ".m-swipe, .compare-grid, .pg-pillars, .pg-process, .pg-deliv-grid, .pg-related";
const MOBILE_QUERY = "(max-width: 640px)";
const STEP_MS = 3800;
const RESUME_AFTER_TOUCH_MS = 8000;

/** On phones, rows of cards advance on their own while visible and pause when touched. */
export default function SwipeAutoplay() {
  const pathname = usePathname();

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    if (!mobile.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = Array.from(document.querySelectorAll<HTMLElement>(ROW_SELECTOR));
    const visible = new Set<HTMLElement>();
    const pausedUntil = new WeakMap<HTMLElement, number>();
    const cleanups: Array<() => void> = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const row = entry.target as HTMLElement;
          if (entry.isIntersecting) visible.add(row);
          else visible.delete(row);
        });
      },
      { threshold: 0.35 }
    );

    rows.forEach((row) => {
      observer.observe(row);
      const pause = () => pausedUntil.set(row, Date.now() + RESUME_AFTER_TOUCH_MS);
      row.addEventListener("pointerdown", pause, { passive: true });
      row.addEventListener("touchstart", pause, { passive: true });
      row.addEventListener("wheel", pause, { passive: true });
      row.addEventListener("focusin", pause);
      cleanups.push(() => {
        row.removeEventListener("pointerdown", pause);
        row.removeEventListener("touchstart", pause);
        row.removeEventListener("wheel", pause);
        row.removeEventListener("focusin", pause);
      });
    });

    const advance = () => {
      if (document.hidden || !mobile.matches) return;
      visible.forEach((row) => {
        if ((pausedUntil.get(row) ?? 0) > Date.now()) return;
        const maxScroll = row.scrollWidth - row.clientWidth;
        if (maxScroll <= 4) return;
        const rowLeft = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft);
        // Sorted because the comparison table moves its highlighted row to the front with CSS order.
        const lefts = Array.from(row.children)
          .filter((card) => (card as HTMLElement).offsetWidth > 0)
          .map((card) => card.getBoundingClientRect().left - rowLeft + row.scrollLeft)
          .sort((a, b) => a - b);
        const next = lefts.find((left) => left > row.scrollLeft + 8);
        const atEnd = row.scrollLeft >= maxScroll - 4 || next === undefined;
        row.scrollTo({ left: atEnd ? 0 : Math.min(next, maxScroll), behavior: "smooth" });
      });
    };

    const timer = window.setInterval(advance, STEP_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
