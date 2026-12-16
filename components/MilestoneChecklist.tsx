'use client';

import { useEffect, useState } from 'react';
import type { MilestoneSet } from '../content/types';

const KEY = 'parvarish.milestones.v1';

export function MilestoneChecklist({ sets }: { sets: MilestoneSet[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(checked));
    } catch {
      /* ignore */
    }
  }, [checked, ready]);

  const toggle = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  const total = sets.reduce((n, s) => n + s.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      <div className="card no-print" style={{ marginBottom: '1.4rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <strong>
            {done} of {total} ticked
          </strong>
          <span className="small muted">
            Saved on this device only. Nothing is sent anywhere.
          </span>
          <button
            className="btn ghost"
            type="button"
            onClick={() => setChecked({})}
            style={{ marginLeft: 'auto' }}
          >
            Clear all
          </button>
        </div>
      </div>

      {sets.map((set) => (
        <section className="check-group" key={set.checkpoint}>
          <h2>{set.checkpoint}</h2>
          {set.items.map((item, i) => {
            const id = `${set.checkpoint}-${i}`;
            return (
              <div className="check-item" key={id}>
                <input
                  type="checkbox"
                  id={id}
                  checked={!!checked[id]}
                  onChange={() => toggle(id)}
                />
                <label htmlFor={id}>
                  <span className="domain">{item.domain}</span>
                  <br />
                  {item.text}
                </label>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
