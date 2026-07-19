import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    deal: { type: mongoose.Schema.Types.ObjectId, ref: 'Deal' },
    issuedDate: { type: Date, default: Date.now },
    dueDate: { type: Date },
    currency: { type: String, default: 'INR' },
    lineItems: [
      {
        description: String,
        quantity: { type: Number, default: 1 },
        unitPrice: { type: Number, default: 0 },
      },
    ],
    taxRate: { type: Number, default: 0 },
    amountPaid: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['draft', 'sent', 'paid', 'partial', 'overdue', 'cancelled'],
      default: 'draft',
    },
    notes: { type: String },
  },
  { timestamps: true }
);

invoiceSchema.virtual('subtotal').get(function () {
  return (this.lineItems || []).reduce((s, i) => s + i.quantity * i.unitPrice, 0);
});
invoiceSchema.virtual('total').get(function () {
  return this.subtotal + this.subtotal * (this.taxRate || 0) / 100;
});
invoiceSchema.virtual('balanceDue').get(function () {
  return Math.max(0, this.total - (this.amountPaid || 0));
});

invoiceSchema.index({ client: 1, status: 1 });
invoiceSchema.index({ status: 1 });

const Invoice = mongoose.model('Invoice', invoiceSchema);
export default Invoice;
