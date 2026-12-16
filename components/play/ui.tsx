'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/** Calm mode and sound, decided by the frame and read by the games. */
export const PlaySettings = createContext({ calm: false, soundOn: false });
export const usePlaySettings = () => useContext(PlaySettings);

export type FeedbackKind = 'idle' | 'good' | 'retry' | 'win';
export interface Feedback {
  kind: FeedbackKind;
  text: string;
}

export function useFeedback() {
  const [fb, setFb] = useState<Feedback>({ kind: 'idle', text: '' });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const show = (kind: FeedbackKind, text: string, ms = 1600) => {
    setFb({ kind, text });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setFb({ kind: 'idle', text: '' }), ms);
  };

  return { fb, show };
}

/** One polite live region per game, so a screen reader hears the result. */
export function Say({ fb }: { fb: Feedback }) {
  return (
    <p className={`play-say ${fb.kind === 'idle' ? '' : `is-${fb.kind}`}`} role="status" aria-live="polite">
      {fb.text || '\u00A0'}
    </p>
  );
}

export function Progress({ done, total }: { done: number; total: number }) {
  return (
    <div className="play-progress" role="img" aria-label={`${done} of ${total} done`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`play-dot${i < done ? ' is-on' : ''}`} />
      ))}
    </div>
  );
}

export type TileState = 'idle' | 'good' | 'retry' | 'off' | 'on';

export function Tile({
  children,
  onClick,
  label,
  state = 'idle',
  className = '',
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  label: string;
  state?: TileState;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={`play-tile is-${state} ${className}`}
      onClick={onClick}
      aria-label={label}
      aria-disabled={disabled || undefined}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Win({ title, note }: { title: string; note?: string }) {
  return (
    <div className="play-win">
      <div className="play-win-burst" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="play-win-title">{title}</p>
      {note ? <p className="small muted">{note}</p> : null}
    </div>
  );
}

export type ShapeKind = 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'diamond';

export const COLORS = {
  red: '#c62828',
  blue: '#1565c0',
  green: '#2e7d32',
  yellow: '#f2b300',
  purple: '#6a1b9a',
  orange: '#d8531a',
  teal: '#00695c',
  pink: '#ad1457',
} as const;

const SHAPE_FILL: Record<ShapeKind, ReactNode> = {
  circle: <circle cx="50" cy="50" r="43" />,
  square: <rect x="8" y="8" width="84" height="84" rx="10" />,
  triangle: <polygon points="50,8 94,90 6,90" />,
  star: <polygon points="50,5 62,37 96,37 68,58 79,92 50,71 21,92 32,58 4,37 38,37" />,
  heart: <path d="M50 90 C8 60 4 33 23 23 C37 15 50 29 50 29 C50 29 63 15 77 23 C96 33 92 60 50 90 Z" />,
  diamond: <polygon points="50,4 96,50 50,96 4,50" />,
};

export function Shape({
  kind,
  color,
  size = 64,
}: {
  kind: ShapeKind;
  color: string;
  size?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" focusable="false" className="play-shape">
      <g fill={color} stroke="rgba(40,30,20,0.28)" strokeWidth="2.5">
        {SHAPE_FILL[kind]}
      </g>
    </svg>
  );
}

/** A short, quiet instruction line inside a game. */
export function Prompt({ children }: { children: ReactNode }) {
  return <p className="play-prompt">{children}</p>;
}
