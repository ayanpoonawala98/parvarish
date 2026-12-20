'use client';

import { useEffect, useState } from 'react';
import { LessonScene } from './lessons/scenes';

/**
 * A small looping preview for the lessons hub: the same scene, running, at a
 * reduced frame rate. Under reduced motion it holds a single frame.
 */
export function MiniScene({ scene, seconds }: { scene: 'turn' | 'pattern' | 'sequence' | 'loop'; seconds: number }) {
  const [t, setT] = useState(0);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setCalm(mq.matches);
    const onChange = () => setCalm(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (calm) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let local = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      acc += dt;
      if (acc >= 1 / 24) {
        local = (local + acc) % seconds;
        acc = 0;
        setT(local);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [calm, seconds]);

  return (
    <span className="mini-stage" aria-hidden="true">
      <LessonScene scene={scene} t={calm ? seconds * 0.42 : t} />
    </span>
  );
}
