import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    industry: { type: String },
    website: { type: String },
    address: { type: String },
    phone: { type: String },
    notes: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Company = mongoose.model('Company', companySchema);
export default Company;
