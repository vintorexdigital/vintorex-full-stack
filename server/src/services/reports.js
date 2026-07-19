import Lead from '../models/Lead.js';
import Deal from '../models/Deal.js';
import Invoice from '../models/Invoice.js';
import Task from '../models/Task.js';
import Activity from '../models/Activity.js';

// Lead → client conversion funnel by stage.
export async function leadFunnel() {
  const rows = await Lead.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 }, avgScore: { $avg: '$score' } } },
    { $sort: { _id: 1 } },
  ]);
  return rows;
}

export async function leadsBySource() {
  return Lead.aggregate([
    { $group: { _id: '$source', count: { $sum: 1 }, avgScore: { $avg: '$score' } } },
    { $sort: { count: -1 } },
  ]);
}

export async function conversionRate() {
  const [total, won] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'won' }),
  ]);
  return { total, won, rate: total ? +(won / total).toFixed(3) : 0 };
}

export async function revenueSummary() {
  const [paid, outstanding, wonDeals] = await Promise.all([
    Invoice.aggregate([{ $match: { status: { $in: ['paid', 'partial'] } } }, { $group: { _id: null, sum: { $sum: '$amountPaid' } } }]),
    Invoice.aggregate([{ $match: { status: { $in: ['sent', 'partial', 'overdue'] } } }, { $group: { _id: null, sum: { $sum: { $subtract: ['$total', '$amountPaid'] } } } }]),
    Deal.aggregate([{ $match: { stage: 'won' } }, { $group: { _id: null, sum: { $sum: '$value' } } }]),
  ]);
  return {
    collected: paid[0]?.sum || 0,
    outstanding: outstanding[0]?.sum || 0,
    pipelineValue: wonDeals[0]?.sum || 0,
  };
}

export async function repLeaderboard() {
  return Lead.aggregate([
    { $match: { assignedTo: { $ne: null } } },
    { $group: { _id: '$assignedTo', leads: { $sum: 1 }, won: { $sum: { $cond: [{ $eq: ['$status', 'won'] }, 1, 0] } } } },
    { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'rep' } },
    { $unwind: '$rep' },
    { $project: { name: '$rep.name', email: '$rep.email', leads: 1, won: 1 } },
    { $sort: { won: -1, leads: -1 } },
  ]);
}

export async function tasksDue(recipientId) {
  const filter = { status: { $ne: 'done' }, dueDate: { $lte: new Date() } };
  if (recipientId) filter.assignedTo = recipientId;
  return Task.find(filter).populate('assignedTo', 'name').sort({ dueDate: 1 }).limit(10);
}

export async function dashboardOverview(recipientId) {
  const [funnel, sources, conv, revenue, leaderboard, tasks, counts] = await Promise.all([
    leadFunnel(),
    leadsBySource(),
    conversionRate(),
    revenueSummary(),
    recipientId ? [] : repLeaderboard(),
    tasksDue(recipientId),
    Promise.all([
      Lead.countDocuments(),
      Deal.countDocuments({ stage: { $ne: 'won' }, stage: { $ne: 'lost' } }),
      Invoice.countDocuments({ status: { $in: ['sent', 'overdue', 'partial'] } }),
      Task.countDocuments({ status: { $ne: 'done' } }),
    ]),
  ]);

  return {
    counts: {
      leads: counts[0],
      openDeals: counts[1],
      openInvoices: counts[2],
      openTasks: counts[3],
    },
    funnel,
    sources,
    conversion: conv,
    revenue,
    leaderboard,
    tasksDue: tasks,
  };
}

export async function activityFeed(limit = 15) {
  return Activity.find().populate('doneBy', 'name').populate('relatedTo').sort({ createdAt: -1 }).limit(limit);
}
