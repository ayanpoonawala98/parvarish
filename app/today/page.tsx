import { Art } from '../../components/art';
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
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="sun" size={52} />
        </span>
        <h1>Aaj</h1>
        <p className="v-sub">Today: one thing to read, one to do, one to play. Same all day.</p>
      </header>

      <TodayPanel />
      <PlanToday />

      <SourceRefs ids={['cdc-milestones', 'aap-literacy', 'iap-toys', 'who-2020-activity']} collapsed />
    </div>
  );
}
