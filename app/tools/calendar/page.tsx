import { RoutinePlanner } from '../../../components/RoutinePlanner';

export const metadata = {
  title: 'Routine to your calendar',
  description:
    'Turn a simple daily routine into calendar events: download one .ics file for the whole routine, or add each item to Google Calendar. One-time export, no live sync.',
};

export default function CalendarPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Routine to your calendar</h1>
        <p className="lead">
          You pick the times. This page turns them into calendar events, either one .ics file for the whole
          routine or one Google Calendar link per item.
        </p>
      </section>
      <RoutinePlanner />
      <p className="small muted">
        Why no live sync: a real two-way calendar connection needs a server, an account and access to your
        calendar, and this site has none of those by design. A one-time export is the honest version.
      </p>
    </div>
  );
}
