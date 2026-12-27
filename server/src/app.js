import express from 'express';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import contact from './contact.js';
import admin from './admin.js';
import github from './github.js';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');

const app = express();
app.set('trust proxy', 1); // needed for correct rate limiting behind Render's proxy
app.use(helmet());
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/contact', contact);
app.use('/api/admin', admin);
app.use('/api/github', github);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

// In production, Express also serves the built React app.
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, req, res, next) => {
  if (!err.status || err.status >= 500) console.error(err);
  res.status(err.status || 500).json({ error: err.status === 400 ? 'Invalid request.' : 'Something went wrong on the server.' });
});

export default app;
