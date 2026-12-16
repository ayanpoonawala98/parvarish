import type { BandId, Concern, QA } from '../types';
import { q0to12 } from './q-0-12m';
import { q1to2 } from './q-1-2y';
import { q2to4 } from './q-2-4y';
import { q4to6 } from './q-4-6y';
import { q6to8 } from './q-6-8y';
import { q8to10 } from './q-8-10y';
import { qHealth } from './q-health';
import { qExtra } from './q-extra';
import { qMore } from './q-more';

export const allQuestions: QA[] = [...q0to12, ...q1to2, ...q2to4, ...q4to6, ...q6to8, ...q8to10, ...qHealth, ...qExtra, ...qMore];

export const questionBySlug = (slug: string) => allQuestions.find((q) => q.slug === slug);

export const questionsForBand = (bandId: BandId) => allQuestions.filter((q) => q.bands.includes(bandId));

export const questionsForConcern = (concern: Concern) => allQuestions.filter((q) => q.concerns.includes(concern));

export const concerns: { id: Concern; label: string }[] = [
  { id: 'sleep', label: 'Sleep' },
  { id: 'feeding', label: 'Feeding and food' },
  { id: 'milestones', label: 'Milestones and development' },
  { id: 'speech', label: 'Speech and language' },
  { id: 'behaviour', label: 'Behaviour and feelings' },
  { id: 'screen', label: 'Screens' },
  { id: 'play', label: 'Play and games' },
  { id: 'reading', label: 'Reading' },
  { id: 'school', label: 'School and learning' },
  { id: 'health', label: 'Health' },
  { id: 'safety', label: 'Safety' },
  { id: 'products', label: 'Products and toys' },
  { id: 'languages', label: 'Languages' },
];

/**
 * Related questions: first any explicitly listed ones, then filled up with
 * questions that share a band and a concern, so every answer leads somewhere.
 */
export function relatedTo(qa: QA, limit = 4): QA[] {
  const explicit = (qa.related || []).map(questionBySlug).filter(Boolean) as QA[];
  const scored = allQuestions
    .filter((c) => c.slug !== qa.slug && !explicit.some((e) => e.slug === c.slug))
    .map((c) => {
      const bandOverlap = c.bands.filter((b) => qa.bands.includes(b)).length;
      const concernOverlap = c.concerns.filter((x) => qa.concerns.includes(x)).length;
      return { c, score: bandOverlap * 2 + concernOverlap * 3 };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return [...explicit, ...scored.map((s) => s.c)].slice(0, limit);
}

/** Most useful starting questions for a band, shown on the band page. */
export function topQuestionsForBand(bandId: BandId, limit = 8): QA[] {
  return questionsForBand(bandId).slice(0, limit);
}

export const questionCount = allQuestions.length;
