// Turns a CRM-only `clients` row into a client who can actually log into the portal: creates a
// real Supabase Auth account for their email (no password — portal login is magic-link only),
// links it back onto the clients row via auth_user_id, then sends the first magic link so they
// don't have to separately request one. Staff-only (admin/editor, same as staff_full_access_clients'
// RLS scope) -- this creates real login accounts and emails arbitrary addresses on the caller's
// behalf, so "any authenticated user" (the old check here) is not a strict enough gate.
const { getUserFromToken, getStaffRole, adminCreateUser, getUserByEmail, updateRow, selectRows, sendMagicLink } = require('./_lib/supabaseAdmin');

const PORTAL_URL = process.env.PORTAL_URL || 'https://aerisq.tech/clients';

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  try {
    const authHeader = req.headers.authorization || '';
    const callerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    const caller = await getUserFromToken(callerToken);
    if (!caller || !caller.id) {
      res.status(401).json({ error: 'not_authenticated' });
      return;
    }
    const callerRole = await getStaffRole(caller.id);
    if (!['admin', 'editor'].includes(callerRole)) {
      res.status(403).json({ error: 'forbidden' });
      return;
    }

    const clientId = String((req.body || {}).clientId || '');
    if (!clientId) {
      res.status(400).json({ error: 'invalid_input' });
      return;
    }

    const rows = await selectRows('clients', `id=eq.${encodeURIComponent(clientId)}&select=id,email,auth_user_id`);
    const client = rows[0];
    if (!client) {
      res.status(404).json({ error: 'not_found' });
      return;
    }

    // Already invited: just resend the magic link instead of trying (and failing) to create a
    // second auth account for the same email.
    if (!client.auth_user_id) {
      let authUserId;
      try {
        const created = await adminCreateUser({ email: client.email, emailConfirm: true });
        authUserId = created.id;
      } catch (e) {
        // The email already has a Supabase Auth account — most commonly a staff member's own
        // address being (re)used as a test client, or a client invited once before whose
        // auth_user_id link got lost. Recover by linking to that existing account instead of
        // failing the whole invite.
        if (!e.isDuplicateEmail) throw e;
        const existing = await getUserByEmail(client.email);
        if (!existing) throw e;
        authUserId = existing.id;
      }
      await updateRow('clients', `id=eq.${encodeURIComponent(clientId)}`, { auth_user_id: authUserId });
    }

    const emailSent = await sendMagicLink(client.email, PORTAL_URL);
    if (!emailSent) {
      // The account exists at this point even if the email failed (rate limit, no SMTP
      // configured, etc.) — say so plainly instead of a blanket ok:true so admin.html can show a
      // real error instead of pretending the invite went out.
      res.status(502).json({ error: 'email_send_failed' });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[invite-client] failed', e);
    res.status(500).json({ error: 'server_error', message: String(e.message || e) });
  }
};
