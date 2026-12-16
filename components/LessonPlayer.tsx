'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lesson } from '../content/lessons';
import './cartoons.css';

/**
 * A lesson made in the page: SVG, CSS animation, captions on by default. No
 * video file, no third party, nothing downloaded. If the reader asks for
 * reduced motion the scene holds still and the captions do the teaching.
 */
export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [calm, setCalm] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setCalm(mq.matches);
    const onChange = () => setCalm(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setElapsed((e) => {
        const next = e + 0.2;
        if (next >= lesson.seconds) {
          setPlaying(false);
          return lesson.seconds;
        }
        return next;
      });
    }, 200);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, lesson.seconds]);

  const captionIndex = useMemo(() => {
    let idx = 0;
    lesson.captions.forEach((c, i) => {
      if (elapsed >= c.t) idx = i;
    });
    return idx;
  }, [elapsed, lesson.captions]);

  const sceneStyle = {
    animationPlayState: playing && !calm ? ('running' as const) : ('paused' as const),
  };

  function toggle() {
    if (elapsed >= lesson.seconds) {
      setElapsed(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  }

  function step() {
    const next = lesson.captions.find((c) => c.t > elapsed + 0.01);
    setElapsed(next ? next.t : lesson.seconds);
  }

  const progress = Math.min(100, Math.round((elapsed / lesson.seconds) * 100));

  return (
    <div className="lesson">
      <div className={`lesson-stage scene-${lesson.scene}${calm ? ' is-calm' : ''}`} style={sceneStyle} aria-hidden="true">
        {lesson.scene === 'turn' ? (
          <svg viewBox="0 0 320 180" className="lesson-svg">
            <circle className="head head-a" cx="70" cy="70" r="26" />
            <circle className="eye" cx="62" cy="66" r="3" />
            <circle className="eye" cx="78" cy="66" r="3" />
            <circle className="head head-b" cx="250" cy="70" r="26" />
            <circle className="eye" cx="242" cy="66" r="3" />
            <circle className="eye" cx="258" cy="66" r="3" />
            <circle className="ball" cx="70" cy="130" r="10" />
            <text className="label" x="70" y="168" textAnchor="middle">Meera</text>
            <text className="label" x="250" y="168" textAnchor="middle">Aarav</text>
          </svg>
        ) : null}

        {lesson.scene === 'sequence' ? (
          <svg viewBox="0 0 320 180" className="lesson-svg">
            <rect className="panel panel-1" x="20" y="40" width="80" height="80" rx="12" />
            <rect className="panel panel-2" x="120" y="40" width="80" height="80" rx="12" />
            <rect className="panel panel-3" x="220" y="40" width="80" height="80" rx="12" />
            <text className="label" x="60" y="86" textAnchor="middle">wash</text>
            <text className="label" x="160" y="86" textAnchor="middle">eat</text>
            <text className="label" x="260" y="86" textAnchor="middle">wipe</text>
            <text className="label small-label" x="160" y="150" textAnchor="middle">first · then · last</text>
          </svg>
        ) : null}

        {lesson.scene === 'loop' ? (
          <svg viewBox="0 0 320 180" className="lesson-svg">
            <rect className="path" x="60" y="30" width="200" height="120" rx="14" />
            <circle className="robot" cx="60" cy="30" r="10" />
            <text className="label small-label" x="160" y="172" textAnchor="middle">repeat 4 × (forward, turn)</text>
          </svg>
        ) : null}

        {lesson.scene === 'pattern' ? (
          <svg viewBox="0 0 320 180" className="lesson-svg">
            <circle className="bead bead-1" cx="60" cy="90" r="18" />
            <circle className="bead bead-2" cx="110" cy="90" r="18" />
            <circle className="bead bead-3" cx="160" cy="90" r="18" />
            <circle className="bead bead-4" cx="210" cy="90" r="18" />
            <circle className="bead bead-5" cx="260" cy="90" r="18" />
            <text className="label small-label" x="160" y="150" textAnchor="middle">red · blue · red · blue · ?</text>
          </svg>
        ) : null}
      </div>

      <div className="lesson-caption" aria-live="polite">
        {lesson.captions[captionIndex]?.text}
      </div>

      <div className="lesson-bar">
        <button className="btn" type="button" onClick={toggle}>
          {playing ? 'Pause' : elapsed >= lesson.seconds ? 'Play again' : 'Play'}
        </button>
        <button className="btn ghost" type="button" onClick={step}>
          Next line
        </button>
        <span className="lesson-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </span>
        <span className="small muted">{Math.round(elapsed)}s / {lesson.seconds}s</span>
      </div>

      {calm ? (
        <p className="small muted mb0">
          Reduced motion is on, so the picture stays still and the captions carry the lesson.
        </p>
      ) : null}
    </div>
  );
}
