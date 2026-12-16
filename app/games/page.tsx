import Link from 'next/link';
import { games } from '../../content/games';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Mind games for children 0 to 10',
  description:
    'Games with rules, materials, time and what each one develops, for every age from babies to 10 year olds.',
};

export default function GamesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Games that build something</h1>
        <p className="lead">
          {games.length} games, each with what you need, how to play, what it develops and the safety note
          where it matters. Most need nothing you do not already have at home.
        </p>
        <div className="chip-row no-print">
          {bands.map((b) => (
            <a key={b.id} className="chip" href={`#${b.id}`}>
              {b.label}
            </a>
          ))}
        </div>
      </section>

      {bands.map((b) => {
        const list = games.filter((g) => g.bands.includes(b.id));
        return (
          <section className="mt3" id={b.id} key={b.id}>
            <h2>{b.label}</h2>
            <div className="grid two">
              {list.map((g) => (
                <div className="card" key={g.id}>
                  <h3>
                    <Link href={`/games/${g.id}/`}>{g.title}</Link>
                  </h3>
                  <p className="small muted">
                    {g.minutes} · develops: {g.domains.join(', ')}
                  </p>
                  <p>
                    <strong>What you need:</strong> {g.materials.join(', ')}
                  </p>
                  <ol style={{ paddingLeft: '1.1rem', margin: '0 0 0.8rem' }}>
                    {g.rules.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ol>
                  <p className="small">
                    <strong>What it develops:</strong> {g.develops}
                  </p>
                  <p className="small" style={{ marginTop: '0.6rem' }}>
                    <Link href={`/games/${g.id}/`}>Open the full activity</Link>
                  </p>
                  {g.safety && (
                    <p className="small mb0">
                      <strong>Safety:</strong> {g.safety}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <p className="mt3">
        <Link href="/products/">Toys and products that support these games</Link>
      </p>
      <SourceRefs ids={['iap-toys', 'cdc-milestones', 'ztt-resources', 'who-2020-activity', 'nipun-bharat']} />
    </div>
  );
}
