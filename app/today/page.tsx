import { TodayPanel } from '../../components/TodayPanel';
import { PlanToday } from '../../components/PlanToday';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Today: three things for your child',
  description:
    'One thing to read, one to do and one to play, picked for your child\'s age and the same all day. Ticks saved on your device.',
};

export default function TodayPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Today</h1>
        <p className="lead">
          Three things, about fifteen minutes in total: something to read, something to do, something to
          play. Picked from everything written for your child&apos;s age. It changes each day and stays the
          same all day, so you can come back to it.
        </p>
      </section>

      <TodayPanel />
      <PlanToday />

      <SourceRefs ids={['cdc-milestones', 'aap-literacy', 'iap-toys', 'who-2020-activity']} />
    </div>
  );
}
