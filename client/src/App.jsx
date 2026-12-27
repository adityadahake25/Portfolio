import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import AutoScroll from './components/AutoScroll';
import BackToTop from './components/BackToTop';
import useScrollReveal from './useScrollReveal';
import CommandPalette from './components/CommandPalette';
import Home from './pages/Home';
import Project from './pages/Project';
import Admin from './pages/Admin';
import { profile } from './data/portfolio';

export default function App() {
  const [palette, setPalette] = useState(false);
  const location = useLocation();
  useScrollReveal(location.pathname);

  useEffect(() => {
    const id = location.hash.slice(1);
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header onSearch={() => setPalette(true)} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer>
        <div className="container">
          <span className="brand">{profile.name}</span>
          <span>{profile.role}, Java and MERN stack, {profile.location}</span>
        </div>
      </footer>
      <AutoScroll />
      <BackToTop />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}
