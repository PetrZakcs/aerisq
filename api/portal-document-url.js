// Portal read endpoints, combined into one file (not several) to stay under Vercel Hobby's
// 12-function cap — proxy.js (Routing Middleware) counts as a function too, so the real budget is
// 11 files here, not 12 (see SETUP.md's 3. 9. 2026 calendly-webhook merge for the same reason).
//
// GET  ?documentId=<id>                -> { url }       (default/no `kind`, for backward compat
//                                                          with existing callers)
// GET  ?kind=invoices [&clientId=<id>]  -> { invoices }  live Fakturoid data
// GET  ?kind=progress&projectId=<id>    -> { items }     live monday.com data
// GET  ?kind=weekly-update&projectId=<id> -> { update }   latest weekly update, client-only, and
//                                                          deliberately only 3 columns (week_start/
//                                                          summary/client_todo) -- internal_todo is
//                                                          staff-only and never leaves this
//                                                          handler, since Postgres RLS can't hide
//                                                          individual columns the way it hides rows
// POST ?kind=notify-client              -> { ok }        emails the project's client that
//                                                          something changed (staff-only)
// POST ?kind=set-document-status        -> { ok }        client sets a document's review status
//                                                          + optional note (client-only; the row's
//                                                          other columns are never touched, since
//                                                          this never does a raw table PATCH)
// POST ?kind=audit-log                  -> { ok }        records a staff-initiated sensitive
//                                                          action (delete, invoice edit, ...) that
//                                                          admin.html performed directly against
//                                                          Supabase REST, where there's no other
//                                                          server-side hook to log it from
//                                                          (staff-only)
//
// Same dual-auth pattern throughout the GET handlers: an explicit id param (documentId's owning
// project, or clientId/projectId directly) is checked against staff (any authenticated team
// member) OR the calling client's own ownership via getCallerClient/assertOwnsProject.
const { selectRows, updateRow, signStorageUrl, getUserFromToken } = require('./_lib/supabaseAdmin');
const { getCallerClient, assertOwnsProject } = require('./_lib/portalAuth');
const { listInvoicesForSubject } = require('./_lib/fakturoid');
const { getBoardItems } = require('./_lib/monday');
const { writeAuditLog } = require('./_lib/auditLog');
const { sendEmail } = require('./_lib/resend');

const PORTAL_URL = process.env.PORTAL_URL || 'https://aerisq.tech/clients';

const EVENT_COPY = {
  message: { subject: 'Nová zpráva v projektu', lead: 'Tým AerisQ vám napsal novou zprávu.' },
  invoice: { subject: 'Nová faktura v projektu', lead: 'V portálu přibyla nová faktura.' },
  document: { subject: 'Nový dokument v projektu', lead: 'V portálu přibyl nový dokument ke stažení.' },
  milestone: { subject: 'Aktualizace milníku v projektu', lead: 'V portálu se změnil stav milníku.' },
  weekly_update: { subject: 'Nový týdenní update v projektu', lead: 'Tým AerisQ přidal shrnutí tohoto týdne.' }
};

function notifyEmailHtml(lead, projectName) {
  return `<body style="margin:0;background:#0a0a0b;font-family:-apple-system,Helvetica,Arial,sans-serif;">
<table width="100%" style="background:#0a0a0b;padding:40px 0;"><tr><td align="center">
<table width="480" style="background:#111113;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:40px;">
<tr><td style="color:#fafafa;font-size:20px;font-weight:600;padding-bottom:24px;">AerisQ</td></tr>
<tr><td style="color:#fafafa;font-size:16px;padding-bottom:12px;">${lead}</td></tr>
<tr><td style="color:#a1a1aa;font-size:14px;line-height:1.6;padding-bottom:24px;">Projekt: ${projectName}</td></tr>
<tr><td style="padding-bottom:24px;"><a href="${PORTAL_URL}" style="background:#34d399;color:#0a0a0b;text-decoration:none;padding:12px 24px;border-radius:6px;font-size:14px;font-weight:600;display:inline-block;">Otevřít portál</a></td></tr>
</table>
</td></tr></table>
</body>`;
}

async function handleNotifyClient(req, res) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const staffUser = await getUserFromToken(token);
  if (!staffUser || !staffUser.id) {
    res.status(401).json({ error: 'not_authenticated' });
    return;
  }

  const body = req.body || {};
  const projectId = String(body.projectId || '');
  const event = EVENT_COPY[body.event] ? body.event : null;
  if (!projectId || !event) {
    res.status(400).json({ error: 'invalid_input' });
    return;
  }

  const projects = await selectRows('projects', `id=eq.${encodeURIComponent(projectId)}&select=id,name,client_id`);
  const project = projects[0];
  if (!project) {
    res.status(200).json({ ok: false });
    return;
  }
  const clients = await selectRows('clients', `id=eq.${encodeURIComponent(project.client_id)}&select=email,name`);
  const client = clients[0];
  if (!client || !client.email) {
    res.status(200).json({ ok: false });
    return;
  }

  const { subject, lead } = EVENT_COPY[event];
  const sent = await sendEmail({
    to: client.email,
    subject: `${subject}: ${project.name}`,
    html: notifyEmailHtml(lead, project.name)
  });
  res.status(200).json({ ok: sent });
}

const DOCUMENT_STATUSES = ['pending_review', 'approved', 'changes_requested'];

async function handleSetDocumentStatus(req, res) {
  const client = await getCallerClient(req);
  if (!client) {
    res.status(401).json({ error: 'not_authenticated' });
    return;
  }

  const body = req.body || {};
  const documentId = String(body.documentId || '');
  const status = DOCUMENT_STATUSES.includes(body.status) ? body.status : null;
  const note = body.note !== undefined && body.note !== null ? String(body.note).slice(0, 2000) : null;
  if (!documentId || !status) {
    res.status(400).json({ error: 'invalid_input' });
    return;
  }

  const docs = await selectRows('documents', `id=eq.${encodeURIComponent(documentId)}&select=id,project_id,title`);
  const doc = docs[0];
  if (!doc) {
    res.status(404).json({ error: 'not_found' });
    return;
  }
  const project = await assertOwnsProject(client, doc.project_id);
  if (!project) {
    res.status(403).json({ error: 'forbidden' });
    return;
  }

  await updateRow('documents', `id=eq.${encodeURIComponent(documentId)}`, { status, client_note: note });
  await writeAuditLog({ actorId: client.id, actorType: 'client', action: 'set_document_status', tableName: 'documents', recordId: documentId, detail: { status, note } });

  // Best-effort, same pattern as portal-send-message.js — a dead/unset webhook must never make the
  // client think their change failed to save, since the row above already saved it.
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `:page_facing_up: *${client.name}* nastavil dokument "${doc.title}" na *${status}*${note ? `:\n>${note}` : ''}`
        })
      });
    } catch (e) {
      console.error('[portal-document-url] set-document-status slack notify failed', e);
    }
  }

  res.status(200).json({ ok: true });
}

// Whitelisted so admin.html can't be tricked (or a bug can't accidentally) log an arbitrary
// free-text action against an arbitrary table — this endpoint only ever logs, it never itself
// performs the mutation, so keeping the vocabulary closed is cheap insurance.
const AUDIT_ACTIONS = new Set(['delete_lead', 'delete_application', 'delete_client', 'delete_project', 'add_invoice', 'delete_invoice', 'delete_milestone', 'delete_document']);

async function handleAuditLog(req, res) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const staffUser = await getUserFromToken(token);
  if (!staffUser || !staffUser.id) {
    res.status(401).json({ error: 'not_authenticated' });
    return;
  }

  const body = req.body || {};
  const action = AUDIT_ACTIONS.has(body.action) ? body.action : null;
  const tableName = String(body.tableName || '');
  if (!action || !tableName) {
    res.status(400).json({ error: 'invalid_input' });
    return;
  }

  await writeAuditLog({
    actorId: staffUser.id,
    actorType: 'staff',
    action,
    tableName,
    recordId: body.recordId,
    detail: body.detail
  });
  res.status(200).json({ ok: true });
}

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

// Client-only (staff reads weekly_updates directly via Supabase REST -- their RLS policy already
// grants full access, see SETUP.md). This is deliberately the ONLY path a client ever sees this
// table through: there is no client_read_own_weekly_updates RLS policy at all, so a client's own
// token can never pull internal_todo out via a raw REST call, only the 3 columns selected below.
async function handleWeeklyUpdate(req, res) {
  const projectId = String((req.query || {}).projectId || '');
  if (!projectId) {
    res.status(400).json({ error: 'missing_project_id' });
    return;
  }
  const client = await getCallerClient(req);
  const project = client ? await assertOwnsProject(client, projectId) : null;
  if (!project) {
    res.status(200).json({ update: null });
    return;
  }
  const rows = await selectRows('weekly_updates', `project_id=eq.${encodeURIComponent(projectId)}&select=week_start,summary,client_todo&order=week_start.desc&limit=1`);
  res.status(200).json({ update: rows[0] || null });
}

module.exports = async (req, res) => {
  const kind = (req.query || {}).kind;

  if (req.method === 'POST') {
    try {
      if (kind === 'notify-client') return await handleNotifyClient(req, res);
      if (kind === 'set-document-status') return await handleSetDocumentStatus(req, res);
      if (kind === 'audit-log') return await handleAuditLog(req, res);
      res.status(405).json({ error: 'method_not_allowed' });
      return;
    } catch (e) {
      console.error('[portal-document-url]', kind, 'failed', e);
      res.status(200).json({ ok: false });
      return;
    }
  }

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  try {
    if (kind === 'invoices') return await handleInvoices(req, res);
    if (kind === 'progress') return await handleProgress(req, res);
    if (kind === 'weekly-update') return await handleWeeklyUpdate(req, res);
    return await handleDocumentUrl(req, res);
  } catch (e) {
    console.error('[portal-document-url]', kind || 'document', 'failed', e);
    if (kind === 'invoices') { res.status(200).json({ invoices: [] }); return; }
    if (kind === 'progress') { res.status(200).json({ items: [] }); return; }
    if (kind === 'weekly-update') { res.status(200).json({ update: null }); return; }
    res.status(500).json({ error: 'server_error' });
  }
};
