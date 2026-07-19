import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    jobTitle: { type: String },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

contactSchema.virtual('fullName').get(function () {
  return [this.firstName, this.lastName].filter(Boolean).join(' ') || this.email;
});

contactSchema.index({ email: 1 });
contactSchema.index({ company: 1 });

const Contact = mongoose.model('Contact', contactSchema);
export default Contact;
