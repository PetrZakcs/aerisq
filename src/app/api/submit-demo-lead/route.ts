import { NextResponse } from 'next/server';
import { demoLeadSchema } from '@/server/validation';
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

  if (!(await checkRateLimit(request, 'submit-demo-lead'))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const parsed = demoLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'invalid_input', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: if filled by a bot, silently return 200
  if (data.demoHp) {
    return NextResponse.json({ ok: true });
  }

  try {
    const platform = data.ecomPlatform || data.platform || null;
    const displayName = data.name || data.company;
    const displayCompany = data.company || data.name;

    const row: Record<string, unknown> = {
      name: displayName,
      email: data.email,
      phone: data.phone,
      company: displayCompany,
      sector: data.sector,
      scenario: data.scenario,
      lang: data.lang,
      utm_source: data.utmSource,
      utm_medium: data.utmMedium,
      utm_campaign: data.utmCampaign,
      ecom_platform: platform,
      calendly_booked: false,
      roi_context: data.roiContext,
    };

    // false = the lead is NOT in the admin (insert failed, or local dev without a key); the e-mail then says so.
    let dbSaved = false;
    try {
      if (data.details) {
        try {
          dbSaved = await insertRow('demo_leads', { ...row, details: data.details });
        } catch (err) {
          console.warn('[submit-demo-lead] details column fallback:', err);
          dbSaved = await insertRow('demo_leads', {
            ...row,
            roi_context: (data.roiContext ? `${data.roiContext} | ` : '') + data.details.slice(0, 300),
          });
        }
      } else {
        dbSaved = await insertRow('demo_leads', row);
      }
    } catch (dbErr) {
      console.warn('[submit-demo-lead] DB insert skipped or failed, continuing with email & sheets:', dbErr);
    }

    // Mirror to Google Sheets if GOOGLE_SHEETS_WEBHOOK_URL is set
    syncLeadToGoogleSheets({
      type: 'demo_lead',
      name: displayName,
      company: displayCompany,
      email: data.email,
      phone: data.phone,
      focus: data.sector,
      problem: data.scenario || data.details,
      source: 'demo_form',
    }).catch((err) => console.error('[GoogleSheets] demo lead sync error:', err));

    if (data.abTestName && data.abVariant) {
      try {
        await insertRow('ab_test_events', {
          test_name: data.abTestName.slice(0, 100),
          variant: data.abVariant.slice(0, 20),
          event: 'conversion',
          sector: data.sector,
        });
      } catch (err) {
        console.warn('[submit-demo-lead] ab_test_events error (non-fatal):', err);
      }
    }

    const e = escapeHtml;
    const phoneClean = data.phone.replace(/[^\d+ ]/g, '').slice(0, 30);
    const utmStr = [data.utmSource, data.utmMedium, data.utmCampaign]
      .filter(Boolean)
      .join(' / ');

    const geo = extractGeoLocation(request);

    const rows = [
      formatTableRow(
        'Jméno / Firma',
        `<strong>${e(displayName || '–')}</strong>${data.company && data.name ? ` (${e(data.company)})` : ''}`
      ),
      formatTableRow(
        'E-mail',
        data.email ? `<a href="mailto:${e(data.email)}">${e(data.email)}</a>` : '–'
      ),
      formatTableRow('Telefon', phoneClean ? `<a href="tel:${e(phoneClean)}">${e(phoneClean)}</a>` : '–'),
      formatTableRow('Lokalita / IP', `<strong>${e(geo.geoDisplay)}</strong>`),
      formatTableRow('Sektor / Demo', `<strong>${e(data.sector)}</strong> (${e(data.scenario)})`),
      platform ? formatTableRow('Platforma e-shopu', e(platform)) : '',
      data.roiContext ? formatTableRow('Kontext z kalkulačky', e(data.roiContext)) : '',
      data.details ? formatTableRow('Detaily z dotazníku', e(data.details).replace(/\n/g, '<br>')) : '',
      utmStr ? formatTableRow('UTM kampaň', e(utmStr)) : '',
    ]
      .filter(Boolean)
      .join('');

    await sendEmail({
      to: 'petr@aerisq.cz',
      subject: `${dbSaved ? '' : '⚠️ NEULOŽENO V ADMINU – '}Nová poptávka z webu (${data.sector}): ${(displayName || '').slice(0, 80)}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#18181b">
          ${dbSaved ? '' : '<p style="background:#fef2f2;color:#b91c1c;padding:10px 12px;border-radius:6px;font-weight:600">Tahle poptávka se NEULOŽILA do databáze a v adminu ji neuvidíte. Zapište si ji odsud.</p>'}
          <h2 style="color:#059669;margin-bottom:12px">Nová poptávka z webu (${e(data.sector)})</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
          <hr style="margin:20px 0;border:0;border-top:1px solid #e4e4e7">
          <p style="font-size:12px;color:#a1a1aa">Odesláno automaticky z dema na webu AerisQ.</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[submit-demo-lead] Error processing lead:', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

