'use client';

import { useEffect } from 'react';

/** Registers the offline shell. Honest scope: the pages you have visited. */
export function Pwa() {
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
