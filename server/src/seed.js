import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Lead from './models/Lead.js';
import Campaign from './models/Campaign.js';
import Company from './models/Company.js';
import Contact from './models/Contact.js';
import Deal from './models/Deal.js';
import Task from './models/Task.js';
import Project from './models/Project.js';
import Invoice from './models/Invoice.js';
import Activity from './models/Activity.js';
import { calculateLeadScore } from './services/leadScoring.js';
import { ROLES, LEAD_SOURCES, SERVICE_CATEGORIES } from './config/constants.js';

const PW = 'Vintorex@123';

async function seed() {
  await connectDB();

  const mkUser = async (u) =>
    User.findOneAndUpdate(
      { email: u.email },
      { ...u, passwordHash: await bcrypt.hash(PW, 10) },
      { upsert: true, new: true }
    );

  const admin = await mkUser({
    name: 'Agency Manager',
    email: 'admin@vintorex.com',
    role: ROLES.SUPER_ADMIN,
    phone: '+918667209838',
  });
  const sales = await mkUser({ name: 'Sales Executive', email: 'sales@vintorex.com', role: ROLES.SALES });
  const support = await mkUser({ name: 'Support Lead', email: 'support@vintorex.com', role: ROLES.SUPPORT });
  const client = await mkUser({ name: 'Client — Acme', email: 'client@acme.com', role: ROLES.CLIENT, company: 'Acme India Pvt Ltd' });
  console.log('Seeded users (admin/sales/support/client) — password:', PW);

  const campaign = await Campaign.findOneAndUpdate(
    { name: 'Meta Launch Q3' },
    { name: 'Meta Launch Q3', channel: 'meta', utmSource: 'facebook', utmCampaign: 'launch', budget: 50000, spent: 21000 },
    { upsert: true, new: true }
  );

  const company = await Company.findOneAndUpdate(
    { name: 'Acme India Pvt Ltd' },
    { name: 'Acme India Pvt Ltd', industry: 'Manufacturing', website: 'https://acme-india.com', owner: admin._id },
    { upsert: true, new: true }
  );

  const contact = await Contact.findOneAndUpdate(
    { email: 'priya@acme-india.com' },
    { firstName: 'Priya', lastName: 'Rao', email: 'priya@acme-india.com', jobTitle: 'Marketing Head', company: company._id, owner: sales._id },
    { upsert: true, new: true }
  );

  const sampleLeads = [
    {
      name: 'Priya Manufacturing',
      email: 'priya@acme-india.com',
      phone: '+919900112233',
      company: 'Acme India Pvt Ltd',
      serviceInterestedIn: SERVICE_CATEGORIES[3],
      budgetRange: 'high',
      message: 'We need SEO and Google Ads to grow B2B leads across Tamil Nadu.',
      source: LEAD_SOURCES[2],
      campaignId: campaign._id,
      consentGiven: true,
      status: 'qualified',
    },
    {
      name: 'Rahul Verma',
      email: 'rahul@startup.io',
      phone: '+919811223344',
      company: 'Startup.io',
      serviceInterestedIn: SERVICE_CATEGORIES[0],
      budgetRange: 'medium',
      message: 'Full stack web app for our internal ops.',
      source: LEAD_SOURCES[0],
      consentGiven: true,
      status: 'contacted',
    },
    {
      name: 'Newsletter Subscriber',
      email: 'reader@example.com',
      source: LEAD_SOURCES[5],
      serviceInterestedIn: SERVICE_CATEGORIES[7],
      consentGiven: true,
      message: 'Signed up for updates.',
      status: 'new',
    },
  ];

  for (const l of sampleLeads) {
    const score = calculateLeadScore(l);
    await Lead.findOneAndUpdate(
      { email: l.email },
      { ...l, score, assignedTo: sales._id },
      { upsert: true, new: true }
    );
  }
  console.log('Seeded', sampleLeads.length, 'sample leads');

  const deal = await Deal.findOneAndUpdate(
    { title: 'Acme SEO + Ads Retainer' },
    { title: 'Acme SEO + Ads Retainer', lead: (await Lead.findOne({ email: 'priya@acme-india.com' }))._id, owner: sales._id, stage: 'proposal', value: 480000, currency: 'INR', probability: 60, expectedCloseDate: new Date(Date.now() + 20 * 864e5) },
    { upsert: true, new: true }
  );

  await Task.findOneAndUpdate(
    { title: 'Send proposal to Acme' },
    { title: 'Send proposal to Acme', relatedTo: { kind: 'deal', id: deal._id }, assignedTo: sales._id, dueDate: new Date(Date.now() + 2 * 864e5), priority: 'high', status: 'open' },
    { upsert: true, new: true }
  );

  const project = await Project.findOneAndUpdate(
    { name: 'Acme Web Platform' },
    {
      name: 'Acme Web Platform',
      client: client._id,
      company: company._id,
      owner: support._id,
      members: [support._id],
      status: 'active',
      startDate: new Date(),
      dueDate: new Date(Date.now() + 60 * 864e5),
      milestones: [
        { title: 'Discovery & wireframes', status: 'done' },
        { title: 'Build MVP', status: 'in_progress', dueDate: new Date(Date.now() + 30 * 864e5) },
        { title: 'Launch', status: 'pending' },
      ],
    },
    { upsert: true, new: true }
  );

  const invoice = await Invoice.findOneAndUpdate(
    { number: 'INV-SEED01' },
    {
      number: 'INV-SEED01',
      client: client._id,
      company: company._id,
      deal: deal._id,
      issuedDate: new Date(),
      dueDate: new Date(Date.now() + 15 * 864e5),
      currency: 'INR',
      lineItems: [{ description: 'SEO + Ads setup', quantity: 1, unitPrice: 240000 }],
      taxRate: 18,
      amountPaid: 0,
      status: 'sent',
    },
    { upsert: true, new: true }
  );

  await Activity.findOneAndUpdate(
    { content: 'Kickoff call with Acme marketing team' },
    { type: 'call', relatedTo: (await Lead.findOne({ email: 'priya@acme-india.com' }))._id, content: 'Kickoff call with Acme marketing team', doneBy: sales._id },
    { upsert: true, new: true }
  );

  console.log('\nSeed complete. Logins:');
  console.log('  admin@vintorex.com  /', PW, '(super_admin)');
  console.log('  sales@vintorex.com   /', PW, '(sales)');
  console.log('  support@vintorex.com /', PW, '(support)');
  console.log('  client@acme.com       /', PW, '(client)');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
