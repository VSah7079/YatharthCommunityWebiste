const mongoose = (() => {
  try { return require('mongoose'); } catch (e) { return null; }
})();

let Event = null;

if (mongoose) {
  const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    mode: { type: String, enum: ['In-Person', 'Online / Virtual', 'In-Person + Live Webcast'], default: 'In-Person' },
    registeredCount: { type: Number, default: 0 },
    maxSeats: { type: Number, default: 500 },
    speakers: [{ type: String }],
    agenda: { type: String, required: true },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now }
  });

  try { Event = mongoose.model('Event', EventSchema); }
  catch (e) { Event = mongoose.models.Event; }
}

module.exports = Event;
