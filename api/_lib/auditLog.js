// Shared writer for the audit_log table (see SETUP.md's SQL migration). Used by every server
// endpoint that performs or records a sensitive action -- deletes, status changes on client-facing
// data -- so there's one place, not a copy-pasted insert, that decides the row shape.
const { insertRow } = require('./supabaseAdmin');

// Best-effort by design: a failed audit write must never block or fail the action it's logging
// (the underlying change already happened by the time this runs).
async function writeAuditLog({ actorId, actorType, action, tableName, recordId, detail }) {
  try {
    await insertRow('audit_log', {
      actor_id: actorId || null,
      actor_type: actorType,
      action,
      table_name: tableName,
      record_id: recordId !== undefined && recordId !== null ? String(recordId) : null,
      detail: detail !== undefined ? detail : null
    });
  } catch (e) {
    console.error('[audit-log] write failed', e);
  }
}

module.exports = { writeAuditLog };
