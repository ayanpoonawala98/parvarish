import type { Band, BandId } from './types';

export const bands: Band[] = [
  {
    id: '0-12m',
    label: '0 to 12 months',
    short: 'Baby',
    headline: 'The year everything changes',
    intro:
      'In the first year a baby goes from a newborn who can only see close-up faces to a one-year-old who points, babbles in turn and pulls to stand. The work of this year is not lessons. It is feeding, sleep, talking to your baby, and floor time.',
    whatsHappening: [
      'Most babies can hold their head up on their tummy by 2 months, sit with support by 6 months and sit without support by 9 months (CDC milestone lists).',
      'Sounds turn into back-and-forth "conversation" by 4 months, then into babbling strings like "mamama" by 9 months.',
      'Babies start to look for a dropped object by 9 months and copy simple actions by 12 months, which is the beginning of memory for things they cannot see.',
    ],
    parentFocus: [
      'Respond when your baby makes a sound. The pause-and-reply pattern is the single most useful thing you can do for language.',
      'Give daily floor time on a firm surface, on the back and on the tummy while awake and watched.',
      'Read or look at a board book from the first months. At this age it is about your voice and turning pages, not words.',
      'Keep the sleep space clear: firm flat surface, no pillow, no loose blanket, no soft toy.',
    ],
    sources: ['cdc-milestones', 'aap-safesleep', 'aap-literacy', 'iap-screen'],
  },
  {
    id: '1-2y',
    label: '1 to 2 years',
    short: 'Toddler',
    headline: 'Walking, pointing, and the first real words',
    intro:
      'This is the year of movement and intent. A toddler walks, climbs, carries things, points to show you what they want, and starts using words to get things done. Expect big feelings and a short fuse, both normal for the age.',
    whatsHappening: [
      'By 15 months most children take a few steps on their own, point to ask for something, and say one or two words besides mama and dada.',
      'By 18 months most children say at least three words, follow a one-step direction without a gesture, and climb on and off a chair.',
      'By 2 years most children put two words together ("more milk"), point to body parts, and notice when someone else is hurt.',
    ],
    parentFocus: [
      'Name things out loud all day. Word count grows from hearing words used about the thing in front of you.',
      'Let your child feed themselves with fingers and a spoon, even when it is messy. Self-feeding builds hand control.',
      'Offer simple choices ("red cup or blue cup") instead of instructions all day. It lowers the number of fights.',
      'Keep screen time at zero under 2 years, as the Indian Academy of Pediatrics recommends.',
    ],
    sources: ['cdc-milestones', 'iap-screen', 'iap-toys', 'who-u5-activity'],
  },
  {
    id: '2-4y',
    label: '2 to 4 years',
    short: 'Preschool',
    headline: 'Pretend play, questions, and rules',
    intro:
      'Language takes off. A two-year-old with a few hundred words becomes a four-year-old who tells you what happened today and asks why about everything. Pretend play starts, turn-taking appears, and the child begins to notice other children as people to play with.',
    whatsHappening: [
      'By 30 months most children use two-word phrases with an action word, pretend (feeding a block to a doll), and follow two-step instructions.',
      'By 3 years most children hold a back-and-forth conversation of two exchanges, ask who and why, and are understood by others most of the time.',
      'By 4 years most children say sentences of four or more words, tell what comes next in a familiar story, and play with other children rather than beside them.',
    ],
    parentFocus: [
      'Answer the questions, briefly and truthfully. "Why" questions are the child testing how the world fits together.',
      'Protect pretend play. A box, a dupatta and a spoon do more for imagination than a talking toy that only does one thing.',
      'Screens: at most one hour a day of supervised, chosen content between 2 and 4 years (IAP), and none during meals or the hour before bed.',
      'Give notice before transitions ("two more slides, then we go") rather than snatching the child away mid-play.',
    ],
    sources: ['cdc-milestones', 'iap-screen', 'iap-toys', 'aap-discipline'],
  },
  {
    id: '4-6y',
    label: '4 to 6 years',
    short: 'Early school',
    headline: 'Letters, numbers, and friends',
    intro:
      'This is where early literacy and early maths become visible: recognising letters, writing a name, counting, and telling a story in order. Friendships matter now, and so does practice at losing a game without falling apart.',
    whatsHappening: [
      'By 5 years most children write some letters of their name, name some letters and numbers, and pay attention for 5 to 10 minutes on a chosen activity (screen time not counted).',
      'Most children use words about time (yesterday, tomorrow) and follow rules or take turns in games.',
      'By 5 years most children answer simple questions about a story they have just heard, which is the base for reading comprehension later.',
    ],
    parentFocus: [
      'Read aloud daily, and talk about the story afterwards. Questions about a story are what turn listening into comprehension.',
      'Keep handwriting pressure low. Tracing, drawing and playing with dough build the hand before formal writing is comfortable.',
      'Teach losing on purpose. Play a short game where you win sometimes, and name the feeling without fixing it.',
      'Choose toys that can be used more than one way (blocks, puzzles, art material) over toys that do one trick.',
    ],
    sources: ['cdc-milestones', 'aap-literacy', 'nipun-bharat', 'iap-toys'],
  },
  {
    id: '6-8y',
    label: '6 to 8 years',
    short: 'Early primary',
    headline: 'Reading to learn, and the rules of the playground',
    intro:
      'School becomes the main stage. A child who was learning to read is now reading to learn, and friendships get more complicated. Physical activity, sleep and a predictable routine do more for school performance than extra worksheets.',
    whatsHappening: [
      'Reading moves from decoding words to understanding a paragraph, which is the goal India set for the foundational stage under NIPUN Bharat.',
      'Children this age can follow multi-step instructions and plan a small task, but still need help starting and finishing.',
      'Adult teeth start replacing baby teeth, and growth is steady rather than explosive.',
    ],
    parentFocus: [
      'Twenty minutes of reading a day, child reading to you or you to the child, both count.',
      'One hour of active play a day, ideally outdoors. WHO recommends at least 60 minutes of moderate to vigorous activity daily for children 5 and over.',
      'Keep a fixed bedtime. Sleep is the cheapest school performance intervention there is.',
      'Watch for a child who stops wanting to read. That is usually a skill gap, not laziness.',
    ],
    sources: ['who-2020-activity', 'nipun-bharat', 'aap-literacy', 'aap-sleep', 'aser-2024'],
  },
  {
    id: '8-10y',
    label: '8 to 10 years',
    short: 'Later primary',
    headline: 'Competence, comparison, and a private inner life',
    intro:
      'Children this age want to be good at something and notice how they compare with others. They can hold a hobby seriously, take on responsibility, and need privacy. The parent role shifts from managing to coaching.',
    whatsHappening: [
      'Reading fluency is usually in place by 8, so the work moves to vocabulary, comprehension and reading for interest.',
      'Children can plan, keep a small routine and manage a weekly responsibility such as a plant or a pet with reminders.',
      'Self-consciousness rises, and friendship groups become more fixed, so teasing lands harder than it looks.',
    ],
    parentFocus: [
      'Give one real responsibility at home. Competence is built by being needed, not by praise.',
      'Protect a hobby that is not school. This is the age where a child can get genuinely good at something.',
      'Keep the screen rules that already exist, and add rules about where devices sleep at night.',
      'Ask about the day in specifics ("who did you sit with at lunch") rather than "how was school".',
    ],
    sources: ['who-2020-activity', 'aap-sleep', 'aap-literacy', 'iap-screen'],
  },
];

export const bandById = (id: string) => bands.find((b) => b.id === id);

export const bandIds: BandId[] = bands.map((b) => b.id);
