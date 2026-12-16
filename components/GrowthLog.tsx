'use client';

import { useEffect, useMemo, useState } from 'react';
import { activeChild, downloadFile, readJSON, writeJSON } from '../lib/store';

const KEY = 'parvarish.log.v1';

interface Entry {
  id: string;
  childId: string;
  date: string;
  height?: number;
  weight?: number;
  sleep?: number;
}

type Metric = 'height' | 'weight' | 'sleep';

const labels: Record<Metric, string> = { height: 'Height (cm)', weight: 'Weight (kg)', sleep: 'Sleep (hours)' };

export function GrowthLog() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [metric, setMetric] = useState<Metric>('weight');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [value, setValue] = useState('');
  const [childId, setChildId] = useState('local');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setEntries(readJSON<Entry[]>(KEY, []));
    const child = activeChild();
    if (child) setChildId(child.id);
    setReady(true);
  }, []);

  function persist(next: Entry[]) {
    setEntries(next);
    writeJSON(KEY, next);
  }

  function add() {
    const num = Number(value);
    if (!date || !Number.isFinite(num) || num <= 0) return;
    const entry: Entry = { id: `e${Date.now().toString(36)}`, childId, date, [metric]: num };
    persist([...entries, entry].sort((a, b) => a.date.localeCompare(b.date)));
    setValue('');
  }

  function remove(id: string) {
    persist(entries.filter((e) => e.id !== id));
  }

  const mine = useMemo(
    () => entries.filter((e) => e.childId === childId && typeof e[metric] === 'number'),
    [entries, childId, metric],
  );

  const points = mine.slice(-40);
  const width = 320;
  const height = 120;
  const values = points.map((p) => Number(p[metric]));
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const span = max - min || 1;
  const coords = points.map((p, i) => {
    const x = points.length === 1 ? width / 2 : (i / (points.length - 1)) * (width - 8) + 4;
    const y = height - 8 - ((Number(p[metric]) - min) / span) * (height - 16);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  function exportCsv() {
    const rows = ['date,metric,value'];
    mine.forEach((e) => rows.push(`${e.date},${metric},${e[metric]}`));
    downloadFile(`parvarish-${metric}-log.csv`, rows.join('\n'), 'text/csv');
  }

  if (!ready) return <p className="small muted">Loading…</p>;

  return (
    <div className="stack">
      <div className="card">
        <div className="section-label">Add an entry</div>
        <div className="stack">
          <label className="small" htmlFor="log-metric">
            What are you recording?
          </label>
          <select id="log-metric" className="search-select" value={metric} onChange={(e) => setMetric(e.target.value as Metric)}>
            {(['height', 'weight', 'sleep'] as Metric[]).map((m) => (
              <option key={m} value={m}>
                {labels[m]}
              </option>
            ))}
          </select>
          <label className="small" htmlFor="log-date">
            Date
          </label>
          <input id="log-date" className="search-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label className="small" htmlFor="log-value">
            {labels[metric]}
          </label>
          <input
            id="log-value"
            className="search-input"
            type="number"
            inputMode="decimal"
            step="0.1"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={metric === 'sleep' ? 'e.g. 10.5' : metric === 'height' ? 'e.g. 92' : 'e.g. 13.4'}
          />
          <div>
            <button className="btn" type="button" onClick={add} disabled={!value}>
              Add entry
            </button>
          </div>
        </div>
        <p className="small muted mb0">
          Kept in this browser only, tied to the selected child. Nothing is uploaded, and this is not a
          growth chart: your paediatrician plots against WHO or IAP charts, which this site does not
          pretend to replace.
        </p>
      </div>

      <div className="card">
        <div className="section-label">{labels[metric]} over time</div>
        {points.length ? (
          <>
            <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="140" role="img" aria-label={`${labels[metric]} chart`}>
              <polyline points={coords.join(' ')} fill="none" stroke="currentColor" strokeWidth="2" />
              {coords.map((c, i) => {
                const [x, y] = c.split(',');
                return <circle key={points[i].id} cx={x} cy={y} r="2.5" fill="currentColor" />;
              })}
            </svg>
            <p className="small muted mb0">
              {points[0].date} to {points[points.length - 1].date} · {points.length} entries
            </p>
          </>
        ) : (
          <p className="small muted mb0">No {metric} entries yet.</p>
        )}
        <div className="chip-row" style={{ marginTop: '0.8rem' }}>
          <button className="btn ghost" type="button" onClick={exportCsv} disabled={!mine.length}>
            Export as CSV
          </button>
        </div>
      </div>

      {mine.length ? (
        <div className="card">
          <div className="section-label">Entries</div>
          <ul className="clean small">
            {[...mine].reverse().map((e) => (
              <li key={e.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ minWidth: '7rem' }}>{e.date}</span>
                <span>
                  {e[metric]} {metric === 'sleep' ? 'h' : metric === 'height' ? 'cm' : 'kg'}
                </span>
                <button
                  type="button"
                  className="small"
                  onClick={() => remove(e.id)}
                  style={{ background: 'none', border: 0, color: 'inherit', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
