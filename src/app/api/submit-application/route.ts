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
  const base = {
    name: data.name,
    email: data.email,
    linkedin: data.linkedin,
    cv_link: data.cvLink,
    role_interest: data.roleInterest,
    comp_expectation: data.compExpectation,
    why_us: data.whyUs,
    message: data.message,
    lang: data.lang,
  };
  try {
    try {
      await insertRow('applications', {
        ...base,
        answers: data.answers,
        test_meta: data.testMeta ?? null,
        role_id: /^[0-9a-f-]{36}$/i.test(data.roleId) ? data.roleId : null,
      });
    } catch (err) {
      // Before the SQL adds the test columns, keep the application and put the answers into the message.
      console.warn('[submit-application] test columns missing, saving answers as text', err);
      const text = data.answers.map((x, i) => `${i + 1}. ${x.q}\n→ ${x.a}${x.ko ? ' [nesplňuje]' : ''}`).join('\n\n');
      await insertRow('applications', { ...base, message: [data.message, text && `TEST:\n${text}`].filter(Boolean).join('\n\n') });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[submit-application] failed', err);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
