import type { BandId } from './types';

/**
 * The skills and learning track: reading, numbers, problem solving, logic and
 * coding, plus the structured programmes Indian parents actually buy.
 *
 * Free resources are named first and marked free. Paid programmes come second,
 * with what they cost in practice stated honestly and marked as unverified where
 * we could not check a current price.
 *
 * On coding: ScratchJr is designed for ages 5-7 and Scratch for older children,
 * both free and both from non-profit foundations. What the evidence supports is
 * sequencing, debugging and persistence, not "coding makes children smarter".
 * Before about 4 the same skills are built with hands and objects, and the screen
 * guidance this site cites does not support screens below 2 at all.
 */

export type Cost = 'free' | 'paid' | 'both';

export interface SkillStep {
  id: string;
  bandId: BandId;
  track: 'reading' | 'numbers' | 'logic' | 'coding' | 'programme';
  title: string;
  what: string;
  free: string;
  paid?: string;
  costNote?: string;
  screen: string;
  learns: string;
  parentRole: string;
  sources: string[];
  basis?: 'judgement';
}

export const skillSteps: SkillStep[] = [
  // 0-12 months
  {
    id: 's-0-talk',
    bandId: '0-12m',
    track: 'reading',
    title: 'Talk, sing and read from the first weeks',
    what: 'The whole "curriculum" of the first year is language heard in context: your voice, your face, your naming of things.',
    free: 'Board books, songs and rhymes, and narrating the day. All free.',
    screen: 'No screen. The IAP recommends no screen exposure of any type below 2.',
    learns: 'Sound patterns, turn-taking and the idea that communication gets a response.',
    parentRole: 'Talk to your baby while doing things, read a board book daily, and answer sounds with sounds.',
    sources: ['aap-literacy', 'iap-screen', 'cdc-milestones'],
  },
  {
    id: 's-0-move',
    bandId: '0-12m',
    track: 'logic',
    title: 'Floor time, not flashcards',
    what: 'Reaching, grasping, dropping and finding are the first problem-solving tasks a baby does.',
    free: 'A firm floor, a light rattle, a steel bowl, a cloth to hide things under.',
    screen: 'None. The IAP guidance specifically warns against using a screen to calm a crying baby.',
    learns: 'Cause and effect, object permanence, hand control.',
    parentRole: 'Give daily floor time on the back and the tummy, and let your baby drop and fetch things.',
    sources: ['cdc-milestones', 'iap-toys', 'who-u5-activity'],
  },
  {
    id: 's-0-nocoding',
    bandId: '0-12m',
    track: 'coding',
    title: 'No coding, and nothing to buy',
    what: 'There is no evidence that any screen programme helps a baby, and the guidance points the other way.',
    free: 'Nothing. This is the honest answer.',
    screen: 'No screen at all below 2, per the IAP. Coding for babies is marketing.',
    learns: 'Nothing a screen can teach that a face and a floor cannot.',
    parentRole: 'Ignore the advertising for "brain development" apps at this age.',
    sources: ['iap-screen', 'who-u5-activity'],
    basis: 'judgement',
  },

  // 1-2 years
  {
    id: 's-1-naming',
    bandId: '1-2y',
    track: 'reading',
    title: 'Naming and picture books',
    what: 'Words arrive when they are attached to something the child is already looking at.',
    free: 'Board books, and naming everything in the house.',
    screen: 'None below 2.',
    learns: 'Vocabulary, pointing to share attention, turning pages.',
    parentRole: 'Follow the child\'s gaze, name what they see, and let them choose the same book again.',
    sources: ['cdc-milestones', 'aap-literacy', 'iap-screen'],
  },
  {
    id: 's-1-sorting',
    bandId: '1-2y',
    track: 'logic',
    title: 'Fill, empty, stack, knock down',
    what: 'The first maths is physical: full and empty, big and small, on top and under.',
    free: 'Steel bowls, spoons, stacking rings, a box of safe household objects.',
    screen: 'None.',
    learns: 'Size and position words, hand control, cause and effect.',
    parentRole: 'Name the words while the child plays: big, small, in, out, more.',
    sources: ['iap-toys', 'cdc-milestones'],
  },

  // 2-4 years
  {
    id: 's-2-sequences',
    bandId: '2-4y',
    track: 'logic',
    title: 'Sequencing with real objects (unplugged coding)',
    what: 'Coding at this age is sequencing: first this, then that, and if it goes wrong, fix it. That is done with hands, not a screen.',
    free: 'Give three-step routines to order ("first shoes, then bag, then door"), or draw arrows on paper for a toy to follow.',
    screen: 'No screen needed. If a screen is used at all, the IAP limit for 2 to 4 is 1 hour a day, supervised.',
    learns: 'Order, planning, and debugging a plan that did not work.',
    parentRole: 'Play the "what comes first?" game during real routines rather than as a lesson.',
    sources: ['cdc-milestones', 'nipun-bharat', 'iap-screen'],
    basis: 'judgement',
  },
  {
    id: 's-2-counting',
    bandId: '2-4y',
    track: 'numbers',
    title: 'Counting things, not chanting numbers',
    what: 'Counting one object at a time, and knowing that the last number is how many there are.',
    free: 'Count spoons, steps, rotis, biscuits. Sort laundry by colour and size.',
    screen: 'The site\'s counting game is a supplement, not the main event.',
    learns: 'One-to-one counting, comparing quantities, sorting.',
    parentRole: 'Count real objects together and ask "how many now?" after adding one.',
    sources: ['cdc-milestones', 'nipun-bharat'],
  },
  {
    id: 's-2-pretend',
    bandId: '2-4y',
    track: 'logic',
    title: 'Pretend play as thinking practice',
    what: 'Pretending means holding a picture in mind that is not the real world, which is the same machinery as reasoning.',
    free: 'A box, a dupatta, a spoon, empty packets. Better than most bought toys.',
    screen: 'None needed.',
    learns: 'Symbolic thinking, narrative, negotiation with a playmate.',
    parentRole: 'Pretend alongside your child rather than directing the game.',
    sources: ['iap-toys', 'cdc-milestones'],
  },

  // 4-6 years
  {
    id: 's-4-scratchjr',
    bandId: '4-6y',
    track: 'coding',
    title: 'ScratchJr, from about 5',
    what: 'A free tablet app from the Scratch Foundation, designed for ages 5 to 7, where children snap blocks together to make a character move and tell a story.',
    free: 'ScratchJr is free on iPad and Android tablets.',
    paid: 'Not needed. Paid "coding classes" for this age mostly do what the free app does.',
    screen: 'Counts towards the IAP limit of 1 hour a day at 2 to 4 and under 2 hours at 5 to 10. Do it together.',
    learns: 'Sequencing, cause and effect, and fixing a plan that did not work.',
    parentRole: 'Sit with the child, let them drive, and ask "what happens if you change this block?"',
    sources: ['scratchjr', 'iap-screen'],
  },
  {
    id: 's-4-phonics',
    bandId: '4-6y',
    track: 'reading',
    title: 'Sounds before letters, then both',
    what: 'Hearing the first sound in a word is one of the strongest predictors of learning to read.',
    free: 'Rhyme games, "what starts with mmm?", the free first-sound game on this site, and daily reading aloud.',
    paid: 'Phonics classes are widely sold in Indian cities. We have not verified current prices, and most children do not need them.',
    screen: 'Not required at all. This can be done in the kitchen.',
    learns: 'Phonological awareness, letter-sound mapping.',
    parentRole: 'Five minutes of sound games a day, and read to the child daily.',
    sources: ['aap-literacy', 'nipun-bharat', 'cdc-milestones'],
  },
  {
    id: 's-4-numbers',
    bandId: '4-6y',
    track: 'numbers',
    title: 'Numbers attached to things',
    what: 'Matching a number to a quantity, and using numbers in real life: money, measures, time.',
    free: 'Shopping, cooking, counting steps. Free number games online if you want a screen version.',
    screen: 'Optional. Under 2 hours a day at 5 to 10, and this should not be the whole of it.',
    learns: 'Quantity, comparison, simple addition with objects.',
    parentRole: 'Ask "how many more do we need?" during real tasks.',
    sources: ['cdc-milestones', 'nipun-bharat', 'iap-screen'],
  },

  // 6-8 years
  {
    id: 's-6-scratch',
    bandId: '6-8y',
    track: 'coding',
    title: 'Scratch, from about 7 or 8',
    what: 'The free, browser-based Scratch from MIT lets a child build a small game or animation with blocks, and share it if they want to.',
    free: 'Scratch is free at scratch.mit.edu, and the Scratch Foundation describes it as designed and moderated for children.',
    paid: 'Coding classes in Indian cities typically cost a few thousand rupees a month. We have not verified current prices; start with the free tool before paying.',
    screen: 'Counts towards the IAP limit of under 2 hours a day, and the device should belong to a parent.',
    learns: 'Loops, conditions, variables, and the habit of debugging rather than giving up.',
    parentRole: 'Help them pick a small project they actually want to make, and let them hit the bugs.',
    sources: ['scratch', 'iap-screen'],
  },
  {
    id: 's-6-reading',
    bandId: '6-8y',
    track: 'reading',
    title: 'Twenty minutes a day, child\'s choice',
    what: 'Reading volume is the main driver of vocabulary and comprehension from here on.',
    free: 'School and public libraries, second-hand books, and anything the child chooses, including comics.',
    screen: 'Not needed. Reading on a screen counts as reading, but the IAP limit still applies to the day.',
    learns: 'Fluency, vocabulary, comprehension and stamina.',
    parentRole: 'Keep the daily habit, and keep reading harder books aloud at bedtime.',
    sources: ['aap-literacy', 'nipun-bharat', 'aser-2024'],
  },
  {
    id: 's-6-programmes',
    bandId: '6-8y',
    track: 'programme',
    title: 'Structured programmes: what they are worth',
    what: 'Abacus, Vedic maths, phonics and tuition classes are widely sold in India. They help when there is a specific gap and the teaching targets it.',
    free: 'Twenty minutes a day at home, aimed at the actual gap, is the first thing to try.',
    paid: 'Fees vary widely by city and brand and we have not verified current prices. Ask what specific skill is being taught and how progress is measured.',
    screen: 'Varies by programme; check it against the IAP limits before enrolling.',
    learns: 'Depends entirely on the programme. Ask for the skill, not the brand.',
    parentRole: 'Get the school to name the specific gap first, then choose a programme that teaches it.',
    sources: ['nipun-bharat', 'aser-2024'],
    basis: 'judgement',
  },

  // 8-10 years
  {
    id: 's-8-projects',
    bandId: '8-10y',
    track: 'coding',
    title: 'One real project in Scratch, then text coding if they want it',
    what: 'A finished project teaches more than a course: a small game with a score, or an animation with a story.',
    free: 'Scratch for projects. Free text-based options (Python with a free editor) from about 9 or 10 if the child is keen.',
    paid: 'Coding bootcamps and after-school classes are widely sold. Not needed to start.',
    screen: 'Under 2 hours a day at this age per the IAP, on a parent-owned device, with content chosen together.',
    learns: 'Planning a build, breaking it into steps, testing, and finishing something.',
    parentRole: 'Help define a project small enough to finish in two weeks, and let them present it to the family.',
    sources: ['scratch', 'iap-screen'],
    basis: 'judgement',
  },
  {
    id: 's-8-competitions',
    bandId: '8-10y',
    track: 'programme',
    title: 'Olympiads and competitions: optional, not a curriculum',
    what: 'Competitive exams can motivate a child who already enjoys a subject. They are a poor substitute for the basics.',
    free: 'Past papers and free practice questions are enough to see whether the child enjoys it.',
    paid: 'Coaching for olympiads is expensive and unverified here. Only worth it if the child asks for it.',
    screen: 'Varies; check the time it adds to the day.',
    learns: 'Exam technique and, sometimes, deeper problem solving.',
    parentRole: 'Offer it, do not impose it, and watch sleep and enjoyment.',
    sources: ['nipun-bharat', 'aser-2024'],
    basis: 'judgement',
  },
  {
    id: 's-8-interest',
    bandId: '8-10y',
    track: 'logic',
    title: 'One interest that is not school',
    what: 'Being genuinely good at something builds the confidence that carries into schoolwork.',
    free: 'Chess, drawing, a sport, building, cooking. Free at home and in most neighbourhoods.',
    paid: 'Classes and academies exist for all of these; start free and pay only when the child asks to go further.',
    screen: 'Chess and coding can be on a screen; sport should not be.',
    learns: 'Persistence, self-direction, identity.',
    parentRole: 'Protect the time, and praise the practice rather than the talent.',
    sources: ['iap-toys', 'who-2020-activity'],
    basis: 'judgement',
  },
];

export const stepsForBand = (bandId: string) => skillSteps.filter((s) => s.bandId === bandId);
