const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let BloodDonor = null;

if (mongoose) {
  const BloodDonorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], required: true },
    district: { type: String, required: true },
    phone: { type: String, required: true },
    lastDonated: { type: String, default: '3 months ago' },
    available: { type: Boolean, default: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  });

  try { BloodDonor = mongoose.model('BloodDonor', BloodDonorSchema); }
  catch (e) { BloodDonor = mongoose.models.BloodDonor; }
}

module.exports = BloodDonor;
