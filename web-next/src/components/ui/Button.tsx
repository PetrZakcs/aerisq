"use client";

import React, { forwardRef } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, disabled, children, style, className = "", ...props }, ref) => {
    const isPrimary = variant === "primary";
    const isSecondary = variant === "secondary";
    const isOutline = variant === "outline";
    const isGhost = variant === "ghost";

    const basePadding =
      size === "sm" ? "8px 14px" : size === "lg" ? "14px 28px" : "11px 20px";
    const fontSize = size === "sm" ? 12 : size === "lg" ? 14.5 : 13;

    const variantStyles: React.CSSProperties = isPrimary
      ? {
          background: "#34d399",
          color: "#04140d",
          border: "none",
          fontWeight: 700,
          boxShadow: "0 0 20px rgba(52,211,153,0.15)",
        }
      : isSecondary
      ? {
          background: "#111113",
          color: "#fafafa",
          border: "1px solid rgba(255,255,255,0.12)",
          fontWeight: 600,
        }
      : isOutline
      ? {
          background: "rgba(52,211,153,0.06)",
          color: "#34d399",
          border: "1px solid rgba(52,211,153,0.3)",
          fontWeight: 600,
        }
      : {
          background: "transparent",
          color: "#a1a1aa",
          border: "none",
          fontWeight: 500,
        };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`btn-interactive ${className}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          borderRadius: 6,
          padding: basePadding,
          fontSize,
          fontFamily: "'Geist', -apple-system, sans-serif",
          letterSpacing: "-0.01em",
          cursor: disabled || loading ? "not-allowed" : "pointer",
          opacity: disabled ? 0.45 : 1,
          transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          ...variantStyles,
          ...style,
        }}
        {...props}
      >
        {loading && (
          <span
            style={{
              width: 14,
              height: 14,
              border: "2px solid currentColor",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 0.6s linear infinite",
              display: "inline-block",
            }}
          />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

