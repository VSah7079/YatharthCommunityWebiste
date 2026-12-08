const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let MatrimonialProfile = null;

if (mongoose) {
  const MatrimonialSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    gender: { type: String, enum: ['bride', 'groom'], required: true },
    age: { type: Number, required: true },
    height: { type: String, required: true },
    photo: { type: String },
    profession: { type: String, required: true },
    income: { type: String },
    education: { type: String, required: true },
    gotra: { type: String, required: true },
    nativePlace: { type: String, required: true },
    currentCity: { type: String, required: true },
    familyBackground: { type: String },
    preferences: { type: String },
    isVerified: { type: Boolean, default: true },
    shielded: { type: Boolean, default: true },
    interestsReceived: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now }
  });

  try { MatrimonialProfile = mongoose.model('MatrimonialProfile', MatrimonialSchema); }
  catch (e) { MatrimonialProfile = mongoose.models.MatrimonialProfile; }
}

module.exports = MatrimonialProfile;
