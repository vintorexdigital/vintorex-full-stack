import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['lead_assigned', 'task_due', 'deal_won', 'invoice_overdue', 'mention', 'system'],
      default: 'system',
    },
    title: { type: String, required: true },
    body: { type: String },
    link: { type: String },
    read: { type: Boolean, default: false },
    channel: {
      type: String,
      enum: ['in_app', 'email', 'whatsapp', 'sms', 'push'],
      default: 'in_app',
    },
    relatedTo: {
      kind: { type: String, enum: ['lead', 'deal', 'task', 'invoice', 'project'] },
      id: { type: mongoose.Schema.Types.ObjectId },
    },
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, read: 1 });

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
