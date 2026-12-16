'use client';

import { useState } from 'react';
import { pickSome, shuffle } from '../rand';
import { sfx } from '../sound';
import { Progress, Prompt, Say, Tile, Win, useFeedback } from '../ui';

type FaceKey = 'happy' | 'sad' | 'angry' | 'scared' | 'surprised';

interface Face {
  key: FaceKey;
  emoji: string;
  label: string;
}

const FACES: Face[] = [
  { key: 'happy', emoji: '😊', label: 'Khush' },
  { key: 'sad', emoji: '😢', label: 'Dukhi' },
  { key: 'angry', emoji: '😠', label: 'Gussa' },
  { key: 'scared', emoji: '😨', label: 'Darr' },
  { key: 'surprised', emoji: '😲', label: 'Hairaan' },
];

interface Scene {
  emoji: string;
  text: string;
  answer: FaceKey;
}

const SCENES: Scene[] = [
  { emoji: '🍫', text: 'Mummy ne chocolate di.', answer: 'happy' },
  { emoji: '🩹', text: 'Gir gaye aur ghutne par chot lagi.', answer: 'sad' },
  { emoji: '🧸', text: 'Kisi ne khilona chheen liya.', answer: 'angry' },
  { emoji: '🌩️', text: 'Raat ko zor ki bijli chamki.', answer: 'scared' },
  { emoji: '🎁', text: 'Achanak ek bada packet mila.', answer: 'surprised' },
  { emoji: '🧑‍🤝‍🧑', text: 'Dost khelne aaya.', answer: 'happy' },
  { emoji: '🪁', text: 'Patang hawa mein ud gayi.', answer: 'sad' },
];

const TOTAL = 5;

interface Round {
  scene: Scene;
  options: Face[];
}

function makeRound(previous?: Scene): Round {
  let scene = SCENES[Math.floor(Math.random() * SCENES.length)];
  let guard = 0;
  while (previous && scene.text === previous.text && guard < 20) {
    scene = SCENES[Math.floor(Math.random() * SCENES.length)];
    guard += 1;
  }
  const correct = FACES.find((f) => f.key === scene.answer) ?? FACES[0];
  const others = pickSome(FACES.filter((f) => f.key !== correct.key), 2);
  return { scene, options: shuffle([correct, ...others]) };
}

export function Feelings() {
  const [round, setRound] = useState<Round>(() => makeRound());
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState<FaceKey | null>(null);
  const { fb, show } = useFeedback();

  if (done >= TOTAL) {
    return <Win title="Chehre pehchan liye!" note="Paanch baar. Phir se khelo." />;
  }

  function tap(face: Face) {
    if (busy) return;
    setBusy(true);
    if (face.key === round.scene.answer) {
      sfx.good();
      show('good', `${face.label}! Sahi.`);
      setDone((d) => d + 1);
      window.setTimeout(() => {
        setRound((r) => makeRound(r.scene));
        setBusy(false);
      }, 780);
    } else {
      sfx.retry();
      setWrong(face.key);
      show('retry', 'Chehra dekho: aankhen, muh. Phir chuno.');
      window.setTimeout(() => {
        setWrong(null);
        setBusy(false);
      }, 600);
    }
  }

  return (
    <div className="play-game">
      <div className="play-scene" key={`s-${round.scene.text}`}>
        <span className="play-face is-mid" aria-hidden="true">
          {round.scene.emoji}
        </span>
        <p className="play-scene-text">{round.scene.text}</p>
      </div>
      <Prompt>Iska chehra kaunsa hoga?</Prompt>
      <div className="play-row is-three" key={`o-${round.scene.text}`}>
        {round.options.map((face) => (
          <Tile
            key={face.key}
            label={face.label}
            onClick={() => tap(face)}
            state={wrong === face.key ? 'retry' : 'idle'}
            className="is-face"
          >
            <span className="play-face" aria-hidden="true">
              {face.emoji}
            </span>
          </Tile>
        ))}
      </div>
      <Say fb={fb} />
      <Progress done={done} total={TOTAL} />
    </div>
  );
}
