// Escapes a value for safe interpolation into an HTML email body or a Slack mrkdwn message --
// several places compose these as raw template literals with content that traces back to
// unauthenticated public form submissions (e.g. a lead's name/company via submit-audit.js), so
// there's no auth gate stopping someone from putting markup in there. Email clients and Slack
// mostly neuter script execution on their own, but that's their protection, not ours.
// (Slack mrkdwn technically only needs &/</> escaped per its own docs -- this is a safe superset.)
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

module.exports = { escapeHtml };
