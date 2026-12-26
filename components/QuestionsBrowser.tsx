'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { bands } from '@/content/bands';
import { concerns } from '@/content/questions';
import type { BandId, QA } from '@/content/types';
import { Art, type ArtName } from './art';
import { bandShort, teaser } from './visual/labels';
import './visual.css';
import './tiles.css';

const bandArt: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'blocks',
  '4-6y': 'ball',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

export function QuestionsBrowser({ questions }: { questions: QA[] }) {
  const [query, setQuery] = useState('');
  const [concern, setConcern] = useState('all');
  const [band, setBand] = useState<'all' | BandId>('all');
  const [everything, setEverything] = useState(false);

  const tokens = useMemo(
    () => query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) => t.length > 1),
    [query],
  );

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (band !== 'all' && !q.bands.includes(band)) return false;
      if (concern !== 'all' && !q.concerns.includes(concern as never)) return false;
      if (!tokens.length) return true;
      const hay = `${q.question} ${q.short} ${q.keywords.join(' ')}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [questions, band, concern, tokens]);

  // Nothing listed until a parent picks something: age, concern, or a word.
  const picked = band !== 'all' || concern !== 'all' || tokens.length > 0 || everything;

  return (
    <div>
      <div className="search-field">
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a word"
          aria-label="Search all answers"
        />
        {query && (
          <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>

      <div className="tile-grid picker-grid">
        <button
          type="button"
          className={`tile${band === 'all' && everything ? ' on' : ''}`}
          onClick={() => {
            setBand('all');
            setEverything(true);
          }}
        >
          <span className="tile-art" aria-hidden="true">
            <Art name="star" size={40} />
          </span>
          <span className="tile-label">Any age</span>
        </button>
        {bands.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`tile${band === b.id ? ' on' : ''}`}
            onClick={() => setBand(b.id)}
          >
            <span className="tile-art" aria-hidden="true">
              <Art name={bandArt[b.id] ?? 'child'} size={40} />
            </span>
            <span className="tile-label">{b.label}</span>
          </button>
        ))}
      </div>

      <div className="chip-row" style={{ marginTop: '1rem' }}>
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

      {!picked ? (
        <button
          type="button"
          className="chip"
          style={{ marginTop: '1rem' }}
          onClick={() => setEverything(true)}
        >
          Everything · {questions.length} answers
        </button>
      ) : (
        <p className="small muted" style={{ margin: '0.9rem 0 0' }}>
          {filtered.length} {filtered.length === 1 ? 'answer' : 'answers'}
          {band !== 'all' ? ` · ${bands.find((b) => b.id === band)?.label}` : ''}
          {concern !== 'all' ? ` · ${concerns.find((c) => c.id === concern)?.label}` : ''}
        </p>
      )}

      {picked && filtered.length === 0 && (
        <div className="card" style={{ marginTop: '1rem' }}>
          <p className="mb0">
            Nothing matched.{' '}
            <button
              className="chip"
              type="button"
              onClick={() => {
                setQuery('');
                setConcern('all');
                setBand('all');
              }}
            >
              Clear
            </button>
          </p>
        </div>
      )}

      {picked &&
        bands.map((b) => {
          const list = filtered.filter((q) => q.bands.includes(b.id));
          if (!list.length) return null;
          return (
            <section className="v-block" key={b.id} id={b.id}>
              <h2>
                {bandShort(b.label)}
                <span className="v-h2en">
                  {b.label} · {list.length} {list.length === 1 ? 'answer' : 'answers'}
                </span>
              </h2>
              <div className="q-grid">
                {list.map((q) => (
                  <Link className="q-card" href={`/questions/${q.slug}/`} key={q.slug}>
                    <span className="q-art" aria-hidden="true">
                      <Art name={bandArt[b.id] ?? 'child'} size={24} />
                    </span>
                    <span className="q-body">
                      <strong>{q.question}</strong>
                      <span className="q-short">{teaser(q.short)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
    </div>
  );
}
