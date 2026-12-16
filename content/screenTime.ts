// Screen time: what each body actually recommends, quoted closely, plus the
// practical rules the Indian Academy of Pediatrics sets out for each age group.
// Every line here is either sourced or explicitly labelled as our judgment.

export const screenTimeLimits = [
  {
    age: 'Under 2 years',
    who: 'Screen time is not recommended. For 1-year-olds, sedentary screen time is not recommended; sitting with a caregiver reading and telling stories is encouraged instead.',
    iap: 'Children below 2 years should not be exposed to any type of screen.',
    sources: ['who-u5-activity', 'iap-screen'],
  },
  {
    age: '2 to 4 years (24 to 59 months)',
    who: 'No more than 1 hour of sedentary screen time, and less is better.',
    iap: 'A maximum of 1 hour a day, with each session no more than 20 to 30 minutes. The lesser, the better.',
    sources: ['who-u5-activity', 'iap-screen'],
  },
  {
    age: '5 to 10 years',
    who: 'The under-5 guideline does not cover this age. WHO recommends at least 60 minutes a day of moderate to vigorous activity for children 5 and over, and limiting recreational screen time.',
    iap: 'Less than 2 hours a day in total, including screen time spent at home on schoolwork. The lesser, the better.',
    sources: ['who-2020-activity', 'iap-screen'],
  },
];

export const iapRules = {
  under2: [
    'No screen exposure of any type.',
    'Do not use a phone or tablet to get a child to eat.',
    'Do not use a screen as the easy way to calm a crying child.',
    'Avoid incidental exposure: do not leave devices on, and do not watch a screen while you are engaging with the child or while the child is in the same room.',
    'Watch for exposure when you are not there, for example with a helper, at a creche or at daycare.',
    'Give the child physical play, storytelling, music, movement and age-appropriate toys instead.',
    'Minimal, occasional screen time is allowed for video calls with close family who live far away.',
  ],
  age2to4: [
    'Limit to 1 hour a day, in sessions of 20 to 30 minutes. Less is better.',
    'One screen at a time, and do not start a habit of using two at once.',
    'Screen time is always supervised, and shared with an adult so there is interaction.',
    'Content must be educational, age-appropriate, non-violent, healthy and preferably interactive.',
    'No screen during meals, in the hour before sleep, or during travel in a vehicle.',
    'At least 3 hours of physical activity a day, including 1 hour of moderate to vigorous activity, and 10 to 14 hours of sleep.',
  ],
  age5to10: [
    'Less than 2 hours a day in total, including schoolwork done at home. Less is better.',
    'Screens mainly for education, learning and social interaction. Recreational screen time kept to a minimum.',
    'Monitor schoolwork on a screen so the child is not drifting into games or videos.',
    'Do not use screens to cure boredom. The guideline calls boredom the cauldron of imagination.',
    'The device should belong to a parent. The child should not have an independent phone, tablet or laptop.',
    'Co-view and monitor, and encourage the child to record their own screen time.',
  ],
  sources: ['iap-screen'],
};

export const screenRules = [
  {
    rule: 'No screens during meals.',
    basis: 'sourced' as const,
    note: 'Stated in the IAP guidelines for 24 to 59 months.',
    sources: ['iap-screen'],
  },
  {
    rule: 'Screens off one hour before bedtime.',
    basis: 'sourced' as const,
    note: 'The IAP guideline asks for screens to be switched off an hour before bed, because blue light suppresses melatonin.',
    sources: ['iap-screen'],
  },
  {
    rule: 'No screen during car or auto travel.',
    basis: 'sourced' as const,
    note: 'The IAP guidance for 2 to 4 year olds names surface travel explicitly.',
    sources: ['iap-screen'],
  },
  {
    rule: 'Digital-free zones: bedroom, dining table, kitchen, bathroom, and inside a vehicle.',
    basis: 'sourced' as const,
    note: 'The IAP guidelines ask families to mark these zones where no family member uses a device.',
    sources: ['iap-screen'],
  },
  {
    rule: 'The device belongs to a parent. No independent phone, tablet or laptop for the child.',
    basis: 'sourced' as const,
    note: 'Directly from the IAP guidance for 5 to 10 year olds.',
    sources: ['iap-screen'],
  },
  {
    rule: 'Watch together, and choose the content before it starts.',
    basis: 'sourced' as const,
    note: 'The IAP guideline asks caregivers to co-view so the content stays educational, age-appropriate and non-violent.',
    sources: ['iap-screen'],
  },
  {
    rule: 'Screen time must not replace outdoor play, sleep, family time, study or skill development.',
    basis: 'sourced' as const,
    note: 'Stated in the IAP conclusions.',
    sources: ['iap-screen'],
  },
  {
    rule: 'Do not use a screen to calm a crying child or to get food in.',
    basis: 'sourced' as const,
    note: 'Both are named in the IAP guidance for under-2s.',
    sources: ['iap-screen'],
  },
];

export const whatToDoInstead = [
  { activity: 'Read a board book together', minutes: '5 to 10', ages: '0-12m, 1-2y, 2-4y' },
  { activity: 'Songs with actions', minutes: '5', ages: '0-12m, 1-2y' },
  { activity: 'Floor time with a rattle or a steel bowl', minutes: '10', ages: '0-12m' },
  { activity: 'Pretend shop or kitchen', minutes: '20', ages: '2-4y, 4-6y' },
  { activity: 'Draw or scribble on a big sheet', minutes: '15', ages: '1-2y, 2-4y, 4-6y' },
  { activity: 'Go outside and count things', minutes: '20', ages: '2-4y, 4-6y, 6-8y' },
  { activity: 'Play a card or board game', minutes: '15', ages: '4-6y, 6-8y, 8-10y' },
  { activity: 'Cook or measure something together', minutes: '20', ages: '6-8y, 8-10y' },
];
