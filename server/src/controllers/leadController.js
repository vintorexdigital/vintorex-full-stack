import { z } from 'zod';
import Lead from '../models/Lead.js';
import User from '../models/User.js';
import { LEAD_SOURCES, LEAD_STAGES, SERVICE_CATEGORIES } from '../config/constants.js';
import { calculateLeadScore, pickAssignee } from '../services/leadScoring.js';
import { onLeadCreated } from '../services/automation.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const createLeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceInterestedIn: z.enum(SERVICE_CATEGORIES).optional(),
  budgetRange: z.enum(['low', 'medium', 'high']).optional(),
  message: z.string().optional(),
  source: z.enum(LEAD_SOURCES).default('website'),
  campaignId: z.string().optional(),
  utm: z
    .object({ source: z.string(), medium: z.string(), campaign: z.string() })
    .partial()
    .optional(),
  consentGiven: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const createLead = asyncHandler(async (req, res) => {
  const data = createLeadSchema.parse(req.body);

  const score = calculateLeadScore(data);

  // Round-robin assignment to active sales reps.
  const reps = await User.find({ role: 'sales', isActive: true }).sort({ createdAt: 1 });
  const lastIndex = parseInt(process.env.LAST_ASSIGNED_INDEX || '-1', 10);
  const picked = pickAssignee(
    reps.map((r) => r._id),
    lastIndex
  );
  const assignee = picked?.assignee ?? null;
  if (picked) process.env.LAST_ASSIGNED_INDEX = String(picked.nextIndex);

  const lead = await Lead.create({
    ...data,
    score,
    assignedTo: assignee,
    utm: data.utm || {},
  });

  // Fire automation: welcome + assignment notification + SLA reminder task.
  await onLeadCreated(lead);

  res.status(201).json({ lead });
});

export const listLeads = asyncHandler(async (req, res) => {
  const { status, assignedTo, search, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (search) filter.$text = { $search: search };

  const leads = await Lead.find(filter)
    .populate('assignedTo', 'name email')
    .populate('campaignId', 'name')
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  const total = await Lead.countDocuments(filter);
  res.json({ leads, total, page: Number(page), limit: Number(limit) });
});

export const getLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id)
    .populate('assignedTo', 'name email')
    .populate('campaignId', 'name');
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  res.json({ lead });
});

const updateLeadSchema = z.object({
  name: z.string().min(2).optional(),
  status: z.enum(LEAD_STAGES).optional(),
  assignedTo: z.string().optional(),
  score: z.number().min(0).max(100).optional(),
  followUpDate: z.string().optional(),
  budgetRange: z.enum(['low', 'medium', 'high']).optional(),
  tags: z.array(z.string()).optional(),
});

export const updateLead = asyncHandler(async (req, res) => {
  const data = updateLeadSchema.parse(req.body);
  const lead = await Lead.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  res.json({ lead });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  res.json({ success: true });
});

// Pipeline aggregation for the kanban board / funnel.
export const leadPipeline = asyncHandler(async (req, res) => {
  const pipeline = await Lead.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 }, avgScore: { $avg: '$score' } } },
    { $sort: { _id: 1 } },
  ]);
  res.json({ pipeline });
});
