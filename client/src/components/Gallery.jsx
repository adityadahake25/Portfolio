import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const SECONDS = 3.5; // time each image stays on screen

// Side-sliding slideshow. It waits while the visitor is pointing at it or using its buttons.
export default function Gallery({ images, name }) {
  const [slide, setSlide] = useState({ index: 0, previous: null, direction: 'next' });
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [touchX, setTouchX] = useState(null);
  const { index, previous, direction } = slide;
  const many = images.length > 1;

  const go = (to, dir) => setSlide((s) => {
    const next = (to + images.length) % images.length;
    return next === s.index ? s : { index: next, previous: s.index, direction: dir ?? (next > s.index ? 'next' : 'back') };
  });

  useEffect(() => {
    if (!playing || hover || focus || !many) return undefined;
    const timer = setTimeout(() => go(index + 1, 'next'), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [index, playing, hover, focus, many]);

  const swipeEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX;
    if (Math.abs(moved) > 40) go(index + (moved < 0 ? 1 : -1), moved < 0 ? 'next' : 'back');
    setTouchX(null);
  };

  return (
    <figure
      className="gallery"
      onFocus={(e) => setFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setFocus(false)}
    >
      <div
        className={`stage ${direction}`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={swipeEnd}
      >
        {images.map((img, i) => (
          <a
            key={img.src}
            className={`slide ${i === index ? 'current' : ''} ${i === previous ? 'leaving' : ''}`}
            href={img.src}
            target="_blank"
            rel="noreferrer"
            tabIndex={i === index ? 0 : -1}
            aria-hidden={i !== index}
          >
            <img src={img.src} alt={`${name}: ${img.caption}`} />
          </a>
        ))}
        {many && (
          <>
            <button className="arrow left" onClick={() => go(index - 1, 'back')} aria-label="Previous image"><ChevronLeft size={22} /></button>
            <button className="arrow right" onClick={() => go(index + 1, 'next')} aria-label="Next image"><ChevronRight size={22} /></button>
          </>
        )}
      </div>
      <figcaption>
        <span>{images[index].caption}</span>
        {many && (
          <button onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={14} /> : <Play size={14} />}{playing ? 'Pause slideshow' : 'Play slideshow'}
          </button>
        )}
      </figcaption>
      {many && (
        <div className="thumbs">
          {images.map((img, i) => (
            <button key={img.src} onClick={() => go(i)} aria-pressed={i === index} aria-label={img.caption}>
              <img src={img.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
