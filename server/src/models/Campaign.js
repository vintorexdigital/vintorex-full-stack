import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    channel: {
      type: String,
      enum: ['meta', 'google', 'organic', 'referral', 'email'],
      default: 'organic',
    },
    utmSource: String,
    utmMedium: String,
    utmCampaign: String,
    budget: { type: Number, default: 0 },
    spent: { type: Number, default: 0 },
    startDate: { type: Date },
    endDate: { type: Date },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Campaign = mongoose.model('Campaign', campaignSchema);
export default Campaign;
