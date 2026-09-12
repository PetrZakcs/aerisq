// Thin wrapper around Resend's HTTP API for one-off transactional emails that aren't part of the
// Supabase Auth flow (magic links go through Supabase's own SMTP config instead — see
// supabaseAdmin.js's sendMagicLink). Used for "something changed in your project" notifications.
//
// Needs RESEND_API_KEY set in Vercel (Project Settings -> Environment Variables) -- the same key
// used for Supabase's custom SMTP, but that's configured *inside Supabase's own dashboard* and is
// invisible to this project's env, so it has to be added here separately too.
const RESEND_API_URL = 'https://api.resend.com/emails';
const FROM = 'AerisQ <portal@aerisq.tech>';

// Sends best-effort: returns false on any failure (missing key, network error, non-2xx) instead of
// throwing, so a broken/missing email config never breaks the admin action that triggered it.
async function sendEmail({ to, subject, html }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('[resend] RESEND_API_KEY not set — skipping email', { to, subject });
    return false;
  }
  try {
    const res = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from: FROM, to: [to], subject, html })
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('[resend] send failed', res.status, text.slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error('[resend] send threw', e);
    return false;
  }
}

module.exports = { sendEmail };
