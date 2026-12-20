'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lesson } from '../content/lessons';
import { LessonScene } from './lessons/scenes';
import './cartoons.css';

/**
 * Plays one lesson. The scene is redrawn from the clock on every frame, so the
 * picture really moves: the ball travels, arms swing, beads drop.
 *
 * If the reader asks for reduced motion the clock hands over to a stepped
 * version, one held pose at a time, so the lesson is still shown rather than
 * described.
 */
export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [calm, setCalm] = useState(false);
  const tRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setCalm(mq.matches);
    const onChange = () => setCalm(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!playing || calm) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      tRef.current += dt;
      if (tRef.current >= lesson.seconds) {
        tRef.current = lesson.seconds;
        setT(lesson.seconds);
        setPlaying(false);
        return;
      }
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, calm, lesson.seconds]);

  useEffect(() => {
    if (!playing || !calm) return;
    const step = lesson.seconds / lesson.steps;
    const id = window.setInterval(() => {
      const next = Math.min(lesson.seconds, (Math.floor(tRef.current / step + 1e-6) + 1) * step);
      tRef.current = next;
      setT(next);
      if (next >= lesson.seconds) setPlaying(false);
    }, 1600);
    return () => window.clearInterval(id);
  }, [playing, calm, lesson.seconds, lesson.steps]);

  const ended = t >= lesson.seconds - 0.02;

  function toggle() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (ended) {
      tRef.current = 0;
      setT(0);
    }
    setPlaying(true);
  }

  function nextStep() {
    const step = lesson.seconds / lesson.steps;
    const next = Math.min(lesson.seconds, (Math.floor(tRef.current / step + 1e-6) + 1) * step);
    tRef.current = next;
    setT(next);
  }

  const progress = Math.min(100, Math.round((t / lesson.seconds) * 100));

  return (
    <div className="lesson">
      <div className="lesson-stage">
        <LessonScene scene={lesson.scene} t={t} />
      </div>

      <div className="lesson-controls">
        <button
          type="button"
          className="lesson-btn"
          onClick={toggle}
          aria-label={playing ? 'Pause' : ended ? 'Play again' : 'Play'}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1.4" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1.4" fill="currentColor" />
            </svg>
          ) : ended ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M12 5a7 7 0 1 1-6.6 4.7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 1.5 8.6 5 12 8.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M8 5.2 19 12 8 18.8Z" fill="currentColor" />
            </svg>
          )}
        </button>

        {calm ? (
          <button type="button" className="lesson-btn ghost" onClick={nextStep} aria-label="Next step">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M8 5.2 19 12 8 18.8Z" fill="currentColor" opacity="0.55" />
              <rect x="19" y="5" width="2.6" height="14" rx="1.2" fill="currentColor" />
            </svg>
          </button>
        ) : null}

        <span className="lesson-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </span>
      </div>

      <p className="sr-only">{lesson.alt}</p>
    </div>
  );
}
