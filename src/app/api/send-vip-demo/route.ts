import { NextResponse } from 'next/server';
import { sendEmail } from '@/server/resend';
import { escapeHtml } from '@/server/text';
import { checkRateLimit } from '@/server/rateLimit';
import { validateRequestSecurity } from '@/server/security';
import portalAuth from '@/server/legacyLib/portalAuth';

interface SendVipDemoBody {
  to: string;
  client: string;
  sector: string;
  sectorLabel: string;
  url: string;
  expDateStr: string;
}

// Same-origin only: the admin calls this from our own domain, so no CORS opening is needed.
const CORS_HEADERS = {};

// Only links to our own demo pages may be sent, so the endpoint can't mail arbitrary (phishing) links.
const DEMO_URL = /^https:\/\/(www\.)?aerisq\.cz\/demo\/[a-z0-9-]+\.html\?/i;

function jsonWithCors(data: unknown, init?: { status?: number }) {
  return NextResponse.json(data, {
    status: init?.status ?? 200,
    headers: CORS_HEADERS,
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function POST(request: Request) {
  const securityError = validateRequestSecurity(request);
  if (securityError) return securityError;

  // Staff only: without this anyone could make AerisQ send branded e-mails to any address.
  const caller = await portalAuth.getCallerStaff(
    { headers: { authorization: request.headers.get('authorization') || '' } },
    ['super_admin', 'admin', 'editor', 'sales'],
  );
  if (!caller) {
    return jsonWithCors({ error: 'not_authenticated', message: 'Přihlaste se do adminu.' }, { status: 401 });
  }

  if (!(await checkRateLimit(request, 'send-vip-demo'))) {
    return jsonWithCors({ error: 'rate_limited', message: 'Příliš mnoho požadavků. Zkuste to za chvíli.' }, { status: 429 });
  }

  let body: SendVipDemoBody;
  try {
    body = await request.json();
  } catch {
    return jsonWithCors({ error: 'invalid_json', message: 'Neplatný formát dat.' }, { status: 400 });
  }

  const { to, client, sectorLabel, url, expDateStr } = body;

  if (!to || typeof to !== 'string' || !to.includes('@')) {
    return jsonWithCors({ error: 'invalid_email', message: 'Zadejte platnou e-mailovou adresu příjemce.' }, { status: 400 });
  }

  if (!url || typeof url !== 'string' || !DEMO_URL.test(url)) {
    return jsonWithCors({ error: 'invalid_url', message: 'Neplatný odkaz na demo.' }, { status: 400 });
  }

  const cleanClient = (client || 'Vážený klient').slice(0, 100);
  const cleanSector = (sectorLabel || 'vaše odvětví').slice(0, 100);
  const cleanExp = (expDateStr || '7 dní').slice(0, 50);

  const subject = `Exkluzivní VIP náhled AerisQ: ${cleanSector} pro ${cleanClient}`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#fafafa;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#09090b;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:600px;background-color:#0f0f12;border:1px solid rgba(52,211,153,0.3);border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.8);" cellspacing="0" cellpadding="0" border="0">
          
          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 20px 32px;border-bottom:1px solid rgba(255,255,255,0.08);background-color:#0b0b0e;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>
                    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#34d399;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
                      // EXKLUZIVNÍ NÁHLED PRO KLIENTA
                    </div>
                    <div style="font-size:20px;font-weight:800;color:#ffffff;margin-top:4px;letter-spacing:-0.02em;">
                      AerisQ Operations
                    </div>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 10px;border-radius:4px;background:rgba(52,211,153,0.12);border:1px solid rgba(52,211,153,0.3);color:#34d399;font-size:11px;font-family:monospace;font-weight:700;">
                      VIP PŘÍSTUP
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;line-height:1.6;font-size:14.5px;color:#d4d4d8;">
              <p style="margin-top:0;font-size:16px;color:#ffffff;">
                Dobrý den, <strong>${escapeHtml(cleanClient)}</strong>,
              </p>
              
              <p style="color:#a1a1aa;">
                jak jsme se domluvili, připravili jsme pro vás přímý exkluzivní náhled produkčního automatizovaného řešení pro <strong>${escapeHtml(cleanSector)}</strong>.
              </p>

              <!-- CTA Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:28px 0;background:rgba(52,211,153,0.05);border:1px solid rgba(52,211,153,0.25);border-radius:8px;padding:24px;text-align:center;">
                <tr>
                  <td align="center">
                    <div style="font-size:12px;font-family:monospace;color:#34d399;font-weight:700;margin-bottom:8px;">
                      ODEMČENÁ UKÁZKA BEZ HESLA A REGISTRACE
                    </div>
                    <div style="font-size:17px;font-weight:700;color:#ffffff;margin-bottom:16px;">
                      Prozkoumat živý interaktivní model
                    </div>
                    <div>
                      <a href="${escapeHtml(url)}" target="_blank" rel="noopener" style="display:inline-block;background-color:#34d399;color:#04140d;font-weight:700;font-size:14px;padding:12px 28px;border-radius:6px;text-decoration:none;letter-spacing:-0.01em;">
                        Otevřít odemčené VIP demo &rarr;
                      </a>
                    </div>
                    <div style="font-size:11.5px;color:#71717a;margin-top:14px;font-family:monospace;">
                      Platnost tohoto privátního odkazu je do: <strong>${escapeHtml(cleanExp)}</strong>
                    </div>
                  </td>
                </tr>
              </table>

              <p style="font-size:13.5px;color:#a1a1aa;margin-bottom:20px;">
                V ukázce uvidíte konkrétní automatizované postupy a postupy, které běží u našich klientů. Žádná data z ukázky nemusíte nikam zadávat ani stahovat žádný software.
              </p>

              <p style="font-size:13.5px;color:#a1a1aa;">
                Až si ukázku projdete, můžeme si k tomu zavolat a projít, jak přesně by řešení vypadalo nad daty a procesy vaší firmy.
              </p>

              <div style="margin-top:28px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08);">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td>
                      <strong style="color:#ffffff;font-size:14px;">Inženýrský tým AerisQ</strong><br>
                      <span style="color:#a1a1aa;font-size:12px;">Engineering &amp; Solutions &middot; AerisQ</span><br>
                      <a href="mailto:info@aerisq.cz" style="color:#34d399;font-size:12px;text-decoration:none;">info@aerisq.cz</a> &middot;
                      <a href="https://aerisq.cz" style="color:#a1a1aa;font-size:12px;text-decoration:none;">aerisq.cz</a>
                    </td>
                    <td align="right" valign="bottom">
                      <a href="https://calendly.com/petr-aerisq/aerisq" target="_blank" rel="noopener" style="display:inline-block;padding:7px 14px;border:1px solid rgba(255,255,255,0.2);border-radius:4px;color:#e4e4e7;font-size:11.5px;text-decoration:none;">
                        Domluvit hovor &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  try {
    const sent = await sendEmail({
      to,
      subject,
      html,
    });

    if (!sent) {
      return jsonWithCors({
        error: 'send_failed',
        message: 'E-mail se nepodařilo odeslat. Zkontrolujte prosím RESEND_API_KEY nebo použijte odkaz na Mailto / WhatsApp.',
      }, { status: 500 });
    }

    return jsonWithCors({ ok: true, message: `VIP demo bylo úspěšně odesláno na ${to}` });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error('[send-vip-demo] Error sending email:', errMsg);
    return jsonWithCors({ error: 'server_error', message: errMsg }, { status: 500 });
  }
}
