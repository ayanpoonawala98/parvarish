'use client';

import { useState } from 'react';

export function Speak({ text, lang }: { text: string; lang: string }) {
  const [state, setState] = useState<'idle' | 'no'>('idle');

  function play() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setState('no');
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  return (
    <button
      className="speak"
      type="button"
      onClick={play}
      title={state === 'no' ? 'This device has no speech voice available' : `Hear ${text}`}
    >
      {state === 'no' ? 'no voice' : '▶ hear'}
    </button>
  );
}
