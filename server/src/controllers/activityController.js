import { z } from 'zod';
import Activity from '../models/Activity.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const schema = z.object({
  type: z.enum(['call', 'email', 'meeting', 'note', 'whatsapp', 'sms']).default('note'),
  relatedTo: z.string().optional(),
  content: z.string().min(1),
});

export const createActivity = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const activity = await Activity.create({
    ...data,
    relatedTo: data.relatedTo || undefined,
    doneBy: req.user.id,
  });
  res.status(201).json({ activity });
});

export const listActivities = asyncHandler(async (req, res) => {
  const { relatedTo, page = 1, limit = 30 } = req.query;
  const filter = {};
  if (relatedTo) filter.relatedTo = relatedTo;
  const activities = await Activity.find(filter)
    .populate('doneBy', 'name')
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));
  res.json({ activities });
});

export const deleteActivity = asyncHandler(async (req, res) => {
  const activity = await Activity.findByIdAndDelete(req.params.id);
  if (!activity) return res.status(404).json({ error: 'Activity not found' });
  res.json({ success: true });
});
