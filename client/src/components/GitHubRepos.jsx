import { useEffect, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { profile } from '../data/portfolio';

// Live data from our own /api/github route. Stays hidden if GitHub is unreachable.
export default function GitHubRepos() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch('/api/github')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setRepos(d.repos || []))
      .catch(() => {});
  }, []);

  if (!repos.length) return null;
  return (
    <div className="live">
      <div className="sub-row">
        <h3>Recently updated on GitHub</h3>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">View all</a>
      </div>
      <div className="grid cols-3">
        {repos.map((r) => (
          <a key={r.name} className="card mini" href={r.url} target="_blank" rel="noreferrer">
            <div className="mini-top"><h4>{r.name}</h4><ArrowUpRight size={18} /></div>
            <p>{r.description || 'Repository on GitHub.'}</p>
            <div className="meta"><span>{r.language || 'Code'}</span>{r.stars > 0 && <span><Star size={13} /> {r.stars}</span>}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
