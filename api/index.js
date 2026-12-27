// Vercel entry point. Local development and other hosts use server/src/index.js.
import app from '../server/src/app.js';
import { connectDb } from '../server/src/db.js';

export default async function handler(req, res) {
  await connectDb();
  return app(req, res);
}
