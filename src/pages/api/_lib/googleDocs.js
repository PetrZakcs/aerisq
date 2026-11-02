// Server-side Google Docs/Drive access via a service account -- no OAuth consent screen, no
// googleapis SDK (kept the same hand-rolled-fetch style as fakturoid.js/trello.js). Auth is a
// self-signed JWT exchanged for an access token (RFC 7523 JWT bearer grant), using only Node's
// built-in crypto module.
//
// Requires three env vars (see SETUP.md for the Google Cloud setup steps):
//   GOOGLE_SERVICE_ACCOUNT_EMAIL      -- the service account's client_email
//   GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY -- its private_key (PEM, with literal \n for newlines --
//                                         Vercel env vars are single-line, so this is unescaped
//                                         below)
//   GOOGLE_DOC_TEMPLATE_ID (optional) -- a Google Doc's file ID to copy for every new report;
//                                         without it, a blank doc is created instead
const crypto = require('crypto');

function base64url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getAccessToken() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  if (!email || !privateKey) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_EMAIL/GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY not set');
  }

  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: email,
    scope: 'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/documents',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claim))}`;
  const signature = crypto.sign('RSA-SHA256', Buffer.from(unsigned), privateKey);
  const jwt = `${unsigned}.${base64url(signature)}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || `Google auth failed: ${res.status}`);
  }
  return data.access_token;
}

// Creates (copies the template if GOOGLE_DOC_TEMPLATE_ID is set, else creates blank) a new
// Google Doc, then shares it as "anyone with the link can comment" -- deliberately not shared to a
// specific email, since we can't know whether the client's portal email even has a Google account;
// the link itself (only ever handed out via the portal, which is already access-controlled) is the
// actual protection.
async function createReport({ title }) {
  const token = await getAccessToken();
  const templateId = process.env.GOOGLE_DOC_TEMPLATE_ID;
  let docId;

  if (templateId) {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(templateId)}/copy`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: title })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error?.message || `Template copy failed: ${res.status}`);
    docId = data.id;
  } else {
    const res = await fetch('https://docs.googleapis.com/v1/documents', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error?.message || `Doc create failed: ${res.status}`);
    docId = data.documentId;
  }

  const shareRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(docId)}/permissions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ role: 'commenter', type: 'anyone' })
  });
  if (!shareRes.ok) {
    const data = await shareRes.json().catch(() => ({}));
    console.error('[googleDocs] sharing failed (doc was still created)', data);
  }

  return { id: docId, url: `https://docs.google.com/document/d/${docId}/edit` };
}

module.exports = { createReport };
