// The retrieval corpus for the AI box. It is built from the same cited content
// the rest of the site renders, so an AI answer can only point at something that
// is already written, sourced and on a page here. No outside knowledge.

import { allQuestions } from './questions';
import { mindStages, domainLabels } from './mind';
import { skillSteps } from './learningPath';
import { playGames } from './playGames';
import { bands } from './bands';

export interface Doc {
  id: string;
  kind: 'answer' | 'stage' | 'skill' | 'game' | 'band';
  title: string;
  text: string;
  href: string;
  sources: string[];
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = cut.lastIndexOf('. ');
  return stop > max * 0.6 ? cut.slice(0, stop + 1) : `${cut}…`;
}

const bandLabel = (id: string) => bands.find((b) => b.id === id)?.label ?? id;

export const corpusDocs: Doc[] = [
  ...allQuestions.map<Doc>((q) => ({
    id: `a:${q.slug}`,
    kind: 'answer',
    title: q.question,
    text: `${q.short} ${clip(q.answer, 320)}`,
    href: `/questions/${q.slug}/`,
    sources: q.sources,
  })),
  ...bands.map<Doc>((b) => ({
    id: `b:${b.id}`,
    kind: 'band',
    title: `${b.label}: ${b.headline}`,
    text: `${b.intro} ${b.parentFocus.join(' ')}`,
    href: `/ages/${b.id}/`,
    sources: b.sources,
  })),
  ...mindStages.flatMap<Doc>((stage) =>
    stage.entries.map((entry) => ({
      id: `m:${stage.bandId}:${entry.domain}`,
      kind: 'stage' as const,
      title: `${bandLabel(stage.bandId)}: ${domainLabels[entry.domain]}`,
      text: `${entry.forming} ${entry.doToday} ${entry.progress}`,
      href: '/mind/',
      sources: entry.sources,
    })),
  ),
  ...skillSteps.map<Doc>((s) => ({
    id: `s:${s.id}`,
    kind: 'skill',
    title: s.title,
    text: `${s.what} ${s.learns} ${s.parentRole} Free: ${s.free}${s.paid ? ` Paid: ${s.paid}` : ''}`,
    href: '/learn/',
    sources: s.sources,
  })),
  ...playGames.map<Doc>((g) => ({
    id: `g:${g.id}`,
    kind: 'game',
    title: `${g.title} (playable game, ${g.bands.join(', ')})`,
    text: `${g.develops} ${g.howToPlay.join(' ')}`,
    href: `/play/${g.id}/`,
    sources: g.sources,
  })),
];

const STOP = new Set([
  'the','and','for','with','that','this','what','when','how','why','should','can','does','did','are','was','were','have','has','had','from','about','into','they','them','their','there','then','than','but','not','you','your','our','his','her','its','all','any','some','more','most','very','just','too','also','baby','child','kid','children','my','me','is','it','of','to','in','on','at','a','an','do','be','i','we','he','she','if','or','as','by','so','up','out','no','yes','get','got','make','made','much','many','old','year','years','month','months',
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

export interface Scored {
  doc: Doc;
  score: number;
  hits: number;
}

export function retrieve(query: string, limit = 5): Scored[] {
  const terms = Array.from(new Set(tokenize(query)));
  if (!terms.length) return [];
  const scored: Scored[] = corpusDocs.map((doc) => {
    const title = doc.title.toLowerCase();
    const text = doc.text.toLowerCase();
    let score = 0;
    let hits = 0;
    for (const term of terms) {
      let local = 0;
      if (title.includes(term)) local += 5;
      if (text.includes(term)) local += 2;
      if (local > 0) hits += 1;
      score += local;
    }
    return { doc, score: score * (1 + hits / terms.length), hits };
  });
  return scored
    .filter((s) => s.score > 0 && s.hits >= Math.min(2, terms.length))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function nearest(query: string, limit = 3): Doc[] {
  const terms = Array.from(new Set(tokenize(query)));
  if (!terms.length) return corpusDocs.slice(0, limit);
  return corpusDocs
    .map((doc) => {
      const hay = `${doc.title} ${doc.text}`.toLowerCase();
      const hits = terms.filter((term) => hay.includes(term)).length;
      return { doc, hits };
    })
    .sort((a, b) => b.hits - a.hits)
    .slice(0, limit)
    .map((s) => s.doc);
}
