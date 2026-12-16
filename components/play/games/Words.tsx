'use client';

import { useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx, speak } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback, usePlaySettings } from '../ui';

interface WordItem {
  word: string;
  emoji: string;
  roman: string;
}

const WORDS: WordItem[] = [
  { word: 'SUN', emoji: '☀️', roman: 'sooraj' },
  { word: 'CAT', emoji: '🐈', roman: 'billi' },
  { word: 'DOG', emoji: '🐕', roman: 'kutta' },
  { word: 'BUS', emoji: '🚌', roman: 'bus' },
  { word: 'CUP', emoji: '☕', roman: 'cup' },
  { word: 'BOX', emoji: '📦', roman: 'dabba' },
  { word: 'HAT', emoji: '👒', roman: 'topi' },
  { word: 'BED', emoji: '🛏️', roman: 'bistar' },
  { word: 'EGG', emoji: '🥚', roman: 'anda' },
  { word: 'MAP', emoji: '🗺️', roman: 'naksha' },
];

const TOTAL = 5;
const ALPHABET = 'ABCDEFGHIJKLMNOPRSTUVWY'.split('');

interface LetterTile {
  id: number;
  letter: string;
}

function makeTiles(word: string): LetterTile[] {
  const letters = word.split('').map((letter, id) => ({ id, letter }));
  const used = new Set(word.split(''));
  const extra = pickSome(ALPHABET.filter((l) => !used.has(l)), 1)[0];
  return shuffle([...letters, { id: letters.length, letter: extra }]);
}

export function WordBuild() {
  const { soundOn } = usePlaySettings();
  const [order] = useState<WordItem[]>(() => shuffle(WORDS).slice(0, TOTAL));
  const [roundIndex, setRoundIndex] = useState(0);
  const [tiles, setTiles] = useState<LetterTile[]>(() => makeTiles(order[0].word));
  const [filled, setFilled] = useState(0);
  const [usedIds, setUsedIds] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const { fb, show } = useFeedback();

  if (roundIndex >= TOTAL) {
    return <Win title="Paanch shabd ban gaye!" note="Phir se khelo — naye shabd aayenge." />;
  }

  const current = order[roundIndex];
  const letters = current.word.split('');
  const complete = filled >= letters.length;

  function tap(tile: LetterTile) {
    if (busy || usedIds.includes(tile.id)) return;
    if (tile.letter === letters[filled]) {
      sfx.good();
      const nextFilled = filled + 1;
      setFilled(nextFilled);
      setUsedIds((ids) => [...ids, tile.id]);
      if (nextFilled === letters.length) {
        setBusy(true);
        if (soundOn) speak(current.word, 'en-IN');
        show('good', `${current.word} — ${current.roman}!`);
        window.setTimeout(() => {
          const next = roundIndex + 1;
          setRoundIndex(next);
          if (next < TOTAL) {
            setTiles(makeTiles(order[next].word));
            setFilled(0);
            setUsedIds([]);
          }
          setBusy(false);
        }, 1100);
      } else {
        show('idle', 'Achha. Agla letter.', 900);
      }
    } else {
      sfx.retry();
      setWrong(tile.id);
      show('retry', 'Shabd bolo: ' + current.word + '. Pehla sound kya hai?');
      window.setTimeout(() => setWrong(null), 520);
    }
  }

  return (
    <div className="play-game">
      <div className="play-target" key={`w-${roundIndex}`}>
        <span className="play-face is-big" aria-hidden="true">
          {current.emoji}
        </span>
      </div>
      <Prompt>{complete ? `${current.word} — ${current.roman}` : 'Letters ko sahi kram mein tap karo.'}</Prompt>
      <div className="play-slots" aria-label={`${filled} of ${letters.length} letters placed`}>
        {letters.map((letter, i) => (
          <span key={i} className={`play-slot${i < filled ? ' is-filled' : ''}`}>
            {i < filled ? letter : ''}
          </span>
        ))}
      </div>
      <div className="play-row is-four" key={`t-${roundIndex}`}>
        {tiles.map((tile) => (
          <Tile
            key={tile.id}
            label={`Letter ${tile.letter}`}
            onClick={() => tap(tile)}
            state={wrong === tile.id ? 'retry' : usedIds.includes(tile.id) ? 'off' : 'idle'}
            className="is-letter"
          >
            <span className="play-letter">{tile.letter}</span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={roundIndex} total={TOTAL} />
    </div>
  );
}
