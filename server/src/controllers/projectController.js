import { z } from 'zod';
import Project from '../models/Project.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const milestoneSchema = z.object({
  title: z.string().min(1),
  dueDate: z.string().optional(),
  status: z.enum(['pending', 'in_progress', 'done']).default('pending'),
});

const schema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  client: z.string().optional(),
  company: z.string().optional(),
  owner: z.string().optional(),
  members: z.array(z.string()).optional(),
  status: z.enum(['planning', 'active', 'on_hold', 'completed', 'cancelled']).default('planning'),
  startDate: z.string().optional(),
  dueDate: z.string().optional(),
  milestones: z.array(milestoneSchema).optional(),
});

export const createProject = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const project = await Project.create({
    ...data,
    owner: data.owner || req.user.id,
    startDate: data.startDate ? new Date(data.startDate) : undefined,
    dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    milestones: (data.milestones || []).map((m) => ({
      ...m,
      dueDate: m.dueDate ? new Date(m.dueDate) : undefined,
    })),
  });
  res.status(201).json({ project });
});

export const listProjects = asyncHandler(async (req, res) => {
  const { status, client } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (client) filter.client = client;
  const projects = await Project.find(filter)
    .populate('owner', 'name')
    .populate('client', 'name email')
    .sort({ updatedAt: -1 });
  res.json({ projects });
});

export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('owner', 'name')
    .populate('client', 'name email')
    .populate('members', 'name');
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json({ project });
});

export const updateProject = asyncHandler(async (req, res) => {
  const data = schema.partial().parse(req.body);
  const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json({ project });
});

// Add / update a milestone on a project.
export const addMilestone = asyncHandler(async (req, res) => {
  const data = milestoneSchema.parse(req.body);
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { $push: { milestones: { ...data, dueDate: data.dueDate ? new Date(data.dueDate) : undefined } } },
    { new: true }
  );
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.status(201).json({ project });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json({ success: true });
});
