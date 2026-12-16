'use client';

import { useState } from 'react';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Win, useFeedback } from '../ui';

const SIZE = 5;
const TOTAL = 3;

interface Level {
  stones: number[];
  start: number;
  goal: number;
}

// index = row * SIZE + col, row 0 at the top.
const LEVELS: Level[] = [
  { stones: [11, 13], start: 20, goal: 4 },
  { stones: [6, 11, 16, 8, 13, 18], start: 20, goal: 0 },
  { stones: [16, 18, 6, 8, 12], start: 22, goal: 2 },
];

const row = (i: number) => Math.floor(i / SIZE);
const col = (i: number) => i % SIZE;
const adjacent = (a: number, b: number) =>
  Math.abs(row(a) - row(b)) + Math.abs(col(a) - col(b)) === 1;

export function PathGame() {
  const [level, setLevel] = useState(0);
  const [path, setPath] = useState<number[]>([LEVELS[0].start]);
  const [busy, setBusy] = useState(false);
  const { fb, show } = useFeedback();

  if (level >= TOTAL) {
    return <Win title="Teen raaste ban gaye!" note="Ab asli ghar mein raasta banao." />;
  }

  const data = LEVELS[level];
  const last = path[path.length - 1];
  const finished = last === data.goal;

  function tap(cell: number) {
    if (busy || finished) return;
    if (cell === last) {
      if (path.length > 1) {
        sfx.tap();
        setPath(path.slice(0, -1));
        show('idle', 'Ek kadam peeche.', 900);
      }
      return;
    }
    if (data.stones.includes(cell)) {
      sfx.retry();
      show('retry', 'Wahan patthar hai. Ghuma ke jao.');
      return;
    }
    if (path.includes(cell)) {
      sfx.retry();
      show('retry', 'Yeh raasta pehle aa chuka hai.');
      return;
    }
    if (!adjacent(cell, last)) {
      sfx.retry();
      show('retry', 'Ek ghar ka faasla. Bagal wala dabao.');
      return;
    }
    sfx.hop();
    const next = [...path, cell];
    setPath(next);
    if (cell === data.goal) {
      sfx.win();
      setBusy(true);
      show('good', 'Pahunch gaye!', 1400);
      window.setTimeout(() => {
        const nextLevel = level + 1;
        setLevel(nextLevel);
        if (nextLevel < TOTAL) setPath([LEVELS[nextLevel].start]);
        setBusy(false);
      }, 1300);
    }
  }

  const cells = Array.from({ length: SIZE * SIZE }, (_, i) => i);

  return (
    <div className="play-game">
      <Prompt>Ghar ko tap karke raasta banao. Aakhri ghar phir tap karo to kadam wapas.</Prompt>
      <div className="play-maze" style={{ ['--maze-size' as string]: SIZE }}>
        {cells.map((cell) => {
          const isStone = data.stones.includes(cell);
          const onPath = path.includes(cell);
          return (
            <button
              key={cell}
              type="button"
              className={`play-maze-cell${isStone ? ' is-stone' : ''}${onPath ? ' is-path' : ''}${
                cell === data.goal ? ' is-goal' : ''
              }`}
              onClick={() => tap(cell)}
              aria-label={
                isStone
                  ? 'Stone'
                  : cell === data.goal
                    ? 'Mango, the goal'
                    : onPath
                      ? 'On the path'
                      : 'Empty square'
              }
            >
              {cell === data.goal ? <span className="play-goal" aria-hidden="true" /> : null}
            </button>
          );
        })}
        <span
          className="play-robot"
          aria-hidden="true"
          style={{
            width: `${100 / SIZE}%`,
            height: `${100 / SIZE}%`,
            transform: `translate(${col(last) * 100}%, ${row(last) * 100}%)`,
          }}
        >
          <span className="play-robot-body" />
        </span>
      </div>
      <Say fb={fb} />
      <p className="small muted play-count">{path.length - 1} steps</p>
      <Progress done={level} total={TOTAL} />
    </div>
  );
}
