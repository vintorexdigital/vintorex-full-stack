import { z } from 'zod';
import Task from '../models/Task.js';
import { notify } from '../services/notifications.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const schema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  relatedTo: z.object({ kind: z.enum(['lead', 'deal', 'project', 'contact', 'company']), id: z.string() }).optional(),
  assignedTo: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  status: z.enum(['open', 'in_progress', 'done', 'cancelled']).default('open'),
});

export const createTask = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const task = await Task.create({
    ...data,
    assignedTo: data.assignedTo || req.user.id,
    createdBy: req.user.id,
    relatedTo: data.relatedTo,
    dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
  });

  if (data.assignedTo && data.assignedTo !== req.user.id) {
    await notify({
      recipient: data.assignedTo,
      type: 'task_due',
      title: `Task assigned: ${task.title}`,
      body: task.dueDate ? `Due ${new Date(task.dueDate).toISOString().slice(0, 10)}` : undefined,
      link: '/crm/tasks',
      relatedTo: { kind: 'task' in (data.relatedTo || {}) ? data.relatedTo.kind : 'lead', id: task._id },
    });
  }
  res.status(201).json({ task });
});

export const listTasks = asyncHandler(async (req, res) => {
  const { assignedTo, status, page = 1, limit = 30 } = req.query;
  const filter = {};
  if (assignedTo) filter.assignedTo = assignedTo;
  if (status) filter.status = status;
  const tasks = await Task.find(filter)
    .populate('assignedTo', 'name')
    .populate('createdBy', 'name')
    .sort({ dueDate: 1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));
  res.json({ tasks });
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id).populate('assignedTo', 'name');
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const data = schema.partial().parse(req.body);
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { ...data, dueDate: data.dueDate ? new Date(data.dueDate) : undefined },
    { new: true }
  );
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ success: true });
});
