import Link from 'next/link';

export const metadata = {
  title: 'Tools',
  description:
    'Calendar export, saved answers, growth log, backup and restore, print and share, offline install. All of it runs in your browser with no account.',
};

const tools = [
  {
    href: '/tools/calendar/',
    name: 'Routine to your calendar',
    line: 'Set your own times for reading, play, wind-down and bedtime, then download the whole routine as one .ics or add each item to Google Calendar. One-time copy, not a live sync.',
  },
  {
    href: '/tools/log/',
    name: 'Growth and sleep log',
    line: 'Height, weight and sleep hours over time, with a simple chart and a CSV export. Kept on this device.',
  },
  {
    href: '/tools/backup/',
    name: 'Backup and restore',
    line: 'Carry your saved answers, ticks, log and children to another device with a file or a copyable code. Nothing is uploaded.',
  },
  {
    href: '/saved/',
    name: 'Saved answers',
    line: 'The answers you starred, in one place.',
  },
  {
    href: '/milestones/',
    name: 'Milestone tracker',
    line: 'Tick what your child does, see what is left, and print the page for a check-up.',
  },
  {
    href: '/ask/',
    name: 'Ask',
    line: 'Grounded search over every cited answer, plus an AI box that answers only from these pages.',
  },
];

export default function ToolsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Tools</h1>
        <p className="lead">
          Small, useful things, all of them free and none of them asking for an account. Everything you
          enter stays in this browser.
        </p>
      </section>

      <div className="grid">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <strong>{t.name}</strong>
            <p className="small muted mb0">{t.line}</p>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.6rem' }}>
        <div className="section-label">Install it, and use it offline</div>
        <p className="small">
          This site is an installable web app with no account and no store. Once installed, the pages you
          have visited keep working without a signal.
        </p>
        <ul className="clean small">
          <li>
            <strong>Android, Chrome:</strong> menu (three dots) → <em>Add to Home screen</em> → Install.
          </li>
          <li>
            <strong>iPhone, Safari:</strong> Share button → <em>Add to Home Screen</em>. iOS keeps less
            offline content than Android and can clear it when storage is low.
          </li>
          <li>
            <strong>Desktop:</strong> the install icon in the address bar, in Chrome or Edge.
          </li>
        </ul>
        <p className="small muted mb0">
          Honest limit: this is not a native app. It cannot send notifications, it cannot read your
          calendar, and anything you saved lives in this browser, so a backup is worth making before you
          clear browsing data.
        </p>
      </div>

      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="section-label">Languages</div>
        <p className="small mb0">
          The interface and the key guidance lines are in English and Hindi (use <strong>EN / हिं</strong> in
          the header). The long answers are written in English only. That is deliberate: a machine
          translation of a milestone or a fever rule can be wrong in a way that matters, and this site
          would rather be plain about its limits than guess.
        </p>
      </div>
    </div>
  );
}
