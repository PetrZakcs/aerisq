// Server-side Supabase access using the service_role key.
// NEVER import this file's key into client code — it bypasses Row Level Security entirely.
// Requires env vars SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Vercel dashboard → env vars).
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://kwgpwbpgpxztcndhvixe.supabase.co';

function requireServiceKey() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set in the environment.');
  return key;
}

async function insertRow(table, payload) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase insert into ${table} failed: ${res.status} ${text}`);
  }
}

// PATCHes rows matching a PostgREST filter query string (e.g. `id=eq.123`).
async function updateRow(table, query, payload) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase update of ${table} failed: ${res.status} ${text}`);
  }
}

// DELETEs rows matching a PostgREST filter query string. Used sparingly (e.g. the daily-digest
// cron sweeping out expired rate_limit_hits rows) -- most tables in this app are never hard-deleted
// from server code, only via admin.html's own direct-to-Supabase calls with the caller's own token.
async function deleteRows(table, query) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    method: 'DELETE',
    headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: 'return=minimal' }
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase delete from ${table} failed: ${res.status} ${text}`);
  }
}

// Read-only select, used for things like reading back a public counter. Returns [] on any error
// (e.g. table doesn't exist yet) instead of throwing — callers treat a missing value as "0".
async function selectRows(table, query) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  });
  if (!res.ok) return [];
  return res.json().catch(() => []);
}

// Calls a Postgres function (e.g. an atomic counter increment) via PostgREST's /rpc/ endpoint.
async function rpc(fnName, args) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify(args || {})
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase rpc ${fnName} failed: ${res.status} ${text}`);
  }
  return res.json();
}

// Generates a short-lived signed URL for a private Storage object (e.g. a client-only document
// or invoice PDF). Returns null on any failure so callers can respond with a clean 404/403
// instead of leaking Supabase error details.
async function signStorageUrl(bucket, path, expiresIn = 300) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/sign/${bucket}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ expiresIn })
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  if (!data || !data.signedURL) return null;
  return `${SUPABASE_URL}/storage/v1${data.signedURL}`;
}

// Sends a magic-link ("passwordless") login email to an existing Supabase Auth user.
// create_user:false so this never silently creates a new auth account for an arbitrary email —
// client accounts are only ever created explicitly via adminCreateUser (see inviteClient flow).
async function sendMagicLink(email, redirectTo) {
  const key = requireServiceKey();
  // GoTrue (Supabase Auth) reads redirect_to from a header or from form/query data — NOT from the
  // JSON body (see internal/utilities/request.go's getRedirectTo: r.Header.Get("redirect_to"), then
  // r.ParseForm()/r.Form.Get("redirect_to"), which never parses an application/json body). Passing
  // it only as options.email_redirect_to in the JSON body (the old code here) is silently ignored,
  // so the confirmation email always falls back to the bare Site URL. Pass it as a query param too,
  // which ParseForm() does read regardless of content type.
  const url = `${SUPABASE_URL}/auth/v1/otp?redirect_to=${encodeURIComponent(redirectTo)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ email, create_user: false, options: { email_redirect_to: redirectTo } })
  });
  // Supabase returns 200 even for unknown emails when create_user:false — treat any non-2xx as a
  // real failure, but never surface *which* emails exist to the caller (see portal-request-link.js).
  return res.ok;
}

// Looks up a caller's role in team_members. Used by endpoints that must check *authorization*
// (is this specific staff role allowed to do this?), not just *authentication* (is this a valid
// logged-in Supabase user at all?) -- getUserFromToken alone answers the second question, which is
// NOT enough to gate privileged actions like creating a new staff account. Returns null for anyone
// without a team_members row (e.g. a client), which callers should treat as "not staff".
async function getStaffRole(userId) {
  if (!userId) return null;
  const rows = await selectRows('team_members', `id=eq.${encodeURIComponent(userId)}&select=role`);
  return rows[0]?.role || null;
}

// Verifies a user's Supabase access_token and returns the auth user, or null if invalid.
async function getUserFromToken(accessToken) {
  if (!accessToken) return null;
  const anonKey = process.env.SUPABASE_ANON_KEY || '';
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) return null;
  return res.json();
}

async function adminCreateUser({ email, password, emailConfirm = true }) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({ email, password, email_confirm: emailConfirm })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.msg || data?.message || `Supabase admin createUser failed: ${res.status}`;
    const err = new Error(message);
    // GoTrue reports this as either a 422/400 with code "email_exists", or an older message string —
    // flag it distinctly so callers (e.g. invite-client.js) can recover by looking the existing user
    // up instead of treating it as a hard failure. This happens whenever the email already has *any*
    // Supabase Auth account — most commonly a staff member's own email being reused as a test client.
    err.isDuplicateEmail = data?.code === 'email_exists' || /already.*(registered|exists)/i.test(message);
    throw err;
  }
  return data;
}

// Looks up an existing Supabase Auth user by exact email match. Used to recover when adminCreateUser
// fails because the email is already registered (see isDuplicateEmail above) — instead of failing the
// whole invite, we link the client to the auth account that already exists for that email.
async function getUserByEmail(email) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users?email=${encodeURIComponent(email)}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => ({}));
  const users = Array.isArray(data?.users) ? data.users : (Array.isArray(data) ? data : []);
  return users.find(u => (u.email || '').toLowerCase() === email.toLowerCase()) || null;
}

// Forcibly (re)sets an existing Supabase Auth user's password via the admin API — used to unblock
// a client whose magic-link email keeps failing (SMTP/rate-limit issues) by giving them a
// password-login fallback instead. Different from a user changing their own password (that goes
// straight to /auth/v1/user with the user's own token, no service role needed, see admin.html's
// changeMyPassword) -- this is staff acting *on behalf of* someone else's account.
async function adminSetUserPassword(userId, password) {
  const key = requireServiceKey();
  const res = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ password })
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.msg || data?.message || `Supabase admin setPassword failed: ${res.status}`);
  }
  return true;
}

module.exports = { SUPABASE_URL, insertRow, updateRow, deleteRows, selectRows, rpc, signStorageUrl, sendMagicLink, getUserFromToken, getStaffRole, adminCreateUser, getUserByEmail, adminSetUserPassword };
