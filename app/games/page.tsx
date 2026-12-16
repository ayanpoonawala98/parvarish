import Link from 'next/link';
import { games } from '../../content/games';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { GamesExplorer } from '../../components/GamesExplorer';

export const metadata = {
  title: 'Mind games for children 0 to 10',
  description:
    'Games with rules, materials, time and what each one develops, for every age from babies to 10 year olds. Filter by time, cost and skill.',
};

export default function GamesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Games that build something</h1>
        <p className="lead">
          {games.length} games, each with what you need, how to play, what it develops and the safety note
          where it matters. Filter by how much time you have and whether anything needs buying.
        </p>
      </section>

      <div className="card" style={{ background: 'var(--green-soft)', borderColor: 'transparent' }}>
        <h2 style={{ fontSize: '1.1rem' }}>Sixteen are playable right now</h2>
        <p className="mb0">
          Matching, colour sorting, counting, patterns, words, a robot you program with arrows and more,
          each with one skill, no timer, a calm switch and nothing leaving the device.{' '}
          <Link href="/play/">Play them here</Link>.
        </p>
      </div>

      <GamesExplorer games={games} />

      <section className="mt3">
        <h2>By age</h2>
        <div className="chip-row no-print">
          {bands.map((b) => (
            <Link key={b.id} className="chip" href={`/ages/${b.id}/`}>
              {b.label}
            </Link>
          ))}
        </div>
      </section>

      <p className="mt3">
        <Link href="/products/">Toys and products that support these games</Link>
      </p>
      <SourceRefs ids={['iap-toys', 'cdc-milestones', 'ztt-resources', 'who-2020-activity', 'nipun-bharat']} />
    </div>
  );
}
