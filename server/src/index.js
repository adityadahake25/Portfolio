import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const port = process.env.PORT || 5000;
mongoose.set('bufferCommands', false); // fail fast if the database is down

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection failed:', err.message));
} else {
  console.warn('MONGODB_URI is not set: the contact form will not save messages.');
}
