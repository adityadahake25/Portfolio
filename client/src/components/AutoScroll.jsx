import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';

const SPEED = 140; // pixels per second: raise it to scroll faster
const DWELL = 1600; // pause at each section, in milliseconds

// Visitor-started tour of the home page. Any scroll, touch, click or key press stops it.
export default function AutoScroll() {
  const [playing, setPlaying] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setPlaying(false), [pathname]);

  useEffect(() => {
    if (!playing) return undefined;
    const end = () => document.documentElement.scrollHeight - innerHeight;
    if (end() - scrollY < 4) scrollTo({ top: 0, behavior: 'instant' });

    let position = scrollY;
    let last;
    let moving = 0; // time spent moving, used to ease in
    let wait = 0;
    let frame;

    const step = (now) => {
      const dt = Math.min(now - (last ?? now), 50);
      last = now;
      if (wait > 0) wait -= dt;
      else {
        moving += dt;
        const next = position + (SPEED * Math.min(1, 0.2 + moving / 900) * dt) / 1000;
        const stop = [...document.querySelectorAll('main section')]
          .map((s) => s.getBoundingClientRect().top + scrollY)
          .find((top) => top > position + 1 && top <= next);
        position = stop ?? next;
        if (stop !== undefined) { wait = DWELL; moving = 0; }
        scrollTo({ top: position, behavior: 'instant' });
        if (position >= end() - 1) { setPlaying(false); return; }
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    // Presses on the button itself are left to its own click handler.
    const stopTour = (e) => { if (e.type === 'wheel' || !e.target.closest?.('.tour')) setPlaying(false); };
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    events.forEach((name) => addEventListener(name, stopTour, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => removeEventListener(name, stopTour));
    };
  }, [playing]);

  if (pathname !== '/') return null;
  return (
    <button className={`tour ${playing ? 'playing' : ''}`} onClick={() => setPlaying(!playing)} aria-pressed={playing} aria-label={playing ? 'Pause auto scroll' : 'Start auto scroll'}>
      {playing ? <Pause size={18} /> : <Play size={18} />}
      <span>{playing ? 'Pause' : 'Auto scroll'}</span>
    </button>
  );
}
