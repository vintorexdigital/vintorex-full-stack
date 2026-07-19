import Notification from '../models/Notification.js';

// Central place to emit notifications across channels.
// In production, email/SMS/WhatsApp/push are dispatched from /integrations.
export async function notify({
  recipient,
  type = 'system',
  title,
  body,
  link,
  channel = 'in_app',
  relatedTo,
}) {
  try {
    const n = await Notification.create({
      recipient,
      type,
      title,
      body,
      link,
      channel,
      relatedTo,
    });
    // TODO: fan-out to email/SMS/push via integrations/* (sendgrid, twilio, firebase).
    return n;
  } catch (err) {
    console.error('[notify] failed:', err.message);
    return null;
  }
}
