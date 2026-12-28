// The published feature list. Every entry is something a visitor can open and use
// on this site today. The only entry that needs anything from the visitor is the
// AI box, which needs their own key, and it says so.

import { bands } from './bands';
import { playGames } from './playGames';
import { concerns } from './questions';
import { mindTopics, evidenceGaps } from './mindPack';

export interface FeatureItem {
  n: number;
  group: string;
  name: string;
  note: string;
  href: string;
}

const hand: Omit<FeatureItem, 'n'>[] = [
  { group: 'Start here', name: 'Today page', note: 'One thing to do with your child today, chosen by age.', href: '/today/' },
  { group: 'Start here', name: 'Age bands from 0 months to 10 years', note: 'Six bands, each a page of its own.', href: '/ages/0-12m/' },
  { group: 'Start here', name: 'Four tracks on every age page', note: 'Development, activities, games and skills on one screen.', href: '/ages/2-4y/' },
  { group: 'Start here', name: 'Whole-site search', note: 'Question, short answer, keywords and concern labels all searched in the browser.', href: '/ask/' },
  { group: 'Start here', name: 'Reading a growth chart', note: 'What a centile line means, when a crossing matters, and how often to weigh.', href: '/growth/' },
  { group: 'Start here', name: 'First aid for five household emergencies', note: 'Choking, burns, poisoning, a fit with fever and heavy bleeding, with the steps and when to call an ambulance.', href: '/first-aid/' },
  { group: 'Start here', name: 'Vaccination schedule, IAP 2025', note: 'Every age from birth to 18 years, one row per age, with the conditions that matter and the source.', href: '/vaccines/' },
  { group: 'Start here', name: 'AI box, grounded in this site', note: 'Bring your own key. Answers only from these pages, with the source shown, and says so when the site does not cover it.', href: '/ask/' },

  { group: 'Development and mind', name: 'What is forming at each age', note: 'The developmental work of the band, in plain language, with sources.', href: '/mind/' },
  { group: 'Development and mind', name: 'Five domains labelled per band', note: 'Movement, language, thinking, social and self-care, so you can see which is which.', href: '/mind/' },
  { group: 'Development and mind', name: 'What to do this week', note: 'One concrete action per domain, not a lecture.', href: '/mind/' },
  { group: 'Development and mind', name: 'What not to worry about', note: 'The normal variations that send parents to the internet at 2am.', href: '/mind/' },
  { group: 'Development and mind', name: 'CDC milestone lists by age', note: 'The actual milestone list, not a summary of one.', href: '/milestones/' },
  { group: 'Development and mind', name: 'Milestone tick-off tracker', note: 'Tick what your child does; the count is saved on your device.', href: '/milestones/' },
  { group: 'Development and mind', name: 'Print-ready milestone sheet', note: 'A clean printout for a check-up, with sources kept.', href: '/milestones/' },
  { group: 'Development and mind', name: 'Red flags: "see a doctor now if"', note: 'On every topic where delay is dangerous.', href: '/questions/' },
  { group: 'Development and mind', name: 'Judgement labels', note: 'Where a line is our recommendation rather than a cited fact, it says so.', href: '/about/' },
  { group: 'Development and mind', name: 'Sleep guidance by age', note: 'Hours, patterns and what is normal, from NHS and AASM.', href: '/sleep/' },
  { group: 'Development and mind', name: 'Screen-time guidance by age', note: 'Including the plain statement that IAP advises no screens under 2.', href: '/screen-time/' },
  { group: 'Development and mind', name: 'Reading guide by band', note: 'When to start, how long, what to read.', href: '/reading/' },
  { group: 'Development and mind', name: 'Languages and multilingual homes', note: 'Fifteen home languages, and what the evidence says about mixing them.', href: '/languages/' },
  { group: 'Development and mind', name: 'Home safety by room', note: 'A checklist that remembers what you ticked.', href: '/home-safety/' },

  { group: 'Games', name: 'Animated lessons made in the site', note: 'Four short lessons, one idea each: characters drawn in SVG and moved on a timeline in code, so the idea is shown, not described. No video files, nothing loaded from outside.', href: '/cartoons/' },
  { group: 'Games', name: 'Reduced-motion lesson mode', note: 'The same animation played as a slow sequence of held poses, one step at a time, so the lesson is still shown.', href: '/cartoons/turn-taking/' },
  { group: 'Games', name: 'Playable games in the browser', note: 'Twelve games, all screen-light, none with a timer or a score to chase.', href: '/play/' },
  { group: 'Games', name: 'Physical games with no equipment', note: 'Thirty-four games for indoors, outdoors and small rooms.', href: '/games/' },
  { group: 'Games', name: 'Filter games by age and material', note: 'Narrow to what you actually have at home.', href: '/games/' },
  { group: 'Games', name: 'No screens under 2, stated plainly', note: 'The games section says why it starts at 2 instead of shipping something that contradicts its own sources.', href: '/play/' },

  { group: 'Skills and learning', name: 'Reading, numbers, logic and coding tracks', note: 'One page, four tracks, each step marked free or paid.', href: '/learn/' },
  { group: 'Skills and learning', name: 'Free resources first', note: 'Every step lists the free route before any paid programme.', href: '/learn/' },
  { group: 'Skills and learning', name: 'Honest cost notes on paid programmes', note: 'Including where we could not verify a current price, said as such.', href: '/learn/' },
  { group: 'Skills and learning', name: 'What the coding evidence actually supports', note: 'Block-based tools from around 5, Scratch from 7 to 8, and what is marketing.', href: '/learn/' },
  { group: 'Skills and learning', name: 'Screen time respected inside the learning path', note: 'Every step says how much screen it needs.', href: '/learn/' },
  { group: 'Skills and learning', name: 'Unplugged computational thinking', note: 'Coding ideas with no screen at all, for the years before Scratch.', href: '/learn/' },

  { group: 'Tools', name: 'Routine to calendar (.ics)', note: 'One file for the whole routine, opened in Google, Apple or Outlook calendar.', href: '/tools/calendar/' },
  { group: 'Tools', name: 'Add to Google Calendar, per item', note: "Google's own event template, prefilled, with an optional daily repeat.", href: '/tools/calendar/' },
  { group: 'Tools', name: 'You set the clock times', note: 'Nothing is a prescribed schedule; the page takes your times.', href: '/tools/calendar/' },
  { group: 'Tools', name: 'Saved answers', note: 'Star any answer and it is listed on one page.', href: '/saved/' },
  { group: 'Tools', name: 'Print any answer', note: 'A print stylesheet that drops the navigation and keeps the sources.', href: '/questions/' },
  { group: 'Tools', name: 'Native share sheet', note: 'Share to WhatsApp, Messages or anything else on the phone.', href: '/questions/' },
  { group: 'Tools', name: 'WhatsApp share link', note: 'One tap to send the page to a family group.', href: '/questions/' },
  { group: 'Tools', name: 'Copy link', note: 'For when the share sheet is not the right tool.', href: '/questions/' },
  { group: 'Tools', name: 'Installable web app', note: 'Add to home screen on Android, iPhone and desktop; no store, no account.', href: '/tools/' },
  { group: 'Tools', name: 'Offline pages', note: 'Pages you have opened keep working without a signal.', href: '/tools/' },
  { group: 'Tools', name: 'Growth log: height, weight, sleep', note: 'Add an entry when you measure; see the line over time.', href: '/tools/log/' },
  { group: 'Tools', name: 'Growth log chart', note: 'A simple line chart of the last forty entries.', href: '/tools/log/' },
  { group: 'Tools', name: 'Growth log CSV export', note: 'Take the numbers to a spreadsheet or to your paediatrician.', href: '/tools/log/' },
  { group: 'Tools', name: 'Children on this device', note: 'A name and a birth date, so the site opens on the right band.', href: '/tools/backup/' },
  { group: 'Tools', name: 'Switch between children', note: 'The log follows the selected child.', href: '/tools/log/' },
  { group: 'Tools', name: 'Backup file', note: 'One JSON file with everything you saved, downloaded by you.', href: '/tools/backup/' },
  { group: 'Tools', name: 'Backup code', note: 'The same backup as a copyable text code for moving to another device.', href: '/tools/backup/' },
  { group: 'Tools', name: 'Restore from file or code', note: 'Paste the code or choose the file; it checks that it is a Parvarish backup first.', href: '/tools/backup/' },
  { group: 'Tools', name: 'Plain warning on what a backup contains', note: 'It says, in the page, that the file holds your child\'s details in plain text.', href: '/tools/backup/' },
  { group: 'Tools', name: 'Hindi interface toggle', note: 'The interface and key guidance lines in Hindi, with an honest note on what is not translated.', href: '/tools/' },
  { group: 'Tools', name: 'Text size control', note: 'Three sizes, remembered on the device.', href: '/' },
  { group: 'Tools', name: 'Dark mode', note: 'Follows the phone setting, with every colour checked for contrast.', href: '/' },
  { group: 'Tools', name: 'Read-aloud on answers', note: 'The browser speaks the short answer where the device supports it.', href: '/questions/' },

  { group: 'Reference', name: 'Every source, with what it covers', note: 'Organisation, title, year, link and what each source is used for.', href: '/sources/' },
  { group: 'Reference', name: 'Known gaps in the evidence', note: 'Where no good source exists, listed rather than papered over.', href: '/sources/' },
  { group: 'Reference', name: 'What not to buy', note: 'Products with no evidence behind them, and why.', href: '/products/' },
  { group: 'Reference', name: 'Product picks with prices checked', note: 'Cheap, useful and available in India, with the date checked.', href: '/products/' },
  { group: 'Reference', name: 'Competitive study', note: 'FirstCry Parenting, Parentune, MomJunction, UNICEF Parenting, Zero to Three, Pathways, NHS Start for Life, Kinedu, BabySparks.', href: '/compare/' },
  { group: 'Reference', name: 'How this site works', note: 'The method, the limits and the trust line, in one page.', href: '/about/' },
  { group: 'Reference', name: 'Emergency block on every page', note: 'Call 112, and the signs that mean go now.', href: '/' },
  { group: 'Reference', name: 'No clinical review claimed', note: 'No doctor\'s name, no review date, no "reviewed by paediatricians". Ever.', href: '/about/' },

  { group: 'Development and mind', name: 'What is forming, block on every age page', note: 'The development work of the band, in plain language, with sources.', href: '/ages/2-4y/' },
  { group: 'Development and mind', name: 'Three things that matter most, per band', note: 'The two or three inputs that carry the most weight at that age.', href: '/ages/4-6y/' },
  { group: 'Development and mind', name: 'What good progress looks like', note: 'Written as patterns, never as a scored checklist.', href: '/ages/6-8y/' },
  { group: 'Development and mind', name: 'Not worth worrying about', note: 'The normal variations that are not a problem.', href: '/ages/0-12m/' },
  { group: 'Development and mind', name: 'Seven daily inputs per band', note: 'Sleep, play, talk, movement, screens, food and calming together: what to do today and why.', href: '/ages/1-2y/' },
  { group: 'Reference', name: 'Sold but not supported, with verdicts', note: 'Sixteen things marketed for a child\'s mind, each with the evidence and what to do instead.', href: '/evidence/' },
  { group: 'Access', name: 'Works without JavaScript for reading', note: 'Every page is static HTML; the tools are the only parts that need a browser.', href: '/' },
  { group: 'Access', name: 'No account, ever', note: 'Nothing on this site asks for an email address or a password.', href: '/tools/' },
  { group: 'Access', name: 'No tracking, no analytics, no ads', note: 'There is no script on the site that reports anything about you.', href: '/about/' },
  { group: 'Access', name: 'Free to run', note: 'Static hosting, no paid API, no card anywhere in the build.', href: '/about/' },
  { group: 'Access', name: '44px tap targets', note: 'Every button and link sized for a thumb.', href: '/' },
  { group: 'Access', name: 'Skip link and landmarks', note: 'Keyboard users can jump straight to the content.', href: '/' },
];

const tracks: { label: string; note: string }[] = [
  { label: 'Development and mind', note: 'What is forming at this age, with sources.' },
  { label: 'Activities to do today', note: 'Things a parent does with the child, not things the child does alone.' },
  { label: 'Games to play', note: 'What the child plays, with the playable ones marked.' },
  { label: 'Skills and learning', note: 'Reading, numbers, logic and coding for this band.' },
];

const bandItems: Omit<FeatureItem, 'n'>[] = bands.flatMap((b) =>
  tracks.map((t) => ({
    group: 'By age band',
    name: `${b.label}: ${t.label}`,
    note: t.note,
    href: `/ages/${b.id}/`,
  })),
);

const gameItems: Omit<FeatureItem, 'n'>[] = playGames.map((g) => ({
  group: 'Playable games',
  name: `${g.title} (${g.titleHi})`,
  note: `${g.bands.join(', ')}. ${g.develops}`,
  href: `/play/${g.id}/`,
}));

const concernItems: Omit<FeatureItem, 'n'>[] = concerns.map((c) => ({
  group: 'Concerns',
  name: `${c.label} answers`,
  note: 'Filter the questions page to this concern.',
  href: '/questions/',
}));

const topicItems: Omit<FeatureItem, 'n'>[] = mindTopics.map((t) => ({
  group: 'Mind, one capacity at a time',
  name: t.title,
  note: `${t.short} What helps, what does not, and where the evidence is thin.`,
  href: `/mind/${t.id}/`,
}));

const all = [...hand, ...bandItems, ...gameItems, ...concernItems, ...topicItems];

export const featureList: FeatureItem[] = all.map((f, i) => ({ ...f, n: i + 1 }));

export const featureGroups = Array.from(new Set(featureList.map((f) => f.group)));

export const featureCount = featureList.length;
