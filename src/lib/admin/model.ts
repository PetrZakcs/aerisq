// Data shapes and shared rules for the new admin.

export type Role = "super_admin" | "admin" | "editor" | "sales" | "developer" | "product_manager" | "viewer";

export interface TeamMember {
  id: string;
  full_name: string;
  email: string;
  role: Role;
  phone?: string | null;
  notes?: string | null;
  monthly_salary?: number | null;
  created_at?: string;
}

/** The only CEO (super_admin) account. The database enforces the same rule (SETUP.md 10. 12. 2026 (3)). */
const OWNER_EMAILS = ["petr@aerisq.cz"];

export function resolveRole(email: string, team: TeamMember[]): { role: Role; me: TeamMember | null } {
  const e = email.toLowerCase().trim();
  const me = team.find((t) => (t.email || "").toLowerCase().trim() === e) || null;
  if (OWNER_EMAILS.includes(e)) return { role: "super_admin", me };
  const role = (me?.role as Role) || "viewer";
  return { role: role === "super_admin" ? "admin" : role, me };
}

export const ROLE_LABEL: Record<Role, string> = {
  super_admin: "CEO",
  admin: "Admin",
  editor: "Editor",
  sales: "Obchod",
  developer: "Inženýr",
  product_manager: "Produkt",
  viewer: "Jen čtení",
};

export const isManager = (r: Role) => r === "super_admin" || r === "admin" || r === "editor";
export const isEngineer = (r: Role) => r === "developer" || r === "product_manager";

// ── Leads ──────────────────────────────────────────────────────────────────

/** Sales pipeline. Older statuses from the first admin are mapped onto it for display. */
export const PIPELINE = [
  { key: "new", label: "Nová" },
  { key: "contacted", label: "Kontaktováno" },
  { key: "call_booked", label: "Hovor domluven" },
  { key: "sketch_sent", label: "Náčrt poslán" },
  { key: "pilot", label: "Pilot" },
  { key: "won", label: "Vyhráno" },
  { key: "lost", label: "Ztraceno" },
] as const;
export type Stage = (typeof PIPELINE)[number]["key"];

const LEGACY_STATUS: Record<string, Stage> = {
  qualified: "call_booked",
  resolved: "won",
  not_interested: "lost",
};

export function stageOf(status: string | null | undefined): Stage {
  if (!status) return "new";
  if (PIPELINE.some((p) => p.key === status)) return status as Stage;
  return LEGACY_STATUS[status] || "new";
}

export const stageLabel = (s: Stage) => PIPELINE.find((p) => p.key === s)?.label || s;

export const LOST_REASONS = ["Cena", "Teď nemají čas", "Nehodí se jim to", "Vybrali jiného dodavatele", "Neozvali se", "Jiný důvod"];

export interface Lead {
  id: string;
  table: "audit_requests" | "demo_leads";
  created_at: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  stage: Stage;
  rawStatus: string;
  notes: string;
  assigned_to: string | null;
  sector: string;
  /** Where the lead came from, e.g. "Reklama: meta / paid / pilot-prosinec" or "Web". */
  source: string;
  utmSource: string;
  campaign: string;
  ad: string;
  variant: string;
  page: string;
  booked: boolean;
  message: string;
}

const SECTOR_LABELS: Record<string, string> = {
  hospitality_case_study: "Hotel a resort",
  developer_case_study: "Developer",
  surface_dispatch_case_study: "Renovace povrchů",
  ecommerce_case_study: "E-shop",
  manufacturing_case_study: "Výroba",
  enterprise_audit: "Firemní software",
  general: "Obecná",
};

/** Reads "Key: value" parts out of the pipe-separated details text the web forms send. */
function detailPart(details: string, key: string) {
  const m = details.split(" | ").find((p) => p.startsWith(`${key}: `));
  return m ? m.slice(key.length + 2).trim() : "";
}

type Row = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

export function leadFromDemo(r: Row): Lead {
  const details = str(r.details);
  const utm = [str(r.utm_source), str(r.utm_medium), str(r.utm_campaign)].filter(Boolean).join(" / ");
  return {
    id: str(r.id),
    table: "demo_leads",
    created_at: str(r.created_at),
    name: str(r.name),
    email: str(r.email),
    phone: str(r.phone),
    company: r.company && r.company !== r.name ? str(r.company) : "",
    stage: stageOf(str(r.status)),
    rawStatus: str(r.status),
    notes: str(r.notes),
    assigned_to: (r.assigned_to as string) || null,
    sector: SECTOR_LABELS[str(r.sector)] || str(r.sector) || "Web",
    source: utm ? `Reklama: ${utm}` : "Web",
    utmSource: str(r.utm_source),
    campaign: str(r.utm_campaign),
    ad: detailPart(details, "Reklama"),
    variant: detailPart(details, "Varianta webu"),
    page: detailPart(details, "Vstup") || detailPart(details, "Formulář"),
    booked: !!r.calendly_booked,
    message: [details, str(r.roi_context)].filter(Boolean).join("\n"),
  };
}

export function leadFromAudit(r: Row): Lead {
  return {
    id: str(r.id),
    table: "audit_requests",
    created_at: str(r.created_at),
    name: str(r.name),
    email: str(r.email),
    phone: str(r.phone),
    company: str(r.company),
    stage: stageOf(str(r.status)),
    rawStatus: str(r.status),
    notes: str(r.notes),
    assigned_to: (r.assigned_to as string) || null,
    sector: str(r.focus) || "Služba",
    source: "Web · formulář služby",
    utmSource: "",
    campaign: "",
    ad: "",
    variant: "",
    page: "",
    booked: false,
    message: str(r.problem),
  };
}

export const hoursSince = (iso: string) => (Date.now() - new Date(iso).getTime()) / 3600000;

/** A lead nobody has touched for a day needs attention. */
export const isOverdue = (l: Lead) => l.stage === "new" && hoursSince(l.created_at) > 24;

export function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString("cs-CZ", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function ago(iso: string) {
  const h = hoursSince(iso);
  if (h < 1) return `před ${Math.max(1, Math.round(h * 60))} min`;
  if (h < 24) return `před ${Math.round(h)} h`;
  const d = Math.round(h / 24);
  return d === 1 ? "včera" : `před ${d} dny`;
}
