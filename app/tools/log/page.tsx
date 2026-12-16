import { GrowthLog } from '../../../components/GrowthLog';
import { Profiles } from '../../../components/Profiles';

export const metadata = {
  title: 'Growth and sleep log',
  description:
    'Record height, weight and sleep hours over time on your own device, see a simple chart, and export a CSV. Nothing is uploaded.',
};

export default function LogPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Growth and sleep log</h1>
        <p className="lead">
          A notebook, not a medical chart. Record a number when you weigh or measure your child, and see
          the line over time. It stays on this device.
        </p>
      </section>
      <Profiles />
      <div style={{ marginTop: '1.4rem' }}>
        <GrowthLog />
      </div>
    </div>
  );
}
