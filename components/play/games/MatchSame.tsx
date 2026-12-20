'use client';

import { useState } from 'react';
import { pickOne, shuffle } from '../rand';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';
import { Art, type ArtName } from '../../art';

/**
 * Drawn shapes, not emoji. A matching game that leans on the device's emoji
 * font can hand a two-year-old a blank tile, and the blank tile is the whole
 * task. These are the same drawings the rest of the site uses, so they render
 * on anything that can draw an SVG.
 */
const POOL: ArtName[] = [
  'star', 'moon', 'sun', 'ball', 'book', 'spoon', 'shoe',
  'dice', 'blocks', 'pencil', 'hand', 'shield', 'phone',
];

const NAMES: Record<string, string> = {
  star: 'sitara',
  moon: 'chand',
  sun: 'sooraj',
  ball: 'gand',
  book: 'kitaab',
  spoon: 'chammach',
  shoe: 'joota',
  dice: 'pasa',
  blocks: 'teen block',
  pencil: 'pencil',
  hand: 'haath',
  shield: 'dhaal',
  phone: 'phone',
  question: 'nishaan',
};

const TOTAL = 6;

interface Round {
  target: ArtName;
  options: ArtName[];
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
  const [wrong, setWrong] = useState<ArtName | null>(null);
  const { fb, show } = useFeedback();

  if (done >= TOTAL) {
    return <Win title="Sab mil gaye!" note="Phir se khelo, ya doosra game chuno." />;
  }

  function tap(face: ArtName) {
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
          <Art name={round.target} size={92} />
        </span>
      </div>
      <div className="play-row is-three" key={`o-${round.target}-${done}`}>
        {round.options.map((face) => (
          <Tile
            key={face}
            label={NAMES[face] ?? face}
            onClick={() => tap(face)}
            state={wrong === face ? 'retry' : 'idle'}
            className="is-face"
          >
            <span className="play-face" aria-hidden="true">
              <Art name={face} size={58} />
            </span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}
