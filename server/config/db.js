// ==========================================================================
// Database Configuration (Mongoose + MongoDB with Resilient Fallback)
// ==========================================================================

let mongoose = null;
try {
  mongoose = require('mongoose');
} catch (e) {
  // If mongoose is not installed yet
}

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/samaj_connect';

  if (!mongoose) {
    console.log('[Database] Mongoose package not yet installed. Running in graceful in-memory mock mode.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to MongoDB at ${uri}.`);
    console.warn(`[MongoDB Notice] Falling back to high-fidelity seed store. Server will continue operating seamlessly.`);
    return false;
  }
};

module.exports = connectDB;
