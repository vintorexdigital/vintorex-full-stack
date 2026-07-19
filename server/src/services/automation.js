import Lead from '../models/Lead.js';
import Task from '../models/Task.js';
import { notify } from './notifications.js';

const CONTACT_SLA_HOURS = Number(process.env.LEAD_CONTACT_SLA_HOURS || 24);
const STALE_DAYS = Number(process.env.LEAD_STALE_DAYS || 14);

// Run immediately after a lead is created.
export async function onLeadCreated(lead) {
  // Welcome / acknowledgement notification to the assignee (and a task to follow up).
  if (lead.assignedTo) {
    await notify({
      recipient: lead.assignedTo,
      type: 'lead_assigned',
      title: `New lead assigned: ${lead.name}`,
      body: `${lead.company || lead.name} — score ${lead.score}. Source: ${lead.source}.`,
      link: `/crm/leads/${lead._id}`,
      relatedTo: { kind: 'lead', id: lead._id },
    });
  }

  // Auto reminder task if not contacted within SLA.
  if (lead.assignedTo) {
    const due = new Date(Date.now() + CONTACT_SLA_HOURS * 3600 * 1000);
    await Task.create({
      title: `Contact ${lead.name} (SLA ${CONTACT_SLA_HOURS}h)`,
      relatedTo: { kind: 'lead', id: lead._id },
      assignedTo: lead.assignedTo,
      dueDate: due,
      priority: lead.score >= 70 ? 'high' : 'medium',
    });
  }
}

// Scheduled: flag leads that breached the contact SLA without activity.
export async function enforceContactSla() {
  const since = new Date(Date.now() - CONTACT_SLA_HOURS * 3600 * 1000);
  const stale = await Lead.find({
    status: 'new',
    createdAt: { $lt: since },
    assignedTo: { $ne: null },
  }).populate('assignedTo', 'name');
  for (const lead of stale) {
    await notify({
      recipient: lead.assignedTo._id,
      type: 'task_due',
      title: `Lead not contacted: ${lead.name}`,
      body: `Created ${lead.createdAt.toISOString()} — beyond ${CONTACT_SLA_HOURS}h SLA.`,
      link: `/crm/leads/${lead._id}`,
      relatedTo: { kind: 'lead', id: lead._id },
    });
  }
  return stale.length;
}

// Scheduled: move leads with no activity in STALE_DAYS to 'lost'.
export async function autoCloseStaleLeads() {
  const since = new Date(Date.now() - STALE_DAYS * 24 * 3600 * 1000);
  const res = await Lead.updateMany(
    { status: { $in: ['new', 'contacted', 'qualified'] }, updatedAt: { $lt: since } },
    { $set: { status: 'lost' } }
  );
  return res.modifiedCount;
}
