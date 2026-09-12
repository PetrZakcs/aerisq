// Server-side errors today only ever reach Vercel's own function logs, which nobody watches
// day-to-day (the daily digest surfaces business-level problems -- overdue invoices, unanswered
// messages -- but never "this endpoint just threw"). This writes a row instead, visible in admin's
// Audit log tab. Best-effort by design: a failed error-log write must never mask or replace the
// original error response the caller already got.
const { insertRow } = require('./supabaseAdmin');

async function logServerError(source, error) {
  try {
    await insertRow('server_errors', {
      source,
      message: String(error?.message || error).slice(0, 1000),
      detail: error?.stack ? { stack: String(error.stack).slice(0, 3000) } : null
    });
  } catch (e) {
    console.error('[error-log] write failed', e);
  }
}

module.exports = { logServerError };
