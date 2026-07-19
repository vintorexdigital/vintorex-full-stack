import { z } from 'zod';
import Contact from '../models/Contact.js';
import Company from '../models/Company.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

const companySchema = z.object({
  name: z.string().min(2),
  industry: z.string().optional(),
  website: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  notes: z.string().optional(),
  owner: z.string().optional(),
});

export const createCompany = asyncHandler(async (req, res) => {
  const data = companySchema.parse(req.body);
  const company = await Company.create({ ...data, owner: data.owner || req.user.id });
  res.status(201).json({ company });
});

export const listCompanies = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const filter = search ? { name: { $regex: search, $options: 'i' } } : {};
  const companies = await Company.find(filter).populate('owner', 'name').sort({ name: 1 });
  res.json({ companies });
});

export const getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id).populate('owner', 'name');
  if (!company) return res.status(404).json({ error: 'Company not found' });
  res.json({ company });
});

export const updateCompany = asyncHandler(async (req, res) => {
  const data = companySchema.partial().parse(req.body);
  const company = await Company.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!company) return res.status(404).json({ error: 'Company not found' });
  res.json({ company });
});

export const deleteCompany = asyncHandler(async (req, res) => {
  const company = await Company.findByIdAndDelete(req.params.id);
  if (!company) return res.status(404).json({ error: 'Company not found' });
  res.json({ success: true });
});

const contactSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  company: z.string().optional(),
  lead: z.string().optional(),
  owner: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const createContact = asyncHandler(async (req, res) => {
  const data = contactSchema.parse(req.body);
  const contact = await Contact.create({ ...data, owner: data.owner || req.user.id });
  res.status(201).json({ contact });
});

export const listContacts = asyncHandler(async (req, res) => {
  const { company, search } = req.query;
  const filter = {};
  if (company) filter.company = company;
  if (search) filter.$or = [
    { firstName: { $regex: search, $options: 'i' } },
    { lastName: { $regex: search, $options: 'i' } },
    { email: { $regex: search, $options: 'i' } },
  ];
  const contacts = await Contact.find(filter)
    .populate('company', 'name')
    .populate('owner', 'name')
    .sort({ createdAt: -1 });
  res.json({ contacts });
});

export const getContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id).populate('company', 'name');
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json({ contact });
});

export const updateContact = asyncHandler(async (req, res) => {
  const data = contactSchema.partial().parse(req.body);
  const contact = await Contact.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json({ contact });
});

export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json({ success: true });
});
