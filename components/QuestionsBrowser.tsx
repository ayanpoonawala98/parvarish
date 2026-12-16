'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { bands } from '@/content/bands';
import { concerns } from '@/content/questions';
import type { QA } from '@/content/types';

export function QuestionsBrowser({ questions }: { questions: QA[] }) {
  const [query, setQuery] = useState('');
  const [concern, setConcern] = useState('all');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 1200);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tokens = useMemo(
    () => query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) => t.length > 1),
    [query],
  );

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (concern !== 'all' && !q.concerns.includes(concern as never)) return false;
      if (!tokens.length) return true;
      const hay = `${q.question} ${q.short} ${q.keywords.join(' ')}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [questions, concern, tokens]);

  return (
    <div>
      <div className="sticky-filters">
        <div className="search-field">
          <input
            className="search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all answers"
            aria-label="Search all answers"
          />
          {query && (
            <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>
        <details className="no-print" style={{ marginTop: '0.5rem' }}>
          <summary className="chip" style={{ cursor: 'pointer', display: 'inline-flex', minHeight: '44px', alignItems: 'center' }}>
            Filter by concern{concern !== 'all' ? `: ${concerns.find((c) => c.id === concern)?.label ?? ''}` : ''}
          </summary>
        <div className="chip-row" style={{ marginTop: '0.5rem' }}>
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
        </details>
      </div>

      <p className="small muted" style={{ margin: '0.7rem 0 0' }}>
        {filtered.length} {filtered.length === 1 ? 'answer' : 'answers'}
        {concern !== 'all' ? ` · ${concerns.find((c) => c.id === concern)?.label}` : ''}
      </p>

      {filtered.length === 0 && (
        <div className="card" style={{ marginTop: '1rem' }}>
          <p className="mb0">
            Nothing matched. <button className="chip" type="button" onClick={() => { setQuery(''); setConcern('all'); }}>Clear the filter</button>
          </p>
        </div>
      )}

      {bands.map((b) => {
        const list = filtered.filter((q) => q.bands.includes(b.id));
        if (!list.length) return null;
        return (
          <section className="mt3" key={b.id} id={b.id}>
            <h2 style={{ position: 'sticky', top: '0px', background: 'var(--paper)', padding: '0.3rem 0', zIndex: 20 }}>
              <Link href={`/ages/${b.id}/`}>{b.label}</Link>{' '}
              <span className="small muted">· {list.length}</span>
            </h2>
            <ul className="clean">
              {list.map((q) => (
                <li key={q.slug}>
                  <Link href={`/questions/${q.slug}/`}>
                    <strong style={{ color: 'var(--ink)' }}>{q.question}</strong>
                    <div className="small muted">{q.short}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {showTop && (
        <a className="backtotop no-print" href="#main">
          Back to top
        </a>
      )}
    </div>
  );
}
