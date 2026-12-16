'use client';

import { useEffect } from 'react';

/**
 * A quiet reveal as sections come into view. Nothing is hidden by default: if
 * this script never runs, the page is simply still. Elements only animate when
 * they arrive, and prefers-reduced-motion turns the whole thing off.
 */
export function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main section, main .card, main article'),
    ).slice(0, 120);

    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return null;
}
