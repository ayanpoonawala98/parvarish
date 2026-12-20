// Shared drawn labels for the visual pages: one place for which icon and which
// Hindi word belongs to each band, mind domain, daily input and mind topic.

import type { ArtName } from '../art';

export const bandArt: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'blocks',
  '4-6y': 'ball',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

export const domainArt: Record<string, ArtName> = {
  attention: 'mind',
  memory: 'blocks',
  language: 'book',
  thinking: 'dice',
  curiosity: 'star',
  regulation: 'hand',
  play: 'ball',
  sleep: 'moon',
  nutrition: 'spoon',
  school: 'pencil',
};

export const domainHindi: Record<string, string> = {
  attention: 'Dhyaan',
  memory: 'Yaad',
  language: 'Bhasha',
  thinking: 'Sochna',
  curiosity: 'Jigyasa',
  regulation: 'Bhavna',
  play: 'Khel',
  sleep: 'Neend',
  nutrition: 'Khana',
  school: 'School',
};

export const inputArt: Record<string, ArtName> = {
  sleep: 'moon',
  play: 'ball',
  talk: 'book',
  movement: 'shoe',
  screens: 'phone',
  nutrition: 'spoon',
  coregulation: 'hand',
};

export const inputHindi: Record<string, string> = {
  sleep: 'Neend',
  play: 'Khel',
  talk: 'Baat',
  movement: 'Hilna',
  screens: 'Screen',
  nutrition: 'Khana',
  coregulation: 'Saath',
};

export const topicArt: Record<string, ArtName> = {
  attention: 'sun',
  memory: 'blocks',
  language: 'book',
  'problem-solving': 'dice',
  curiosity: 'star',
  'self-control': 'hand',
  play: 'ball',
  sleep: 'moon',
  'language-bilingualism': 'book',
  'emotional-regulation': 'hand',
  'school-readiness': 'pencil',
};

export const topicHindi: Record<string, string> = {
  attention: 'Dhyaan',
  memory: 'Yaad',
  language: 'Bhasha',
  'language-bilingualism': 'Do Bhasha',
  'problem-solving': 'Sochna',
  curiosity: 'Jigyasa',
  'self-control': 'Sanyam',
  'emotional-regulation': 'Bhavna',
  'school-readiness': 'School',
  play: 'Khel',
  sleep: 'Neend',
};

/** The first full sentence, so a line always ends on a real word. */
export function firstSentence(s: string) {
  const t = (s || '').trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : t).trim();
}

/** A teaser that ends on a real word: the first sentence, cut at a word
    boundary if it runs past two lines on a phone. No ellipsis. */
export function teaser(s: string, max = 78) {
  const first = firstSentence(s);
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  const stop = cut.lastIndexOf(' ');
  return (stop > 40 ? cut.slice(0, stop) : cut).replace(/[,;:]$/, '');
}

export function bandShort(label: string) {
  return label.replace(' years', 'y').replace(' months', 'm').replace(' to ', '–');
}
