'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { PlayGame } from '../../content/playGames';
import { bands } from '../../content/bands';
import { setSound, stopSpeech } from './sound';
import { PlaySettings } from './ui';

// The frame every playable game sits in: sound and calm switches, a start gate
// (which is also the tap that lets the browser play sound), a replay control and
// the parent notes. The start gate means a game never renders on the server, so
// nothing randomised is ever part of the static HTML.

export function GameFrame({ game, children }: { game: PlayGame; children: ReactNode }) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [sound, setSoundState] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setCalm(query.matches);
    const onChange = (event: MediaQueryListEvent) => setCalm(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setSound(sound);
    return () => stopSpeech();
  }, [sound]);

  const settings = useMemo(() => ({ calm, soundOn: sound }), [calm, sound]);
  const bandText = game.bands
    .map((b) => bands.find((x) => x.id === b)?.label ?? b)
    .join(' · ');

  return (
    <div className={`play-frame${calm ? ' is-calm' : ''}`}>
      <div className="play-bar">
        <Link href="/play/" className="play-exit">
          ← All games
        </Link>
        <div className="play-switches">
          <button
            type="button"
            className="play-switch"
            aria-pressed={sound}
            onClick={() => setSoundState((v) => !v)}
          >
            {sound ? 'Sound on' : 'Sound off'}
          </button>
          <button
            type="button"
            className="play-switch"
            aria-pressed={calm}
            onClick={() => setCalm((v) => !v)}
          >
            {calm ? 'Calm on' : 'Calm off'}
          </button>
        </div>
      </div>

      <div className="play-board">
        {started ? (
          <PlaySettings.Provider value={settings}>
            <div className="play-stage" key={round}>
              {children}
            </div>
          </PlaySettings.Provider>
        ) : (
          <div className="play-gate">
            <p className="play-gate-band">{bandText}</p>
            <p className="play-gate-title">
              {game.titleHi} <span className="muted">/ {game.title}</span>
            </p>
            <button
              type="button"
              className="play-start"
              onClick={() => {
                setStarted(true);
                setRound((r) => r + 1);
              }}
            >
              <span aria-hidden="true">▶</span> Shuru karo
            </button>
            <p className="small muted play-gate-note">
              Sound is off. A parent can turn it on above. Nothing here is saved and nothing leaves the device.
            </p>
          </div>
        )}
      </div>

      {started ? (
        <div className="play-actions">
          <button type="button" className="play-btn" onClick={() => setRound((r) => r + 1)}>
            Phir se
          </button>
          <Link className="play-btn is-ghost" href="/play/">
            Doosra game
          </Link>
        </div>
      ) : null}

      <div className="play-notes">
        <div>
          <h2>What this develops</h2>
          <p className="small">{game.develops}</p>
          <p className="small muted">{game.mechanic}</p>
        </div>
        <div>
          <h2>How to play</h2>
          <ol className="play-steps">
            {game.howToPlay.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Play it with your child</h2>
          <p className="small">{game.withParent}</p>
          <p className="small muted">{game.minutes} at a time is plenty. Stopping while it is still fun is part of the design.</p>
        </div>
      </div>
    </div>
  );
}
