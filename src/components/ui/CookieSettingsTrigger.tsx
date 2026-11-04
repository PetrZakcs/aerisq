"use client";

import { openCookieSettings } from "@/lib/cookies";
import { type CSSProperties, type ReactNode } from "react";

interface CookieSettingsTriggerProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export default function CookieSettingsTrigger({
  className,
  style,
  children,
}: CookieSettingsTriggerProps) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={className}
      style={{
        background: "transparent",
        border: "none",
        padding: 0,
        margin: 0,
        cursor: "pointer",
        font: "inherit",
        color: "inherit",
        display: "inline-flex",
        alignItems: "center",
        textAlign: "left",
        ...style,
      }}
    >
      {children || "Nastavení cookies"}
    </button>
  );
}

