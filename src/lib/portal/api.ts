// Browser-side Supabase access for the new client portal (/portal).
// Same rules as the admin: the anon key is public, Postgres RLS decides what a client can read, and
// every write goes through the site's own ownership-checked /api endpoints. The session key is the
// one the old portal.html used, so a client logged in there stays logged in here.

import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/admin/api";

export { SUPABASE_URL };

const CLIENT_KEY = "aerisq_portal_session";
const STAFF_KEY = "aerisq_admin_session";

export interface PortalSession {
  access_token: string;
  refresh_token?: string;
  expires_at: number;
  email: string;
}

/**
 * "client" = a logged-in client. "staff" = someone from the team opening /portal?client_id=… from
 * the admin: it reads with their admin login and never writes anything in the client's name.
 */
export type Mode = "client" | "staff";
let mode: Mode = "client";
export const setMode = (m: Mode) => {
  mode = m;
};
const key = () => (mode === "staff" ? STAFF_KEY : CLIENT_KEY);

export function loadSession(m: Mode = mode): PortalSession | null {
  try {
    const raw = localStorage.getItem(m === "staff" ? STAFF_KEY : CLIENT_KEY);
    const s = raw ? (JSON.parse(raw) as PortalSession & { mfaPending?: boolean }) : null;
    // A staff login that still waits for its 2-step code is not a login yet.
    if (!s || (m === "staff" && s.mfaPending)) return null;
    return s;
  } catch {
    return null;
  }
}

function saveSession(s: PortalSession | null) {
  if (s) localStorage.setItem(key(), JSON.stringify(s));
  else localStorage.removeItem(key());
}

const toSession = (data: { access_token: string; refresh_token?: string; expires_in?: number }, email: string): PortalSession => ({
  access_token: data.access_token,
  refresh_token: data.refresh_token,
  expires_at: Date.now() + (data.expires_in || 3600) * 1000,
  email,
});

export async function loginWithPassword(email: string, password: string): Promise<PortalSession> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error("Nesprávný e-mail nebo heslo.");
  const s = toSession(data, data.user?.email || email);
  saveSession(s);
  return s;
}

/** Asks for a one-click login e-mail. The answer never says whether the e-mail belongs to a client. */
export async function requestLink(email: string, hp: string) {
  await fetch("/api/portal-request-link", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, portalHp: hp }),
  }).catch(() => {});
}

/** The e-mail link lands on /portal#access_token=…; turns that into a stored session. */
export async function sessionFromHash(hash: string): Promise<PortalSession | null> {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const token = p.get("access_token");
  if (!token) return null;
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
  });
  const user = await res.json().catch(() => null);
  if (!res.ok || !user?.id) throw new Error("Odkaz je neplatný nebo vypršel. Vyžádejte si prosím nový.");
  const s = toSession(
    { access_token: token, refresh_token: p.get("refresh_token") || undefined, expires_in: Number(p.get("expires_in")) || 3600 },
    user.email || "",
  );
  saveSession(s);
  return s;
}

export function logout() {
  if (mode === "client") saveSession(null);
}

let refreshing: Promise<PortalSession | null> | null = null;

async function fresh(): Promise<PortalSession | null> {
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
      const next = { ...s, ...toSession({ ...data, refresh_token: data.refresh_token || s.refresh_token }, s.email) };
      saveSession(next);
      return next;
    })().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
}

export class AuthError extends Error {}

async function token() {
  const s = await fresh();
  if (!s) throw new AuthError("Nejste přihlášeni.");
  return s.access_token;
}

/** Reads rows the logged-in user may see; anything unreadable comes back as an empty list. */
export async function rows<T>(table: string, query = ""): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*${query}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${await token()}` },
  });
  if (res.status === 401) throw new AuthError("Přihlášení vypršelo.");
  if (!res.ok) return [];
  return res.json();
}

/** Calls one of the site's /api endpoints with the user's token. */
export async function api<T = Record<string, unknown>>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) throw new AuthError("Přihlášení vypršelo.");
  if (!res.ok) throw new Error("Nepodařilo se to uložit. Zkuste to prosím znovu.");
  return data as T;
}

/** Changes the user's own password (Supabase Auth, with their own token). */
export async function changePassword(password: string) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: "PUT",
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${await token()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    const d = await res.json().catch(() => ({}));
    throw new Error(d.msg || d.message || "Změna hesla se nezdařila.");
  }
}
