export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function formatTableRow(label: string, value: string): string {
  return `<tr><td style="padding:8px 0;color:#71717a;width:140px;vertical-align:top"><strong>${label}:</strong></td><td style="padding:8px 0">${value}</td></tr>`;
}

