import { Router } from 'express';

const router = Router();
const HOUR = 60 * 60 * 1000;
let cache = { at: 0, repos: [] };

// Cached for an hour so visitors never hit GitHub's rate limit.
router.get('/', async (req, res) => {
  if (Date.now() - cache.at > HOUR) {
    try {
      const user = process.env.GITHUB_USERNAME || 'adityadahake25';
      const headers = { 'User-Agent': 'portfolio', Accept: 'application/vnd.github+json' };
      if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      const r = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=20`, { headers, signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error(`GitHub returned ${r.status}`);
      const repos = (await r.json())
        .filter((x) => !x.fork && x.name.toLowerCase() !== user.toLowerCase())
        .slice(0, 6)
        .map((x) => ({ name: x.name, description: x.description, language: x.language, stars: x.stargazers_count, url: x.html_url }));
      cache = { at: Date.now(), repos };
    } catch (err) {
      console.error('GitHub fetch failed:', err.message);
      cache.at = Date.now() - HOUR + 5 * 60 * 1000; // retry in 5 minutes, keep old data
    }
  }
  res.json({ repos: cache.repos });
});

export default router;
