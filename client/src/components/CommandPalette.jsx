import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { nav, profile, projects } from '../data/portfolio';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const navigate = useNavigate();

  const actions = [
    ...nav.map(([id, label]) => ({ label: `Go to ${label}`, run: () => navigate(`/#${id}`) })),
    ...projects.map((p) => ({ label: `Open project: ${p.name}`, run: () => navigate(`/work/${p.slug}`) })),
    { label: 'Download resume', run: () => Object.assign(document.createElement('a'), { href: profile.resume, download: '' }).click() },
    { label: 'Copy email address', run: () => navigator.clipboard?.writeText(profile.email) },
    { label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
  ];
  const results = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const d = dialog.current;
    if (open && !d.open) { setQuery(''); setIndex(0); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);

  const run = (action) => { onClose(); action?.run(); };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); run(results[index]); }
  };

  return (
    <dialog ref={dialog} className="palette" onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <input autoFocus value={query} onKeyDown={onKeyDown} onChange={(e) => { setQuery(e.target.value); setIndex(0); }} placeholder="Jump to a section or project" aria-label="Search" />
      <ul>
        {results.map((a, i) => (
          <li key={a.label}><button ref={(el) => i === index && el?.scrollIntoView({ block: 'nearest' })} className={i === index ? 'selected' : ''} onClick={() => run(a)} onMouseEnter={() => setIndex(i)}>{a.label}</button></li>
        ))}
        {!results.length && <li className="empty">Nothing matches. Try “work” or “resume”.</li>}
      </ul>
    </dialog>
  );
}
