'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { PlayableGame } from '@/content/playable';
import { playableGames } from '@/content/playable';
import { SourceRefs } from '@/components/SourceRefs';

const ANIMALS = ['🐘', '🦒', '🐢', '🦜', '🐟', '🦋'];
const COLOURS = [
  { name: 'red', hex: '#b23a2a', items: ['🍎', '🌹', '🍅'] },
  { name: 'green', hex: '#2f6b52', items: ['🥦', '🍃', '🥒'] },
  { name: 'blue', hex: '#2f5f8a', items: ['🫐', '💙', '🧢'] },
  { name: 'yellow', hex: '#b98a1e', items: ['🍋', '🌻', '🧀'] },
];
const SHAPES = ['●', '▲', '■', '◆'];
const FIRST_SOUNDS = [
  { letter: 'B', sound: 'buh', answer: '🐝', options: ['🐝', '🐘', '🍎'] },
  { letter: 'M', sound: 'mmm', answer: '🌙', options: ['🌙', '🐢', '🍌'] },
  { letter: 'S', sound: 'sss', answer: '☀️', options: ['☀️', '🐟', '🥕'] },
  { letter: 'F', sound: 'fff', answer: '🐟', options: ['🐟', '🎈', '🍇'] },
  { letter: 'C', sound: 'kuh', answer: '🐈', options: ['🐈', '🌳', '🚗'] },
];
const ROUTINES = [
  { title: 'Washing hands', steps: ['Turn on the tap', 'Rub soap on both hands', 'Dry with a towel'] },
  { title: 'Getting ready for bed', steps: ['Brush teeth', 'Put on pyjamas', 'Read a book in bed'] },
  { title: 'Making a roti', steps: ['Roll the dough', 'Put it on the tawa', 'Eat it hot'] },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Frame({
  game,
  progress,
  total,
  onReset,
  children,
  won,
  winLine,
}: {
  game: PlayableGame;
  progress: number;
  total: number;
  onReset: () => void;
  children: React.ReactNode;
  won: boolean;
  winLine: string;
}) {
  const next = playableGames[(playableGames.findIndex((g) => g.id === game.id) + 1) % playableGames.length];
  return (
    <div>
      <p className="small no-print" style={{ paddingTop: '1rem' }}>
        <Link href="/play/">← All playable games</Link>
      </p>
      <div className="pill-row">
        <span className="tag">{game.ages}</span>
        <span className="tag">No timer</span>
        <span className="tag">Nothing leaves this device</span>
      </div>
      <h1 style={{ marginTop: '0.7rem' }}>{game.title}</h1>
      <p className="lead" style={{ maxWidth: '38rem' }}>
        {game.develops}
      </p>

      <div className="play-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={total}>
        <span style={{ width: `${total ? (progress / total) * 100 : 0}%` }} />
      </div>
      <p className="small muted" style={{ marginTop: '0.3rem' }}>
        {progress} of {total}
      </p>

      {won ? (
        <div className="play-win">
          <p className="play-win-mark" aria-hidden="true">
            ✓
          </p>
          <h2 style={{ margin: '0.2rem 0 0.4rem' }}>{winLine}</h2>
          <p className="muted">Nothing was timed, and nothing was saved anywhere but this page.</p>
          <div className="chip-row" style={{ marginTop: '0.8rem' }}>
            <button className="btn" type="button" onClick={onReset}>
              Play again
            </button>
            <Link className="btn ghost" href={`/play/${next.id}/`}>
              Next game: {next.title}
            </Link>
          </div>
        </div>
      ) : (
        children
      )}

      <section className="card mt3">
        <h2 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--muted)' }}>
          How to play
        </h2>
        <ol style={{ paddingLeft: '1.2rem', margin: 0 }}>
          {game.howTo.map((h) => (
            <li key={h} style={{ marginBottom: '0.35rem' }}>
              {h}
            </li>
          ))}
        </ol>
      </section>

      <SourceRefs ids={game.sources} />
    </div>
  );
}

/* ---------------- Memory pairs ---------------- */
function Pairs({ game }: { game: PlayableGame }) {
  const build = () => shuffle([...ANIMALS, ...ANIMALS].map((a, i) => ({ id: i, animal: a })));
  const [cards, setCards] = useState(build);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<number[]>([]);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    if (cards[a].animal === cards[b].animal) {
      setFound((f) => [...f, cards[a].animal]);
      setOpen([]);
    } else {
      setWrong(open);
      const t = setTimeout(() => {
        setOpen([]);
        setWrong([]);
      }, 750);
      return () => clearTimeout(t);
    }
  }, [open, cards]);

  const reset = () => {
    setCards(build());
    setOpen([]);
    setFound([]);
    setWrong([]);
  };

  return (
    <Frame game={game} progress={found.length} total={ANIMALS.length} onReset={reset} won={found.length === ANIMALS.length} winLine="All six pairs found.">
      <div className="play-grid pairs">
        {cards.map((c, i) => {
          const isOpen = open.includes(i) || found.includes(c.animal);
          return (
            <button
              key={c.id}
              type="button"
              className={`play-tile${isOpen ? ' open' : ''}${wrong.includes(i) ? ' wrong' : ''}`}
              aria-label={isOpen ? c.animal : 'Face down card'}
              onClick={() => {
                if (isOpen || open.length === 2) return;
                setOpen((o) => [...o, i]);
              }}
            >
              {isOpen ? c.animal : ''}
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

/* ---------------- Colour hunt ---------------- */
function Colours({ game }: { game: PlayableGame }) {
  const rounds = useMemo(() => {
    return COLOURS.map((target) => {
      const others = COLOURS.filter((c) => c.name !== target.name);
      const items = shuffle([
        ...target.items.map((e) => ({ e, ok: true })),
        ...others.flatMap((c) => c.items.slice(0, 1).map((e) => ({ e, ok: false }))),
      ]);
      return { target, items };
    });
  }, []);
  const [round, setRound] = useState(0);
  const [found, setFound] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]);
  const current = rounds[round];
  const targetCount = current.items.filter((i) => i.ok).length;

  const nextRound = () => {
    setFound([]);
    setMissed([]);
    setRound((r) => r + 1);
  };

  const done = found.length === targetCount;

  return (
    <Frame
      game={game}
      progress={round}
      total={rounds.length}
      onReset={() => {
        setRound(0);
        setFound([]);
        setMissed([]);
      }}
      won={round >= rounds.length}
      winLine="Every colour found."
    >
      {!done ? (
        <>
          <h2 style={{ fontSize: '1.35rem' }}>
            Tap everything <span style={{ color: current.target.hex }}>{current.target.name}</span>
          </h2>
          <div className="play-grid colours">
            {current.items.map((item, i) => (
              <button
                key={`${item.e}-${i}`}
                type="button"
                className={`play-tile${found.includes(i) ? ' matched' : ''}${missed.includes(i) ? ' wrong' : ''}`}
                onClick={() => {
                  if (found.includes(i)) return;
                  if (item.ok) setFound((f) => [...f, i]);
                  else {
                    setMissed((m) => [...m, i]);
                    setTimeout(() => setMissed((m) => m.filter((x) => x !== i)), 600);
                  }
                }}
                aria-label={item.e}
              >
                {item.e}
              </button>
            ))}
          </div>
          <p className="small muted">
            {found.length} of {targetCount} found
          </p>
        </>
      ) : (
        <div className="play-win">
          <p className="play-win-mark" aria-hidden="true">
            ✓
          </p>
          <h2>That is all the {current.target.name} things.</h2>
          <div className="chip-row">
            <button className="btn" type="button" onClick={nextRound}>
              {round + 1 < rounds.length ? 'Next colour' : 'Finish'}
            </button>
          </div>
        </div>
      )}
    </Frame>
  );
}

/* ---------------- Count and tap ---------------- */
function Count({ game }: { game: PlayableGame }) {
  const rounds = useMemo(
    () => [
      { n: 3, e: '🍎' },
      { n: 5, e: '⭐' },
      { n: 2, e: '🐟' },
      { n: 4, e: '🎈' },
      { n: 6, e: '🌸' },
    ].map((r) => ({ ...r, options: shuffle(Array.from(new Set([r.n, r.n + 1, Math.max(1, r.n - 1), r.n + 2]))).slice(0, 4) })),
    [],
  );
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const r = rounds[round];

  return (
    <Frame
      game={game}
      progress={round}
      total={rounds.length}
      onReset={() => setRound(0)}
      won={round >= rounds.length}
      winLine="Five rounds counted."
    >
      <h2 style={{ fontSize: '1.35rem' }}>How many?</h2>
      <div className="play-objects" aria-label={`${r.n} objects`}>
        {Array.from({ length: r.n }).map((_, i) => (
          <span key={i}>{r.e}</span>
        ))}
      </div>
      <div className="play-options">
        {r.options.map((o) => (
          <button
            key={o}
            type="button"
            className={`play-choice${wrong === o ? ' wrong' : ''}`}
            onClick={() => {
              if (o === r.n) {
                setWrong(null);
                setRound((x) => x + 1);
              } else {
                setWrong(o);
                setTimeout(() => setWrong(null), 600);
              }
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- Shape match ---------------- */
function Shapes({ game }: { game: PlayableGame }) {
  const rounds = useMemo(() => {
    const base = SHAPES.map((s, i) => ({ target: s, options: shuffle([s, ...SHAPES.filter((x) => x !== s).slice(0, 2)]), key: i }));
    return base;
  }, []);
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const r = rounds[round % rounds.length];

  return (
    <Frame
      game={game}
      progress={round}
      total={rounds.length}
      onReset={() => setRound(0)}
      won={round >= rounds.length}
      winLine="Every shape matched."
    >
      <div className="play-shape" aria-label={`Find ${r.target}`}>
        {r.target}
      </div>
      <div className="play-options">
        {r.options.map((o) => (
          <button
            key={o}
            type="button"
            className={`play-choice big${wrong === o ? ' wrong' : ''}`}
            onClick={() => {
              if (o === r.target) {
                setWrong(null);
                setRound((x) => x + 1);
              } else {
                setWrong(o);
                setTimeout(() => setWrong(null), 600);
              }
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- Which is more ---------------- */
function Bigger({ game }: { game: PlayableGame }) {
  const rounds = useMemo(
    () =>
      [
        { a: 3, b: 5 },
        { a: 6, b: 4 },
        { a: 2, b: 4 },
        { a: 7, b: 5 },
        { a: 3, b: 6 },
      ].map((r) => (Math.random() > 0.5 ? r : { a: r.b, b: r.a })),
    [],
  );
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<'a' | 'b' | null>(null);
  const r = rounds[round];

  const pick = (side: 'a' | 'b') => {
    const more = r.a > r.b ? 'a' : 'b';
    if (side === more) {
      setWrong(null);
      setRound((x) => x + 1);
    } else {
      setWrong(side);
      setTimeout(() => setWrong(null), 600);
    }
  };

  return (
    <Frame
      game={game}
      progress={round}
      total={rounds.length}
      onReset={() => setRound(0)}
      won={round >= rounds.length}
      winLine="Five rounds compared."
    >
      <h2 style={{ fontSize: '1.35rem' }}>Tap the group with more</h2>
      <div className="play-compare">
        <button type="button" className={`play-side${wrong === 'a' ? ' wrong' : ''}`} onClick={() => pick('a')}>
          {Array.from({ length: r.a }).map((_, i) => (
            <span key={i}>🔵</span>
          ))}
        </button>
        <button type="button" className={`play-side${wrong === 'b' ? ' wrong' : ''}`} onClick={() => pick('b')}>
          {Array.from({ length: r.b }).map((_, i) => (
            <span key={i}>🔵</span>
          ))}
        </button>
      </div>
    </Frame>
  );
}

/* ---------------- What comes next ---------------- */
function Order({ game }: { game: PlayableGame }) {
  const [round, setRound] = useState(0);
  const routine = ROUTINES[round % ROUTINES.length];
  const [picked, setPicked] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const options = useMemo(() => shuffle(routine.steps), [routine]);

  const done = picked.length === routine.steps.length;

  return (
    <Frame
      game={game}
      progress={round}
      total={ROUTINES.length}
      onReset={() => {
        setRound(0);
        setPicked([]);
      }}
      won={round >= ROUTINES.length}
      winLine="Every routine in the right order."
    >
      <h2 style={{ fontSize: '1.35rem' }}>{routine.title}: tap the steps in order</h2>
      <div className="play-options column">
        {options.map((s) => (
          <button
            key={s}
            type="button"
            className={`play-choice wide${picked.includes(s) ? ' matched' : ''}${wrong === s ? ' wrong' : ''}`}
            disabled={picked.includes(s)}
            onClick={() => {
              const expected = routine.steps[picked.length];
              if (s === expected) {
                setPicked((p) => [...p, s]);
                setWrong(null);
              } else {
                setWrong(s);
                setTimeout(() => setWrong(null), 600);
              }
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="small muted">
        {picked.length} of {routine.steps.length} steps
      </p>
      {done && (
        <div className="chip-row">
          <button
            className="btn"
            type="button"
            onClick={() => {
              setPicked([]);
              setRound((x) => x + 1);
            }}
          >
            {round + 1 < ROUTINES.length ? 'Next routine' : 'Finish'}
          </button>
        </div>
      )}
    </Frame>
  );
}

/* ---------------- First sound ---------------- */
function Sounds({ game }: { game: PlayableGame }) {
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const r = FIRST_SOUNDS[round % FIRST_SOUNDS.length];
  const options = useMemo(() => shuffle(r.options), [r]);

  return (
    <Frame
      game={game}
      progress={round}
      total={FIRST_SOUNDS.length}
      onReset={() => setRound(0)}
      won={round >= FIRST_SOUNDS.length}
      winLine="Every first sound found."
    >
      <div className="play-sound">
        <span className="letter">{r.letter}</span>
        <span className="small muted">says “{r.sound}”</span>
      </div>
      <p className="muted">Which one starts with that sound?</p>
      <div className="play-options">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={`play-choice big${wrong === o ? ' wrong' : ''}`}
            onClick={() => {
              if (o === r.answer) {
                setWrong(null);
                setRound((x) => x + 1);
              } else {
                setWrong(o);
                setTimeout(() => setWrong(null), 600);
              }
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </Frame>
  );
}

export function PlayableGameView({ id }: { id: string }) {
  const game = playableGames.find((g) => g.id === id);
  if (!game) return <p>Game not found.</p>;
  switch (game.id) {
    case 'pairs':
      return <Pairs game={game} />;
    case 'colours':
      return <Colours game={game} />;
    case 'count':
      return <Count game={game} />;
    case 'shapes':
      return <Shapes game={game} />;
    case 'bigger':
      return <Bigger game={game} />;
    case 'order':
      return <Order game={game} />;
    case 'sounds':
      return <Sounds game={game} />;
    default:
      return <p>Game not found.</p>;
  }
}
