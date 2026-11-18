import { NextResponse } from 'next/server';
import { applicationSchema } from '@/server/validation';
import { checkRateLimit } from '@/server/rateLimit';
import { validateRequestSecurity } from '@/server/security';
import { insertRow } from '@/server/supabase';

export async function POST(request: Request) {
  const securityError = validateRequestSecurity(request);
  if (securityError) return securityError;

  if (!(await checkRateLimit(request, 'submit-application'))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot trap: if filled by a bot, silently return 200 without inserting
  if (body && typeof body === 'object' && (body as Record<string, unknown>).website_hp) {
    return NextResponse.json({ ok: true });
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'invalid_input', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  try {
    await insertRow('applications', {
      name: data.name,
      email: data.email,
      linkedin: data.linkedin,
      cv_link: data.cvLink,
      role_interest: data.roleInterest,
      comp_expectation: data.compExpectation,
      why_us: data.whyUs,
      message: data.message,
      lang: data.lang,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[submit-application] failed', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
