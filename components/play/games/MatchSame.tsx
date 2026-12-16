'use client';

import { useState } from 'react';
import { pickOne, shuffle } from '../rand';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

const POOL = [
  '🐘', '🦁', '🐄', '🐒', '🦜', '🐟', '🐢', '🦋', '🌻', '🥕',
  '🍎', '🍌', '⚽', '🚗', '🚂', '🪁', '🥁', '🎈', '🐸', '🦆',
];

const TOTAL = 6;

interface Round {
  target: string;
  options: string[];
}

function makeRound(): Round {
  const target = pickOne(POOL);
  const others = shuffle(POOL.filter((x) => x !== target)).slice(0, 2);
  return { target, options: shuffle([target, ...others]) };
}

export function MatchSame() {
  const [round, setRound] = useState<Round>(() => makeRound());
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const { fb, show } = useFeedback();

  if (done >= TOTAL) {
    return <Win title="Sab mil gaye!" note="Phir se khelo, ya doosra game chuno." />;
  }

  function tap(face: string) {
    if (busy) return;
    setBusy(true);
    if (face === round.target) {
      sfx.good();
      show('good', 'Sahi! Bilkul wahi.');
      setDone((d) => d + 1);
      window.setTimeout(() => {
        setRound(makeRound());
        setBusy(false);
      }, 460);
    } else {
      sfx.retry();
      setWrong(face);
      show('retry', 'Phir se dekho, dhyan se.');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 520);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Yahi wala chuno.</Prompt>
      <div className="play-target" key={`t-${round.target}-${done}`}>
        <span className="play-face is-big" aria-hidden="true">
          {round.target}
        </span>
      </div>
      <div className="play-row is-three" key={`o-${round.target}-${done}`}>
        {round.options.map((face) => (
          <Tile
            key={face}
            label={`Picture ${face}`}
            onClick={() => tap(face)}
            state={wrong === face ? 'retry' : 'idle'}
            className="is-face"
          >
            <span className="play-face" aria-hidden="true">
              {face}
            </span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}
