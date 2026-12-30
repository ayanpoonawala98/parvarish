// The lesson index, in the visual language. The four cards keep their drawn
// scenes - those are the point of the page - and the framing around them moves
// into the same blocks the rest of the site uses, including an honest closing
// block about what a drawn lesson cannot do.

import Link from 'next/link';
import { lessons } from '../../content/lessons';
import { MiniScene } from '../../components/MiniScene';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import '../../components/visual.css';

export const metadata = {
  title: 'Lessons, drawn here',
  description:
    'Four short lessons for children aged 2 to 8, each one idea, animated inside the page with SVG and code. No video files, nothing loaded from outside.',
};

export default function CartoonsPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="sun" size={52} />
        </span>
        <h1>Paath</h1>
        <p className="v-sub">
          Four short lessons, each one idea, drawn inside the page with SVG and code: no video file, nothing
          loaded from outside, nothing to sign in to. Tap one and it plays where it stands. Sources are
          cited, not a substitute for your child&apos;s teacher or your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Chaar paath
          <span className="v-h2en">One idea each, two to eight years</span>
        </h2>
        <div className="grid two">
          {lessons.map((l) => (
            <Link key={l.id} href={`/cartoons/${l.id}/`} className="card card-link lesson-card">
              <MiniScene scene={l.scene} seconds={l.seconds} />
              <span className="tag" style={{ marginTop: '0.7rem' }}>
                {l.bandLabel}
              </span>
              <h3>
                {l.titleHi}
                <span className="play-title-en">{l.title}</span>
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="v-block">
        <h2>
          Do saal se pehle
          <span className="v-h2en">Why there is nothing here for under-twos</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: '0 0 0.6rem' }}>
            Lessons start at two: the IAP advises no screen exposure of any type below 2 and WHO advises
            none at 1 year, so 0 to 2 is taught by you, by hand, on the{' '}
            <Link href="/ages/0-12m/">0 to 12 month page</Link>. That is not a gap in this page, it is the
            guidance.
          </p>
          <SourceRefs ids={['iap-screen', 'who-u5-activity']} heading="Sources" collapsed />
        </div>
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a curriculum, and four lessons do not add up to one. It is not a substitute for a
            person: the drawn scene shows an idea, but a child learns it from someone who pauses, asks and
            waits for an answer. It cannot tell whether your child understood, and watching a lesson is not
            evidence that they did. It also does not claim a screen lesson is better than the same idea
            taught with cups, stones or a queue of toys; where you can do it by hand, do it by hand.
          </p>
        </div>
      </section>
    </div>
  );
}
