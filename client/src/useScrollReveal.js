import { useEffect } from 'react';

const TARGETS = '.heading, .card, .timeline li, .mindset, .stats, .sub, .gallery, .chips.big, .work-actions, .prose';

// Fades and lifts blocks into place as they scroll into view. Items entering together are staggered.
export default function useScrollReveal(key) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        seen.unobserve(target);
        target.style.animationDelay = `${Math.min(i, 5) * 90}ms`;
        target.dataset.reveal = 'in';
        const done = (e) => {
          if (e.target !== target) return;
          delete target.dataset.reveal; // hand control back to hover effects
          target.style.animationDelay = '';
          target.removeEventListener('animationend', done);
        };
        target.addEventListener('animationend', done);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    const added = new WeakSet();
    const scan = () => document.querySelectorAll(TARGETS).forEach((el) => {
      if (added.has(el)) return;
      added.add(el);
      el.dataset.reveal = 'wait';
      seen.observe(el);
    });

    scan();
    // Catches cards added later by the filters and "View all".
    const changes = new MutationObserver(scan);
    changes.observe(document.getElementById('main'), { childList: true, subtree: true });

    return () => {
      seen.disconnect();
      changes.disconnect();
      document.querySelectorAll('[data-reveal]').forEach((el) => delete el.dataset.reveal);
    };
  }, [key]);
}
