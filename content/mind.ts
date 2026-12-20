import type { BandId } from './types';

/**
 * The development spine: what is forming in the mind at each age, what a parent
 * can do about it today, and what progress actually looks like.
 *
 * Grounding: CDC milestone lists (cognitive, language, social), UNICEF India early
 * childhood development, the Nurturing Care Framework (WHO/UNICEF/World Bank),
 * Harvard Center on the Developing Child (serve and return), AAP literacy policy,
 * ASHA communication milestones, and the IAP toy and screen guidance.
 * Entries that are our recommendation rather than a cited finding say so.
 */

export type MindDomain =
  | 'attention'
  | 'memory'
  | 'language'
  | 'thinking'
  | 'curiosity'
  | 'regulation'
  | 'play'
  | 'sleep'
  | 'nutrition'
  | 'school';

export const domainLabels: Record<MindDomain, string> = {
  attention: 'Attention and focus',
  memory: 'Memory',
  language: 'Language',
  thinking: 'Problem solving',
  curiosity: 'Curiosity',
  regulation: 'Emotional regulation',
  play: 'Play',
  sleep: 'Sleep and the mind',
  nutrition: 'Nutrition and the mind',
  school: 'School readiness',
};

export interface MindEntry {
  domain: MindDomain;
  forming: string;
  why: string;
  doToday: string;
  progress: string;
  sources: string[];
  basis?: 'judgement';
  /** A short qualifier when one band has two entries under the same domain. */
  tag?: string;
}

export interface MindStage {
  bandId: BandId;
  headline: string;
  intro: string;
  entries: MindEntry[];
  sources: string[];
}

export const mindStages: MindStage[] = [
  {
    bandId: '0-12m',
    headline: 'The brain is being wired by faces, voices and hands',
    intro:
      'In the first year the mind is built from interaction, not instruction. Every time an adult answers a baby\'s sound or look, connections are strengthened. UNICEF describes the first 1,000 days as a period of brain development at a speed that is never repeated.',
    entries: [
      {
        domain: 'attention',
        forming: 'Shared attention: the ability to look at what someone else is looking at.',
        why: 'Following a point or a gaze is the doorway to learning words, because a word only makes sense if you and the child are looking at the same thing.',
        doToday: 'When your baby looks at something, look at it too and name it. That is the whole exercise, repeated all day.',
        progress: 'By 9 months most babies look when you call their name, and by 12 months they follow a point.',
        sources: ['cdc-milestones', 'harvard-serve-return'],
      },
      {
        domain: 'language',
        forming: 'The sound system: which sounds matter, and that conversation takes turns.',
        why: 'Babies are tuning into the sounds of the languages they hear. Turn-taking sounds are the rehearsal for conversation.',
        doToday: 'Copy your baby\'s sound back, then wait. The pause is the lesson.',
        progress: 'Cooing by 4 months, turn-taking sounds by 6, strings like "mamamama" by 9.',
        sources: ['cdc-milestones', 'asha-milestones'],
      },
      {
        domain: 'memory',
        forming: 'Object permanence: things exist even when out of sight.',
        why: 'Memory for what is not in front of them is the base for search, for words about absent things, and later for reading.',
        doToday: 'Peekaboo, and hiding a toy under a cloth for your baby to find.',
        progress: 'By 9 months most babies look for a dropped object; by 12 months they look where they saw you hide something.',
        sources: ['cdc-milestones', 'ztt-resources'],
      },
      {
        domain: 'regulation',
        forming: 'Being calmed by a familiar adult, and beginning to self-soothe.',
        why: 'A baby who is reliably calmed learns that big feelings end. That is the foundation of self-regulation later.',
        doToday: 'Answer crying quickly and calmly. You cannot spoil a baby under 1 by responding.',
        progress: 'Most babies calm when spoken to or picked up by 2 months.',
        sources: ['cdc-milestones', 'harvard-serve-return'],
        basis: 'judgement',
      },
      {
        domain: 'sleep',
        forming: 'Sleep cycles that consolidate what was learned during the day.',
        why: 'Sleep is when the day\'s learning is filed. The NHS notes newborns sleep 8 to 18 hours in short or long bursts.',
        doToday: 'Keep the sleep space safe and the evening calm: back, firm flat surface, nothing soft.',
        progress: 'Longer night stretches as feeds space out, usually in the second half of the year.',
        sources: ['nhs-sleep-patterns', 'aap-safesleep'],
      },
    ],
    sources: ['unicef-india-ecd', 'nurturing-care', 'harvard-serve-return', 'cdc-milestones', 'nhs-sleep-patterns'],
  },
  {
    bandId: '1-2y',
    headline: 'Words arrive, and the child discovers they can ask for things',
    intro:
      'This is the year language stops being sound and becomes a tool. The child also starts to hold an idea in mind while doing something else, which is the beginning of planning.',
    entries: [
      {
        domain: 'language',
        forming: 'First words, then two-word phrases that do something ("more milk").',
        why: 'Word count matters less than growth. Understanding runs ahead of speaking, so a child who follows instructions is learning even when quiet.',
        doToday: 'Narrate what the child is doing, in short sentences. Name, wait, let them try. Skip "say it".',
        progress: 'One or two words by 15 months, three or more by 18 months, two-word phrases by 2.',
        sources: ['cdc-milestones', 'asha-milestones'],
      },
      {
        domain: 'memory',
        forming: 'Remembering simple sequences and where things belong.',
        why: 'Memory for sequence is what lets a child follow a routine and, later, follow a story.',
        doToday: 'Keep routines in the same order and say them out loud: bath, milk, book, bed.',
        progress: 'Follows a one-step direction without a gesture by 18 months; two steps by 30 months.',
        sources: ['cdc-milestones'],
      },
      {
        domain: 'thinking',
        forming: 'Cause and effect used on purpose: stacking to knock down, pressing to make a sound.',
        why: 'This is the first experiment: I act, the world responds. It is the same logic as later problem solving.',
        doToday: 'Give stacking and nesting toys, and let your child knock things down without being corrected.',
        progress: 'Stacks two objects by 15 months; tries switches and knobs by 2.',
        sources: ['cdc-milestones', 'iap-toys'],
      },
      {
        domain: 'regulation',
        forming: 'Big feelings with a small vocabulary, and the first tantrums.',
        why: 'A tantrum is a nervous system overload, not manipulation. What the child needs is a calm adult nearby.',
        doToday: 'Stay close, keep the child safe, say little during the storm, and name the feeling afterwards.',
        progress: 'Tantrums peak between 2 and 3 and get shorter as language grows.',
        sources: ['aap-discipline', 'cdc-milestones'],
      },
      {
        domain: 'nutrition',
        forming: 'Food habits and the mechanics of eating.',
        why: 'Iron stores from birth run low around 6 months, and iron matters for attention and learning.',
        doToday: 'Offer iron-rich food with vitamin C, and let your child self-feed even when it is messy.',
        progress: 'Eats family food mashed or soft, feeds self with fingers, drinks from an open cup by 18 months.',
        sources: ['who-iycf', 'cdc-milestones'],
      },
    ],
    sources: ['cdc-milestones', 'asha-milestones', 'aap-discipline', 'who-iycf', 'iap-toys'],
  },
  {
    bandId: '2-4y',
    headline: 'Pretend play, questions, and the first rules',
    intro:
      'Language takes off and imagination arrives. The child starts to hold two ideas at once: what is, and what could be. This is where curiosity and early reasoning are built, mostly through play.',
    entries: [
      {
        domain: 'language',
        forming: 'Sentences, questions, and being understood by strangers.',
        why: 'Conversation, not drilling, grows vocabulary. Back-and-forth exchanges at this age predict later comprehension.',
        doToday: 'Expand rather than correct: child says "car go", you say "yes, the red car is going fast".',
        progress: 'Two-word phrases with an action word by 30 months; two-exchange conversation and understood most of the time by 3.',
        sources: ['cdc-milestones', 'asha-milestones'],
      },
      {
        domain: 'thinking',
        forming: 'Pretend play and simple problem solving.',
        why: 'Pretending requires holding a mental picture that is not the real world, which is the same machinery as reasoning and, later, reading.',
        doToday: 'Offer a box, a dupatta and a spoon, and pretend alongside your child instead of directing the game.',
        progress: 'Feeds a block to a doll by 2; stands on a stool to reach something by 30 months.',
        sources: ['cdc-milestones', 'iap-toys'],
      },
      {
        domain: 'attention',
        forming: 'Attention on something the child chose, and the beginnings of impulse control.',
        why: 'Self-directed play is where attention is trained. Every interruption restarts the clock.',
        doToday: 'Protect one long stretch of uninterrupted play a day, and let the child lead it.',
        progress: 'Attention for 5 to 10 minutes on a chosen activity by 5; stops on a signal in a game by 3.',
        sources: ['cdc-milestones', 'iap-screen'],
      },
      {
        domain: 'curiosity',
        forming: 'The "why" phase.',
        why: 'Questions are the child testing how the world fits together. How adults answer shapes whether asking feels worth it.',
        doToday: 'Answer briefly and honestly, and sometimes ask back: "what do you think?"',
        progress: 'Asks who, what, where and why by 3.',
        sources: ['cdc-milestones', 'unicef-india-ecd'],
      },
      {
        domain: 'regulation',
        forming: 'Naming feelings, and learning that other people have them too.',
        why: 'Emotional vocabulary is the tool a child uses instead of hitting. It is built by adults naming feelings out loud.',
        doToday: 'Name feelings in books and in real life: "you are frustrated because the tower fell".',
        progress: 'Notices when others are hurt or upset by 2; comforts others by 4.',
        sources: ['cdc-milestones', 'aap-discipline'],
      },
    ],
    sources: ['cdc-milestones', 'asha-milestones', 'iap-toys', 'aap-discipline', 'unicef-india-ecd', 'iap-screen'],
  },
  {
    bandId: '4-6y',
    headline: 'The mind gets organised: stories, rules, letters and numbers',
    intro:
      'This band is about structure. Stories have beginnings and ends, games have rules, letters map to sounds, numbers map to quantities. Attention lengthens and the child starts to plan a small task.',
    entries: [
      {
        domain: 'thinking',
        forming: 'Sequencing and rule-following: what comes next, and what happens if I break the rule.',
        why: 'Sequence is the backbone of both stories and arithmetic. Board games teach it faster than worksheets.',
        doToday: 'Play a short board or card game by the real rules, including the boring ones.',
        progress: 'Follows rules or takes turns by 5; tells what comes next in a familiar story by 4.',
        sources: ['cdc-milestones', 'iap-toys'],
      },
      {
        domain: 'language',
        forming: 'Narrative: telling what happened, in order.',
        why: 'Being able to retell an event is the same skill as reading comprehension, and it is built by conversation.',
        doToday: 'Ask for the story of the day at dinner, and ask one follow-up question.',
        progress: 'Talks about one thing that happened during the day by 4; tells a story with two events by 5.',
        sources: ['cdc-milestones', 'aap-literacy'],
      },
      {
        domain: 'attention',
        forming: 'Deliberate attention and the ability to switch tasks without falling apart.',
        why: 'School needs a child to hold attention on something an adult chose, which is much harder than chosen play.',
        doToday: 'Start with five minutes of a shared task, and grow it slowly. Stop while it is still going well.',
        progress: '5 to 10 minutes of attention on a chosen activity by 5, screen time not counted.',
        sources: ['cdc-milestones', 'iap-screen'],
      },
      {
        domain: 'thinking',
        tag: 'Ginti',
        forming: 'Early number sense: one-to-one counting and comparing quantities.',
        why: 'Counting objects is what predicts later maths. Reciting numbers is not the same skill.',
        doToday: 'Count real things: five spoons, three rotis, two fewer biscuits.',
        progress: 'Names some numbers 1 to 5 by 5; understands counting one object at a time.',
        sources: ['cdc-milestones', 'nipun-bharat'],
      },
      {
        domain: 'regulation',
        forming: 'Losing, waiting, and sharing attention with other children.',
        why: 'Losing well needs a child to hold two ideas: I wanted to win, and I am still okay.',
        doToday: 'Play short games where you win sometimes, and keep them short enough to end while it is fun.',
        progress: 'Plays with other children rather than beside them by 4; asks to play with friends by 4.',
        sources: ['cdc-milestones', 'aap-discipline'],
      },
      {
        domain: 'school',
        forming: 'The habits that school runs on: sitting, listening, asking an adult for help.',
        why: 'Readiness is mostly language, attention and self-care, not letters.',
        doToday: 'Practise one small routine independently: shoes, bag, water bottle.',
        progress: 'Manages simple chores and puts on some clothes by 4.',
        sources: ['nipun-bharat', 'cdc-milestones'],
      },
    ],
    sources: ['cdc-milestones', 'aap-literacy', 'nipun-bharat', 'iap-toys', 'aap-discipline', 'iap-screen'],
  },
  {
    bandId: '6-8y',
    headline: 'Reading to learn, and holding a plan in mind',
    intro:
      'The mind moves from learning to read to reading to learn. Working memory and planning improve enough for a child to start and finish a small task, with help.',
    entries: [
      {
        domain: 'school',
        forming: 'Reading with understanding, and writing a few sentences that stay on one topic.',
        why: 'India\'s national goal is reading with understanding by the end of Grade 3. ASER shows many children are below it, so being behind is common and fixable.',
        doToday: 'Twenty minutes a day of reading with your child, and ask one question about what happened.',
        progress: 'Reads simple text fluently by 8; retells what was read.',
        sources: ['nipun-bharat', 'aser-2024', 'aap-literacy'],
      },
      {
        domain: 'memory',
        forming: 'Working memory: holding several pieces of information while using them.',
        why: 'It is what mental arithmetic, following multi-step instructions and writing a sentence all run on.',
        doToday: 'Play memory pairs, or give two-step instructions and let the child hold them.',
        progress: 'Follows multi-step instructions by 7, with reminders to start.',
        sources: ['cdc-milestones', 'iap-toys'],
      },
      {
        domain: 'thinking',
        forming: 'Logical rules: patterns, categories, cause and effect explanations.',
        why: 'Reasoning moves from "what" to "why", which is what school science and maths ask for.',
        doToday: 'Ask "how did you get that?" instead of only "is it right?"',
        progress: 'Explains a simple pattern or rule in their own words.',
        sources: ['nipun-bharat', 'aser-2024'],
      },
      {
        domain: 'attention',
        forming: 'Sustained attention for school tasks, and ignoring distractions.',
        why: 'Sleep, movement and screen limits move attention more than any exercise book.',
        doToday: 'Protect sleep and one hour of movement a day before adding more study.',
        progress: 'Concentrates on a chosen task for 15 to 20 minutes by 8.',
        sources: ['aasm-sleep', 'who-2020-activity', 'iap-screen'],
        basis: 'judgement',
      },
      {
        domain: 'regulation',
        forming: 'Managing frustration, friendship problems and teasing.',
        why: 'Self-consciousness rises sharply in this band, so teasing lands harder than it looks.',
        doToday: 'Ask specific questions about the day, and take reports of teasing seriously.',
        progress: 'Can talk about a feeling with some distance, and name what caused it.',
        sources: ['aap-discipline', 'unicef-india-ecd'],
        basis: 'judgement',
      },
    ],
    sources: ['nipun-bharat', 'aser-2024', 'aap-literacy', 'cdc-milestones', 'aasm-sleep', 'who-2020-activity', 'iap-screen'],
  },
  {
    bandId: '8-10y',
    headline: 'A mind with its own interests, and a longer runway',
    intro:
      'The child can plan, persist and get genuinely good at something. The parent role shifts from managing to coaching, and the biggest levers are sleep, movement, reading volume and one real interest.',
    entries: [
      {
        domain: 'school',
        forming: 'Reading stamina, vocabulary and independent work habits.',
        why: 'By 8 reading fluency is usually in place, so vocabulary and volume become the main drivers.',
        doToday: 'Let the child choose what they read, and keep reading harder books aloud to them.',
        progress: 'Reads a chapter book over several days and talks about it.',
        sources: ['aap-literacy', 'nipun-bharat', 'aser-2024'],
      },
      {
        domain: 'thinking',
        forming: 'Planning and finishing a multi-step project.',
        why: 'Executive skills are still developing, so a child needs visible steps rather than more nagging.',
        doToday: 'Break a project into three visible steps and check in at each one.',
        progress: 'Completes a small project with reminders, not rescue.',
        sources: ['cdc-milestones', 'unicef-india-ecd'],
        basis: 'judgement',
      },
      {
        domain: 'curiosity',
        forming: 'A real interest the child chooses, and the identity that comes with it.',
        why: 'Being genuinely good at one thing builds the confidence that carries into school.',
        doToday: 'Protect time for one interest that is not school, and praise the practice, not the talent.',
        progress: 'Practises something without being told, at least sometimes.',
        sources: ['iap-toys', 'who-2020-activity'],
        basis: 'judgement',
      },
      {
        domain: 'regulation',
        forming: 'Handling comparison, competition and the fear of failing in front of others.',
        why: 'This is the age where a child decides whether effort is worth it. How failure is met at home matters more than the result.',
        doToday: 'Talk about your own mistakes out loud, and separate the result from the person.',
        progress: 'Can lose or fail and try again the same week.',
        sources: ['aap-discipline', 'unicef-india-ecd'],
        basis: 'judgement',
      },
      {
        domain: 'sleep',
        forming: 'A sleep pattern that will carry into adolescence.',
        why: 'The AASM recommends 9 to 12 hours for 6 to 12 year olds. A short-sleeping child looks like a child with attention problems.',
        doToday: 'Fixed bedtime, screens off an hour before, no devices in the bedroom.',
        progress: 'Wakes at a consistent time without needing to be dragged out of bed.',
        sources: ['aasm-sleep', 'iap-screen'],
      },
    ],
    sources: ['aap-literacy', 'nipun-bharat', 'aser-2024', 'cdc-milestones', 'aasm-sleep', 'iap-screen', 'iap-toys'],
  },
];

export const mindForBand = (bandId: string) => mindStages.find((m) => m.bandId === bandId);
