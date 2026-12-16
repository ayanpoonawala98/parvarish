'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  activeChild,
  ageLabel,
  bandFromBirth,
  listChildren,
  newChildId,
  saveChildren,
  setActiveChild,
  type Child,
} from '../lib/store';

export function Profiles() {
  const [children, setChildren] = useState<Child[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [birth, setBirth] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setChildren(listChildren());
    setActiveId(activeChild()?.id ?? null);
    setReady(true);
  }, []);

  function add() {
    const trimmed = name.trim();
    if (!trimmed) return;
    const child: Child = {
      id: newChildId(),
      name: trimmed.slice(0, 40),
      birth: birth || undefined,
      band: bandFromBirth(birth || undefined),
    };
    const next = [...children, child];
    setChildren(next);
    saveChildren(next);
    if (!activeId) {
      setActiveId(child.id);
      setActiveChild(child.id);
    }
    setName('');
    setBirth('');
  }

  function choose(id: string) {
    setActiveId(id);
    setActiveChild(id);
  }

  function remove(id: string) {
    const next = children.filter((c) => c.id !== id);
    setChildren(next);
    saveChildren(next);
    if (activeId === id) {
      setActiveId(null);
      setActiveChild(null);
    }
  }

  if (!ready) return <p className="muted small">Loading…</p>;

  return (
    <div className="card">
      <div className="section-label">Children on this device</div>
      <p className="small muted" style={{ marginTop: 0 }}>
        A name and a birth date, so the site can open on the right age band. No email, no password, no
        account. This is the only child information the site keeps, and it stays in this browser.
      </p>

      {children.length ? (
        <ul className="clean">
          {children.map((c) => (
            <li key={c.id} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip${activeId === c.id ? ' on' : ''}`}
                onClick={() => choose(c.id)}
                aria-pressed={activeId === c.id}
              >
                {c.name}
              </button>
              <span className="small muted">
                {ageLabel(c.birth) || 'no birth date'} · {c.band}
              </span>
              <Link className="small" href={`/ages/${c.band}/`}>
                Open that band
              </Link>
              <button type="button" className="small" onClick={() => remove(c.id)} style={{ background: 'none', border: 0, color: 'inherit', textDecoration: 'underline', cursor: 'pointer' }}>
                remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small muted">No children added yet. The site works fine without one.</p>
      )}

      <div className="stack" style={{ marginTop: '0.8rem' }}>
        <label className="small" htmlFor="child-name">
          Child&apos;s name
        </label>
        <input
          id="child-name"
          className="search-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav"
        />
        <label className="small" htmlFor="child-birth">
          Date of birth (optional, used only to pick the age band)
        </label>
        <input
          id="child-birth"
          className="search-input"
          type="date"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
        />
        <div>
          <button className="btn" type="button" onClick={add} disabled={!name.trim()}>
            Add child
          </button>
        </div>
      </div>
    </div>
  );
}
