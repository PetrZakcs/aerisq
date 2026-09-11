// Portal read endpoints, combined into one file (not three) to stay under Vercel Hobby's
// 12-function cap — proxy.js (Routing Middleware) counts as a function too, so the real budget is
// 11 files here, not 12 (see SETUP.md's 3. 9. 2026 calendly-webhook merge for the same reason).
//
// GET ?documentId=<id>                -> { url }       (default/no `kind`, for backward compat
//                                                         with existing callers)
// GET ?kind=invoices [&clientId=<id>]  -> { invoices }  live Fakturoid data
// GET ?kind=progress&projectId=<id>    -> { items }     live monday.com data
//
// Same dual-auth pattern throughout: an explicit id param (documentId's owning project, or
// clientId/projectId directly) is checked against staff (any authenticated team member) OR the
// calling client's own ownership via getCallerClient/assertOwnsProject.
const { selectRows, signStorageUrl, getUserFromToken } = require('./_lib/supabaseAdmin');
const { getCallerClient, assertOwnsProject } = require('./_lib/portalAuth');
const { listInvoicesForSubject } = require('./_lib/fakturoid');
const { getBoardItems } = require('./_lib/monday');

const DOCUMENTS_BUCKET = 'documents';

async function handleDocumentUrl(req, res) {
  const documentId = String((req.query || {}).documentId || '');
  if (!documentId) {
    res.status(400).json({ error: 'missing_document_id' });
    return;
  }

  const docs = await selectRows('documents', `id=eq.${encodeURIComponent(documentId)}&select=*`);
  const doc = docs[0];
  if (!doc || !doc.storage_path) {
    res.status(404).json({ error: 'not_found' });
    return;
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  // A team member (any authenticated Supabase user, matching the trust level the rest of
  // admin.html already relies on) may always fetch a signed URL.
  const staffUser = await getUserFromToken(token);
  let authorized = !!(staffUser && staffUser.id);

  // Otherwise, this must be a client who owns the document's project.
  if (!authorized) {
    const client = await getCallerClient(req);
    const project = client ? await assertOwnsProject(client, doc.project_id) : null;
    authorized = !!project;
  }

  if (!authorized) {
    res.status(403).json({ error: 'forbidden' });
    return;
  }

  const url = await signStorageUrl(DOCUMENTS_BUCKET, doc.storage_path, 300);
  if (!url) {
    res.status(500).json({ error: 'sign_failed' });
    return;
  }
  res.status(200).json({ url });
}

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
    return await handleDocumentUrl(req, res);
  } catch (e) {
    console.error('[portal-document-url]', kind || 'document', 'failed', e);
    if (kind === 'invoices') { res.status(200).json({ invoices: [] }); return; }
    if (kind === 'progress') { res.status(200).json({ items: [] }); return; }
    res.status(500).json({ error: 'server_error' });
  }
};
