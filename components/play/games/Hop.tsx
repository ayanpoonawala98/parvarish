'use client';

import { useEffect, useState } from 'react';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

const MAX = 10;
const TOTAL = 4;

interface Level {
  start: number;
  target: number;
}

const LEVELS: Level[] = [
  { start: 3, target: 7 },
  { start: 6, target: 2 },
  { start: 1, target: 8 },
  { start: 9, target: 4 },
];

const JUMPS = [1, 2, -1];

export function FrogHop() {
  const [level, setLevel] = useState(0);
  const [pos, setPos] = useState(LEVELS[0].start);
  const [busy, setBusy] = useState(false);
  const [hop, setHop] = useState(0);
  const { fb, show } = useFeedback();

  useEffect(() => {
    setPos(LEVELS[level]?.start ?? 0);
  }, [level]);

  if (level >= TOTAL) {
    return <Win title="Mendhak pahunch gaya!" note="Chaar baar. Ab asli ginti karo." />;
  }

  const data = LEVELS[level];

  function jump(by: number) {
    if (busy) return;
    const next = pos + by;
    if (next < 0 || next > MAX) {
      sfx.retry();
      show('retry', 'Line ke bahar chale jaoge. Doosra jump chuno.');
      return;
    }
    setHop((h) => h + 1);
    setPos(next);
    sfx.hop();
    if (next === data.target) {
      sfx.win();
      show('good', 'Pahunch gaya!', 1400);
      setBusy(true);
      window.setTimeout(() => {
        setLevel((l) => l + 1);
        setBusy(false);
      }, 1200);
    } else if (by > 0 && next > data.target) {
      show('idle', 'Thoda aage nikal gaye. Ab peeche aao.', 1500);
    } else {
      show('idle', `Ab ${next} par ho. Leaf ${data.target} par hai.`, 1500);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Mendhak ko patte tak pahunchao. Pura jump hi kar sakte ho.</Prompt>
      <div className="play-numline" style={{ ['--numline-count' as string]: MAX + 1 }}>
        {Array.from({ length: MAX + 1 }, (_, i) => (
          <span key={i} className={`play-numcell${i === data.target ? ' is-leaf' : ''}`}>
            {i === data.target ? <span className="play-leaf" aria-hidden="true" /> : null}
            <span className="play-numcell-label">{i}</span>
          </span>
        ))}
        <span
          className="play-frog"
          aria-hidden="true"
          style={{
            width: `${100 / (MAX + 1)}%`,
            transform: `translateX(${pos * 100}%)`,
          }}
        >
          <span className="play-frog-body" key={hop} />
        </span>
      </div>
      <div className="play-row is-three">
        {JUMPS.map((by) => (
          <Tile
            key={by}
            label={by > 0 ? `${by} aage` : `${Math.abs(by)} peeche`}
            onClick={() => jump(by)}
            disabled={busy}
            className="is-op"
          >
            <span className="play-numeral">{by > 0 ? `+${by}` : by}</span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <p className="small muted play-count">
        Mendhak {pos} par · Leaf {data.target} par
      </p>
      <Progress done={level} total={TOTAL} />
    </div>
  );
}
