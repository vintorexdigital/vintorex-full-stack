import Notification from '../models/Notification.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

export const listNotifications = asyncHandler(async (req, res) => {
  const { unreadOnly } = req.query;
  const filter = { recipient: req.user.id };
  if (unreadOnly === 'true') filter.read = false;
  const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json({ notifications });
});

export const markRead = asyncHandler(async (req, res) => {
  const n = await Notification.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!n) return res.status(404).json({ error: 'Notification not found' });
  res.json({ notification: n });
});

export const markAllRead = asyncHandler(async (req, res) => {
  const res2 = await Notification.updateMany({ recipient: req.user.id, read: false }, { read: true });
  res.json({ updated: res2.modifiedCount });
});

export const unreadCount = asyncHandler(async (req, res) => {
  const count = await Notification.countDocuments({ recipient: req.user.id, read: false });
  res.json({ count });
});
