import { NextResponse } from 'next/server';
import { auditSchema } from '@/server/validation';
import { checkRateLimit } from '@/server/rateLimit';
import { validateRequestSecurity } from '@/server/security';
import { insertRow } from '@/server/supabase';
import { sendEmail } from '@/server/resend';
import { escapeHtml, formatTableRow } from '@/server/text';
import { syncLeadToGoogleSheets } from '@/server/googleSheets';
import { extractGeoLocation } from '@/server/geo';

export async function POST(request: Request) {
  const securityError = validateRequestSecurity(request);
  if (securityError) return securityError;

  if (!(await checkRateLimit(request, 'submit-audit'))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const parsed = auditSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'invalid_input', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: if filled by a bot, silently return 200 without inserting or emailing
  if (data.website_hp) {
    return NextResponse.json({ ok: true });
  }

  try {
    let dbSaved = false;
    try {
      dbSaved = await insertRow('audit_requests', {
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        website: data.website,
        problem: data.problem,
        focus: data.focus,
        budget: data.budget,
        lang: data.lang,
        qualification: data.qualification,
        roi_employees: data.roiEmployees,
        roi_hours_per_week: data.roiHoursPerWeek,
        roi_saved_hours_monthly: data.roiSavedHoursMonthly,
        roi_saved_yearly: data.roiSavedYearly,
        roi_currency: data.roiCurrency,
      });
    } catch (dbErr) {
      console.warn('[submit-audit] DB insert skipped or failed, continuing with email & sheets:', dbErr);
    }

    // Mirror to Google Sheets if GOOGLE_SHEETS_WEBHOOK_URL is set
    syncLeadToGoogleSheets({
      type: 'audit_request',
      name: data.name,
      email: data.email,
      company: data.company,
      phone: data.phone,
      website: data.website,
      focus: data.focus,
      budget: data.budget,
      problem: data.problem,
      roi_saved_yearly: data.roiSavedYearly,
      roi_currency: data.roiCurrency,
      source: 'audit_form',
    }).catch((err) => console.error('[GoogleSheets] background dispatch error:', err));

    const e = escapeHtml;
    const phone = data.phone.replace(/[^\d+ ]/g, '').slice(0, 30);
    const webUrl = data.website.trim();
    const webLink = !webUrl
      ? '–'
      : /^https?:\/\//i.test(webUrl)
      ? `<a href="${e(webUrl)}">${e(webUrl)}</a>`
      : e(webUrl);

    const geo = extractGeoLocation(request);

    const rows = [
      formatTableRow(
        'Jméno / Firma',
        `<strong>${e(data.name)}</strong>${data.company ? ` (${e(data.company)})` : ''}`
      ),
      formatTableRow('E-mail', `<a href="mailto:${e(data.email)}">${e(data.email)}</a>`),
      formatTableRow('Telefon', phone ? `<a href="tel:${e(phone)}">${e(phone)}</a>` : '–'),
      formatTableRow('Lokalita / IP', `<strong>${e(geo.geoDisplay)}</strong>`),
      formatTableRow('Web', webLink),
      formatTableRow('Zaměření', `<strong>${e(data.focus || '–')}</strong>`),
      formatTableRow('Popis problému', e(data.problem || '–').replace(/\n/g, '<br>')),
      data.roiSavedYearly
        ? formatTableRow(
            'Odhad úspory',
            `<strong>${data.roiSavedYearly.toLocaleString('cs-CZ')} ${data.roiCurrency}/rok</strong> (${data.roiEmployees ?? '–'} lidí, ~${data.roiSavedHoursMonthly ?? '–'} h/měsíc)`
          )
        : '',
      formatTableRow(
        'Kvalifikace',
        data.qualification
          ? Object.entries(data.qualification)
              .map(([k, v]) => `<div><strong>${e(k)}:</strong> ${e(v)}</div>`)
              .join('')
          : '–'
      ),
      formatTableRow('Rozpočet', e(data.budget || '–')),
    ]
      .filter(Boolean)
      .join('');

    await sendEmail({
      to: 'petr@aerisq.cz',
      subject: `${dbSaved ? '' : '⚠️ NEULOŽENO V ADMINU – '}Nová žádost o audit: ${data.name.slice(0, 80)}${data.company ? ` (${data.company.slice(0, 80)})` : ''}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#18181b">
          <h2 style="color:#059669;margin-bottom:12px">Nová žádost o audit procesů na webu AerisQ</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
          <hr style="margin:20px 0;border:0;border-top:1px solid #e4e4e7">
          <p style="font-size:12px;color:#a1a1aa">Odesláno automaticky po odeslání audit formuláře na webu.</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[submit-audit] Error processing request:', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

