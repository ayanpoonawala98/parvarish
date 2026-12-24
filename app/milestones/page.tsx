// Milestones as tiles: the red flags kept loud at the top, the interactive
// checklist as tickable cards, and the school-age goals as tiles you open.

import Link from 'next/link';
import { milestoneSets, schoolStageGoals } from '../../content/milestones';
import { MilestoneChecklist } from '../../components/MilestoneChecklist';
import { SourceRefs } from '../../components/SourceRefs';
import { bands } from '../../content/bands';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { bandArt, bandShort, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Milestones and when to see a doctor',
  description:
    'CDC milestone checklists from 2 months to 5 years, what most children can do at each age, and the signs that need a doctor.',
};

export default function MilestonesPage() {
  const school: VEntry[] = schoolStageGoals.map((s) => {
    const band = bands.find((b) => b.id === s.bandId);
    return {
      key: s.bandId,
      face: (
        <>
          <span className="v-art">
            <Art name={bandArt[s.bandId] ?? 'star'} size={28} />
          </span>
          <span className="v-label">
            <strong>{bandShort(band?.label ?? s.bandId)}</strong>
            <span className="v-en">{teaser(s.headline)}</span>
          </span>
          <span className="v-line">{teaser(s.points[0])}</span>
        </>
      ),
      body: (
        <>
          <ul className="v-marks v-marks-yes">
            {s.points.map((p) => (
              <li key={p}>
                <span className="m" aria-hidden="true">
                  ✓
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <SourceRefs ids={s.sources} heading="Sources" collapsed />
        </>
      ),
    };
  });

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="star" size={52} />
        </span>
        <h1>Padav</h1>
        <p className="v-sub">
          Milestones: what most children can do, and when to see a doctor. The CDC sets its lists so that
          75% of children reach them, so one child in four does not and is still fine. A conversation
          starter, not a test.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Turant dikhao
          <span className="v-h2en">Get help now, not at the next visit</span>
        </h2>
        <div className="redflags">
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
      </section>

      <section className="v-block">
        <h2>
          Checklist
          <span className="v-h2en">Tick what your child does, age by age</span>
        </h2>
        <MilestoneChecklist sets={milestoneSets} />
        <SourceRefs ids={['cdc-milestones', 'pathways', 'asha-milestones', 'mchat']} collapsed />
      </section>

      <section className="v-block">
        <h2>
          Chhe se das saal
          <span className="v-h2en">Six to ten years: what replaces the milestone list</span>
        </h2>
        <p className="small muted" style={{ marginBottom: '0.6rem' }}>
          The CDC lists stop at 5. For older children the useful checkpoints are school skills, and India
          has a national goal for them.
        </p>
        <VGroup entries={school} />
        <SourceRefs ids={['rbsk', 'nipun-bharat', 'aser-2024']} collapsed />
      </section>
    </div>
  );
}
