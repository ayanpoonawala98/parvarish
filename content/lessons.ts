// Lessons made inside the site: hand-written SVG characters on a timeline,
// animated in the page itself. No video file, no third party, nothing loaded
// from outside. Screen lessons start at 2, because the guidance this site
// cites does not support screens below that.
//
// Each lesson carries one short line of text. Everything else is shown.

export type SceneId = 'turn' | 'pattern' | 'sequence' | 'loop';

export interface Lesson {
  id: string;
  title: string;
  titleHi: string;
  band: '2-4y' | '4-6y' | '6-8y' | '8-10y';
  bandLabel: string;
  /** The only written line on the page, besides the title. */
  line: string;
  /** Read out for screen readers; not shown on the page. */
  alt: string;
  scene: SceneId;
  /** Length of one pass, in seconds. */
  seconds: number;
  /** Number of held poses used when the reader asks for reduced motion. */
  steps: number;
  sources: string[];
}

export const lessons: Lesson[] = [
  {
    id: 'turn-taking',
    title: 'My turn, your turn',
    titleHi: 'मेरी बारी, तुम्हारी बारी',
    band: '2-4y',
    bandLabel: '2 to 4 years',
    line: 'My turn, then yours.',
    alt: 'Two children sit facing each other. Meera rolls a ball to Aarav, he rolls it back, and they do it again.',
    scene: 'turn',
    seconds: 12,
    steps: 12,
    sources: ['cdc-milestones', 'harvard-serve-return'],
  },
  {
    id: 'what-comes-next',
    title: 'What comes next?',
    titleHi: 'आगे क्या आएगा?',
    band: '2-4y',
    bandLabel: '2 to 4 years',
    line: 'Red, blue, red, blue... and then?',
    alt: 'Beads go onto a string, red then blue, red then blue, again and again. The next place waits empty, then a red bead drops into it.',
    scene: 'pattern',
    seconds: 12,
    steps: 12,
    sources: ['cdc-milestones', 'iap-toys'],
  },
  {
    id: 'first-then-last',
    title: 'First, then, last',
    titleHi: 'पहले, फिर, आख़िर में',
    band: '4-6y',
    bandLabel: '4 to 6 years',
    line: 'Order is the whole trick.',
    alt: 'Three pictures start in the wrong order and do not work. They slide into the right order, wash, eat, wipe, and each one lights up in turn.',
    scene: 'sequence',
    seconds: 12,
    steps: 12,
    sources: ['cdc-milestones', 'nep-2020'],
  },
  {
    id: 'the-loop',
    title: 'Do it again: the loop',
    titleHi: 'फिर से करो: लूप',
    band: '6-8y',
    bandLabel: '6 to 8 years',
    line: 'One instruction, four times.',
    alt: 'A robot walks four sides of a square, turning at each corner, then the same square is drawn by a single loop arrow marked four times.',
    scene: 'loop',
    seconds: 12,
    steps: 12,
    sources: ['nep-2020', 'scratchjr'],
  },
];

export const lessonById = (id: string) => lessons.find((l) => l.id === id);
