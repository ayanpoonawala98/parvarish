'use client';

// All sound is generated in the browser with the Web Audio API: no audio files,
// no downloads, nothing to fail offline. Sound is off until a parent turns it on.

let enabled = false;
let ctx: AudioContext | null = null;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as AudioWindow;
  const Ctor = window.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) {
    try {
      ctx = new Ctor();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function setSound(on: boolean): void {
  enabled = on;
  if (!on) stopSpeech();
}

export function isSoundOn(): boolean {
  return enabled;
}

export function tone(freq: number, ms = 160, type: OscillatorType = 'sine', delay = 0, volume = 0.14): void {
  if (!enabled) return;
  const ac = audio();
  if (!ac) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + ms / 1000);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(start);
  osc.stop(start + ms / 1000 + 0.03);
}

export const sfx = {
  tap(): void {
    tone(540, 80, 'triangle', 0, 0.06);
  },
  good(): void {
    tone(659, 130, 'sine', 0, 0.13);
    tone(880, 190, 'sine', 0.09, 0.12);
  },
  retry(): void {
    tone(300, 130, 'sine', 0, 0.09);
    tone(236, 150, 'sine', 0.1, 0.08);
  },
  win(): void {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 230, 'sine', i * 0.1, 0.12));
  },
  hop(): void {
    tone(430, 90, 'square', 0, 0.05);
    tone(640, 90, 'square', 0.07, 0.04);
  },
  bump(): void {
    tone(150, 170, 'sawtooth', 0, 0.08);
  },
  beat(): void {
    tone(700, 90, 'sine', 0, 0.13);
  },
};

let cachedVoices: SpeechSynthesisVoice[] = [];

function voices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length) cachedVoices = list;
  return cachedVoices;
}

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined';
}

/** Speaks a word if sound is on. Returns false when nothing was spoken. */
export function speak(text: string, lang = 'hi-IN'): boolean {
  if (!enabled || !canSpeak()) return false;
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = 0.82;
  utter.pitch = 1.05;
  const want = lang.toLowerCase();
  const exact = voices().find((v) => v.lang.replace('_', '-').toLowerCase() === want);
  const loose = voices().find((v) => v.lang.toLowerCase().startsWith(want.slice(0, 2)));
  const chosen = exact ?? loose;
  if (chosen) utter.voice = chosen;
  synth.cancel();
  synth.speak(utter);
  return true;
}

export function stopSpeech(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
}
