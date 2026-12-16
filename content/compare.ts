// Competitive study. Observations are from each site's public pages on
// 16 December 2026. The "where it fails a parent" column is our assessment,
// not the site's own claim.

export interface Competitor {
  id: string;
  name: string;
  url: string;
  what: string;
  works: string[];
  fails: string[];
  weDo: string;
  sources: string[];
}

export const competitors: Competitor[] = [
  {
    id: 'firstcry-parenting',
    name: 'FirstCry Parenting',
    url: 'https://parenting.firstcry.com/',
    what: 'A large Indian parenting content site attached to FirstCry, the country\'s biggest baby products retailer. It opens with a stage picker (Infant 0 to 6 months, Baby 6 months to 2 years, Toddler 2 to 4 years, and so on).',
    works: [
      'The stage picker is a good idea: a parent with a 3-month-old should not have to filter 10 years of content.',
      'The content volume is enormous, and it is genuinely India-specific (food, festivals, weather, school).',
      'Being attached to a retailer means product advice is easy to act on.',
    ],
    fails: [
      'The article format makes a parent scroll through an introduction to find the answer.',
      'The same site sells the products it recommends, so the reader has to judge the commercial interest.',
      'Citations to guidelines are rare, so a parent cannot check a claim.',
    ],
    weDo: 'We lead with the question and answer it in the first two lines, cite the guideline on the page, and sell nothing.',
    sources: ['firstcry-parenting'],
  },
  {
    id: 'parentune',
    name: 'Parentune',
    url: 'https://www.parentune.com/',
    what: 'An Indian parenting platform built around community and expert answers, describing itself as backed by 600+ doctors and used by 5M+ parents.',
    works: [
      'Answers from doctors are valuable, and the community reduces the feeling of being alone at 2 am.',
      'Personalised trackers by age keep a parent coming back.',
    ],
    fails: [
      'Answer quality depends on who happens to reply, so the same question gets different answers.',
      'Community threads are hard to search and often drift off topic.',
      'You have to sign in to get value, which is a wall in front of a worried parent.',
    ],
    weDo: 'We answer without a login, every answer is the same quality because every answer is written against a named source, and the search works without an account.',
    sources: ['parentune'],
  },
  {
    id: 'momjunction',
    name: 'MomJunction',
    url: 'https://www.momjunction.com/',
    what: 'An article-led Indian parenting site with a heavy emphasis on list-style product roundups, for example "21 Best Baby Lotions In India For Sensitive Skin".',
    works: [
      'Listicles are genuinely useful when a parent needs to buy something quickly.',
      'The content is written for Indian buyers and prices are in rupees.',
    ],
    fails: [
      'Roundups reward whatever earns a commission, not what is best for the child.',
      'The article format is long, and the actual answer can be several screens down.',
      'There is little distinction between a sourced fact and a writer\'s opinion.',
    ],
    weDo: 'We name a small number of products with the actual price we checked, say what it is for and what the safety concern is, and we take no commission.',
    sources: ['momjunction'],
  },
  {
    id: 'unicef-india',
    name: 'UNICEF Parenting India',
    url: 'https://www.unicef.org/india/ecd-parenting',
    what: 'UNICEF India\'s early childhood development parenting guide, and UNICEF\'s global parenting pages.',
    works: [
      'The authority is unmatched, and the India framing (first 1,000 days, positive parenting) is right.',
      'It is free of commercial interest.',
    ],
    fails: [
      'It is written for a broad audience and rarely answers a specific question like "my 14 month old is not walking".',
      'Pages are organised by theme rather than by the question a parent is actually holding.',
    ],
    weDo: 'We use UNICEF as a source and turn its themes into the specific questions parents ask, with the same authority behind them.',
    sources: ['unicef-india-ecd', 'unicef-parenting'],
  },
  {
    id: 'zero-to-three',
    name: 'ZERO TO THREE',
    url: 'https://www.zerotothree.org/resources/',
    what: 'A US early childhood organisation with a large resource library on behaviour, play, routines and the parent-child relationship for 0 to 3 years.',
    works: [
      'Deep, thoughtful content on the emotional side of parenting, which most Indian sites skip.',
      'Strong on behaviour and relationships, not just milestones.',
    ],
    fails: [
      'It stops at 3 years, so a parent of a 6 year old gets nothing.',
      'The framing is American, and the examples assume a different school and family system.',
    ],
    weDo: 'We cover 0 to 10, and where we use their ideas we translate them into Indian routines, school terms and family setups.',
    sources: ['ztt-resources', 'ztt-dual-language'],
  },
  {
    id: 'pathways',
    name: 'Pathways.org',
    url: 'https://pathways.org/milestones/',
    what: 'A milestone site built on CDC and AAP material, reviewed by paediatric therapists, with short video clips of each milestone.',
    works: [
      'Video of a real baby doing a milestone is the single best feature on any of these sites, because it removes the "is this what they mean?" doubt.',
      'The therapist review adds credibility to the milestone list.',
    ],
    fails: [
      'It is a milestone checker, not a parenting guide: once you know the milestone is fine, there is nothing else.',
      'No India context at all.',
    ],
    weDo: 'We give the milestone checklist and then the thing to actually do about it: the game, the book, the toy, the question. Video is on our planned list.',
    sources: ['pathways', 'cdc-milestones'],
  },
  {
    id: 'nhs-start-for-life',
    name: 'NHS Start for Life',
    url: 'https://www.nhs.uk/start-for-life/',
    what: 'The NHS advice hub for pregnancy, babies and toddlers, now called Best Start in Life, with step-by-step guides such as potty training in five steps.',
    works: [
      'It is a health service, not a publisher, so the advice is accountable.',
      'The step-by-step guides are practical and short.',
    ],
    fails: [
      'It is written for the UK health system, so appointments, health visitors and referrals do not map to India.',
      'It is thin on learning and play.',
    ],
    weDo: 'We use it for health advice that is universal (teething, choking, sleep patterns) and replace the UK system parts with the Indian route: paediatrician and RBSK.',
    sources: ['nhs-start-for-life', 'nhs-teething', 'nhs-choking', 'nhs-sleep-patterns'],
  },
  {
    id: 'kinedu',
    name: 'Kinedu',
    url: 'https://www.kinedu.com/',
    what: 'A subscription app that gives a daily activity plan for a baby\'s exact age, with milestone tracking and expert guidance.',
    works: [
      'A daily plan removes the "what do I do with this baby today" problem, which is the real pain of the first year.',
      'The activities are tied to the exact age, so nothing is too hard or too easy.',
    ],
    fails: [
      'It is paid, and it is another app with notifications and a feed to maintain.',
      'It covers roughly 0 to 4 years, so it leaves a family at 5.',
      'The content is locked inside the app, so you cannot search the web and land on the answer.',
    ],
    weDo: 'We give the same thing without the subscription: age-matched games and activities, free, in the browser, findable by search. We do not have a daily plan, which is the honest gap.',
    sources: ['kinedu'],
  },
  {
    id: 'babysparks',
    name: 'BabySparks',
    url: 'https://babysparks.com/',
    what: 'An app of short development activities by age and domain, with milestone tracking, aimed at 0 to 3 years.',
    works: [
      'Short activities by domain make it obvious what a child is working on.',
      'Milestone tracking in the same place as the activities is the right pairing.',
    ],
    fails: [
      'Subscription, app-only, and 0 to 3 only.',
      'The activity library is broad but shallow on the "why", so a parent learns the exercise without learning the principle.',
    ],
    weDo: 'Every game on this site names what it develops and why it matters, so a parent can invent their own version. Free, browser-based, 0 to 10.',
    sources: ['babysparks'],
  },
];

export const productMapping = [
  {
    retailer: 'SkilloToys',
    url: 'https://skillotoys.com/',
    mapping: 'Age is printed in the product title ("2+ Years", "3+ Years") and the catalogue is mostly wooden puzzles, tracing boards and rattles.',
    sound: 'The age labels match the toy type, and a wooden 4-piece puzzle at 2+ is genuinely appropriate.',
    marketing: 'The word "learning" on a tracing board is doing more work than the product does: it is a fine-motor toy, not a reading programme.',
    sources: ['skillotoys'],
  },
  {
    retailer: 'Skillmatics',
    url: 'https://skillmatics.in/',
    mapping: 'Bundles are labelled by age range (0-36 months, ages 3-7, 4-10, 6+), and the games are grouped by skill in the copy.',
    sound: 'The age bands are sensible and the games are genuinely age-graded, especially the 6+ strategy games.',
    marketing: '"Brain development" claims on sticker and art kits are not supported by anything; they are craft activities, which is a good enough reason to buy them.',
    sources: ['skillmatics'],
  },
  {
    retailer: 'FirstCry',
    url: 'https://www.firstcry.com/',
    mapping: 'Filters by age band and by toy category, with a huge catalogue and frequent discounts.',
    sound: 'The age filters are reliable and the range is unmatched for basics like rattles, teethers and board books.',
    marketing: 'The site mixes clothes, toys and equipment under the same "for 0-6 months" filter, so the age label says little about the product.',
    sources: ['firstcry-parenting'],
  },
  {
    retailer: 'ParentShala',
    url: 'https://parentshala.com/',
    mapping: 'Sells parenting classes and family bonding activities rather than products, aimed at parents in Hyderabad.',
    sound: 'Selling the parent a skill, rather than the child a toy, is the right direction for behaviour problems.',
    marketing: 'A paid class cannot substitute for the free guidance in a guideline; it is a convenience purchase, not a requirement.',
    sources: ['parentshala'],
  },
];
