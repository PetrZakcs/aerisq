const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM = process.env.RESEND_FROM_EMAIL || 'AerisQ <portal@aerisq.cz>';

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail({ to, subject, html, from = DEFAULT_FROM }: SendEmailOptions): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[Resend Dev Mock] Email not sent (RESEND_API_KEY missing): ${subject} -> ${to}`);
    } else {
      console.error('[resend] RESEND_API_KEY not set — skipping email', { to, subject });
    }
    return false;
  }

  try {
    const res = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('[resend] send failed', res.status, text.slice(0, 300));
      return false;
    }

    return true;
  } catch (err) {
    console.error('[resend] send threw exception', err);
    return false;
  }
}

