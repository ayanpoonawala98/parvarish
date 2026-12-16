import type { BandId, Concern, QA } from '../types';

/**
 * Compact constructor for a Q&A entry so the corpus stays readable.
 * Every entry must cite at least one source id from content/sources.ts.
 */
export function mk(
  slug: string,
  question: string,
  short: string,
  answer: string,
  bands: BandId[],
  concerns: Concern[],
  keywords: string[],
  sources: string[],
  extra: Partial<Pick<QA, 'seeDoctor' | 'judgment' | 'related'>> = {},
): QA {
  return { slug, question, short, answer, bands, concerns, keywords, sources, related: [], ...extra };
}
