const { insertRow } = require('./_lib/supabaseAdmin');
const { checkRateLimit } = require('./_lib/rateLimit');
const { sendEmail } = require('./_lib/resend');

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Caps a ROI number to a sane range instead of trusting whatever the client sent — these are
// display/sort data in admin, not used in any calculation server-side, but a client can send
// arbitrary JSON regardless of what the sliders on the page allow.
function safeInt(value, max) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.min(n, max);
}

// roi_saved_yearly's currency was previously implicit (admin.html always displayed it as "Kč",
// which was already wrong for the EN-language ROI numbers it's actually in EUR) -- pin it down
// explicitly instead of trusting a free-text client value.
const ROI_CURRENCIES = new Set(['CZK', 'EUR', 'GBP']);
function safeRoiCurrency(value) {
  return ROI_CURRENCIES.has(value) ? value : 'CZK';
}

// The step-3 qualifying answers arrive as a plain { questionKey: 'chosen option label' } object —
// keep only string keys/values, cap the count and each string's length, so a malformed or
// malicious payload can't smuggle nested objects or huge strings into the jsonb column.
function safeQualification(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const out = {};
  let count = 0;
  for (const [k, v] of Object.entries(value)) {
    if (count >= 10) break;
    if (typeof k !== 'string' || typeof v !== 'string') continue;
    out[k.slice(0, 100)] = v.slice(0, 200);
    count++;
  }
  return count > 0 ? out : null;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  if (!(await checkRateLimit(req, 'submit-audit'))) {
    res.status(429).json({ error: 'rate_limited' });
    return;
  }
  try {
    const body = req.body || {};
    // Honeypot: real users never fill this hidden field; bots that auto-fill every input will.
    if (body.website_hp) {
      res.status(200).json({ ok: true }); // pretend success, drop silently
      return;
    }
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    if (!name || !EMAIL_RE.test(email)) {
      res.status(400).json({ error: 'invalid_input' });
      return;
    }

    await insertRow('audit_requests', {
      name,
      email,
      company: String(body.company || '').slice(0, 300),
      phone: String(body.phone || '').slice(0, 100),
      website: String(body.website || '').slice(0, 300),
      problem: String(body.problem || '').slice(0, 4000),
      focus: String(body.focus || '').slice(0, 100),
      budget: String(body.budget || '').slice(0, 100),
      lang: body.lang === 'en' ? 'en' : 'cs',
      qualification: safeQualification(body.qualification),
      roi_employees: safeInt(body.roiEmployees, 100000),
      roi_hours_per_week: safeInt(body.roiHoursPerWeek, 168),
      roi_saved_hours_monthly: safeInt(body.roiSavedHoursMonthly, 1000000),
      roi_saved_yearly: safeInt(body.roiSavedYearly, 1000000000),
      roi_currency: safeRoiCurrency(body.roiCurrency)
    });

    // Instant notification to Petr via Resend
    try {
      const companyStr = String(body.company || '').trim();
      const subject = `🔥 Nová žádost o audit: ${name} ${companyStr ? `(${companyStr})` : ''}`;
      const savedYearly = safeInt(body.roiSavedYearly, 1000000000);
      const curr = safeRoiCurrency(body.roiCurrency);
      const qual = safeQualification(body.qualification);
      const qualStr = qual ? Object.entries(qual).map(([k, v]) => `<div><strong>${k}:</strong> ${v}</div>`).join('') : '–';

      const html = `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#18181b">
          <h2 style="color:#059669;margin-bottom:12px">Nová žádost o audit procesů na webu AerisQ</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:8px 0;color:#71717a;width:140px"><strong>Jméno / Firma:</strong></td><td style="padding:8px 0"><strong>${name}</strong> ${companyStr ? `(${companyStr})` : ''}</td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>E-mail:</strong></td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>Telefon:</strong></td><td style="padding:8px 0">${body.phone ? `<a href="tel:${body.phone}">${body.phone}</a>` : '–'}</td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>Web:</strong></td><td style="padding:8px 0">${body.website ? `<a href="${body.website}">${body.website}</a>` : '–'}</td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>Zaměření / Segment:</strong></td><td style="padding:8px 0"><strong>${body.focus || '–'}</strong></td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>Popis problému:</strong></td><td style="padding:8px 0">${body.problem || '–'}</td></tr>
            ${savedYearly ? `<tr><td style="padding:8px 0;color:#71717a"><strong>Odhad úspory:</strong></td><td style="padding:8px 0"><strong>${savedYearly.toLocaleString('cs-CZ')} ${curr}/rok</strong> (${body.roiEmployees || '–'} lidé, ~${body.roiSavedHoursMonthly || '–'} h/měsíc)</td></tr>` : ''}
            <tr><td style="padding:8px 0;color:#71717a"><strong>Kvalifikace:</strong></td><td style="padding:8px 0">${qualStr}</td></tr>
            <tr><td style="padding:8px 0;color:#71717a"><strong>Rozpočet:</strong></td><td style="padding:8px 0">${body.budget || '–'}</td></tr>
          </table>
          <hr style="margin:20px 0;border:0;border-top:1px solid #e4e4e7">
          <p style="font-size:12px;color:#a1a1aa">Tato notifikace byla odeslána automaticky ze serveru AerisQ po odeslání audit formuláře.</p>
        </div>
      `;
      sendEmail({ to: 'petr@aerisq.cz', subject, html }).catch(err => console.error('[submit-audit] email alert error', err));
    } catch (mailErr) {
      console.error('[submit-audit] notification preparation failed', mailErr);
    }

    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[submit-audit] failed', e);
    res.status(500).json({ error: 'server_error' });
  }
};
