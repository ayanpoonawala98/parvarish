'use client';

import { useState } from 'react';
import { pickOne, pickSome } from '../rand';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

type Op = '+' | '-' | '×';

interface Puzzle {
  start: number[];
  target: number;
}

/** Every value reachable from this set using all numbers, with + - and ×. */
function reachable(numbers: number[]): number[] {
  if (numbers.length === 1) return [numbers[0]];
  const out: number[] = [];
  for (let i = 0; i < numbers.length; i += 1) {
    for (let j = i + 1; j < numbers.length; j += 1) {
      const rest = numbers.filter((_, k) => k !== i && k !== j);
      const a = numbers[i];
      const b = numbers[j];
      for (const value of [a + b, a - b, b - a, a * b]) {
        out.push(...reachable([...rest, value]));
      }
    }
  }
  return out;
}

/** Generates a puzzle and only keeps it if the target is actually reachable. */
function makePuzzle(): Puzzle {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const start = pickSome([2, 3, 4, 5, 6, 7, 8, 9], 3);
    const results = Array.from(new Set(reachable(start)))
      .filter((x) => x > 0 && x <= 40 && !start.includes(x));
    if (!results.length) continue;
    const target = pickOne(results);
    return { start, target };
  }
  return { start: [2, 3, 4], target: 10 };
}

const TOTAL = 3;

export function TargetNumber() {
  const [puzzle, setPuzzle] = useState<Puzzle>(() => makePuzzle());
  const [numbers, setNumbers] = useState<number[]>(() => [...puzzle.start]);
  const [selected, setSelected] = useState<number[]>([]);
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { fb, show } = useFeedback();

  if (done >= TOTAL) {
    return <Win title="Teen puzzle ho gaye!" note="Phir se khelo — naye numbers aayenge." />;
  }

  function tapNumber(index: number) {
    if (busy) return;
    sfx.tap();
    if (selected.includes(index)) {
      setSelected(selected.filter((i) => i !== index));
      return;
    }
    if (selected.length >= 2) {
      setSelected([index]);
      return;
    }
    setSelected([...selected, index]);
  }

  function apply(op: Op) {
    if (selected.length !== 2 || busy) return;
    const a = numbers[selected[0]];
    const b = numbers[selected[1]];
    const value = op === '+' ? a + b : op === '-' ? a - b : a * b;
    const rest = numbers.filter((_, i) => !selected.includes(i));
    const next = [...rest, value];
    setSelected([]);
    setNumbers(next);
    sfx.hop();
    show('idle', `${a} ${op} ${b} = ${value}`, 1600);

    if (next.length === 1) {
      if (next[0] === puzzle.target) {
        sfx.win();
        show('good', 'Target mil gaya!', 1800);
        setBusy(true);
        window.setTimeout(() => {
          const nextPuzzle = makePuzzle();
          setPuzzle(nextPuzzle);
          setNumbers([...nextPuzzle.start]);
          setDone((d) => d + 1);
          setStuck(false);
          setBusy(false);
        }, 1400);
      } else {
        setStuck(true);
        show('retry', `${next[0]} bana, par target ${puzzle.target} hai.`, 2200);
      }
    }
  }

  function reset() {
    setNumbers([...puzzle.start]);
    setSelected([]);
    setStuck(false);
    show('idle', 'Phir se socho.', 1200);
  }

  const ready = selected.length === 2;

  return (
    <div className="play-game">
      <div className="play-target-number">
        <span className="small muted">Target</span>
        <span className="play-target-big">{puzzle.target}</span>
      </div>
      <Prompt>{ready ? 'Ab plus, minus ya times chuno.' : 'Do number chuno.'}</Prompt>
      <div className="play-row is-three" key={numbers.join('-')}>
        {numbers.map((value, index) => (
          <Tile
            key={`${value}-${index}`}
            label={`Number ${value}`}
            onClick={() => tapNumber(index)}
            state={selected.includes(index) ? 'on' : 'idle'}
            className="is-number"
          >
            <span className="play-numeral">{value}</span>
          </Tile>
        ))}
      </div>
      <div className="play-row is-three">
        {(['+', '-', '×'] as Op[]).map((op) => (
          <Tile
            key={op}
            label={op === '×' ? 'times' : op === '+' ? 'plus' : 'minus'}
            onClick={() => apply(op)}
            state={ready ? 'idle' : 'off'}
            disabled={!ready}
            className="is-op"
          >
            <span className="play-numeral">{op}</span>
          </Tile>
        ))}
      </div>
      <div className="play-actions is-inline">
        <button type="button" className="play-btn is-ghost" onClick={reset}>
          {stuck ? 'Puzzle reset karo' : 'Reset'}
        </button>
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}
