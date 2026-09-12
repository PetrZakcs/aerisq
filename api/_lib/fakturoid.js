// Server-side Fakturoid API v3 access (Client Credentials Flow — server-to-server, no browser
// login). NEVER import this file's client_secret into client code.
// Requires env vars FAKTUROID_SLUG, FAKTUROID_CLIENT_ID, FAKTUROID_CLIENT_SECRET.
const BASE = 'https://app.fakturoid.cz/api/v3';

function requireEnv() {
  const slug = process.env.FAKTUROID_SLUG;
  const clientId = process.env.FAKTUROID_CLIENT_ID;
  const clientSecret = process.env.FAKTUROID_CLIENT_SECRET;
  if (!slug || !clientId || !clientSecret) {
    throw new Error('FAKTUROID_SLUG/FAKTUROID_CLIENT_ID/FAKTUROID_CLIENT_SECRET are not all set in the environment.');
  }
  return { slug, clientId, clientSecret };
}

// Client Credentials tokens last 2h and Fakturoid has no refresh endpoint for this flow — the
// only way to get a new one is to request one again. Rather than caching (which would need
// persistent storage a stateless serverless function doesn't have), just get a fresh token per
// call — this is a single cheap POST, not worth the complexity of a cache for this call volume.
async function getAccessToken() {
  const { clientId, clientSecret } = requireEnv();
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const res = await fetch(`${BASE}/oauth/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/json',
      'User-Agent': 'AerisQ client portal (petr@aerisq.tech)'
    },
    body: JSON.stringify({ grant_type: 'client_credentials' })
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Fakturoid oauth/token failed: ${res.status} ${text}`);
  }
  const data = await res.json();
  return data.access_token;
}

// Returns a simplified list of invoices for one Fakturoid subject (customer), or [] on any
// failure — a missing/wrong subject id shouldn't break the portal page around it.
async function listInvoicesForSubject(subjectId) {
  if (!subjectId) return [];
  try {
    const { slug } = requireEnv();
    const token = await getAccessToken();
    const res = await fetch(`${BASE}/accounts/${slug}/invoices.json?subject_id=${encodeURIComponent(subjectId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'AerisQ client portal (petr@aerisq.tech)'
      }
    });
    if (!res.ok) return [];
    const invoices = await res.json();
    if (!Array.isArray(invoices)) return [];
    return invoices.map((inv) => ({
      number: inv.number,
      total: inv.total,
      currency: inv.currency,
      status: inv.status,
      due_on: inv.due_on,
      pdf_url: inv.pdf_url,
      public_html_url: inv.public_html_url
    }));
  } catch (e) {
    console.error('[fakturoid] listInvoicesForSubject failed', e);
    return [];
  }
}

module.exports = { getAccessToken, listInvoicesForSubject };
