'use client';

// The same word-boundary fitter VGroup uses, for tiles that are plain links
// rather than openers. A CSS line clamp would cut the sentence mid-word and can
// leave a preposition as the last word; this trims to the last whole word that
// fits and marks the cut with an ellipsis, so a short line is never mistaken for
// a finished one.

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { fitLines } from './VGroup';

export function FitBox({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  useIso(() => {
    fitLines(ref.current);
  }, [children]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    // The first pass can run before the web font has settled, which makes every
    // line wider than the box it was measured in. Fit again once the fonts are
    // ready, and once more a moment later for the cases the font API does not
    // report, so a line is never left clipped by a measurement taken too early.
    const again = () => {
      if (alive) fitLines(el);
    };
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(again).catch(() => {});
    }
    const t = window.setTimeout(again, 600);
    if (typeof ResizeObserver === 'undefined') {
      return () => {
        alive = false;
        window.clearTimeout(t);
      };
    }
    const ro = new ResizeObserver(again);
    ro.observe(el);
    return () => {
      alive = false;
      window.clearTimeout(t);
      ro.disconnect();
    };
  }, []);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
