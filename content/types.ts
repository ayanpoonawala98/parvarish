// Shared content types. Every page on the site is generated from these structures.

export type BandId = '0-12m' | '1-2y' | '2-4y' | '4-6y' | '6-8y' | '8-10y';

export type Concern =
  | 'sleep'
  | 'feeding'
  | 'milestones'
  | 'speech'
  | 'behaviour'
  | 'screen'
  | 'play'
  | 'reading'
  | 'school'
  | 'health'
  | 'safety'
  | 'products'
  | 'languages'
  | 'self-care';

export interface Band {
  id: BandId;
  label: string;
  short: string;
  headline: string;
  intro: string;
  /** What is usually happening developmentally in this band. */
  whatsHappening: string[];
  /** What a parent should actually do at this age, in priority order. */
  parentFocus: string[];
  sources: string[];
}

export interface ReadingGuide {
  bandId: BandId;
  headline: string;
  /** When reading usually starts at this age. */
  whenToStart: string;
  /** How long and how often, per sitting. */
  howMuch: string;
  howTo: string[];
  whatToRead: { title: string; why: string }[];
  pitfalls: string[];
  sources: string[];
}

export interface LearningItem {
  id: string;
  bandId: BandId;
  domain: 'motor' | 'language' | 'thinking' | 'social' | 'self-care' | 'early-literacy' | 'early-maths';
  skill: string;
  /** What most children can do, and by when, in plain words. */
  expectBy: string;
  /** The honest caveat: spread, and what not to worry about. */
  reality: string;
  howToHelp: string;
  sources: string[];
}

export interface Game {
  id: string;
  title: string;
  bands: BandId[];
  domains: string[];
  minutes: string;
  materials: string[];
  rules: string[];
  develops: string;
  /** Safety note where the game needs supervision or has a hazard. */
  safety?: string;
  sources: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  bands: BandId[];
  priceInr: number;
  priceNote: string;
  where: string;
  url?: string;
  why: string;
  safety: string;
  /** 'verified' means the price was read from the seller's own catalogue on checkedOn. */
  priceBasis: 'verified' | 'market-range';
  checkedOn: string;
  sources: string[];
}

export interface MilestoneItem {
  domain: 'social' | 'language' | 'thinking' | 'movement';
  text: string;
}

export interface MilestoneSet {
  bandId: BandId;
  /** The age checkpoint the milestone list belongs to. */
  checkpoint: string;
  items: MilestoneItem[];
  sources: string[];
}

export interface QA {
  slug: string;
  question: string;
  /** Short answer shown in search results and at the top of the page. */
  short: string;
  /** Full answer, plain prose. */
  answer: string;
  bands: BandId[];
  concerns: Concern[];
  /** Extra search words that are not in the question itself. */
  keywords: string[];
  /** When to get medical help. Only on topics where this matters. */
  seeDoctor?: string[];
  /** Set when the answer contains a judgement call rather than a sourced fact. */
  judgment?: string;
  sources: string[];
  related: string[];
}

export interface Feature {
  id: number;
  name: string;
  area: string;
  status: 'built' | 'planned' | 'rejected';
  note: string;
}

/* ---------- mind and development pack ---------- */

export interface BandDevelopment {
  id: BandId;
  label: string;
  short: string;
  headline: string;
  forming: string[];
  topThree: { title: string; text: string }[];
  goodProgress: string[];
  notWorthWorrying: string[];
  sources: string[];
}

export type InputKey =
  | 'sleep'
  | 'play'
  | 'talk'
  | 'movement'
  | 'screens'
  | 'nutrition'
  | 'coregulation';

export interface DailyInput {
  title: string;
  today: string[];
  why: string;
  sources: string[];
}

export interface MindTopic {
  id: string;
  title: string;
  short: string;
  whatItIs: string;
  howItDevelops: string[];
  whatHelps: string[];
  whatDoesNot: string[];
  whatToIgnore: string[];
  evidenceNote?: string;
  bands: BandId[];
  sources: string[];
}

export interface EvidenceGap {
  id: string;
  claim: string;
  verdict: 'not-supported' | 'overstated' | 'mixed';
  siteLine: string;
  whatEvidenceSays: string;
  instead: string;
  soldAs: string;
  bands: BandId[];
  sources: string[];
}
