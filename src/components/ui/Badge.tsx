import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "emerald" | "zinc" | "live";
  className?: string;
  style?: React.CSSProperties;
}

export function Badge({ children, variant = "emerald", className = "", style }: BadgeProps) {
  const isLive = variant === "live";
  const isEmerald = variant === "emerald";

  const colorStyles: React.CSSProperties = isLive
    ? {
        color: "#047857",
        background: "rgba(4, 120, 87, 0.08)",
        border: "1px solid rgba(4, 120, 87, 0.25)",
      }
    : isEmerald
    ? {
        color: "#047857",
        background: "rgba(4, 120, 87, 0.06)",
        border: "1px solid rgba(4, 120, 87, 0.2)",
      }
    : {
        color: "#4b4b55",
        background: "rgba(12, 12, 13, 0.04)",
        border: "1px solid rgba(12, 12, 13, 0.1)",
      };

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[10.5px] tracking-wider uppercase px-2.5 py-1 rounded-full ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'Geist Mono', 'JetBrains Mono', monospace",
        fontSize: "11px",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        padding: "3px 10px",
        borderRadius: "20px",
        fontWeight: 600,
        ...colorStyles,
        ...style,
      }}
    >
      {isLive && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#047857",
            display: "inline-block",
            boxShadow: "0 0 8px #047857",
            animation: "pulseDot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }}
        />
      )}
      {children}
    </span>
  );
}

