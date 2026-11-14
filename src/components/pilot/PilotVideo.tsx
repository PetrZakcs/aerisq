"use client";

import { useEffect, useRef, useState } from "react";

interface PilotVideoProps {
  src: string;
  poster?: string;
  isEn: boolean;
}

/** Hero video that keeps playing in a corner mini-player once its slot scrolls out of view. */
export default function PilotVideo({ src, poster, isEn }: PilotVideoProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pip, setPip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const slot = slotRef.current;
    const video = videoRef.current;
    if (!slot || !video) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPip(!entry.isIntersecting && !video.paused);
    }, { threshold: 0.25 });
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  const floating = pip && !dismissed;

  return (
    <div ref={slotRef} className="pl-video-slot">
      <div className={`pl-video-frame${floating ? " is-pip" : ""}`}>
        <video ref={videoRef} className="pl-video" src={src} poster={poster} controls playsInline preload="metadata" />
        {floating && (
          <button
            type="button"
            className="pl-video-close"
            aria-label={isEn ? "Close mini player" : "Zavřít malé video"}
            onClick={() => {
              setDismissed(true);
              videoRef.current?.pause();
            }}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
