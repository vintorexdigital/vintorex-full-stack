import { z } from 'zod';
import Form from '../models/Form.js';
import Lead from '../models/Lead.js';
import { calculateLeadScore, pickAssignee } from '../services/leadScoring.js';
import User from '../models/User.js';
import { onLeadCreated } from '../services/automation.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const fieldSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(['text', 'email', 'tel', 'textarea', 'select', 'checkbox', 'number', 'date']).default('text'),
  required: z.boolean().default(false),
  options: z.array(z.string()).default([]),
  placeholder: z.string().optional(),
});

const schema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  description: z.string().optional(),
  fields: z.array(fieldSchema).min(1),
  submitText: z.string().optional(),
  thankYouMessage: z.string().optional(),
  source: z.string().optional(),
  utmTemplate: z.string().optional(),
  isActive: z.boolean().default(true),
});

export const createForm = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const form = await Form.create(data);
  res.status(201).json({ form });
});

export const listForms = asyncHandler(async (req, res) => {
  const forms = await Form.find().sort({ createdAt: -1 });
  res.json({ forms });
});

export const getForm = asyncHandler(async (req, res) => {
  const form = await Form.findOne({ slug: req.params.slug });
  if (!form) return res.status(404).json({ error: 'Form not found' });
  res.json({ form });
});

export const updateForm = asyncHandler(async (req, res) => {
  const data = schema.partial().parse(req.body);
  const form = await Form.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!form) return res.status(404).json({ error: 'Form not found' });
  res.json({ form });
});

export const deleteForm = asyncHandler(async (req, res) => {
  const form = await Form.findByIdAndDelete(req.params.id);
  if (!form) return res.status(404).json({ error: 'Form not found' });
  res.json({ success: true });
});

// Public submission endpoint: renders form fields -> creates a Lead.
export const submitForm = asyncHandler(async (req, res) => {
  const form = await Form.findOne({ slug: req.params.slug, isActive: true });
  if (!form) return res.status(404).json({ error: 'Form not found or inactive' });

  const errors = [];
  const customFields = {};
  for (const f of form.fields) {
    const val = req.body[f.key];
    if (f.required && (val === undefined || val === '' || (Array.isArray(val) && val.length === 0))) {
      errors.push(`${f.label} is required`);
      continue;
    }
    if (val !== undefined && val !== '') customFields[f.key] = String(val);
  }
  if (errors.length) return res.status(400).json({ error: 'Validation failed', issues: errors });

  const name = customFields.name || customFields.fullName || (customFields.firstName || '') + ' ' + (customFields.lastName || '');
  const score = calculateLeadScore({
    name: name.trim() || 'Form Lead',
    phone: customFields.phone,
    company: customFields.company,
    budgetRange: customFields.budgetRange,
    source: form.source || 'website',
    message: customFields.message,
  });

  const reps = await User.find({ role: 'sales', isActive: true }).sort({ createdAt: 1 });
  const lastIndex = parseInt(process.env.LAST_ASSIGNED_INDEX || '-1', 10);
  const picked = pickAssignee(reps.map((r) => r._id), lastIndex);
  const assignee = picked?.assignee ?? null;
  if (picked) process.env.LAST_ASSIGNED_INDEX = String(picked.nextIndex);

  const lead = await Lead.create({
    name: name.trim() || 'Form Lead',
    email: customFields.email,
    phone: customFields.phone,
    company: customFields.company,
    source: form.source || 'website',
    message: customFields.message,
    score,
    assignedTo: assignee,
    customFields,
    tags: ['form:' + form.slug],
  });

  await Form.findByIdAndUpdate(form._id, { $inc: { leadsCaptured: 1 } });

  await onLeadCreated(lead);

  res.status(201).json({ success: true, thankYou: form.thankYouMessage, leadId: lead._id });
});
