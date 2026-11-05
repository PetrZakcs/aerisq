import type { getDictionary, Lang } from "@/lib/i18n";

type Chip = { label: string; labelEn?: string } & ({ img: string } | { svg: React.ReactNode });

const tier1: Chip[] = [
  {
    label: "Podnikové ERP (REST & SQL)",
    labelEn: "Enterprise ERP (REST & SQL)",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth={2}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    label: "Výrobní kusovníky (BOM)",
    labelEn: "Manufacturing BOM & Routing",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2}>
        <polygon points="12 2 22 12 12 22 2 12" />
      </svg>
    ),
  },
  {
    label: "Skladový systém (WMS)",
    labelEn: "Warehouse WMS & Inventory",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth={2}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    label: "Účetní & fakturační API",
    labelEn: "Accounting & Invoicing APIs",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth={2}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="18" x2="16" y2="18" />
        <line x1="12" y1="6" x2="12" y2="14" />
        <line x1="8" y1="10" x2="16" y2="10" />
      </svg>
    ),
  },
  {
    label: "Rezervační hotelové PMS",
    labelEn: "Hospitality & Hotel PMS",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" strokeWidth={2}>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "Restaurace & Gastro POS",
    labelEn: "Restaurant & Gastro POS",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2}>
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
      </svg>
    ),
  },
  {
    label: "E-Commerce platformy & API",
    labelEn: "E-Commerce Platforms & APIs",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth={2}>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    label: "Katastr nemovitostí ČR (ČÚZK)",
    labelEn: "Czech Land Registry (ČÚZK)",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth={2}>
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
        <line x1="8" y1="2" x2="8" y2="18" />
        <line x1="16" y1="6" x2="16" y2="22" />
      </svg>
    ),
  },
  {
    label: "Balíková API & Dopravci",
    labelEn: "Carrier APIs & Shipping",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth={2}>
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Firemní CRM & Pipeline",
    labelEn: "Enterprise CRM & Pipeline",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth={2}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  { img: "https://cdn.simpleicons.org/microsoft", label: "Microsoft 365 / Entra" },
  { img: "https://cdn.simpleicons.org/google", label: "Google Workspace" },
];

const tier2: Chip[] = [
  { img: "https://cdn.simpleicons.org/anthropic", label: "Anthropic Claude" },
  { img: "https://cdn.simpleicons.org/openai", label: "OpenAI & Azure AI" },
  { img: "https://cdn.simpleicons.org/python", label: "Python" },
  { img: "https://cdn.simpleicons.org/n8n", label: "n8n Orchestration" },
  { img: "https://cdn.simpleicons.org/langchain", label: "LangChain & RAG" },
  { img: "https://cdn.simpleicons.org/fastapi", label: "FastAPI" },
  { img: "https://cdn.simpleicons.org/postgresql", label: "PostgreSQL / pgvector" },
  { img: "https://cdn.simpleicons.org/supabase", label: "Supabase" },
  { img: "https://cdn.simpleicons.org/docker", label: "Docker & On-Prem" },
  { img: "https://cdn.simpleicons.org/vercel", label: "Vercel Edge" },
  { img: "https://cdn.simpleicons.org/typescript", label: "TypeScript / Next.js" },
  { img: "https://cdn.simpleicons.org/redis", label: "Redis Queue" },
  { img: "https://cdn.simpleicons.org/cloudflare", label: "Cloudflare" },
];

function ChipEl({ chip, isEn }: { chip: Chip; isEn: boolean }) {
  const label = isEn && chip.labelEn ? chip.labelEn : chip.label;
  return (
    <span className="tech-chip" role="listitem">
      {"img" in chip ? <img src={chip.img} alt={label} loading="lazy" width={18} height={18} /> : chip.svg}
      <span>{label}</span>
    </span>
  );
}

function Row({ chips, reverse, isEn }: { chips: Chip[]; reverse?: boolean; isEn: boolean }) {
  const doubled = [...chips, ...chips];
  return (
    <div className="tech-marquee-row">
      <div className={reverse ? "tech-marquee-track tech-marquee-track--reverse" : "tech-marquee-track"}>
        {doubled.map((chip, i) => (
          <ChipEl key={`${chip.label}-${i}`} chip={chip} isEn={isEn} />
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee({ t, lang }: { t: ReturnType<typeof getDictionary>; lang: Lang }) {
  const isEn = lang === "en";
  return (
    <section
      id="stack"
      data-parity="stack"
      style={{ maxWidth: 1280, margin: "0 auto", padding: "clamp(28px,4vw,44px) clamp(20px,4vw,48px)", borderTop: "1px solid rgba(255,255,255,.08)" }}
    >
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11.5, color: "#34d399", letterSpacing: ".08em", marginBottom: 10, textTransform: "uppercase" }}>
        {t.stackEyebrow}
      </div>
      <h2 style={{ fontFamily: "'Geist', -apple-system, sans-serif", fontSize: "clamp(22px,2.6vw,30px)", fontWeight: 800, letterSpacing: "-.03em", margin: "0 0 10px", lineHeight: 1.25 }}>
        {t.stackTitle}
      </h2>
      <p style={{ color: "#a1a1aa", fontFamily: "'Geist', sans-serif", fontSize: 14, lineHeight: 1.55, margin: "0 0 24px", maxWidth: 760 }}>{t.stackSub}</p>

      <div className="tech-marquee" role="list" aria-label="Ecosystem & Systems AerisQ integrates with">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 6 }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 600 }}>
            01 · {t.stackErpLabel}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>{isEn ? "Direct API & DB connectors, no migration" : "Přímé API & DB konektory bez migrace"}</span>
        </div>
        <Row isEn={isEn} chips={tier1} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "14px 0 6px" }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#34d399", letterSpacing: ".06em", textTransform: "uppercase", fontWeight: 600 }}>
            02 · {t.stackAiLabel}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10.5, color: "#71717a" }}>{isEn ? "LLM layers, orchestration & secured database" : "LLM vrstvy, orchestrace & zabezpečená databáze"}</span>
        </div>
        <Row isEn={isEn} chips={tier2} reverse />
      </div>
    </section>
  );
}
