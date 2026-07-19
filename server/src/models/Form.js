import mongoose from 'mongoose';

// Dynamic form builder schema (lead-gen landing pages, surveys).
const fieldSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    label: { type: String, required: true },
    type: {
      type: String,
      enum: ['text', 'email', 'tel', 'textarea', 'select', 'checkbox', 'number', 'date'],
      default: 'text',
    },
    required: { type: Boolean, default: false },
    options: { type: [String], default: [] },
    placeholder: { type: String },
  },
  { _id: false }
);

const formSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    fields: [fieldSchema],
    submitText: { type: String, default: 'Submit' },
    thankYouMessage: { type: String, default: 'Thanks! We will be in touch.' },
    source: { type: String, default: 'website' },
    utmTemplate: { type: String },
    isActive: { type: Boolean, default: true },
    leadsCaptured: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Form = mongoose.model('Form', formSchema);
export default Form;
