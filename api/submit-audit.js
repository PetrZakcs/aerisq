const { insertRow } = require('./_lib/supabaseAdmin');
const { checkRateLimit } = require('./_lib/rateLimit');
const { sendEmail } = require('./_lib/resend');
const { escapeHtml } = require('./_lib/text');

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// One label/value row of the notification email; value must already be escaped HTML.
const tr = (label, value) => `<tr><td style="padding:8px 0;color:#71717a;width:140px;vertical-align:top"><strong>${label}:</strong></td><td style="padding:8px 0">${value}</td></tr>`;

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

    // Notification to Petr via Resend. Awaited so Vercel doesn't freeze the function before the
    // email goes out; sendEmail never throws, so a mail problem can't fail the request itself.
    // Every value comes from a public form, so it's escaped before going into the HTML.
    const e = escapeHtml;
    const company = String(body.company || '').trim().slice(0, 300);
    const phone = String(body.phone || '').replace(/[^\d+ ]/g, '').slice(0, 30);
    const website = String(body.website || '').trim().slice(0, 300);
    const savedYearly = safeInt(body.roiSavedYearly, 1000000000);
    const qual = safeQualification(body.qualification);
    const rows = [
      tr('Jméno / Firma', `<strong>${e(name)}</strong>${company ? ` (${e(company)})` : ''}`),
      tr('E-mail', `<a href="mailto:${e(email)}">${e(email)}</a>`),
      tr('Telefon', phone ? `<a href="tel:${e(phone)}">${e(phone)}</a>` : '–'),
      // only http(s) links become clickable, anything else is shown as plain text
      tr('Web', !website ? '–' : /^https?:\/\//i.test(website) ? `<a href="${e(website)}">${e(website)}</a>` : e(website)),
      tr('Zaměření', `<strong>${e(String(body.focus || '–').slice(0, 100))}</strong>`),
      tr('Popis problému', e(String(body.problem || '–').slice(0, 4000)).replace(/\n/g, '<br>')),
      savedYearly ? tr('Odhad úspory', `<strong>${savedYearly.toLocaleString('cs-CZ')} ${safeRoiCurrency(body.roiCurrency)}/rok</strong> (${safeInt(body.roiEmployees, 100000) ?? '–'} lidí, ~${safeInt(body.roiSavedHoursMonthly, 1000000) ?? '–'} h/měsíc)`) : '',
      tr('Kvalifikace', qual ? Object.entries(qual).map(([k, v]) => `<div><strong>${e(k)}:</strong> ${e(v)}</div>`).join('') : '–'),
      tr('Rozpočet', e(String(body.budget || '–').slice(0, 100)))
    ].join('');
    await sendEmail({
      to: 'petr@aerisq.cz',
      subject: `Nová žádost o audit: ${name.slice(0, 80)}${company ? ` (${company.slice(0, 80)})` : ''}`,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#18181b">
        <h2 style="color:#059669;margin-bottom:12px">Nová žádost o audit procesů na webu AerisQ</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
        <hr style="margin:20px 0;border:0;border-top:1px solid #e4e4e7">
        <p style="font-size:12px;color:#a1a1aa">Odesláno automaticky po odeslání audit formuláře na webu.</p>
      </div>`
    });

    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[submit-audit] failed', e);
    res.status(500).json({ error: 'server_error' });
  }
};
