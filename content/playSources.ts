// Sources used only by the playable games (the /play route).
// Kept in their own file so the games can ship without editing content/sources.ts.
// If you would rather merge them, spread this array into `sources` there and
// swap PlaySourceRefs for SourceRefs.

import type { Source } from './sources';

export const playSources: Source[] = [
  {
    id: 'aap-media-2016',
    org: 'American Academy of Pediatrics, Council on Communications and Media',
    title: 'Media and Young Minds (Pediatrics 138(5):e20162591)',
    url: 'https://publications.aap.org/pediatrics/article/138/5/e20162591/60503',
    year: '2016',
    kind: 'clinical-guideline',
    covers:
      'Screen media guidance by age: avoid screen media other than video chatting before 18 to 24 months, and for 2 to 5 year olds limit to about 1 hour a day of high-quality programming watched together with an adult.',
    usedFor: ['Why the playable games start at age 2 and not earlier', 'Co-play notes on each game'],
  },
  {
    id: 'who-u5-screen',
    org: 'World Health Organization',
    title: 'Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age',
    url: 'https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more',
    year: '2019',
    kind: 'clinical-guideline',
    covers:
      'Sedentary screen time is not recommended for 1 year olds, and for 2 year olds should be no more than 1 hour, less is better. Screen time limits sit alongside 180 minutes of daily physical activity.',
    usedFor: ['The no-screen-games-under-2 rule on the play page', 'Session length guidance'],
  },
  {
    id: 'hirsh-pasek-2015',
    org: 'Hirsh-Pasek, Zosh, Golinkoff, Gray, Robb and Kaufman, Psychological Science in the Public Interest',
    title: 'Putting Education in "Educational" Apps: Lessons From the Science of Learning',
    url: 'https://journals.sagepub.com/doi/10.1177/1529100615569721',
    year: '2015',
    kind: 'health-education',
    covers:
      'The four pillars that separate a learning app from a themed one: the child is active, engaged, the material is meaningful, and the learning is socially interactive. Most "educational" apps fail at least two.',
    usedFor: ['How these games are designed (no passive watching, no drill, parent co-play built in)'],
  },
  {
    id: 'co-use-2024-review',
    org: 'Educational Research Review (systematic review with meta-analysis)',
    title: "Does adult-child co-use during digital media use improve children's learning aged 0-6 years?",
    url: 'https://doi.org/10.1016/j.edurev.2024.100614',
    year: '2024',
    kind: 'health-education',
    covers:
      'Meta-analysis of adult-child co-use of digital media in the 0 to 6 age range and its effect on learning outcomes, including where co-use helps and where the evidence is weak.',
    usedFor: ['The "play it with your child" note on every game'],
  },
  {
    id: 'clements-sarama-subitizing',
    org: 'Clements and Sarama, Learning Trajectories (subitizing and counting progressions)',
    title: 'Subitizing: the developmental progression from small-number recognition to counting',
    url: 'https://www.learningtrajectories.org/math/learning-trajectories/subitizing',
    year: '2021-2026',
    kind: 'health-education',
    covers:
      'The order in which children build number sense: instant recognition of 1 to 3, then perceptual and conceptual subitizing of larger sets, then counting with one-to-one correspondence, then cardinality.',
    usedFor: ['The counting game difficulty order', 'The number-line game'],
  },
  {
    id: 'papic-2011-patterns',
    org: 'Papic, Mulligan and Mitchelmore, Journal for Research in Mathematics Education 42(3)',
    title: "Assessing the Development of Preschoolers' Mathematical Patterning",
    url: 'https://doi.org/10.5951/jresematheduc.42.3.0237',
    year: '2011',
    kind: 'health-education',
    covers:
      'Preschoolers can notice, continue and then abstract repeating patterns, and a patterning intervention improved their later mathematics. Pattern work is early algebra, not decoration.',
    usedFor: ['The pattern game', 'Why pattern levels go AB, then AABB, then ABC'],
  },
  {
    id: 'anvari-2002-rhythm',
    org: 'Anvari, Trainor, Woodside and Levy, Journal of Experimental Child Psychology 83(2)',
    title: 'Relations among musical skills, phonological processing, and early reading ability in preschool children',
    url: 'https://pubmed.ncbi.nlm.nih.gov/12408958/',
    year: '2002',
    kind: 'health-education',
    covers:
      'In preschoolers, rhythm and pitch perception are associated with phonological awareness, which in turn predicts early reading. The association is correlational, not proof that rhythm training teaches reading.',
    usedFor: ['The beat-counting game', 'The honest wording of what the game does not do'],
  },
  {
    id: 'lieberman-2007-affect',
    org: 'Lieberman, Eisenberger, Crockett, Tom, Pfeifer and Way, Psychological Science 18(5)',
    title: 'Putting Feelings Into Words: Affect Labeling Disrupts Amygdala Activity in Response to Affective Stimuli',
    url: 'https://journals.sagepub.com/doi/10.1111/j.1467-9280.2007.01916.x',
    year: '2007',
    kind: 'health-education',
    covers:
      'Naming an emotion in words reduces emotional reactivity. This is the mechanism behind "name it to tame it", studied in adults and extended to children in later work.',
    usedFor: ['The feelings game', 'The parent note that naming feelings out loud is the point'],
  },
  {
    id: 'strawhacker-bers-2019',
    org: 'Strawhacker and Bers, Educational Technology Research and Development 67',
    title: 'What they learn when they learn coding: investigating cognitive domains and computer programming knowledge in young children',
    url: 'https://doi.org/10.1007/s11423-018-9622-x',
    year: '2019',
    kind: 'health-education',
    covers:
      'Kindergarten to Class 2 children using ScratchJr mastered sequencing and the idea of a program, with a developmental progression in what they could reason about. Debugging and planning came later than sequencing.',
    usedFor: ['The step-programming game', 'Why the coding game is sequencing first, loops and conditions never'],
  },
  {
    id: 'li-2022-unplugged',
    org: 'Li, Wang, He, Cheng and Wang, Education and Information Technologies 27',
    title: 'The effectiveness of unplugged activities and programming exercises in computational thinking education: A meta-analysis',
    url: 'https://doi.org/10.1007/s10639-022-10915-x',
    year: '2022',
    kind: 'health-education',
    covers:
      'Meta-analysis of 29 studies: unplugged and plugged approaches both build computational thinking, with unplugged activities relatively stronger for primary-age children and needing more time.',
    usedFor: ['The path-planning game', 'Why there is a no-screen route to the same skill'],
  },
  {
    id: 'visual-wm-2016',
    org: 'Attention, Perception and Psychophysics',
    title: 'Visual working memory capacity increases between ages 3 and 8 years, controlling for gains in attention, perception and executive control',
    url: 'https://link.springer.com/article/10.3758/s13414-016-1140-5',
    year: '2016',
    kind: 'health-education',
    covers:
      'Visual working memory grows steadily from age 3 to 8, which is why a memory game that is hard for a 3 year old is easy for a 7 year old.',
    usedFor: ['The memory pairs game', 'The pairs-count difficulty note'],
  },
  {
    id: 'wcag-target-size',
    org: 'W3C, Web Content Accessibility Guidelines 2.2',
    title: 'Understanding Success Criterion 2.5.8: Target Size (Minimum)',
    url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum',
    year: '2023-2026',
    kind: 'government-standard',
    covers:
      'Pointer targets must be at least 24 by 24 CSS pixels, with spacing exceptions. The games here use 64 pixel targets or larger, well past the minimum.',
    usedFor: ['Tap target size in every game'],
  },
];
