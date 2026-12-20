'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { bands } from '@/content/bands';
import { games } from '@/content/games';
import { learning } from '@/content/learning';
import { allQuestions, concerns } from '@/content/questions';
import { Art, type ArtName } from './art';
import type { BandId } from '@/content/types';

const BAND_ART: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'blocks',
  '4-6y': 'ball',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

const KIND_HINDI: Record<string, string> = {
  Answer: 'Sawaal',
  Do: 'Karo',
  Play: 'Khelo',
};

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

  const concernLabel = (id: string) => concerns.find((c) => c.id === id)?.label ?? 'Answer';

  const items = [
    picks.q && {
      id: `q-${picks.q.slug}`,
      art: 'question' as ArtName,
      kind: 'Answer',
      minutes: '3 min',
      label: concernLabel(picks.q.concerns[0]),
      href: `/questions/${picks.q.slug}/`,
    },
    picks.l && {
      id: `l-${picks.l.id}`,
      art: 'hand' as ArtName,
      kind: 'Do',
      minutes: '10 min',
      label: picks.l.skill,
      href: `/ages/${band}/`,
    },
    picks.g && {
      id: `g-${picks.g.id}`,
      art: 'dice' as ArtName,
      kind: 'Play',
      minutes: picks.g.minutes.split(',')[0],
      label: picks.g.title,
      href: `/games/${picks.g.id}/`,
    },
  ].filter(Boolean) as { id: string; art: ArtName; kind: string; minutes: string; label: string; href: string }[];

  const allDone = items.length > 0 && items.every((i) => done.includes(i.id));

  return (
    <div>
      <div className="v-rail" role="group" aria-label="Age" style={{ marginBottom: '1rem' }}>
        {bands.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`v-rail-item${band === b.id ? ' on' : ''}`}
            aria-pressed={band === b.id}
            onClick={() => setBand(b.id)}
          >
            <span className="v-rail-art">
              <Art name={BAND_ART[b.id] ?? 'child'} size={24} />
            </span>
            <span className="v-rail-label">
              {b.label.replace(' years', 'y').replace(' months', 'm').replace(' to ', '–')}
            </span>
          </button>
        ))}
      </div>

      <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item, i) => {
          const isDone = done.includes(item.id);
          return (
            <li key={item.id} className="today-card" style={{ opacity: isDone ? 0.65 : 1 }}>
              <button
                type="button"
                aria-label={isDone ? `Mark ${item.label} not done` : `Mark ${item.label} done`}
                onClick={() => toggle(item.id)}
                className={`today-tick${isDone ? ' on' : ''}`}
              >
                {isDone ? '✓' : i + 1}
              </button>
              <span className="today-art" aria-hidden="true">
                <Art name={item.art} size={34} />
              </span>
              <span className="today-body">
                <Link href={item.href} className="today-label" style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
                  {item.label}
                </Link>
                <span className="today-tag">
                  {KIND_HINDI[item.kind] ?? item.kind} · {item.minutes}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="today-foot">
        <strong>{allDone ? 'All three done.' : `${done.filter((d) => items.some((i) => i.id === d)).length} of ${items.length} done.`}</strong>
        <span className="today-foot-links">
          <Link href="/milestones/">Milestones</Link> · <Link href={`/ages/${band}/`}>This age</Link>
        </span>
      </div>
    </div>
  );
}
