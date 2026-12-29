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
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => fitLines(el));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
