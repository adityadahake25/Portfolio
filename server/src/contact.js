import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';
import Message from './Message.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again in 15 minutes.' },
});

// Optional email alert through Resend's HTTPS API (works on hosts that block SMTP).
async function notify({ name, email, message }) {
  const { RESEND_API_KEY, NOTIFY_EMAIL } = process.env;
  if (!RESEND_API_KEY || !NOTIFY_EMAIL) return;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [NOTIFY_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend returned ${res.status}`);
}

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
    notify(doc).catch((err) => console.error('Email alert failed:', err.message));
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
