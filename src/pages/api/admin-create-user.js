const { adminCreateUser, insertRow } = require('../../server/legacyLib/supabaseAdmin');
const { getCallerStaff } = require('../../server/legacyLib/portalAuth');
const { logServerError } = require('../../server/legacyLib/errorLog');

// Creates a real Supabase Auth user (so the new team member can actually log in) and mirrors
// them into team_members. This creates staff accounts (including other admins), so it is
// admin-only — checked here against team_members.role via getCallerStaff(), not just "is this any
// valid Supabase session" (which used to be the entire check: ANY authenticated user, including a
// logged-in *client*, could previously call this directly and grant themselves role:'admin'). This
// is the same shared check portal-document-url.js and invite-client.js use — one implementation,
// not three that can quietly drift out of sync with each other.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  try {
    const caller = await getCallerStaff(req, ['super_admin', 'admin']);
    if (!caller) {
      res.status(401).json({ error: 'not_authenticated' });
      return;
    }

    const { getStaffRole } = require('../../server/legacyLib/supabaseAdmin');
    const callerRole = await getStaffRole(caller.id);

    const body = req.body || {};
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const password = String(body.password || '');
    const requestedRole = ['admin', 'developer', 'product_manager', 'editor', 'viewer', 'sales'].includes(body.role) ? body.role : 'viewer';

    // Strict security rule: Only an existing super_admin can create or assign a super_admin account
    if (requestedRole === 'super_admin' && callerRole !== 'super_admin') {
      res.status(403).json({ error: 'forbidden', message: 'Pouze Super Admin může vytvářet další účty s rolí Super Admin.' });
      return;
    }

    const role = requestedRole;

    if (!fullName || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      res.status(400).json({ error: 'invalid_input', message: 'Full name, valid email, and a password of at least 8 characters are required.' });
      return;
    }

    const created = await adminCreateUser({ email, password });
    await insertRow('team_members', {
      id: created.id,
      full_name: fullName,
      email,
      role
    });

    res.status(200).json({ ok: true, id: created.id });
  } catch (e) {
    console.error('[admin-create-user] failed', e);
    logServerError('admin-create-user', e);
    res.status(500).json({ error: 'server_error' });
  }
};
