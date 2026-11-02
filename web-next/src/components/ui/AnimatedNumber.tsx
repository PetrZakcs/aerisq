"use client";

import { useEffect, useState, useRef } from "react";

/**
 * Smooth easeOutCubic animated number hook for financial metrics and statistics.
 */
export function useAnimatedNumber(target: number, duration: number = 380): number {
  const [current, setCurrent] = useState(target);
  const prevTargetRef = useRef(target);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = current;
    const to = target;
    if (from === to) return;

    prevTargetRef.current = to;
    let startTime: number | null = null;

    const step = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(from + (to - from) * ease);

      setCurrent(nextVal);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCurrent(to);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return current;
}

export function AnimatedNumber({
  value,
  duration = 380,
  formatter,
}: {
  value: number;
  duration?: number;
  formatter?: (n: number) => string;
}) {
  const animated = useAnimatedNumber(value, duration);
  return <span>{formatter ? formatter(animated) : animated.toLocaleString()}</span>;
}

