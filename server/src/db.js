import mongoose from 'mongoose';

mongoose.set('bufferCommands', false); // fail fast if the database is down

let pending;

// Reuses one connection across requests on serverless hosts.
export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri || mongoose.connection.readyState === 1) return;
  pending ||= mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 }).finally(() => { pending = undefined; });
  try {
    await pending;
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
  }
}
