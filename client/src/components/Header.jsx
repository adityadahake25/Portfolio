import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { nav, profile } from '../data/portfolio';

export default function Header({ onSearch }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      let current = '';
      if (pathname === '/') {
        for (const [id] of nav) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < innerHeight * 0.4) current = id;
        }
        if (max - scrollY < 4) current = 'contact';
      }
      setActive(current);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container">
        <div className="navbar">
          <Link to="/" className="brand" onClick={() => { setOpen(false); scrollTo(0, 0); }}>{profile.name}</Link>
          <nav className="nav-links" aria-label="Main">
            {nav.map(([id, label]) => (
              <Link key={id} to={`/#${id}`} className={active === id ? 'active' : ''}>{label}</Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" onClick={onSearch} aria-label="Quick search (Ctrl+K)" title="Quick search (Ctrl+K)"><Search size={18} /></button>
            <Link to="/#contact" className="btn btn-primary btn-small">Let’s connect</Link>
            <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile">
          {nav.map(([id, label]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a href={profile.resume} download>Download resume</a>
        </nav>
      )}
    </header>
  );
}
