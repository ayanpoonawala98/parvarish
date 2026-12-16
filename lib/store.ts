// Everything a visitor saves lives in this browser's localStorage. No account,
// no server, no upload. The backup code is the honest way to move it between
// devices: the parent carries the file, nothing is sent anywhere.

import type { BandId } from '../content/types';

const PREFIX = 'parvarish.';
const PROFILES = 'parvarish.profiles.v1';
const ACTIVE = 'parvarish.activechild.v1';

export interface Child {
  id: string;
  name: string;
  /** ISO date, yyyy-mm-dd. Used only to work out the age band. */
  birth?: string;
  band: BandId;
}

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/** Every key this site owns, never anything else that shares the browser. */
export function ownKeys(): string[] {
  if (typeof window === 'undefined') return [];
  const out: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(PREFIX)) out.push(k);
    }
  } catch {
    /* ignore */
  }
  return out.sort();
}

export function listChildren(): Child[] {
  const list = readJSON<Child[]>(PROFILES, []);
  return Array.isArray(list) ? list.filter((c) => c && typeof c.id === 'string') : [];
}

export function saveChildren(list: Child[]): void {
  writeJSON(PROFILES, list);
}

export function activeChild(): Child | null {
  const id = readJSON<string | null>(ACTIVE, null);
  if (!id) return null;
  return listChildren().find((c) => c.id === id) ?? null;
}

export function setActiveChild(id: string | null): void {
  if (id) writeJSON(ACTIVE, id);
  else removeKey(ACTIVE);
}

export function newChildId(): string {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Age band from a birth date. Bands are the same six the site uses. */
export function bandFromBirth(birth: string | undefined): BandId {
  if (!birth) return '2-4y';
  const b = new Date(`${birth}T00:00:00`);
  if (Number.isNaN(b.getTime())) return '2-4y';
  const now = new Date();
  let months = (now.getFullYear() - b.getFullYear()) * 12 + (now.getMonth() - b.getMonth());
  if (now.getDate() < b.getDate()) months -= 1;
  if (months < 0) months = 0;
  if (months < 12) return '0-12m';
  if (months < 24) return '1-2y';
  if (months < 48) return '2-4y';
  if (months < 72) return '4-6y';
  if (months < 96) return '6-8y';
  return '8-10y';
}

export function ageLabel(birth: string | undefined): string {
  if (!birth) return '';
  const b = new Date(`${birth}T00:00:00`);
  if (Number.isNaN(b.getTime())) return '';
  const now = new Date();
  let months = (now.getFullYear() - b.getFullYear()) * 12 + (now.getMonth() - b.getMonth());
  if (now.getDate() < b.getDate()) months -= 1;
  if (months < 0) return 'not born yet';
  if (months < 24) return `${months} month${months === 1 ? '' : 's'}`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest ? `${years}y ${rest}m` : `${years} years`;
}

/* ---------- backup and restore ---------- */

export interface Backup {
  app: 'parvarish';
  version: 1;
  exportedAt: string;
  data: Record<string, unknown>;
}

export function buildBackup(): Backup {
  const data: Record<string, unknown> = {};
  for (const k of ownKeys()) data[k] = readJSON<unknown>(k, null);
  return { app: 'parvarish', version: 1, exportedAt: new Date().toISOString(), data };
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function fromBase64(b64: string): string {
  const bin = atob(b64.replace(/\s+/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function backupCode(): string {
  return toBase64(JSON.stringify(buildBackup()));
}

export interface ImportResult {
  ok: boolean;
  message: string;
  keys: number;
}

export function importBackup(text: string): ImportResult {
  const trimmed = text.trim();
  if (!trimmed) return { ok: false, message: 'Nothing pasted yet.', keys: 0 };
  let parsed: Backup | null = null;
  try {
    parsed = JSON.parse(trimmed) as Backup;
  } catch {
    try {
      parsed = JSON.parse(fromBase64(trimmed)) as Backup;
    } catch {
      return { ok: false, message: 'That does not look like a Parvarish backup code or file.', keys: 0 };
    }
  }
  if (!parsed || parsed.app !== 'parvarish' || !parsed.data || typeof parsed.data !== 'object') {
    return { ok: false, message: 'That is not a Parvarish backup.', keys: 0 };
  }
  let keys = 0;
  for (const [k, v] of Object.entries(parsed.data)) {
    if (!k.startsWith(PREFIX)) continue;
    writeJSON(k, v);
    keys += 1;
  }
  return {
    ok: keys > 0,
    message: keys > 0 ? `Restored ${keys} saved item${keys === 1 ? '' : 's'} on this device.` : 'The backup was empty.',
    keys,
  };
}

export function downloadFile(name: string, body: string, type = 'application/json'): void {
  if (typeof window === 'undefined') return;
  const blob = new Blob([body], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
