const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let UserSchema = null;
let User = null;

if (mongoose) {
  UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, sparse: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['member', 'super_admin', 'moderator', 'verification_officer'], default: 'member' },
    isVerified: { type: Boolean, default: false },
    verificationTier: { type: String, default: 'Standard Member' },
    avatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
    cover: { type: String, default: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80' },
    state: { type: String, default: 'Bihar' },
    district: { type: String, required: true },
    village: { type: String },
    gotra: { type: String, default: 'Kashyap' },
    profession: { type: String, required: true },
    company: { type: String },
    education: { type: String },
    bio: { type: String },
    purposes: [{ type: String }],
    bloodGroup: { type: String, default: 'O+' },
    isBloodDonor: { type: Boolean, default: false },
    privacySettings: {
      phoneVisibility: { type: String, enum: ['public', 'connections', 'private'], default: 'private' },
      emailVisibility: { type: String, enum: ['public', 'connections', 'private'], default: 'connections' },
      addressVisibility: { type: String, enum: ['public', 'connections', 'private'], default: 'private' },
      matrimonialVisible: { type: Boolean, default: false }
    },
    stats: {
      connections: { type: Number, default: 0 },
      referralsGiven: { type: Number, default: 0 },
      mentorshipSessions: { type: Number, default: 0 },
      donationsCount: { type: Number, default: 0 }
    },
    badges: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
  });

  try {
    User = mongoose.model('User', UserSchema);
  } catch (e) {
    User = mongoose.models.User;
  }
}

module.exports = User;
