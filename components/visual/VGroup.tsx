'use client';

// One grid of tiles where a tap opens the detail inside the tile itself.
// Only one tile is open at a time, and an open tile takes the full width so the
// row underneath it never goes ragged.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export type VEntry = {
  key: string;
  face: ReactNode;
  body: ReactNode;
};

// A face line is two lines of text. When the sentence is longer than the box
// holds - a full sentence at a narrow width, or one the helper could not
// shorten - the browser would cut it with no sign that anything is missing, and
// a cut line then reads as a finished one. So measure the rendered height and,
// where it overflows, trim to the last whole word that fits and mark the cut
// with an ellipsis. Never leave a preposition or a conjunction as the last word.
const DANGLING = new Set([
  'to', 'on', 'of', 'in', 'at', 'for', 'and', 'or', 'with', 'by', 'from', 'as',
  'that', 'which', 'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'but',
  'if', 'when', 'while', 'into', 'than', 'so', 'because', 'about', 'over',
]);

function fitOne(el: HTMLElement) {
  if (!el.dataset.full) el.dataset.full = el.textContent || '';
  const full = el.dataset.full;
  el.textContent = full;
  // An open tile hides its line, and a hidden line has no box to fit.
  if (!el.clientHeight) return;
  if (el.scrollHeight <= el.clientHeight + 1) return;

  const withCut = (n: number) => {
    // A cut that lands inside a word drops that partial word, so the line never
    // ends on a letter or two.
    const insideWord = n < full.length && !/\s/.test(full[n]);
    const words = full.slice(0, n).trimEnd().replace(/[,;:.]+$/, '').split(' ');
    if (insideWord && words.length > 1) words.pop();
    while (words.length > 1 && DANGLING.has(words[words.length - 1].toLowerCase())) words.pop();
    return `${words.join(' ')} …`;
  };

  let lo = 0;
  let hi = full.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    el.textContent = withCut(mid);
    if (el.scrollHeight <= el.clientHeight + 1) lo = mid;
    else hi = mid - 1;
  }
  el.textContent = withCut(lo);
}

export function fitLines(root: HTMLElement | null) {
  if (!root) return;
  root.querySelectorAll<HTMLElement>('.v-line').forEach(fitOne);
}

export function VGroup({
  entries,
  className = '',
}: {
  entries: VEntry[];
  className?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // Fit before paint where the browser allows it, so a long line never flashes
  // its cut. Re-fit whenever a tile opens or closes, or the width changes.
  const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  useIso(() => {
    fitLines(ref.current);
  }, [entries, open]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => fitLines(el));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`v-grid ${className}`} ref={ref}>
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
