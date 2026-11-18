"use client";

import { useEffect, useRef, useState } from "react";

interface PilotVideoProps {
  src?: string;
  poster?: string;
  isEn?: boolean;
}

const accent = "#34d399";

/**
 * High-conversion cinematic video component inspired by Chief of Speed (David Semerád).
 * - Autoplays on page load (starts muted per browser autoplay standards)
 * - Prominent "🔊 Zapnout zvuk" (Unmute) pill so visitors immediately engage with sound
 * - Full 16:9 cinematic frame with emerald edge glow and dark glassmorphism
 * - Floating Corner Mini-Player (Picture-in-Picture) when scrolling down the page
 * - Standby state while shooting/rendering the final video file
 */
export default function PilotVideo({
  src = "/assets/pilot/pilot-video.mp4",
  poster = "/assets/pilot/pilot-video-poster.jpg",
  isEn = false,
}: PilotVideoProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [pip, setPip] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  // IntersectionObserver for Corner Mini-Player (PiP)
  useEffect(() => {
    const slot = slotRef.current;
    const video = videoRef.current;
    if (!slot || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPip(!entry.isIntersecting && !video.paused);
      },
      { threshold: 0.2 }
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  // Attempt automatic muted playback on load (Chief of Speed / modern landing page standard)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    video.muted = true;
    setIsMuted(true);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser prevented autoplay before user gesture
          setIsPlaying(false);
        });
    }
  }, [hasError]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    setUserInteracted(true);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    setUserInteracted(true);
    if (video.muted) {
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
      if (video.paused) {
        video.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  const floating = pip && !dismissed && isPlaying;

  return (
    <div ref={slotRef} className="pl-video-slot" style={{ width: "100%", maxWidth: 720, margin: "0 auto", position: "relative" }}>
      <div
        className={`pl-video-frame${floating ? " is-pip" : ""}`}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          borderRadius: 16,
          overflow: "hidden",
          background: "linear-gradient(180deg, rgba(20,24,22,0.95) 0%, rgba(8,10,9,0.98) 100%)",
          border: `1px solid ${accent}44`,
          boxShadow: floating
            ? "0 25px 50px -12px rgba(0,0,0,0.85), 0 0 30px rgba(52,211,153,0.25)"
            : "0 20px 48px -12px rgba(0,0,0,0.85), 0 0 35px -10px rgba(52,211,153,0.18)",
          cursor: hasError ? "default" : "pointer",
          transition: "all .3s ease",
        }}
        onClick={hasError ? undefined : togglePlay}
      >
        {/* Subtle Ambient Top Mesh */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 20%, rgba(52,211,153,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* 1. ACTUAL VIDEO ELEMENT */}
        {!hasError ? (
          <video
            ref={videoRef}
            className="pl-video"
            src={src}
            poster={poster}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              // Video file not yet uploaded / rendered on disk -> show standby teaser state
              setHasError(true);
            }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          /* 2. STANDBY TEASER STATE (Chief of Speed style while recording) */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "clamp(14px, 2.5vw, 24px)",
              background: "linear-gradient(180deg, rgba(16,22,18,0.94) 0%, rgba(9,11,10,0.98) 100%)",
              zIndex: 2,
            }}
          >
            {/* Top Bar Badges */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(52,211,153,0.12)",
                  border: `1px solid ${accent}44`,
                  padding: "3px 9px",
                  borderRadius: 6,
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: accent,
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 10px ${accent}` }} />
                {isEn ? "2-MIN VIDEO · HOW PILOT WORKS" : "2 MINUTY · PRŮVODCE 14DENNÍM PILOTEM"}
              </div>

              <span
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: 10.5,
                  color: "#eab308",
                  background: "rgba(234,179,8,0.1)",
                  border: "1px solid rgba(234,179,8,0.25)",
                  padding: "3px 9px",
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#eab308", animation: "pulse 2s infinite" }} />
                {isEn ? "RECORDING IN PROGRESS · RELEASING TODAY" : "PRÁVĚ NATÁČÍME · BUDE ZDE BĚHEM DNEŠKA"}
              </span>
            </div>

            {/* Middle Play Anchor */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div
                style={{
                  width: "clamp(50px, 6vw, 62px)",
                  height: "clamp(50px, 6vw, 62px)",
                  borderRadius: "50%",
                  background: "rgba(52,211,153,0.15)",
                  border: `2px solid ${accent}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0 0 28px ${accent}44`,
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={accent} stroke={accent} strokeWidth="1" style={{ marginLeft: 3 }}>
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: "clamp(15px, 1.8vw, 19px)", fontWeight: 800, color: "#fafafa", marginBottom: 3 }}>
                  {isEn ? "Petr Žák: What happens during the 14-day pilot" : "Petr Žák: Co přesně vznikne během 14denního pilotu"}
                </div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 12, color: "#a1a1aa", maxWidth: 520, margin: "0 auto" }}>
                  {isEn
                    ? "From needs discovery to working automation on your live data with a 100% credit guarantee."
                    : "Od úvodního zmapování potřeb až po funkční automatizaci na vašich datech se 100% zápočtem 25 000 Kč."}
                </div>
              </div>
            </div>

            {/* Bottom Meta */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 8 }}>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#8e8e98" }}>
                {isEn ? "Duration: ~2:15 min · Full 1080p HD" : "Délka: ~2:15 min · Full 1080p HD"}
              </span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: accent }}>
                {isEn ? "No sales pressure · Direct engineering preview" : "Žádný nátlak · Přímý inženýrský náhled"}
              </span>
            </div>
          </div>
        )}

        {/* 3. FLOATING UNMUTE / MUTE PILL (When video is playing) */}
        {!hasError && isPlaying && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? (isEn ? "Unmute audio" : "Zapnout zvuk") : (isEn ? "Mute audio" : "Ztlumit zvuk")}
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: isMuted ? "rgba(52,211,153,0.92)" : "rgba(0,0,0,0.75)",
              color: isMuted ? "#050706" : "#fafafa",
              border: isMuted ? "1px solid #34d399" : "1px solid rgba(255,255,255,0.2)",
              padding: "8px 14px",
              borderRadius: 30,
              fontFamily: "'Geist Mono', monospace",
              fontSize: 11.5,
              fontWeight: 800,
              letterSpacing: ".04em",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
              transition: "all .18s ease",
            }}
          >
            {isMuted ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
                <span>{isEn ? "CLICK FOR SOUND 🔊" : "ZAPNOUT ZVUK 🔊"}</span>
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
                <span>{isEn ? "MUTE" : "ZTLUMIT"}</span>
              </>
            )}
          </button>
        )}

        {/* 4. CENTER PLAY OVERLAY WHEN PAUSED */}
        {!hasError && !isPlaying && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,0,0,0.45)",
              zIndex: 5,
              gap: 12,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "rgba(52,211,153,0.2)",
                border: `2px solid ${accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 30px ${accent}66`,
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill={accent} stroke={accent} strokeWidth="1" style={{ marginLeft: 3 }}>
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: 12,
                color: "#fafafa",
                background: "rgba(0,0,0,0.7)",
                border: "1px solid rgba(255,255,255,0.15)",
                padding: "4px 12px",
                borderRadius: 20,
              }}
            >
              {isEn ? "Play Video · 2:15 min" : "Přehrát video · 2:15 min"}
            </span>
          </div>
        )}

        {/* 5. PiP CLOSE BUTTON */}
        {floating && (
          <button
            type="button"
            className="pl-video-close"
            aria-label={isEn ? "Close mini player" : "Zavřít malé video"}
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
              videoRef.current?.pause();
            }}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(0,0,0,0.85)",
              color: "#fff",
              fontSize: 18,
              lineHeight: 1,
              cursor: "pointer",
              zIndex: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
