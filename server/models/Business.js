const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let Business = null;

if (mongoose) {
  const BusinessSchema = new mongoose.Schema({
    name: { type: String, required: true },
    owner: { type: String, required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    category: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    rating: { type: Number, default: 4.8 },
    reviewsCount: { type: Number, default: 1 },
    verified: { type: Boolean, default: true },
    description: { type: String, required: true },
    tags: [{ type: String }],
    inquiries: [{
      fromUser: String,
      message: String,
      date: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now }
  });

  try { Business = mongoose.model('Business', BusinessSchema); }
  catch (e) { Business = mongoose.models.Business; }
}

module.exports = Business;
