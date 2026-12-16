'use client';

import { useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx } from '../sound';
import { COLORS, Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

const LAYOUTS: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [0, 2], [2, 0], [2, 2]],
  5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
  6: [[0, 0], [1, 0], [2, 0], [0, 2], [1, 2], [2, 2]],
};

const TOTAL = 6;

function optionsFor(n: number): number[] {
  const pool = [n - 1, n, n + 1, n + 2].filter((x) => x >= 1 && x <= 7);
  const others = pickSome(pool.filter((x) => x !== n), 2);
  return shuffle([n, ...others]);
}

export function CountTap() {
  const [order] = useState<number[]>(() => shuffle([1, 2, 3, 4, 5, 6]));
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const { fb, show } = useFeedback();

  if (done >= TOTAL) {
    return <Win title="Ginti ho gayi!" note="Ek se chhe tak. Phir se khelo." />;
  }

  const n = order[done];
  const filled = new Set((LAYOUTS[n] ?? []).map(([r, c]) => `${r}-${c}`));

  function tap(value: number) {
    if (busy) return;
    setBusy(true);
    if (value === n) {
      sfx.good();
      show('good', `${n}! Sahi.`);
      setDone((d) => d + 1);
      window.setTimeout(() => setBusy(false), 460);
    } else {
      sfx.retry();
      setWrong(value);
      show('retry', 'Ek ek karke gino.');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 520);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Kitne hain?</Prompt>
      <div className="play-dice" key={`d-${n}-${done}`} aria-hidden="true">
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <span key={`${row}-${col}`} className="play-dice-cell">
              {filled.has(`${row}-${col}`) ? <span className="play-dot-big" style={{ background: COLORS.blue }} /> : null}
            </span>
          )),
        )}
      </div>
      <div className="play-row is-three" key={`n-${n}-${done}`}>
        {optionsFor(n).map((value) => (
          <Tile
            key={value}
            label={`Number ${value}`}
            onClick={() => tap(value)}
            state={wrong === value ? 'retry' : 'idle'}
            className="is-number"
          >
            <span className="play-numeral">{value}</span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}
