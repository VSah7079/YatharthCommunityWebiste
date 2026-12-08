const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let Connection = null;

if (mongoose) {
  const ConnectionSchema = new mongoose.Schema({
    requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    purpose: { 
      type: String, 
      enum: [
        'Career Referral & Guidance', 
        'Education & Exam Mentorship', 
        'Business Collaboration', 
        'Urgent Help & Blood Support', 
        'Matrimonial Alliance Inquiry', 
        'Community Networking'
      ], 
      required: true 
    },
    note: { type: String, required: true },
    status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
  });

  try { Connection = mongoose.model('Connection', ConnectionSchema); }
  catch (e) { Connection = mongoose.models.Connection; }
}

module.exports = Connection;
