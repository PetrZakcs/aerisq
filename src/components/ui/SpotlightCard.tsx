import React, { type ReactNode } from "react";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Kept for API compatibility; the card no longer reacts to the cursor. */
  spotlightColor?: string;
  borderColor?: string;
  className?: string;
  contentStyle?: React.CSSProperties;
}

/** Static content card. No hover lift or cursor glow: motion is reserved for clickable elements. */
export function SpotlightCard({
  children,
  spotlightColor: _spotlightColor,
  borderColor: _borderColor,
  className = "",
  contentStyle,
  style,
  ...props
}: SpotlightCardProps) {
  return (
    <div
      className={`spotlight-card ${className}`}
      style={{
        position: "relative",
        boxSizing: "border-box",
        maxWidth: "100%",
        borderRadius: 18,
        border: "1px solid rgba(12, 12, 13, 0.08)",
        background: "#ffffff",
        overflow: "hidden",
        boxShadow: "0 1px 2px rgba(12, 12, 13, 0.04)",
        ...style,
      }}
      {...props}
    >
      <div style={{ position: "relative", zIndex: 2, height: "100%", ...contentStyle }}>
        {children}
      </div>
    </div>
  );
}
