import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/server/validation';
import { checkRateLimit } from '@/server/rateLimit';
import { validateRequestSecurity } from '@/server/security';
import { insertRow } from '@/server/supabase';

export async function POST(request: Request) {
  const securityError = validateRequestSecurity(request);
  if (securityError) return securityError;

  if (!(await checkRateLimit(request, 'subscribe-newsletter'))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'invalid_input', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: if filled by a bot, silently return 200
  if (data.website_hp) {
    return NextResponse.json({ ok: true });
  }

  try {
    await insertRow('newsletter_subscribers', {
      email: data.email,
      lang: data.lang,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[subscribe-newsletter] Error processing subscription:', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

