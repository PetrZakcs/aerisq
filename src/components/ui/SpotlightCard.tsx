"use client";

import React, { useRef, useState, useCallback, type ReactNode } from "react";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  spotlightColor?: string;
  borderColor?: string;
  className?: string;
  contentStyle?: React.CSSProperties;
}

export function SpotlightCard({
  children,
  spotlightColor = "rgba(52, 211, 153, 0.12)",
  borderColor = "rgba(52, 211, 153, 0.4)",
  className = "",
  contentStyle,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setCoords(null);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${className}`}
      style={{
        position: "relative",
        boxSizing: "border-box",
        maxWidth: "100%",
        borderRadius: 18,
        border: "1px solid rgba(255, 255, 255, 0.08)",
        background: "rgba(14, 14, 18, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 20px 50px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        overflow: "hidden",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease",
        ...style,
      }}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Layer */}
      {isHovered && coords && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 75%)`,
            border: `1px solid ${borderColor}`,
            opacity: 1,
            transition: "opacity 0.2s ease",
            zIndex: 1,
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 2, height: "100%", ...contentStyle }}>
        {children}
      </div>
    </div>
  );
}

