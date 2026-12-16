// Short lessons made inside the site: SVG scenes animated in code, one idea
// each, captions on by default, no video file and nothing loaded from outside.
// Screen lessons start at 2, because the guidance this site cites does not
// support screens below that.

export type SceneId = 'turn' | 'sequence' | 'loop' | 'pattern';

export interface Caption {
  /** Seconds into the lesson. */
  t: number;
  text: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleHi: string;
  band: '2-4y' | '4-6y' | '6-8y' | '8-10y';
  bandLabel: string;
  /** The single idea, in one line. */
  idea: string;
  /** What the child should take away. */
  takeaway: string;
  /** One thing the parent can do straight after watching. */
  after: string;
  scene: SceneId;
  seconds: number;
  captions: Caption[];
  sources: string[];
}

export const lessons: Lesson[] = [
  {
    id: 'turn-taking',
    title: 'My turn, your turn',
    titleHi: 'मेरी बारी, तुम्हारी बारी',
    band: '2-4y',
    bandLabel: '2 to 4 years',
    idea: 'A conversation, a game and a friendship all run on the same rule: I go, then you go.',
    takeaway: 'Waiting for a turn is a skill, and it is learned by playing, not by being told.',
    after: 'Roll a ball back and forth and say "my turn" and "your turn" out loud, ten times.',
    scene: 'turn',
    seconds: 34,
    captions: [
      { t: 0, text: 'Two friends. One ball.' },
      { t: 6, text: 'Meera rolls it. "My turn."' },
      { t: 12, text: 'Aarav rolls it back. "Your turn... now mine."' },
      { t: 20, text: 'Nobody wins. The going back and forth is the game.' },
      { t: 27, text: 'This is how waiting for a turn is learned: in play, with you.' },
    ],
    sources: ['cdc-milestones', 'harvard-serve-return'],
  },
  {
    id: 'first-then-last',
    title: 'First, then, last',
    titleHi: 'पहले, फिर, आख़िर में',
    band: '4-6y',
    bandLabel: '4 to 6 years',
    idea: 'Order matters. The same three steps in a different order do not work.',
    takeaway: 'Sequencing: putting steps in the order that gets the job done.',
    after: 'Ask your child to put three things in order: hands washed, food eaten, plate in the sink.',
    scene: 'sequence',
    seconds: 36,
    captions: [
      { t: 0, text: 'Three pictures. Wash hands, eat, wipe the plate.' },
      { t: 8, text: 'Out of order, it makes no sense: eat, then wash hands?' },
      { t: 16, text: 'Put them in order and the morning works.' },
      { t: 24, text: 'First, then, last. Every routine is a sequence.' },
      { t: 30, text: 'Coding later is the same idea, with a machine following the steps.' },
    ],
    sources: ['cdc-milestones', 'nep-2020'],
  },
  {
    id: 'the-loop',
    title: 'Do it again: the loop',
    titleHi: 'फिर से करो: लूप',
    band: '6-8y',
    bandLabel: '6 to 8 years',
    idea: 'Instead of writing the same step four times, you say "do this four times". That is a loop.',
    takeaway: 'A loop is one instruction that repeats. It is the first real idea in programming.',
    after: 'Draw a square on paper with four arrows, then say "forward, turn, repeat four times".',
    scene: 'loop',
    seconds: 38,
    captions: [
      { t: 0, text: 'A robot needs to walk around a square.' },
      { t: 7, text: 'One way: forward, turn. Forward, turn. Forward, turn. Forward, turn.' },
      { t: 16, text: 'Eight instructions, and one mistake breaks it.' },
      { t: 23, text: 'The other way: repeat four times, forward and turn.' },
      { t: 30, text: 'Same square. Two instructions instead of eight. That is a loop.' },
    ],
    sources: ['nep-2020', 'scratchjr'],
  },
  {
    id: 'what-comes-next',
    title: 'What comes next?',
    titleHi: 'आगे क्या आएगा?',
    band: '2-4y',
    bandLabel: '2 to 4 years',
    idea: 'A pattern is something that repeats, and noticing it is the beginning of prediction.',
    takeaway: 'Patterns: red, blue, red, blue... and then?',
    after: 'String beads or bottle caps in two colours and let your child say what comes next.',
    scene: 'pattern',
    seconds: 32,
    captions: [
      { t: 0, text: 'Red bead, blue bead.' },
      { t: 6, text: 'Red bead, blue bead.' },
      { t: 12, text: 'Something is repeating.' },
      { t: 18, text: 'So what comes next? Red.' },
      { t: 24, text: 'Naming the pattern is how a child starts to predict. Maths begins here.' },
    ],
    sources: ['cdc-milestones', 'iap-toys'],
  },
];

export const lessonById = (id: string) => lessons.find((l) => l.id === id);
