import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import assert from 'node:assert/strict';

const mem = await MongoMemoryServer.create();
process.env.MONGODB_URI = mem.getUri();
process.env.JWT_ACCESS_SECRET = 'test-access';
process.env.JWT_REFRESH_SECRET = 'test-refresh';
process.env.CLIENT_ORIGINS = 'http://localhost:3000';
process.env.ENABLE_JOBS = 'false';

const { connectDB } = await import('../src/config/db.js');
await connectDB();
const app = (await import('../src/server.js')).default;

let token = '';
let leadId = '';
let dealId = '';
let invoiceId = '';
let formSlug = '';

const bcrypt = await import('bcryptjs');
const User = (await import('../src/models/User.js')).default;
if (!(await User.findOne({ email: 'admin@vintorex.com' }))) {
  await User.create({
    name: 'Agency Manager',
    email: 'admin@vintorex.com',
    passwordHash: await bcrypt.default.hash('Vintorex@123', 10),
    role: 'super_admin',
  });
}
const sales = await User.create({
  name: 'Sales Executive',
  email: 'sales@vintorex.com',
  passwordHash: await bcrypt.default.hash('Vintorex@123', 10),
  role: 'sales',
});

// 1. Public lead capture
const leadRes = await request(app).post('/api/leads').send({
  name: 'Test Lead', email: 'test@example.com', phone: '+919999999999',
  company: 'Test Co', serviceInterestedIn: 'seo_sem', budgetRange: 'high',
  source: 'website', message: 'We want to rank higher in Coimbatore search results please.',
  consentGiven: true,
});
assert.equal(leadRes.status, 201);
assert.ok(leadRes.body.lead.score > 0);
leadId = leadRes.body.lead._id;
console.log('✓ public lead created, score =', leadRes.body.lead.score);

// 2. Auth required
assert.equal((await request(app).get('/api/leads')).status, 401);

// 3. Login admin
const login = await request(app).post('/api/auth/login').send({ email: 'admin@vintorex.com', password: 'Vintorex@123' });
assert.equal(login.status, 200);
token = login.body.accessToken;
assert.ok(token);
const auth = { Authorization: `Bearer ${token}` };

// 4. Leads list
const list = await request(app).get('/api/leads').set(auth);
assert.equal(list.status, 200);
assert.ok(list.body.leads.length >= 1);
console.log('✓ leads list, total =', list.body.total);

// 5. Pipeline aggregation
assert.ok(Array.isArray((await request(app).get('/api/leads/pipeline').set(auth)).body.pipeline));

// 6. Update stage
const upd = await request(app).patch(`/api/leads/${leadId}`).set(auth).send({ status: 'contacted' });
assert.equal(upd.body.lead.status, 'contacted');

// 7. Deals CRUD
const dealRes = await request(app).post('/api/deals').set(auth).send({ title: 'Acme Retainer', value: 480000, stage: 'proposal', owner: sales._id });
assert.equal(dealRes.status, 201);
dealId = dealRes.body.deal._id;
assert.equal((await request(app).get('/api/deals').set(auth)).status, 200);
assert.ok(Array.isArray((await request(app).get('/api/deals/pipeline').set(auth)).body.pipeline));
await request(app).patch(`/api/deals/${dealId}`).set(auth).send({ stage: 'won' });
console.log('✓ deal created + moved to won');

// 8. Contacts / Companies
const comp = await request(app).post('/api/crm/companies').set(auth).send({ name: 'Acme India' });
assert.equal(comp.status, 201);
const cont = await request(app).post('/api/crm/contacts').set(auth).send({ firstName: 'Priya', email: 'priya@acme.com', company: comp.body.company._id });
assert.equal(cont.status, 201);
assert.equal((await request(app).get('/api/crm/contacts').set(auth)).status, 200);
console.log('✓ company + contact created');

// 9. Tasks
const task = await request(app).post('/api/tasks').set(auth).send({ title: 'Follow up Acme', assignedTo: sales._id, dueDate: new Date().toISOString() });
assert.equal(task.status, 201);
assert.equal((await request(app).get('/api/tasks').set(auth)).status, 200);
console.log('✓ task created');

// 10. Campaigns + ROI
const camp = await request(app).post('/api/campaigns').set(auth).send({ name: 'Google Q4', channel: 'google', spent: 10000 });
assert.equal(camp.status, 201);
assert.equal((await request(app).get('/api/campaigns/roi').set(auth)).status, 200);
console.log('✓ campaign + ROI endpoint');

// 11. Projects
const proj = await request(app).post('/api/projects').set(auth).send({ name: 'Acme Platform', client: (await User.findOne({ email: 'client@acme.com' }))?._id?.toString?.() || undefined });
assert.equal(proj.status, 201);
assert.equal((await request(app).get('/api/projects').set(auth)).status, 200);
console.log('✓ project created');

// 12. Invoices + payments
const inv = await request(app).post('/api/invoices').set(auth).send({
  client: (await User.findOne({ role: 'client' }))?._id?.toString?.() || undefined,
  lineItems: [{ description: 'SEO setup', quantity: 1, unitPrice: 100000 }],
  taxRate: 18,
});
assert.equal(inv.status, 201);
invoiceId = inv.body.invoice._id;
const pay = await request(app).post(`/api/invoices/${invoiceId}/payments`).set(auth).send({ amount: 50000, method: 'razorpay' });
assert.equal(pay.status, 201);
assert.ok(pay.body.invoice.amountPaid === 50000);
assert.equal(pay.body.invoice.status, 'partial');
console.log('✓ invoice + payment recorded (status=partial)');

// 13. Forms + public submission
const form = await request(app).post('/api/forms').set(auth).send({
  name: 'Demo LP', slug: 'demo-lp', source: 'meta_ads',
  fields: [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'email', label: 'Email', type: 'email', required: true }],
});
assert.equal(form.status, 201);
formSlug = form.body.form.slug;
const sub = await request(app).post(`/api/forms/${formSlug}/submit`).send({ name: 'LP Lead', email: 'lp@example.com' });
assert.equal(sub.status, 201);
assert.equal(sub.body.success, true);
console.log('✓ dynamic form submitted -> lead created');

// 14. Notifications
assert.equal((await request(app).get('/api/notifications').set(auth)).status, 200);
assert.equal((await request(app).get('/api/notifications/unread-count').set(auth)).status, 200);

// 15. Users (admin)
assert.equal((await request(app).get('/api/users').set(auth)).status, 200);
const newUser = await request(app).post('/api/users').set(auth).send({ name: 'New Rep', email: 'newrep@vintorex.com', password: 'Vintorex@123', role: 'sales' });
assert.equal(newUser.status, 201);
console.log('✓ users list + create');

// 16. Reports + Dashboard
assert.equal((await request(app).get('/api/reports').set(auth)).status, 200);
const dash = await request(app).get('/api/dashboard').set(auth);
assert.equal(dash.status, 200);
assert.ok(dash.body.counts);
console.log('✓ reports + dashboard, counts =', JSON.stringify(dash.body.counts));

// 17. Validation rejects bad lead
assert.equal((await request(app).post('/api/leads').send({ name: '' })).status, 400);

console.log('\nALL CRM API TESTS PASSED ✅');

await mongoose.disconnect();
await mem.stop();
process.exit(0);
