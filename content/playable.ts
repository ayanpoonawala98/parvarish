// Metadata for the playable games. Content for the games themselves lives in
// components/play/PlayableGame.tsx. Playable games start at 2 years, because the
// screen-time guidance this site cites (WHO and IAP) does not support screens below 2.

export interface PlayableGame {
  id: string;
  title: string;
  ages: string;
  band: '2-4y' | '4-6y';
  develops: string;
  howTo: string[];
  sources: string[];
}

export const playableGames: PlayableGame[] = [
  {
    id: 'pairs',
    title: 'Memory pairs',
    ages: '3 to 6 years',
    band: '2-4y',
    develops: 'Working memory and attention: the two things that matter more for school than early reading.',
    howTo: [
      'Tap two cards to turn them over.',
      'If they match, they stay open.',
      'Find all six pairs. There is no timer, so take as long as you like.',
    ],
    sources: ['cdc-milestones', 'iap-toys'],
  },
  {
    id: 'colours',
    title: 'Colour hunt',
    ages: '2 to 4 years',
    band: '2-4y',
    develops: 'Colour naming and sorting, the first step in classification and early maths.',
    howTo: [
      'The game asks for one colour.',
      'Tap everything you can see in that colour.',
      'Tap something in the wrong colour and it gently says no. Nothing is lost.',
    ],
    sources: ['cdc-milestones', 'nipun-bharat'],
  },
  {
    id: 'count',
    title: 'Count and tap',
    ages: '3 to 5 years',
    band: '2-4y',
    develops: 'Counting real objects and matching a number to a quantity, which is what later maths runs on.',
    howTo: [
      'Count the objects on the screen.',
      'Tap the number that matches.',
      'Five rounds, then you are done.',
    ],
    sources: ['cdc-milestones', 'nipun-bharat'],
  },
  {
    id: 'shapes',
    title: 'Shape match',
    ages: '2 to 4 years',
    band: '2-4y',
    develops: 'Shape recognition and visual matching, the same skill a first puzzle uses.',
    howTo: [
      'Look at the big shape.',
      'Tap the same shape below it.',
      'Five rounds, then you are done.',
    ],
    sources: ['cdc-milestones', 'iap-toys'],
  },
  {
    id: 'bigger',
    title: 'Which is more?',
    ages: '3 to 5 years',
    band: '2-4y',
    develops: 'Comparing quantity without counting, which comes before counting and supports number sense.',
    howTo: [
      'Two groups appear.',
      'Tap the group with more.',
      'Five rounds, then you are done.',
    ],
    sources: ['cdc-milestones', 'nipun-bharat'],
  },
  {
    id: 'order',
    title: 'What comes next',
    ages: '4 to 6 years',
    band: '4-6y',
    develops: 'Sequencing and story order, which is what reading comprehension and school writing are built on.',
    howTo: [
      'Three steps of an everyday routine are mixed up.',
      'Tap them in the right order, first to last.',
      'The game shows you when the order is right.',
    ],
    sources: ['cdc-milestones', 'aap-literacy'],
  },
  {
    id: 'sounds',
    title: 'First sound',
    ages: '4 to 6 years',
    band: '4-6y',
    develops: 'Hearing the first sound in a word, which is one of the strongest predictors of learning to read.',
    howTo: [
      'The game shows a letter and says its sound.',
      'Tap the picture that starts with that sound.',
      'Five rounds, then you are done.',
    ],
    sources: ['aap-literacy', 'nipun-bharat'],
  },
];

export const playableById = (id: string) => playableGames.find((g) => g.id === id);
