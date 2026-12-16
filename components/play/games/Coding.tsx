'use client';

import { useState } from 'react';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

const SIZE = 4;
const TOTAL = 3;
type Dir = 'up' | 'down' | 'left' | 'right';

const ARROWS: Record<Dir, string> = { up: '↑', down: '↓', left: '←', right: '→' };
const LABELS: Record<Dir, string> = { up: 'Upar', down: 'Neeche', left: 'Baayein', right: 'Daayein' };

interface Level {
  start: [number, number];
  goal: [number, number];
  walls: [number, number][];
}

const LEVELS: Level[] = [
  { start: [3, 0], goal: [0, 3], walls: [[1, 1], [2, 2]] },
  { start: [0, 0], goal: [3, 3], walls: [[0, 2], [1, 2], [2, 0]] },
  { start: [3, 3], goal: [0, 0], walls: [[1, 1], [2, 2], [1, 2], [3, 1]] },
];

const key = (r: number, c: number) => `${r}-${c}`;

export function CodeSteps() {
  const [level, setLevel] = useState(0);
  const [pos, setPos] = useState<[number, number]>(LEVELS[0].start);
  const [program, setProgram] = useState<Dir[]>([]);
  const [running, setRunning] = useState(false);
  const [bump, setBump] = useState(false);
  const { fb, show } = useFeedback();

  if (level >= TOTAL) {
    return <Win title="Robot chal gaya!" note="Teen programs. Ab doosra game chuno." />;
  }

  const data = LEVELS[level];
  const walls = new Set(data.walls.map(([r, c]) => key(r, c)));
  const goalKey = key(data.goal[0], data.goal[1]);

  function add(dir: Dir) {
    if (running) return;
    sfx.tap();
    setProgram((p) => [...p, dir]);
  }

  function run() {
    if (running || program.length === 0) return;
    setRunning(true);
    let current: [number, number] = [...data.start] as [number, number];
    setPos(current);
    let i = 0;

    const step = () => {
      if (i >= program.length) {
        setRunning(false);
        if (key(current[0], current[1]) !== goalKey) {
          sfx.retry();
          setBump(true);
          window.setTimeout(() => setBump(false), 420);
          show('retry', 'Abhi bhi goal tak nahi pahuncha. Ek step badlo.');
        }
        return;
      }
      const dir = program[i];
      i += 1;
      const next: [number, number] = [...current] as [number, number];
      if (dir === 'up') next[0] -= 1;
      if (dir === 'down') next[0] += 1;
      if (dir === 'left') next[1] -= 1;
      if (dir === 'right') next[1] += 1;

      const offBoard = next[0] < 0 || next[1] < 0 || next[0] >= SIZE || next[1] >= SIZE;
      if (offBoard || walls.has(key(next[0], next[1]))) {
        sfx.bump();
        setBump(true);
        window.setTimeout(() => setBump(false), 420);
        show('retry', 'Deewar aa gayi. Program badlo.');
        window.setTimeout(() => {
          setPos(data.start);
          setRunning(false);
        }, 620);
        return;
      }

      sfx.hop();
      current = next;
      setPos(next);
      if (key(next[0], next[1]) === goalKey) {
        sfx.win();
        show('good', 'Goal mil gaya!', 1400);
        window.setTimeout(() => {
          const nextLevel = level + 1;
          setLevel(nextLevel);
          setProgram([]);
          if (nextLevel < TOTAL) setPos(LEVELS[nextLevel].start);
          setRunning(false);
        }, 1200);
        return;
      }
      window.setTimeout(step, 360);
    };

    window.setTimeout(step, 260);
  }

  const cells = Array.from({ length: SIZE * SIZE }, (_, i) => [Math.floor(i / SIZE), i % SIZE] as [number, number]);

  return (
    <div className="play-game">
      <Prompt>Teer dabao, phir Chalao. Robot wahi karega jo tum bologe.</Prompt>
      <div className={`play-maze is-code${bump ? ' is-bump' : ''}`} style={{ ['--maze-size' as string]: SIZE }}>
        {cells.map(([r, c]) => {
          const k = key(r, c);
          return (
            <span key={k} className={`play-maze-cell${walls.has(k) ? ' is-stone' : ''}${k === goalKey ? ' is-goal' : ''}`}>
              {k === goalKey ? <span className="play-goal" aria-hidden="true" /> : null}
            </span>
          );
        })}
        <span
          className="play-robot"
          aria-hidden="true"
          style={{
            width: `${100 / SIZE}%`,
            height: `${100 / SIZE}%`,
            transform: `translate(${pos[1] * 100}%, ${pos[0] * 100}%)`,
          }}
        >
          <span className="play-robot-body" />
        </span>
      </div>

      <div className="play-program" aria-label="Program">
        {program.length === 0 ? <span className="small muted">Khali program</span> : null}
        {program.map((dir, i) => (
          <span key={`${dir}-${i}`} className="play-step-chip">
            {ARROWS[dir]}
          </span>
        ))}
      </div>

      <div className="play-pad">
        {(['up', 'down', 'left', 'right'] as Dir[]).map((dir) => (
          <Tile key={dir} label={LABELS[dir]} onClick={() => add(dir)} className="is-arrow" disabled={running}>
            <span className="play-arrow">{ARROWS[dir]}</span>
          </Tile>
        ))}
      </div>

      <div className="play-actions is-inline">
        <button type="button" className="play-btn" onClick={run} disabled={running || program.length === 0}>
          {running ? 'Chal raha hai…' : 'Chalao ▶'}
        </button>
        <button
          type="button"
          className="play-btn is-ghost"
          onClick={() => setProgram((p) => p.slice(0, -1))}
          disabled={running || program.length === 0}
        >
          Step hatao
        </button>
        <button type="button" className="play-btn is-ghost" onClick={() => setProgram([])} disabled={running || program.length === 0}>
          Saaf karo
        </button>
      </div>
      <Say fb={fb} />
      <Progress done={level} total={TOTAL} />
    </div>
  );
}
