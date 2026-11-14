/** Small "coming soon" tag for links into a locked sector. */
export function LockedTag({ isEn, style }: { isEn: boolean; style?: React.CSSProperties }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontFamily: "'Geist Mono', monospace",
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: ".06em",
        textTransform: "uppercase",
        color: "#a1a1aa",
        border: "1px solid rgba(255,255,255,.14)",
        background: "rgba(255,255,255,.04)",
        borderRadius: 99,
        padding: "3px 8px",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
      {isEn ? "Coming soon" : "Připravujeme"}
    </span>
  );
}
