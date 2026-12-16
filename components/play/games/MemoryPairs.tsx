'use client';

import { useEffect, useRef, useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx } from '../sound';
import { Prompt, Say, Tile, Win, useFeedback } from '../ui';

const FACES = ['🐘', '🦋', '🌻', '🚂', '🐟', '🍎', '🦜', '🐢'];

interface Card {
  id: number;
  face: string;
}

function makeDeck(pairs: number): Card[] {
  const faces = pickSome(FACES, pairs);
  const cards = [...faces, ...faces].map((face, i) => ({ id: i, face }));
  return shuffle(cards);
}

export function MemoryPairs() {
  const [deck, setDeck] = useState<Card[]>(() => makeDeck(4));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [wrongPair, setWrongPair] = useState<number[]>([]);
  const { fb, show } = useFeedback();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const finished = matched.length === deck.length;

  function tap(card: Card) {
    if (busy || open.includes(card.id) || matched.includes(card.id)) return;
    sfx.tap();
    const nextOpen = [...open, card.id];
    setOpen(nextOpen);
    if (nextOpen.length < 2) return;

    const first = deck.find((c) => c.id === nextOpen[0]);
    const second = deck.find((c) => c.id === nextOpen[1]);
    if (!first || !second) return;

    if (first.face === second.face) {
      sfx.good();
      setMatched((m) => [...m, first.id, second.id]);
      setOpen([]);
      show('good', 'Jodi mil gayi!');
    } else {
      setBusy(true);
      setWrongPair([first.id, second.id]);
      show('retry', 'Yaad rakho, kahan tha.');
      timer.current = setTimeout(() => {
        setOpen([]);
        setWrongPair([]);
        setBusy(false);
      }, 900);
    }
  }

  if (finished) {
    return <Win title="Chaar jodiyan mil gayi!" note="Phir se khelo — naye cards aayenge." />;
  }

  return (
    <div className="play-game">
      <Prompt>Do kholo. Jodi mile to rehne do.</Prompt>
      <div className="play-grid is-four" key={deck.map((c) => c.id).join('-')}>
        {deck.map((card) => {
          const isOpen = open.includes(card.id) || matched.includes(card.id);
          const isWrong = wrongPair.includes(card.id);
          return (
            <Tile
              key={card.id}
              label={isOpen ? card.face : 'Band card'}
              onClick={() => tap(card)}
              state={isWrong ? 'retry' : matched.includes(card.id) ? 'off' : isOpen ? 'on' : 'idle'}
              className={`is-card${isOpen ? ' is-face-up' : ''}`}
            >
              {isOpen ? (
                <span className="play-face" aria-hidden="true">
                  {card.face}
                </span>
              ) : (
                <span className="play-card-back" aria-hidden="true" />
              )}
            </Tile>
          );
        })}
      </div>
      <Say fb={fb} />
      <p className="small muted play-count">
        {matched.length / 2} of {deck.length / 2} pairs found
      </p>
    </div>
  );
}
