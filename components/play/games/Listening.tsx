'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { pickOne, pickSome, shuffle } from '../rand';
import { sfx, speak } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback, usePlaySettings } from '../ui';

interface Word {
  hi: string;
  roman: string;
  emoji: string;
}

const WORDS: Word[] = [
  { hi: 'हाथी', roman: 'haathi', emoji: '🐘' },
  { hi: 'शेर', roman: 'sher', emoji: '🦁' },
  { hi: 'गाय', roman: 'gaay', emoji: '🐄' },
  { hi: 'बंदर', roman: 'bandar', emoji: '🐒' },
  { hi: 'मछली', roman: 'machhli', emoji: '🐟' },
  { hi: 'कुत्ता', roman: 'kutta', emoji: '🐕' },
  { hi: 'बिल्ली', roman: 'billi', emoji: '🐈' },
  { hi: 'चिड़िया', roman: 'chidiya', emoji: '🐦' },
  { hi: 'केला', roman: 'kela', emoji: '🍌' },
  { hi: 'सेब', roman: 'seb', emoji: '🍎' },
  { hi: 'गाजर', roman: 'gaajar', emoji: '🥕' },
  { hi: 'गेंद', roman: 'gend', emoji: '⚽' },
  { hi: 'कार', roman: 'kaar', emoji: '🚗' },
  { hi: 'पेड़', roman: 'ped', emoji: '🌳' },
  { hi: 'फूल', roman: 'phool', emoji: '🌸' },
  { hi: 'घर', roman: 'ghar', emoji: '🏠' },
];

const TOTAL = 6;

interface Round {
  word: Word;
  options: Word[];
}

function makeRound(previous?: Word): Round {
  let word = pickOne(WORDS);
  let guard = 0;
  while (previous && word.hi === previous.hi && guard < 20) {
    word = pickOne(WORDS);
    guard += 1;
  }
  const others = pickSome(WORDS.filter((w) => w.emoji !== word.emoji), 2);
  return { word, options: shuffle([word, ...others]) };
}

export function ListenPick() {
  const { soundOn } = usePlaySettings();
  const [round, setRound] = useState<Round>(() => makeRound());
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const { fb, show } = useFeedback();
  const said = useRef('');

  const say = useCallback(() => {
    speak(round.word.hi, 'hi-IN');
  }, [round.word.hi]);

  useEffect(() => {
    if (!soundOn) return;
    if (said.current === round.word.hi) return;
    said.current = round.word.hi;
    const timer = window.setTimeout(say, 320);
    return () => window.clearTimeout(timer);
  }, [soundOn, say, round.word.hi]);

  if (done >= TOTAL) {
    return <Win title="Sab mil gaye!" note="Chhe shabd. Phir se khelo." />;
  }

  function tap(option: Word) {
    if (busy) return;
    setBusy(true);
    if (option.emoji === round.word.emoji) {
      sfx.good();
      speak(round.word.hi, 'hi-IN');
      show('good', `${round.word.roman} — sahi!`);
      setDone((d) => d + 1);
      window.setTimeout(() => {
        setRound((r) => makeRound(r.word));
        setBusy(false);
      }, 700);
    } else {
      sfx.retry();
      setWrong(option.emoji);
      show('retry', 'Sunno phir se.');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 600);
    }
  }

  return (
    <div className="play-game">
      {soundOn ? (
        <button type="button" className="play-hear" onClick={say}>
          <span aria-hidden="true">🔊</span> Sunno phir se
        </button>
      ) : (
        <div className="play-nosound">
          <p className="small mb0">Sound is off, so the word is written here instead. Read it out loud:</p>
          <p className="play-word-fallback">
            {round.word.hi} <span className="muted">({round.word.roman})</span>
          </p>
        </div>
      )}
      <Prompt>Kaunsa wala? Tap karo.</Prompt>
      <div className="play-row is-three" key={`o-${round.word.emoji}-${done}`}>
        {round.options.map((option) => (
          <Tile
            key={option.emoji}
            label={`Picture ${option.roman}`}
            onClick={() => tap(option)}
            state={wrong === option.emoji ? 'retry' : 'idle'}
            className="is-face"
          >
            <span className="play-face" aria-hidden="true">
              {option.emoji}
            </span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}

const BEAT_TOTAL = 5;

function optionsForBeats(n: number): number[] {
  const pool = [n - 1, n, n + 1].filter((x) => x >= 2 && x <= 6);
  return shuffle(Array.from(new Set(pool)));
}

export function CountBeats() {
  const { soundOn } = usePlaySettings();
  const [count, setCount] = useState<number>(() => 2 + Math.floor(Math.random() * 4));
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const { fb, show } = useFeedback();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const play = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    setPlaying(true);
    for (let i = 0; i < count; i += 1) {
      const timer = setTimeout(() => {
        sfx.beat();
        if (i === count - 1) setPlaying(false);
      }, 240 + i * 400);
      timers.current.push(timer);
    }
  }, [count]);

  useEffect(() => {
    const list = timers;
    return () => {
      list.current.forEach((t) => clearTimeout(t));
      list.current = [];
    };
  }, []);

  useEffect(() => {
    if (soundOn) play();
  }, [soundOn, count, play]);

  if (done >= BEAT_TOTAL) {
    return <Win title="Taal pakad li!" note="Paanch baar. Phir se khelo." />;
  }

  function tap(value: number) {
    if (busy) return;
    setBusy(true);
    if (value === count) {
      sfx.good();
      show('good', `${count} beats. Sahi!`);
      setDone((d) => d + 1);
      window.setTimeout(() => {
        setCount(2 + Math.floor(Math.random() * 4));
        setBusy(false);
      }, 620);
    } else {
      sfx.retry();
      setWrong(value);
      show('retry', 'Gino, phir chuno.');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 560);
    }
  }

  return (
    <div className="play-game">
      <button type="button" className="play-hear" onClick={play}>
        <span aria-hidden="true">▶</span> {playing ? 'Suno…' : 'Phir sunno'}
      </button>
      {soundOn ? null : <p className="small muted">Sound is off. Turn it on above to hear the beats.</p>}
      <Prompt>Kitni baar bajaa?</Prompt>
      <div className="play-row is-three" key={`b-${count}-${done}`}>
        {optionsForBeats(count).map((value) => (
          <Tile
            key={value}
            label={`${value} beats`}
            onClick={() => tap(value)}
            state={wrong === value ? 'retry' : 'idle'}
            className="is-beat"
          >
            <span className="play-beat-dots" aria-hidden="true">
              {Array.from({ length: value }, (_, i) => (
                <span key={i} className="play-dot-big" />
              ))}
            </span>
            <span className="play-numeral is-small">{value}</span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={BEAT_TOTAL} />
    </div>
  );
}
