// Live data pulled from the external tools used to collaborate with clients (Fakturoid invoices,
// monday.com board progress), for the client portal and admin. Combined into one file — not
// because the two things are related, but because Vercel Hobby caps a project at 12 serverless
// functions (see SETUP.md / the 3. 9. 2026 calendly-webhook merge for the same constraint) and
// this project was already at the limit.
//
// GET ?kind=invoices&clientId=<id>   -> { invoices: [...] }  (clientId omitted = caller's own)
// GET ?kind=progress&projectId=<id>  -> { items: [...] }
//
// Same dual-auth pattern as portal-document-url.js throughout: an explicit id param is the staff
// path (any authenticated team member), no id param + a client's own bearer token is the client
// path (getCallerClient). Never returns an error for "not linked yet" (missing
// fakturoid_subject_id / monday_board_id) — an empty array lets the portal just hide that section
// instead of showing a broken state to clients who don't have it set up.
const { selectRows, getUserFromToken } = require('./_lib/supabaseAdmin');
const { getCallerClient, assertOwnsProject } = require('./_lib/portalAuth');
const { listInvoicesForSubject } = require('./_lib/fakturoid');
const { getBoardItems } = require('./_lib/monday');

async function handleInvoices(req, res) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const explicitClientId = String((req.query || {}).clientId || '');

  let client = null;
  if (explicitClientId) {
    const staffUser = await getUserFromToken(token);
    if (!staffUser || !staffUser.id) {
      res.status(401).json({ error: 'not_authenticated' });
      return;
    }
    const rows = await selectRows('clients', `id=eq.${encodeURIComponent(explicitClientId)}&select=id,fakturoid_subject_id`);
    client = rows[0] || null;
  } else {
    client = await getCallerClient(req);
  }

  if (!client) {
    res.status(200).json({ invoices: [] });
    return;
  }
  const invoices = await listInvoicesForSubject(client.fakturoid_subject_id);
  res.status(200).json({ invoices });
}

async function handleProgress(req, res) {
  const projectId = String((req.query || {}).projectId || '');
  if (!projectId) {
    res.status(400).json({ error: 'missing_project_id' });
    return;
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  const staffUser = await getUserFromToken(token);
  let project = null;
  if (staffUser && staffUser.id) {
    const rows = await selectRows('projects', `id=eq.${encodeURIComponent(projectId)}&select=id,monday_board_id`);
    project = rows[0] || null;
  } else {
    const client = await getCallerClient(req);
    project = client ? await assertOwnsProject(client, projectId) : null;
  }

  if (!project) {
    res.status(200).json({ items: [] });
    return;
  }
  const items = await getBoardItems(project.monday_board_id);
  res.status(200).json({ items });
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  const kind = (req.query || {}).kind;
  try {
    if (kind === 'invoices') return await handleInvoices(req, res);
    if (kind === 'progress') return await handleProgress(req, res);
    res.status(400).json({ error: 'invalid_kind' });
  } catch (e) {
    console.error('[portal-live-data] failed', kind, e);
    // Fail soft either way — this is a nice-to-have live view, not core to the portal working.
    res.status(200).json(kind === 'progress' ? { items: [] } : { invoices: [] });
  }
};
