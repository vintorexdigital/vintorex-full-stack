import { z } from 'zod';
import Deal from '../models/Deal.js';
import { notify } from '../services/notifications.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const createSchema = z.object({
  title: z.string().min(2),
  lead: z.string().optional(),
  owner: z.string().optional(),
  stage: z.enum(['new', 'qualified', 'proposal', 'negotiation', 'won', 'lost']).default('new'),
  value: z.number().min(0).default(0),
  currency: z.string().default('INR'),
  probability: z.number().min(0).max(100).default(10),
  expectedCloseDate: z.string().optional(),
});

export const createDeal = asyncHandler(async (req, res) => {
  const data = createSchema.parse(req.body);
  const deal = await Deal.create({
    ...data,
    owner: data.owner || req.user.id,
    expectedCloseDate: data.expectedCloseDate ? new Date(data.expectedCloseDate) : undefined,
  });
  res.status(201).json({ deal });
});

export const listDeals = asyncHandler(async (req, res) => {
  const { stage, owner, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (stage) filter.stage = stage;
  if (owner) filter.owner = owner;

  const deals = await Deal.find(filter)
    .populate('owner', 'name email')
    .populate('lead', 'name company')
    .sort({ value: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));
  const total = await Deal.countDocuments(filter);
  res.json({ deals, total });
});

export const getDeal = asyncHandler(async (req, res) => {
  const deal = await Deal.findById(req.params.id)
    .populate('owner', 'name email')
    .populate('lead', 'name company');
  if (!deal) return res.status(404).json({ error: 'Deal not found' });
  res.json({ deal });
});

const updateSchema = createSchema.partial();

export const updateDeal = asyncHandler(async (req, res) => {
  const data = updateSchema.parse(req.body);
  const prev = await Deal.findById(req.params.id);
  if (!prev) return res.status(404).json({ error: 'Deal not found' });

  const deal = await Deal.findByIdAndUpdate(
    req.params.id,
    { ...data, expectedCloseDate: data.expectedCloseDate ? new Date(data.expectedCloseDate) : prev.expectedCloseDate },
    { new: true }
  );

  if (data.stage === 'won' && prev.stage !== 'won') {
    await notify({
      recipient: deal.owner,
      type: 'deal_won',
      title: `Deal won: ${deal.title}`,
      body: `${deal.value} ${deal.currency} closed.`,
      relatedTo: { kind: 'deal', id: deal._id },
    });
  }
  res.json({ deal });
});

export const deleteDeal = asyncHandler(async (req, res) => {
  const deal = await Deal.findByIdAndDelete(req.params.id);
  if (!deal) return res.status(404).json({ error: 'Deal not found' });
  res.json({ success: true });
});

// Pipeline grouped by stage for the kanban / forecast view.
export const dealPipeline = asyncHandler(async (req, res) => {
  const pipeline = await Deal.aggregate([
    { $group: { _id: '$stage', count: { $sum: 1 }, value: { $sum: '$value' }, avgProb: { $avg: '$probability' } } },
    { $sort: { _id: 1 } },
  ]);
  res.json({ pipeline });
});
