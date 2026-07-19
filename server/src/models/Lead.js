import mongoose from 'mongoose';
import { LEAD_SOURCES, LEAD_STAGES, SERVICE_CATEGORIES } from '../config/constants.js';

const utmSchema = new mongoose.Schema(
  {
    source: String,
    medium: String,
    campaign: String,
    term: String,
    content: String,
  },
  { _id: false }
);

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    serviceInterestedIn: {
      type: String,
      enum: SERVICE_CATEGORIES,
    },
    budgetRange: {
      type: String,
      enum: ['low', 'medium', 'high', null],
      default: null,
    },
    message: { type: String },
    source: {
      type: String,
      enum: LEAD_SOURCES,
      default: 'website',
    },
    campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
    utm: utmSchema,
    score: { type: Number, default: 0, min: 0, max: 100 },
    status: {
      type: String,
      enum: LEAD_STAGES,
      default: 'new',
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    followUpDate: { type: Date },
    consentGiven: { type: Boolean, default: false },
    customFields: { type: Map, of: String, default: {} },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1 });
leadSchema.index({ assignedTo: 1 });
leadSchema.index({ createdAt: -1 });
leadSchema.index({ name: 'text', email: 'text', company: 'text' });

const Lead = mongoose.model('Lead', leadSchema);
export default Lead;
