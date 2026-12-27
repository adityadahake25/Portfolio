import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createHash, timingSafeEqual } from 'node:crypto';
import mongoose from 'mongoose';
import Message from './Message.js';

const router = Router();
const hash = (value) => createHash('sha256').update(value).digest();

// Only failed attempts count, which slows down key guessing.
router.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: 'Too many attempts. Try again in 15 minutes.' },
}));

router.use((req, res, next) => {
  const key = process.env.ADMIN_KEY;
  if (!key || key.length < 16) return res.status(503).json({ error: 'Set an ADMIN_KEY of at least 16 characters on the server.' });
  const given = (req.get('authorization') || '').replace(/^Bearer /, '');
  if (!timingSafeEqual(hash(given), hash(key))) return res.status(401).json({ error: 'Wrong admin key.' });
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Database is not connected.' });
  next();
});

router.get('/messages', async (req, res, next) => {
  try {
    res.json({ messages: await Message.find().sort({ createdAt: -1 }).limit(200).lean() });
  } catch (err) { next(err); }
});

router.delete('/messages/:id', async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'Message not found.' });
  try {
    const gone = await Message.findByIdAndDelete(req.params.id);
    res.status(gone ? 200 : 404).json(gone ? { ok: true } : { error: 'Message not found.' });
  } catch (err) { next(err); }
});

export default router;
