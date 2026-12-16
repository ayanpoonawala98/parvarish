'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Game } from '@/content/types';

const buyingWords = ['board game', 'cards', 'chess', 'carrom', 'dice', 'magnets', 'crayons', 'scissors', 'dough'];

function needsBuying(g: Game) {
  const joined = g.materials.join(' ').toLowerCase();
  if (joined.includes('none')) return false;
  return buyingWords.some((w) => joined.includes(w));
}

function minutesOf(g: Game) {
  const m = g.minutes.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 15;
}

export function GamesExplorer({ games }: { games: Game[] }) {
  const [time, setTime] = useState<'any' | 'short' | 'medium'>('any');
  const [free, setFree] = useState(false);
  const [domain, setDomain] = useState('any');

  const domains = useMemo(() => Array.from(new Set(games.flatMap((g) => g.domains))).sort(), [games]);

  const shown = games.filter((g) => {
    if (free && needsBuying(g)) return false;
    if (domain !== 'any' && !g.domains.includes(domain)) return false;
    const m = minutesOf(g);
    if (time === 'short' && m > 5) return false;
    if (time === 'medium' && m <= 5) return false;
    return true;
  });

  return (
    <div>
      <div className="grid two">
        {shown.map((g) => (
          <div className="card" key={g.id}>
            <span className="tag">
              {g.minutes.split(',')[0]} · {g.domains[0]}
            </span>
            <h3 style={{ marginTop: '0.5rem' }}>
              <Link href={`/games/${g.id}/`}>{g.title}</Link>
            </h3>
            <p className="small muted mb0">{g.develops}</p>
            <p className="small" style={{ marginTop: '0.5rem', marginBottom: 0 }}>
              <Link href={`/games/${g.id}/`}>Open the full activity</Link>
            </p>
          </div>
        ))}
      </div>

      {/* FILTERS_AFTER: the games come first, the filters follow. */}
      <div className="search-card no-print">
        <div className="chip-row" style={{ marginTop: 0 }}>
          <button type="button" className={`chip${time === 'any' ? ' on' : ''}`} onClick={() => setTime('any')}>
            Any length
          </button>
          <button type="button" className={`chip${time === 'short' ? ' on' : ''}`} onClick={() => setTime('short')}>
            5 minutes or less
          </button>
          <button type="button" className={`chip${time === 'medium' ? ' on' : ''}`} onClick={() => setTime('medium')}>
            Longer than 5 minutes
          </button>
          <button type="button" className={`chip${free ? ' on' : ''}`} onClick={() => setFree((f) => !f)}>
            Nothing to buy
          </button>
        </div>
        <div className="chip-row">
          <button type="button" className={`chip${domain === 'any' ? ' on' : ''}`} onClick={() => setDomain('any')}>
            Any skill
          </button>
          {domains.map((d) => (
            <button key={d} type="button" className={`chip${domain === d ? ' on' : ''}`} onClick={() => setDomain(d)}>
              {d}
            </button>
          ))}
        </div>
        <p className="small muted mb0" style={{ marginTop: '0.6rem' }}>
          {shown.length} of {games.length} games match.
        </p>
      </div>

    </div>
  );
}
