import Link from 'next/link';
import { lessons } from '../../content/lessons';
import { MiniScene } from '../../components/MiniScene';

export const metadata = {
  title: 'Lessons, drawn here',
  description:
    'Four short lessons for children aged 2 to 8, each one idea, animated inside the page with SVG and code. No video files, nothing loaded from outside.',
};

export default function CartoonsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Lessons</h1>
      </section>

      <div className="grid two" style={{ marginTop: '1.4rem' }}>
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

      <p className="small muted" style={{ marginTop: '1.5rem' }}>
        Lessons start at two: the IAP advises no screen exposure of any type below 2 and WHO advises none at
        1 year, so 0 to 2 is taught by you, by hand, on the <Link href="/ages/0-12m/">0 to 12 month page</Link>.
      </p>
    </div>
  );
}
