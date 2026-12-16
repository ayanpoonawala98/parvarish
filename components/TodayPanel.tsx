'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { bands } from '@/content/bands';
import { games } from '@/content/games';
import { learning } from '@/content/learning';
import { allQuestions } from '@/content/questions';
import type { BandId } from '@/content/types';

const BAND_KEY = 'parvarish.band.v1';
const DONE_KEY = 'parvarish.today.v1';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function dayNumber() {
  return Math.floor(Date.now() / 86400000);
}

export function TodayPanel() {
  const [band, setBand] = useState<BandId>('2-4y');
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const b = localStorage.getItem(BAND_KEY) as BandId | null;
      if (b && bands.some((x) => x.id === b)) setBand(b);
      const raw = localStorage.getItem(DONE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { date: string; ids: string[] };
        if (parsed.date === todayKey()) setDone(parsed.ids || []);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(BAND_KEY, band);
    } catch {
      /* ignore */
    }
  }, [band, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify({ date: todayKey(), ids: done }));
    } catch {
      /* ignore */
    }
  }, [done, ready]);

  // Deterministic rotation: the same day always shows the same three things.
  const picks = useMemo(() => {
    const seed = dayNumber();
    const qs = allQuestions.filter((q) => q.bands.includes(band));
    const gs = games.filter((g) => g.bands.includes(band));
    const ls = learning.filter((l) => l.bandId === band);
    const q = qs.length ? qs[seed % qs.length] : undefined;
    const g = gs.length ? gs[(seed + 1) % gs.length] : undefined;
    const l = ls.length ? ls[(seed + 2) % ls.length] : undefined;
    return { q, g, l };
  }, [band]);

  const toggle = (id: string) =>
    setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const items = [
    picks.q && {
      id: `q-${picks.q.slug}`,
      kind: 'Read',
      minutes: '3 min',
      title: picks.q.question,
      sub: picks.q.short,
      href: `/questions/${picks.q.slug}/`,
    },
    picks.l && {
      id: `l-${picks.l.id}`,
      kind: 'Do',
      minutes: '10 min',
      title: picks.l.skill,
      sub: picks.l.howToHelp,
      href: `/ages/${band}/`,
    },
    picks.g && {
      id: `g-${picks.g.id}`,
      kind: 'Play',
      minutes: picks.g.minutes.split(',')[0],
      title: picks.g.title,
      sub: picks.g.develops,
      href: `/games/${picks.g.id}/`,
    },
  ].filter(Boolean) as { id: string; kind: string; minutes: string; title: string; sub: string; href: string }[];

  const allDone = items.length > 0 && items.every((i) => done.includes(i.id));

  return (
    <div>
      <div className="chip-row" style={{ marginBottom: '1rem' }}>
        {bands.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`chip${band === b.id ? ' on' : ''}`}
            onClick={() => setBand(b.id)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <p className="muted">
        Three things for today, picked from everything written for {bands.find((b) => b.id === band)?.label}.
        The list changes each day and stays the same all day.
      </p>

      <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item, i) => {
          const isDone = done.includes(item.id);
          return (
            <li key={item.id} className="card" style={{ marginBottom: '0.8rem', opacity: isDone ? 0.65 : 1 }}>
              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <button
                  type="button"
                  aria-label={isDone ? `Mark ${item.title} not done` : `Mark ${item.title} done`}
                  onClick={() => toggle(item.id)}
                  style={{
                    flex: '0 0 auto',
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '999px',
                    border: '1px solid var(--line)',
                    background: isDone ? 'var(--green)' : 'var(--paper)',
                    color: isDone ? '#fff' : 'var(--muted)',
                    cursor: 'pointer',
                    fontWeight: 700,
                  }}
                >
                  {isDone ? '✓' : i + 1}
                </button>
                <div>
                  <span className="tag">
                    {item.kind} · {item.minutes}
                  </span>
                  <h3 style={{ margin: '0.35rem 0 0.2rem', textDecoration: isDone ? 'line-through' : 'none' }}>
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <p className="small muted mb0">{item.sub}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="card" style={{ background: 'var(--paper-2)' }}>
        <strong>{allDone ? 'All three done for today.' : `${done.filter((d) => items.some((i) => i.id === d)).length} of ${items.length} done.`}</strong>
        <p className="small muted mb0" style={{ marginTop: '0.3rem' }}>
          Ticks are saved on this device only. <Link href="/milestones/">Milestones</Link> ·{' '}
          <Link href={`/ages/${band}/`}>Everything for this age</Link>
        </p>
      </div>
    </div>
  );
}
