import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';
import Message from './Message.js';
import { notify } from './notify.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again in 15 minutes.' },
});

router.post('/', limiter, async (req, res, next) => {
  const { name, email, message, website } = req.body || {};
  if (website) return res.status(201).json({ ok: true }); // spam bots fill the hidden field
  if (![name, email, message].every((v) => typeof v === 'string')) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  const doc = new Message({ name, email, message });
  try {
    await doc.validate();
  } catch {
    return res.status(400).json({ error: 'Check your name, email and message (at least 10 characters).' });
  }
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'The inbox is offline right now.' });
  try {
    await doc.save();
    await notify(doc); // serverless hosts stop work once the response is sent
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
