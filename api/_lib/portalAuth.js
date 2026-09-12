// Shared authorization checks for every api/*.js endpoint that needs more than "is this any valid
// Supabase session" — that question alone was the exact class of bug behind the 12 Sep 2026
// critical fix (a logged-in client could call staff-only endpoints directly and self-escalate).
// Centralizing both the client-ownership check and the staff-role check here means there's one
// place to get right, not N reimplementations that can quietly drift out of sync with each other.
const { getUserFromToken, getStaffRole, selectRows } = require('./supabaseAdmin');

// Returns the caller's `clients` row if the bearer token belongs to a known, linked client
// account, or null otherwise. Never throws — callers should treat null as 401/403.
async function getCallerClient(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const user = await getUserFromToken(token);
  if (!user || !user.id) return null;

  const rows = await selectRows('clients', `auth_user_id=eq.${encodeURIComponent(user.id)}&select=id,name,email,status`);
  const client = rows[0];
  if (!client || client.status !== 'active') return null;
  return client;
}

// Confirms `projectId` belongs to `client.id`. Returns the project row (so callers can reuse
// e.g. its phase/offer fields) or null if it doesn't belong to this client / doesn't exist.
async function assertOwnsProject(client, projectId) {
  if (!projectId) return null;
  const rows = await selectRows(
    'projects',
    `id=eq.${encodeURIComponent(projectId)}&client_id=eq.${encodeURIComponent(client.id)}&select=*`
  );
  return rows[0] || null;
}

// Returns the caller's auth user (with .id) if they're an authenticated Supabase user AND their
// team_members.role is one of `allowedRoles` — null otherwise (not authenticated, or authenticated
// but not staff, or staff but the wrong role, e.g. a client or a 'sales'/'viewer' account calling
// an admin/editor-only action). Default allowedRoles matches every staff_full_access_* RLS policy
// in this project (admin/editor) -- pass a narrower list (e.g. ['admin']) for admin-only actions
// like creating a new staff account.
async function getCallerStaff(req, allowedRoles = ['admin', 'editor']) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const user = await getUserFromToken(token);
  if (!user || !user.id) return null;
  const role = await getStaffRole(user.id);
  return allowedRoles.includes(role) ? user : null;
}

module.exports = { getCallerClient, assertOwnsProject, getCallerStaff };
