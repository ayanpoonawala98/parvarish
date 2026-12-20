'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { allQuestions, concerns } from '@/content/questions';
import { bands } from '@/content/bands';
import type { QA } from '@/content/types';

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

export function SearchPanel({ compact = false,
  initialBand = 'all',
  initialConcern = 'all',
  showConcernChips = false,
  placeholder = 'e.g. 14 month old not walking',
}: {
  initialBand?: string;
  initialConcern?: string;
  showConcernChips?: boolean;
  placeholder?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [band, setBand] = useState(initialBand);
  const [concern, setConcern] = useState(initialConcern);

  const tokens = useMemo(
    () => query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) => t.length > 1),
    [query],
  );

  const results = useMemo(() => {
    let pool = allQuestions;
    if (band !== 'all') pool = pool.filter((q) => q.bands.includes(band as never));
    if (concern !== 'all') pool = pool.filter((q) => q.concerns.includes(concern as never));
    if (!tokens.length) return { pool: pool.slice(0, 6), total: pool.length };
    const scored = pool
      .map((q) => ({ q, s: score(q, tokens) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
    return { pool: scored.slice(0, 10).map((x) => x.q), total: scored.length };
  }, [tokens, band, concern]);

  const filtered = band !== 'all' || concern !== 'all' || tokens.length > 0;

  return (
    <div>
      <div className="search-card">
        <div className="search-row">
          <div className="search-field">
            <label className="small muted" htmlFor="q">
              What do you want to know?
            </label>
            <input
              id="q"
              className="search-input"
              style={{ marginTop: '0.3rem' }}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
            />
            {query && (
              <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search">
                ✕
              </button>
            )}
          </div>
        </div>
        <div className="search-row" style={{ marginTop: '0.5rem' }}>
          <select className="search-select" value={band} onChange={(e) => setBand(e.target.value)} aria-label="Age">
            <option value="all">Any age</option>
            {bands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          {!showConcernChips && (
            <select
              className="search-select"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              aria-label="Concern"
            >
              <option value="all">Any concern</option>
              {concerns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          )}
          {filtered && (
            <button
              className="btn ghost"
              type="button"
              onClick={() => {
                setQuery('');
                setBand(initialBand);
                setConcern(initialConcern);
              }}
            >
              Clear search
            </button>
          )}
        </div>
        {showConcernChips && (
          <div className="chip-row">
            <button
              type="button"
              className={`chip${concern === 'all' ? ' on' : ''}`}
              onClick={() => setConcern('all')}
            >
              Any concern
            </button>
            {concerns.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip${concern === c.id ? ' on' : ''}`}
                onClick={() => setConcern(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="results" aria-live="polite" style={compact && query.trim().length === 0 ? { display: 'none' } : undefined}>
        <div className="results-head">
          <span className="count">
            {results.total} {results.total === 1 ? 'answer' : 'answers'}
            {band !== 'all' ? ` · ${bands.find((b) => b.id === band)?.label}` : ''}
          </span>
          {tokens.length > 0 && results.total > results.pool.length && (
            <Link className="small" href={`/questions/?q=${encodeURIComponent(query)}`}>
              See all
            </Link>
          )}
        </div>

        {tokens.length > 0 && results.total === 0 && (
          <div>
            <p className="small muted">Nothing matched that. Try fewer words, or start from one of these:</p>
            <div className="chip-row" style={{ marginTop: 0 }}>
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
              <Link href={`/questions/${q.slug}/`}>
                <strong style={{ color: 'var(--ink)' }}>{q.question}</strong>
                <div className="small muted">{q.short}</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
