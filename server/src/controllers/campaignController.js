import { z } from 'zod';
import Campaign from '../models/Campaign.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const schema = z.object({
  name: z.string().min(2),
  channel: z.enum(['meta', 'google', 'organic', 'referral', 'email']).default('organic'),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  budget: z.number().min(0).default(0),
  spent: z.number().min(0).default(0),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().default(true),
});

export const createCampaign = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const campaign = await Campaign.create({
    ...data,
    startDate: data.startDate ? new Date(data.startDate) : undefined,
    endDate: data.endDate ? new Date(data.endDate) : undefined,
  });
  res.status(201).json({ campaign });
});

export const listCampaigns = asyncHandler(async (req, res) => {
  const campaigns = await Campaign.find().sort({ createdAt: -1 });
  res.json({ campaigns });
});

export const getCampaign = asyncHandler(async (req, res) => {
  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
  res.json({ campaign });
});

export const updateCampaign = asyncHandler(async (req, res) => {
  const data = schema.partial().parse(req.body);
  const campaign = await Campaign.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
  res.json({ campaign });
});

export const deleteCampaign = asyncHandler(async (req, res) => {
  const campaign = await Campaign.findByIdAndDelete(req.params.id);
  if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
  res.json({ success: true });
});

// Campaign ROI: spend vs. attributed won deal value + lead counts.
export const campaignRoi = asyncHandler(async (req, res) => {
  const [{ default: Lead }, { default: Deal }] = await Promise.all([
    import('../models/Lead.js'),
    import('../models/Deal.js'),
  ]);
  const campaigns = await Campaign.find();
  const rows = [];
  for (const c of campaigns) {
    const leads = await Lead.countDocuments({ campaignId: c._id });
    const deals = await Deal.find({ lead: { $in: (await Lead.find({ campaignId: c._id }, '_id')).map((l) => l._id) } });
    const wonValue = deals.filter((d) => d.stage === 'won').reduce((s, d) => s + d.value, 0);
    rows.push({
      id: c._id,
      name: c.name,
      channel: c.channel,
      spent: c.spent,
      leads,
      wonValue,
      roi: c.spent ? +(wonValue / c.spent).toFixed(2) : null,
    });
  }
  res.json({ campaigns: rows });
});
