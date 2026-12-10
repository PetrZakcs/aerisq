// Browser-side Supabase access for the new admin (/admin).
// The anon key is public by design; Postgres RLS is the only authorization boundary, exactly as in
// the old public/admin.html. The session is stored under the same key, so one login works in both.

export const SUPABASE_URL = "https://kwgpwbpgpxztcndhvixe.supabase.co";
export const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3Z3B3YnBncHh6dGNuZGh2aXhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1Mzg3MjksImV4cCI6MjA4NjExNDcyOX0.9zYItaDCfpeKKDFaAZ_VAL4useWNWrsez2EKMwrEm9c";

const SESSION_KEY = "aerisq_admin_session";

export interface Session {
  access_token: string;
  refresh_token?: string;
  expires_at: number;
  email: string;
  /** Password was right but the 2-step code is still missing: the admin must not open yet. */
  mfaPending?: boolean;
}

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function saveSession(s: Session | null) {
  if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  else localStorage.removeItem(SESSION_KEY);
}

export async function login(email: string, password: string): Promise<Session> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.msg || "Nesprávný e-mail nebo heslo.");
  }
  const s: Session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + (data.expires_in || 3600) * 1000,
    email: data.user?.email || email,
  };
  saveSession(s);
  return s;
}

export function logout() {
  saveSession(null);
}

let refreshing: Promise<Session | null> | null = null;

/** Returns a session valid for at least another minute, refreshing it once if needed. */
async function freshSession(): Promise<Session | null> {
  const s = loadSession();
  if (!s) return null;
  if (Date.now() < (s.expires_at || 0) - 60000 || !s.refresh_token) return s;
  // Supabase rotates refresh tokens, so parallel refreshes must share one request.
  if (!refreshing) {
    refreshing = (async () => {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: s.refresh_token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access_token) return s;
      const next: Session = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || s.refresh_token,
        expires_at: Date.now() + (data.expires_in || 3600) * 1000,
        email: s.email,
      };
      saveSession(next);
      return next;
    })().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
}

export class AuthError extends Error {}

async function headers(extra?: Record<string, string>) {
  const s = await freshSession();
  if (!s) throw new AuthError("Nejste přihlášeni.");
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${s.access_token}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

/** Reads rows. A table the user may not read comes back as an error, not as an empty list. */
export async function select<T>(table: string, query = ""): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*${query}`, { headers: await headers() });
  if (res.status === 401) throw new AuthError("Přihlášení vypršelo.");
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
  return res.json();
}

/** Like select, but returns [] when the table is missing or not readable for this role. */
export async function selectSoft<T>(table: string, query = ""): Promise<T[]> {
  try {
    return await select<T>(table, query);
  } catch (e) {
    if (e instanceof AuthError) throw e;
    return [];
  }
}

/**
 * Updates rows and reports whether any row actually changed. RLS silently filters rows the user
 * may not touch, so "0 rows" is treated as a failure instead of a success.
 */
export async function update(table: string, id: string, patch: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: await headers({ Prefer: "return=representation" }),
    body: JSON.stringify(patch),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(friendlyError(text, res.status));
  const rows = text ? JSON.parse(text) : [];
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("Na tuhle změnu nemáte oprávnění.");
}

export async function insert(table: string, row: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: await headers({ Prefer: "return=minimal" }),
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(friendlyError(await res.text(), res.status));
}

export async function remove(table: string, id: string): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: await headers({ Prefer: "return=representation" }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(friendlyError(text, res.status));
  const rows = text ? JSON.parse(text) : [];
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("Na smazání nemáte oprávnění.");
}

function friendlyError(body: string, status: number) {
  try {
    const j = JSON.parse(body);
    if (j.code === "42703") return "V databázi chybí sloupec. Spusťte SQL ze SETUP.md (10. 12. 2026 (3)).";
    if (j.code === "42501") return "Na tuhle změnu nemáte oprávnění.";
    return j.message || `Chyba ${status}`;
  } catch {
    return `Chyba ${status}`;
  }
}

/** Inserts one row and returns it (needs `Prefer: return=representation`). */
export async function insertOne<T>(table: string, row: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: await headers({ Prefer: "return=representation" }),
    body: JSON.stringify(row),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(friendlyError(text, res.status));
  const rows = text ? JSON.parse(text) : [];
  if (!Array.isArray(rows) || !rows[0]) throw new Error("Záznam se neuložil (oprávnění).");
  return rows[0] as T;
}

/** Writes the single site_settings row ("main") that holds CEO tools and site toggles. */
export async function saveSettings(settings: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings`, {
    method: "POST",
    headers: await headers({ Prefer: "resolution=merge-duplicates,return=representation" }),
    body: JSON.stringify({ id: "main", settings }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(friendlyError(text, res.status));
  const rows = text ? JSON.parse(text) : [];
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("Nastavení může ukládat jen admin.");
}

/** Calls one of the site's own server endpoints (/api/...) with the staff token. */
export async function serverCall<T = Record<string, unknown>>(path: string, body?: unknown, method = body === undefined ? "GET" : "POST"): Promise<T> {
  const s = await freshSession();
  if (!s) throw new AuthError("Nejste přihlášeni.");
  const res = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${s.access_token}` },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) throw new AuthError("Přihlášení vypršelo.");
  if (!res.ok) throw new Error((data && (data.message || data.error)) || `Chyba ${res.status}`);
  return data as T;
}

/** Uploads a file into a Supabase Storage bucket (documents, team-photos). */
export async function uploadFile(bucket: string, path: string, file: File): Promise<void> {
  const s = await freshSession();
  if (!s) throw new AuthError("Nejste přihlášeni.");
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${s.access_token}`, "Content-Type": file.type || "application/octet-stream" },
    body: file,
  });
  if (!res.ok) throw new Error(`Nahrání selhalo (${res.status}): ${(await res.text()).slice(0, 200)}`);
}

/** Supabase Auth calls made with the user's own token (password change, 2FA). */
export async function authCall<T = Record<string, unknown>>(path: string, method: string, body?: unknown): Promise<T> {
  const s = await freshSession();
  if (!s) throw new AuthError("Nejste přihlášeni.");
  const res = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method,
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${s.access_token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.msg || data.message || data.error_description || `Chyba ${res.status}`);
  return data as T;
}

/** Records a sensitive action in audit_log via the server (never blocks the action itself). */
export function logAudit(action: string, tableName: string, recordId: string | null, detail?: unknown) {
  void serverCall("/api/portal-document-url?kind=audit-log", { action, tableName, recordId, detail }).catch(() => {});
}

/** Emails the client that something changed in their project (fire and forget). */
export function notifyClient(projectId: string, event: "message" | "invoice" | "document" | "milestone" | "weekly_update") {
  void serverCall("/api/portal-document-url?kind=notify-client", { projectId, event }).catch(() => {});
}

/** After a password login: the verified TOTP factor, if the user turned on two-step login. */
export async function pendingMfaFactor(): Promise<string | null> {
  try {
    const u = await authCall<{ factors?: { id: string; status: string; factor_type: string }[] }>("user", "GET");
    const id = u.factors?.find((f) => f.status === "verified" && f.factor_type === "totp")?.id || null;
    const s = loadSession();
    if (id && s) saveSession({ ...s, mfaPending: true });
    return id;
  } catch {
    return null;
  }
}

/** Second login step: verifies the 6-digit code and upgrades the stored session to aal2. */
export async function verifyMfa(factorId: string, code: string): Promise<Session> {
  const ch = await authCall<{ id: string }>(`factors/${factorId}/challenge`, "POST", {});
  const data = await authCall<{ access_token: string; refresh_token?: string; expires_in?: number }>(`factors/${factorId}/verify`, "POST", { challenge_id: ch.id, code });
  const prev = loadSession();
  const s: Session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || prev?.refresh_token,
    expires_at: Date.now() + (data.expires_in || 3600) * 1000,
    email: prev?.email || "",
  };
  saveSession(s);
  return s;
}

/** CEO numbers live in their own table readable only by CEO/admin (site_settings is public). */
export async function saveCeoTools(data: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/ceo_tools`, {
    method: "POST",
    headers: await headers({ Prefer: "resolution=merge-duplicates,return=representation" }),
    body: JSON.stringify({ id: "main", data, updated_at: new Date().toISOString() }),
  });
  const text = await res.text();
  if (res.status === 404 || text.includes("42P01") || text.includes("PGRST205")) throw new Error("Chybí tabulka ceo_tools. Spusťte SQL ze SETUP.md (10. 12. 2026 (3)).");
  if (!res.ok) throw new Error(friendlyError(text, res.status));
  const rows = text ? JSON.parse(text) : [];
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("Finanční nástroje může ukládat jen CEO nebo admin.");
}
