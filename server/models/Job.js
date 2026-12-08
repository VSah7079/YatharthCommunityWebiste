const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let Job = null;

if (mongoose) {
  const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    postedBy: { type: String, required: true },
    posterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    location: { type: String, required: true },
    salary: { type: String, required: true },
    experience: { type: String, required: true },
    category: { type: String, required: true },
    type: { type: String, default: 'Full-Time' },
    description: { type: String, required: true },
    postedDate: { type: String, default: 'Recently' },
    openings: { type: Number, default: 1 },
    referralIncentive: { type: String },
    applicants: [{
      applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      appliedAt: { type: Date, default: Date.now },
      status: { type: String, default: 'applied' }
    }],
    createdAt: { type: Date, default: Date.now }
  });

  try { Job = mongoose.model('Job', JobSchema); }
  catch (e) { Job = mongoose.models.Job; }
}

module.exports = Job;
