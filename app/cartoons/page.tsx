import Link from 'next/link';
import { lessons } from '../../content/lessons';

export const metadata = {
  title: 'Short lessons, made here',
  description:
    'Four small animated lessons, one idea each, made inside this site with SVG and code. Captions on, no video files, nothing loaded from outside.',
};

export default function CartoonsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Short lessons, made here</h1>
        <p className="lead">
          {lessons.length} small lessons, each one idea, each under a minute. They are drawn and animated in
          the page itself: no video file, no third party, nothing loaded from outside, and captions on by
          default.
        </p>
      </section>

      <div className="card">
        <div className="section-label">Why these start at two</div>
        <p className="mb0">
          The guidance this site cites does not support screens for children under two: the Indian Academy
          of Pediatrics recommends no screen exposure of any type below 2, and WHO does not recommend
          sedentary screen time for 1-year-olds. So there are no lessons for babies here. For 0 to 2 the
          same ideas are taught by you, by hand, and the{' '}
          <Link href="/ages/0-12m/">0 to 12 month page</Link> has that.
        </p>
      </div>

      <div className="grid two" style={{ marginTop: '1.4rem' }}>
        {lessons.map((l) => (
          <Link key={l.id} href={`/cartoons/${l.id}/`} className="card card-link">
            <span className="tag">{l.bandLabel}</span>
            <h3 style={{ marginTop: '0.5rem' }}>
              {l.titleHi}
              <span className="play-title-en">{l.title}</span>
            </h3>
            <p className="small muted mb0">{l.idea}</p>
          </Link>
        ))}
      </div>

      <p className="small muted">
        A shelf of cartoons made by other people is coming later, and only with shows whose licence and
        availability I have checked at the official source. A link that looks free but is not is worse than
        no link.
      </p>
    </div>
  );
}
