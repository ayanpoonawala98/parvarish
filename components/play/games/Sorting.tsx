'use client';

import { useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx } from '../sound';
import { COLORS, Progress, Prompt, Say, Shape, Tile, Win, useFeedback } from '../ui';
import type { ShapeKind } from '../ui';

const COLOUR_KEYS = ['red', 'blue', 'green'] as const;
type ColourKey = (typeof COLOUR_KEYS)[number];

const COLOUR_NAMES: Record<ColourKey, string> = { red: 'Laal', blue: 'Neela', green: 'Hara' };

interface Item {
  id: number;
  colour: ColourKey;
}

function makeItems(): Item[] {
  const list: Item[] = [];
  COLOUR_KEYS.forEach((colour) => {
    list.push({ id: list.length, colour });
    list.push({ id: list.length, colour });
  });
  return shuffle(list);
}

export function ColourSort() {
  const [items] = useState<Item[]>(() => makeItems());
  const [placed, setPlaced] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<ColourKey | null>(null);
  const { fb, show } = useFeedback();

  const left = items.filter((it) => !placed.includes(it.id));

  function tapItem(item: Item) {
    if (placed.includes(item.id)) return;
    sfx.tap();
    setSelected(item.id);
    show('idle', `${COLOUR_NAMES[item.colour]} — ab basket chuno.`, 1200);
  }

  function tapBasket(colour: ColourKey) {
    if (selected === null) {
      show('idle', 'Pehle ek cheez chuno.', 1200);
      return;
    }
    const item = items.find((it) => it.id === selected);
    if (!item) return;
    if (item.colour === colour) {
      sfx.good();
      setPlaced((p) => [...p, item.id]);
      setSelected(null);
      show('good', 'Sahi jagah!');
    } else {
      sfx.retry();
      setWrong(colour);
      show('retry', 'Yeh doosra rang hai. Phir se dekho.');
      window.setTimeout(() => setWrong(null), 500);
    }
  }

  if (left.length === 0) {
    return <Win title="Sab sort ho gaya!" note="Teen rang, chhe cheezein. Phir se khelo." />;
  }

  return (
    <div className="play-game">
      <Prompt>Cheez chuno, phir uske rang ka basket.</Prompt>
      <div className="play-tray" key={left.length}>
        {left.map((item) => (
          <Tile
            key={item.id}
            label={`${COLOUR_NAMES[item.colour]} shape`}
            onClick={() => tapItem(item)}
            state={selected === item.id ? 'on' : 'idle'}
            className="is-chip"
          >
            <Shape kind={['circle', 'square', 'star', 'triangle', 'heart', 'diamond'][item.id % 6] as ShapeKind} color={COLORS[item.colour]} size={44} />
          </Tile>
        ))}
      </div>
      <div className="play-row is-three">
        {COLOUR_KEYS.map((colour) => {
          const inside = items.filter((it) => it.colour === colour && placed.includes(it.id));
          return (
            <Tile
              key={colour}
              label={`${COLOUR_NAMES[colour]} basket`}
              onClick={() => tapBasket(colour)}
              state={wrong === colour ? 'retry' : 'idle'}
              className="is-basket"
            >
              <span className="play-basket-top" style={{ background: COLORS[colour] }} aria-hidden="true" />
              <span className="play-basket-body">
                {inside.map((it) => (
                  <Shape key={it.id} kind="circle" color={COLORS[colour]} size={20} />
                ))}
              </span>
              <span className="play-basket-name">{COLOUR_NAMES[colour]}</span>
            </Tile>
          );
        })}
      </div>
      <Say fb={fb} />
      <Progress done={placed.length} total={items.length} />
    </div>
  );
}

const SIZES = [46, 70, 94];
const ROUNDS = 4;

interface SizeRound {
  order: number[];
}

export function SizeSort() {
  const [round, setRound] = useState<SizeRound>(() => ({ order: shuffle([0, 1, 2]) }));
  const [next, setNext] = useState(0);
  const [doneRounds, setDoneRounds] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const { fb, show } = useFeedback();

  if (doneRounds >= ROUNDS) {
    return <Win title="Chhote se bade tak!" note="Chaar baar sahi kram. Phir se khelo." />;
  }

  function tap(rank: number) {
    if (rank === next) {
      sfx.good();
      show('good', rank === 2 ? 'Sabse bada!' : 'Sahi kram.');
      const after = next + 1;
      setNext(after);
      if (after === 3) {
        window.setTimeout(() => {
          setDoneRounds((d) => d + 1);
          setNext(0);
          setRound({ order: shuffle([0, 1, 2]) });
        }, 620);
      }
    } else {
      sfx.retry();
      setWrong(rank);
      show('retry', 'Chhota pehle. Phir bada.');
      window.setTimeout(() => setWrong(null), 500);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Chhote se bade tak. Chhota pehle.</Prompt>
      <div className="play-row is-three is-bottom" key={`${doneRounds}-${round.order.join('')}`}>
        {round.order.map((rank) => (
          <Tile
            key={rank}
            label={`Shape ${rank + 1}`}
            onClick={() => tap(rank)}
            state={wrong === rank ? 'retry' : rank < next ? 'off' : 'idle'}
            className="is-size"
          >
            <Shape kind="star" color={rank === 1 ? COLORS.orange : COLORS.purple} size={SIZES[rank]} />
            {rank < next ? <span className="play-badge">{rank + 1}</span> : null}
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={doneRounds} total={ROUNDS} />
    </div>
  );
}
