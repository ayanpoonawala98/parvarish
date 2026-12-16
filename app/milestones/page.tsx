import Link from 'next/link';
import { milestoneSets, schoolStageGoals } from '../../content/milestones';
import { MilestoneChecklist } from '../../components/MilestoneChecklist';
import { SourceRefs } from '../../components/SourceRefs';
import { bands } from '../../content/bands';

export const metadata = {
  title: 'Milestones and when to see a doctor',
  description:
    'CDC milestone checklists from 2 months to 5 years, what most children can do at each age, and the signs that need a doctor.',
};

export default function MilestonesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Milestones, and when to see a doctor</h1>
        <p className="lead">
          A milestone is something most children can do by a certain age. The CDC sets its lists so that
          75% of children reach them, which means one child in four does not, and is still fine. Use this
          as a conversation starter with your paediatrician, not as a test.
        </p>
      </section>

      <div className="redflags">
        <h2>Get help now, not at the next visit</h2>
        <ul>
          <li>Losing a skill your child already had, at any age.</li>
          <li>No response to sound, or no interest in faces.</li>
          <li>Not using any words by 18 months, or no two-word phrases by 2.</li>
          <li>Stiff or floppy limbs, or a baby who cannot hold their head by 4 months.</li>
          <li>Any fit, or a child who is hard to wake.</li>
        </ul>
        <p className="small mb0" style={{ marginTop: '0.6rem' }}>
          In India, your paediatrician is the first stop, and Rashtriya Bal Swasthya Karyakram screening
          is free through anganwadis, government schools and District Early Intervention Centres.{' '}
          <Link href="/questions/developmental-check-india/">Where to get a check</Link>
        </p>
      </div>

      <MilestoneChecklist sets={milestoneSets} />

      <section className="mt3">
        <h2>Six to ten years: what replaces the milestone list</h2>
        <p className="muted">
          The CDC lists stop at 5. For older children the useful checkpoints are school skills, and
          India has a national goal for them.
        </p>
        <div className="grid two">
          {schoolStageGoals.map((s) => (
            <div className="card" key={s.bandId}>
              <span className="tag">{bands.find((b) => b.id === s.bandId)?.label}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{s.headline}</h3>
              <ul className="tick">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <SourceRefs ids={['cdc-milestones', 'pathways', 'asha-milestones', 'mchat', 'rbsk', 'nipun-bharat', 'aser-2024']} />
    </div>
  );
}
