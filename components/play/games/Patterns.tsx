'use client';

import { useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx } from '../sound';
import { COLORS, Progress, Prompt, Say, Shape, Tile, Win, useFeedback } from '../ui';
import type { ShapeKind } from '../ui';

interface Token {
  shape: ShapeKind;
  color: string;
}

const TOKENS: Token[] = [
  { shape: 'circle', color: COLORS.red },
  { shape: 'square', color: COLORS.blue },
  { shape: 'triangle', color: COLORS.green },
  { shape: 'star', color: COLORS.orange },
];

const TOTAL = 5;

interface PatternRound {
  sequence: Token[];
  answer: Token;
  options: Token[];
}

const tokenKey = (t: Token) => `${t.shape}-${t.color}`;

function makePattern(level: number): PatternRound {
  const [a, b, c] = pickSome(TOKENS, 3);
  const unit: Token[] = level <= 1 ? [a, b] : level <= 3 ? [a, a, b, b] : [a, b, c];
  const sequence: Token[] = [];
  for (let i = 0; i < 5; i += 1) sequence.push(unit[i % unit.length]);
  const answer = unit[5 % unit.length];
  const distractors = pickSome(TOKENS.filter((t) => tokenKey(t) !== tokenKey(answer)), 2);
  return { sequence, answer, options: shuffle([answer, ...distractors]) };
}

export function PatternNext() {
  const [level, setLevel] = useState(0);
  const [round, setRound] = useState<PatternRound>(() => makePattern(0));
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const { fb, show } = useFeedback();

  if (level >= TOTAL) {
    return <Win title="Pattern samajh gaye!" note="AB, AABB, ABC — sab ho gaya." />;
  }

  function tap(option: Token) {
    if (busy) return;
    setBusy(true);
    if (tokenKey(option) === tokenKey(round.answer)) {
      sfx.good();
      show('good', 'Sahi! Pattern chal raha hai.');
      const nextLevel = level + 1;
      setLevel(nextLevel);
      window.setTimeout(() => {
        setRound(makePattern(nextLevel));
        setBusy(false);
      }, 520);
    } else {
      sfx.retry();
      setWrong(tokenKey(option));
      show('retry', 'Bolo: laal, neela, laal, neela…');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 560);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Aage kya aayega?</Prompt>
      <div className="play-pattern" key={`s-${level}`}>
        {round.sequence.map((token, i) => (
          <span key={i} className="play-pattern-cell" style={{ animationDelay: `${i * 45}ms` }}>
            <Shape kind={token.shape} color={token.color} size={38} />
          </span>
        ))}
        <span className="play-pattern-cell is-unknown">?</span>
      </div>
      <div className="play-row is-three" key={`o-${level}`}>
        {round.options.map((option) => (
          <Tile
            key={tokenKey(option)}
            label={option.shape}
            onClick={() => tap(option)}
            state={wrong === tokenKey(option) ? 'retry' : 'idle'}
          >
            <Shape kind={option.shape} color={option.color} size={54} />
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={level} total={TOTAL} />
    </div>
  );
}

interface Step {
  emoji: string;
  label: string;
}

interface Routine {
  name: string;
  steps: Step[];
}

const ROUTINES: Routine[] = [
  {
    name: 'Haath dhona',
    steps: [
      { emoji: '🚰', label: 'Nal kholo' },
      { emoji: '💧', label: 'Haath gile karo' },
      { emoji: '🧼', label: 'Saabun lagao' },
      { emoji: '🧻', label: 'Ponchho' },
    ],
  },
  {
    name: 'Paudha lagana',
    steps: [
      { emoji: '🕳️', label: 'Gaddha kholo' },
      { emoji: '🌰', label: 'Beej daalo' },
      { emoji: '🪴', label: 'Mitti bharo' },
      { emoji: '💧', label: 'Paani do' },
    ],
  },
  {
    name: 'Subah ki taiyari',
    steps: [
      { emoji: '⏰', label: 'Utho' },
      { emoji: '🪥', label: 'Brush karo' },
      { emoji: '🚿', label: 'Naha lo' },
      { emoji: '🍽️', label: 'Nashta karo' },
    ],
  },
  {
    name: 'Roti banana',
    steps: [
      { emoji: '🥣', label: 'Aata gundo' },
      { emoji: '⚪', label: 'Loi banao' },
      { emoji: '🫓', label: 'Bel lo' },
      { emoji: '🔥', label: 'Sek lo' },
    ],
  },
];

const ROUTINE_TOTAL = 3;

export function SequenceSteps() {
  const [routineIndex, setRoutineIndex] = useState(0);
  const [order, setOrder] = useState<number[]>(() => shuffle([0, 1, 2, 3]));
  const [placed, setPlaced] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const { fb, show } = useFeedback();

  if (routineIndex >= ROUTINE_TOTAL) {
    return <Win title="Kram sahi ho gaya!" note="Teen routines. Ab asli wala karo." />;
  }

  const routine = ROUTINES[routineIndex];

  function tap(stepIndex: number) {
    if (placed.includes(stepIndex)) return;
    if (stepIndex === placed.length) {
      sfx.good();
      const after = [...placed, stepIndex];
      setPlaced(after);
      setMisses(0);
      show('good', `Step ${after.length}: ${routine.steps[stepIndex].label}`);
      if (after.length === 4) {
        window.setTimeout(() => {
          setRoutineIndex((r) => r + 1);
          setOrder(shuffle([0, 1, 2, 3]));
          setPlaced([]);
          setMisses(0);
        }, 900);
      }
    } else {
      sfx.retry();
      setWrong(stepIndex);
      setMisses((m) => m + 1);
      show('retry', 'Pehle kya hota hai?');
      window.setTimeout(() => setWrong(null), 500);
    }
  }

  const hint = misses >= 2 ? placed.length : -1;

  return (
    <div className="play-game">
      <Prompt>{routine.name}: pehla step chuno, phir agla.</Prompt>
      <div className="play-grid is-two" key={`${routineIndex}-${order.join('')}`}>
        {order.map((stepIndex) => {
          const step = routine.steps[stepIndex];
          const isPlaced = placed.includes(stepIndex);
          const badge = placed.indexOf(stepIndex);
          return (
            <Tile
              key={stepIndex}
              label={step.label}
              onClick={() => tap(stepIndex)}
              state={wrong === stepIndex ? 'retry' : isPlaced ? 'off' : hint === stepIndex ? 'on' : 'idle'}
              className="is-step"
            >
              <span className="play-face is-step-face" aria-hidden="true">
                {step.emoji}
              </span>
              <span className="play-step-label">{step.label}</span>
              {badge >= 0 ? <span className="play-badge">{badge + 1}</span> : null}
            </Tile>
          );
        })}
      </div>
      <Say fb={fb} />
      <Progress done={routineIndex} total={ROUTINE_TOTAL} />
    </div>
  );
}

interface Group {
  name: string;
  items: string[];
}

const GROUPS: Group[] = [
  { name: 'phal', items: ['🍎', '🍌', '🥭', '🍇', '🍊', '🍍'] },
  { name: 'janwar', items: ['🐘', '🦁', '🐄', '🐒', '🐕', '🐈'] },
  { name: 'gaadiyan', items: ['🚗', '🚌', '🚲', '✈️', '🚂', '🛵'] },
  { name: 'kapde', items: ['👕', '👖', '🧦', '👟', '🧢', '🧥'] },
];

const ODD_TOTAL = 5;

interface OddRound {
  items: string[];
  odd: string;
  why: string;
}

function makeOddRound(): OddRound {
  const [a, b] = pickSome(GROUPS, 2);
  const shared = pickSome(a.items, 3);
  const odd = pickSome(b.items, 1)[0];
  return { items: shuffle([...shared, odd]), odd, why: `Baaki sab ${a.name} hain, ye ${b.name} hai.` };
}

export function OddOneOut() {
  const [round, setRound] = useState<OddRound>(() => makeOddRound());
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const { fb, show } = useFeedback();

  if (done >= ODD_TOTAL) {
    return <Win title="Alag wala mil gaya!" note="Paanch baar. Phir se khelo." />;
  }

  function tap(item: string) {
    if (busy) return;
    setBusy(true);
    if (item === round.odd) {
      sfx.good();
      show('good', round.why, 2200);
      setDone((d) => d + 1);
      window.setTimeout(() => {
        setRound(makeOddRound());
        setBusy(false);
      }, 900);
    } else {
      sfx.retry();
      setWrong(item);
      show('retry', 'Nahi. Baaki teen kaise ek jaise hain?');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 600);
    }
  }

  return (
    <div className="play-game">
      <Prompt>Kaunsa alag hai?</Prompt>
      <div className="play-grid is-two" key={`odd-${done}`}>
        {round.items.map((item) => (
          <Tile
            key={item}
            label={`Picture ${item}`}
            onClick={() => tap(item)}
            state={wrong === item ? 'retry' : 'idle'}
            className="is-face"
          >
            <span className="play-face" aria-hidden="true">
              {item}
            </span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={ODD_TOTAL} />
    </div>
  );
}
