'use client';

// One grid of tiles where a tap opens the detail inside the tile itself.
// Only one tile is open at a time, and an open tile takes the full width so the
// row underneath it never goes ragged.

import { useState, type ReactNode } from 'react';

export type VEntry = {
  key: string;
  face: ReactNode;
  body: ReactNode;
};

export function VGroup({
  entries,
  className = '',
}: {
  entries: VEntry[];
  className?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className={`v-grid ${className}`}>
      {entries.map((e) => {
        const isOpen = open === e.key;
        return (
          <div className={`v-card${isOpen ? ' v-open' : ''}`} key={e.key}>
            <button
              type="button"
              className="v-face"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : e.key)}
            >
              {e.face}
            </button>
            {isOpen ? <div className="v-body">{e.body}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
