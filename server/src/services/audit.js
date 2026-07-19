import AuditLog from '../models/AuditLog.js';

// Records an admin/CRM action for the audit trail.
export async function audit(actorId, action, entity, entityId, changes, req) {
  try {
    await AuditLog.create({
      actor: actorId,
      action,
      entity,
      entityId,
      changes,
      ip: req?.ip,
      userAgent: req?.get?.('user-agent'),
    });
  } catch (err) {
    console.error('[audit] failed:', err.message);
  }
}
