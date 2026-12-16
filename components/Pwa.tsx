'use client';

import { useEffect } from 'react';

/** Registers the offline shell. Honest scope: the pages you have visited. */
export function Pwa() {
  useEffect(() => {
    // A cheap, honest layout guard: records the viewport width and the real
    // document width on the root element so an overflowing page can be caught
    // from outside instead of by eye.
    const fit = () => {
      const el = document.documentElement;
      el.dataset.fit = `${window.innerWidth}x${el.scrollWidth}`;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') return;
    const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const timer = window.setTimeout(() => {
      navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => {
        /* offline install is a bonus, never a requirement */
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
