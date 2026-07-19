import { z } from 'zod';
import Invoice from '../models/Invoice.js';
import Payment from '../models/Payment.js';
import { notify } from '../services/notifications.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

function nextInvoiceNumber() {
  return `INV-${Date.now().toString().slice(-6)}`;
}

const lineItemSchema = z.object({
  description: z.string(),
  quantity: z.number().min(1).default(1),
  unitPrice: z.number().min(0).default(0),
});

const schema = z.object({
  client: z.string().optional(),
  company: z.string().optional(),
  deal: z.string().optional(),
  issuedDate: z.string().optional(),
  dueDate: z.string().optional(),
  currency: z.string().default('INR'),
  lineItems: z.array(lineItemSchema).default([]),
  taxRate: z.number().min(0).default(0),
  amountPaid: z.number().min(0).default(0),
  status: z.enum(['draft', 'sent', 'paid', 'partial', 'overdue', 'cancelled']).default('draft'),
  notes: z.string().optional(),
});

export const createInvoice = asyncHandler(async (req, res) => {
  const data = schema.parse(req.body);
  const invoice = await Invoice.create({
    number: nextInvoiceNumber(),
    ...data,
    issuedDate: data.issuedDate ? new Date(data.issuedDate) : undefined,
    dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
  });
  res.status(201).json({ invoice });
});

export const listInvoices = asyncHandler(async (req, res) => {
  const { status, client } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (client) filter.client = client;
  const invoices = await Invoice.find(filter)
    .populate('client', 'name email')
    .populate('company', 'name')
    .sort({ issuedDate: -1 });
  res.json({ invoices });
});

export const getInvoice = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findById(req.params.id)
    .populate('client', 'name email')
    .populate('company', 'name');
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  res.json({ invoice });
});

export const updateInvoice = asyncHandler(async (req, res) => {
  const data = schema.partial().parse(req.body);
  const invoice = await Invoice.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  res.json({ invoice });
});

export const deleteInvoice = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findByIdAndDelete(req.params.id);
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  res.json({ success: true });
});

// Record a payment; recomputes invoice status + balance.
export const recordPayment = asyncHandler(async (req, res) => {
  const data = z
    .object({
      amount: z.number().min(0.01),
      method: z.enum(['razorpay', 'stripe', 'bank_transfer', 'cash', 'other']).default('razorpay'),
      transactionId: z.string().optional(),
      paidAt: z.string().optional(),
    })
    .parse(req.body);

  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });

  const payment = await Payment.create({
    invoice: invoice._id,
    amount: data.amount,
    method: data.method,
    transactionId: data.transactionId,
    paidAt: data.paidAt ? new Date(data.paidAt) : undefined,
    recordedBy: req.user.id,
  });

  const totalPaid = invoice.amountPaid + data.amount;
  let status = invoice.status;
  if (totalPaid >= invoice.total) status = 'paid';
  else if (totalPaid > 0) status = 'partial';
  await Invoice.findByIdAndUpdate(invoice._id, { amountPaid: totalPaid, status });

  if (invoice.client) {
    await notify({
      recipient: invoice.client,
      type: 'system',
      title: `Payment received for ${invoice.number}`,
      body: `${data.amount} ${invoice.currency} recorded.`,
      channel: 'email',
      relatedTo: { kind: 'invoice', id: invoice._id },
    });
  }
  res.status(201).json({ payment, invoice: await Invoice.findById(invoice._id) });
});

export const listPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find().populate('invoice', 'number').sort({ paidAt: -1 });
  res.json({ payments });
});
