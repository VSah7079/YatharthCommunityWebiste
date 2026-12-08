const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let HelpCase = null;

if (mongoose) {
  const HelpCaseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    beneficiary: { type: String, required: true },
    hospital: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    raisedAmount: { type: Number, default: 0 },
    donorsCount: { type: Number, default: 0 },
    urgency: { type: String, enum: ['HIGH / URGENT', 'MODERATE', 'LOW'], default: 'HIGH / URGENT' },
    verifiedBy: { type: String, required: true },
    proofDocuments: [{ type: String }],
    story: { type: String, required: true },
    status: { type: String, enum: ['active', 'funded', 'closed'], default: 'active' },
    donations: [{
      donorName: String,
      amount: Number,
      date: { type: Date, default: Date.now },
      receiptId: String
    }],
    createdAt: { type: Date, default: Date.now }
  });

  try { HelpCase = mongoose.model('HelpCase', HelpCaseSchema); }
  catch (e) { HelpCase = mongoose.models.HelpCase; }
}

module.exports = HelpCase;
