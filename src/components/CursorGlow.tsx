"use client";

import { useState, type ReactNode } from "react";

const accent = "#34d399";

// Reproduces legacy's mouse-following background glow: a subtle radial spotlight baked into
// the body-equivalent wrapper's background-image, plus a separate brighter fixed glow div
// (#aerisq-cursor-glow) that follows the cursor. Both default to (50, 50) — legacy's initial
// state before any mouse movement — so server-rendered output matches the legacy default
// render exactly.
export default function CursorGlow({ children }: { children: ReactNode }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })} style={{ position: "relative" }}>
      <div
        aria-hidden
        className="cg-glow"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 550,
          height: 550,
          marginLeft: -275,
          marginTop: -275,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(52,211,153,0.18) 0%, rgba(52,211,153,0.06) 45%, transparent 70%)`,
          pointerEvents: "none",
          zIndex: 9998,
          transition: "transform 0.06s cubic-bezier(0.215, 0.61, 0.355, 1)",
          transform: `translate(${pos.x}px, ${pos.y}px)`,
        }}
      />
      <div
        className="cg-root"
        style={{
          background: "#0a0a0b",
          color: "#fafafa",
          minHeight: "100vh",
          fontFamily: "'Geist', system-ui, sans-serif",
          WebkitFontSmoothing: "antialiased",
          backgroundImage: `linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px),radial-gradient(700px circle at ${pos.x}px ${pos.y}px,${accent}18,transparent 70%)`,
          backgroundSize: "64px 64px,64px 64px,100% 100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}
