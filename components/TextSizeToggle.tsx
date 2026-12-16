'use client';

import { useEffect, useState } from 'react';

type Size = 'normal' | 'large' | 'xlarge';

const KEY = 'parvarish.textsize.v1';

export function TextSizeToggle() {
  const [size, setSize] = useState<Size>('normal');

  useEffect(() => {
    const saved = (localStorage.getItem(KEY) as Size | null) ?? 'normal';
    setSize(saved);
    document.documentElement.dataset.textsize = saved;
  }, []);

  function apply(next: Size) {
    setSize(next);
    document.documentElement.dataset.textsize = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="no-print" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
      <span className="small muted" style={{ marginRight: '0.25rem' }}>
        Text
      </span>
      {(['normal', 'large', 'xlarge'] as Size[]).map((s) => (
        <button
          key={s}
          type="button"
          className={`chip${size === s ? ' on' : ''}`}
          style={{ padding: '0.15rem 0.5rem', fontSize: s === 'normal' ? '0.75rem' : s === 'large' ? '0.9rem' : '1.05rem' }}
          onClick={() => apply(s)}
          aria-pressed={size === s}
          title={`Text size: ${s}`}
        >
          A
        </button>
      ))}
    </div>
  );
}
