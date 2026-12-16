'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { allQuestions, concerns } from '../content/questions';
import { bands } from '../content/bands';
import type { QA } from '../content/types';

const synonyms: Record<string, string[]> = {
  dummy: ['pacifier'],
  pacifier: ['dummy'],
  nappy: ['diaper'],
  diaper: ['nappy'],
  potty: ['toilet', 'self-care'],
  'loose motion': ['diarrhoea'],
  motions: ['diarrhoea'],
  poop: ['stool', 'constipation'],
  fever: ['temperature'],
  temperature: ['fever'],
  vomit: ['vomiting'],
  talking: ['speech', 'language'],
  speak: ['speech'],
  height: ['growth'],
  weight: ['growth'],
  tv: ['screen'],
  mobile: ['screen', 'phone'],
  phone: ['screen'],
  shy: ['separation', 'behaviour'],
  fight: ['aggression', 'behaviour'],
  hit: ['hitting', 'aggression'],
  eat: ['feeding', 'food'],
  food: ['feeding'],
  sleep: ['sleep', 'night'],
  school: ['school'],
  read: ['reading'],
  book: ['reading'],
  toy: ['products', 'play'],
};

function score(q: QA, tokens: string[]): number {
  const hay = `${q.question} ${q.short} ${q.keywords.join(' ')} ${q.concerns.join(' ')}`.toLowerCase();
  let s = 0;
  for (const t of tokens) {
    if (!t) continue;
    if (hay.includes(t)) s += 3;
    for (const syn of synonyms[t] || []) if (hay.includes(syn)) s += 2;
  }
  return s;
}

export function SearchPanel({ initialBand = 'all' }: { initialBand?: string }) {
  const [query, setQuery] = useState('');
  const [band, setBand] = useState(initialBand);
  const [concern, setConcern] = useState('all');

  const tokens = useMemo(
    () => query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) => t.length > 1),
    [query],
  );

  const results = useMemo(() => {
    let pool = allQuestions;
    if (band !== 'all') pool = pool.filter((q) => q.bands.includes(band as never));
    if (concern !== 'all') pool = pool.filter((q) => q.concerns.includes(concern as never));
    if (!tokens.length) return { pool: pool.slice(0, 8), total: pool.length };
    const scored = pool
      .map((q) => ({ q, s: score(q, tokens) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
    return { pool: scored.slice(0, 10).map((x) => x.q), total: scored.length };
  }, [tokens, band, concern]);

  return (
    <div className="search-card">
      <div className="search-row">
        <label className="small muted" style={{ width: '100%' }}>
          What do you want to know?
          <input
            className="search-input"
            style={{ width: '100%', marginTop: '0.35rem' }}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. my 14 month old is not walking"
            aria-label="Search questions"
          />
        </label>
      </div>
      <div className="search-row" style={{ marginTop: '0.6rem' }}>
        <select className="search-select" value={band} onChange={(e) => setBand(e.target.value)} aria-label="Age">
          <option value="all">Any age</option>
          {bands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
        <select className="search-select" value={concern} onChange={(e) => setConcern(e.target.value)} aria-label="Concern">
          <option value="all">Any concern</option>
          {concerns.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        {query && (
          <button className="btn ghost" type="button" onClick={() => setQuery('')}>
            Clear
          </button>
        )}
      </div>

      <div className="mt2" aria-live="polite">
        {tokens.length > 0 && results.total === 0 && (
          <div>
            <p className="small muted">
              Nothing matched that. Try fewer words, or start from one of these:
            </p>
            <div className="chip-row">
              {['not walking', 'not talking', 'sleep', 'tantrums', 'screen time', 'fever'].map((s) => (
                <button key={s} className="chip" type="button" onClick={() => setQuery(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        <ul className="clean">
          {results.pool.map((q) => (
            <li key={q.slug}>
              <Link href={`/questions/${q.slug}/`} style={{ textDecoration: 'none' }}>
                <strong style={{ color: 'var(--ink)' }}>{q.question}</strong>
                <div className="small muted">{q.short}</div>
              </Link>
            </li>
          ))}
        </ul>
        {tokens.length > 0 && results.total > results.pool.length && (
          <p className="small muted">
            Showing the {results.pool.length} closest of {results.total}.{' '}
            <Link href={`/questions/?q=${encodeURIComponent(query)}`}>See all matches</Link>
          </p>
        )}
      </div>
    </div>
  );
}
