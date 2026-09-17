// Captures the contact left at the end of an interactive sector demo (e.g. the hospitality
// "try the agent" demo) — same shape and honeypot pattern as submit-audit.js, but a separate
// table (demo_leads) so these two lead sources stay distinguishable in Supabase.
//
// For e-commerce leads the required fields are slightly different: ecom_platform and company
// (store name) are the key identifiers; email is optional since some prospects only provide the
// store URL at first touch. A calendly_booked flag is set to true by /api/calendly-webhook.js
// when Calendly fires its booking.created event for this lead's email.
const { insertRow } = require('./_lib/supabaseAdmin');

const EMAIL_RE = /^\S+@\S+\.\S+$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  try {
    const body = req.body || {};
    // Honeypot: real visitors never fill this hidden field; bots that auto-fill every input will.
    if (body.demoHp) {
      res.status(200).json({ ok: true }); // pretend success, drop silently
      return;
    }
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const sector = String(body.sector || 'general').slice(0, 60);
    const company = String(body.company || '').trim();
    const platform = String(body.ecomPlatform || body.platform || '').slice(0, 60);

    // Requires at least company name OR (name and valid email)
    if (!company && !name && !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'invalid_input' });
      return;
    }

    await insertRow('demo_leads', {
      name: name || company,
      email: EMAIL_RE.test(email) ? email : null,
      phone: String(body.phone || '').slice(0, 100),
      company: (company || name).slice(0, 300),
      sector,
      scenario: String(body.scenario || 'sector_audit').slice(0, 60),
      lang: body.lang === 'en' ? 'en' : 'cs',
      utm_source: String(body.utmSource || '').slice(0, 200),
      utm_medium: String(body.utmMedium || '').slice(0, 200),
      utm_campaign: String(body.utmCampaign || '').slice(0, 200),
      ecom_platform: platform || null,
      calendly_booked: false
    });

    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[submit-demo-lead] failed', e);
    res.status(500).json({ error: 'server_error' });
  }
};

