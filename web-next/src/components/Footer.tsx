"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getDictionary, resolveLang } from "@/lib/i18n";

const accent = "#34d399";
const monoLink: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 12,
  color: "#71717a",
  textDecoration: "none",
  cursor: "pointer",
};

export default function Footer() {
  const searchParams = useSearchParams();
  const lang = resolveLang(searchParams.get("lang") ?? undefined);
  const t = getDictionary(lang);

  return (
    <footer
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "32px clamp(20px,4vw,48px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 16,
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#71717a" }}>AerisQ © 2026</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#52525b" }}>{t.footerEuBadge}</span>
        <a href="mailto:petr@aerisq.cz" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#52525b", textDecoration: "none" }}>
          petr@aerisq.cz
        </a>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
        <Link
          href="/#audit"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            fontWeight: 700,
            color: accent,
            textDecoration: "none",
            cursor: "pointer",
            border: `1px solid ${accent}`,
            padding: "4px 10px",
            borderRadius: 4,
          }}
        >
          {t.navAudit}
        </Link>
        <Link href="/" style={monoLink}>
          {t.footerHome}
        </Link>
        <a href="https://www.instagram.com/aerisq.tech/" target="_blank" rel="noopener" style={{ color: "#71717a", textDecoration: "none", display: "flex" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        <a href="https://www.linkedin.com/company/aerisqtech/" target="_blank" rel="noopener" style={{ color: "#71717a", textDecoration: "none", display: "flex" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        <Link href="/privacy" style={monoLink}>
          {t.footerPrivacy}
        </Link>
        <Link href="/terms" style={monoLink}>
          {t.footerTerms}
        </Link>
        <a
          href="/clients"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: "#71717a",
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,.1)",
            padding: "4px 8px",
            borderRadius: 4,
          }}
        >
          {t.clientPortal}
        </a>
      </div>

      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#52525b", letterSpacing: ".03em" }}>
        {t.footerTagline}
      </span>
    </footer>
  );
}
