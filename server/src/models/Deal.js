import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    stage: {
      type: String,
      enum: ['new', 'qualified', 'proposal', 'negotiation', 'won', 'lost'],
      default: 'new',
    },
    value: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
    probability: { type: Number, min: 0, max: 100, default: 10 },
    expectedCloseDate: { type: Date },
  },
  { timestamps: true }
);

const Deal = mongoose.model('Deal', dealSchema);
export default Deal;
