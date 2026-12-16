import Link from 'next/link';
import { playableGames } from '../../content/playable';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Playable games for children 2 to 6',
  description:
    'Seven small games you can play right here: memory pairs, colour hunt, counting, shapes, comparing, sequencing and first sounds. No timer, no ads, no accounts, nothing leaves the device.',
};

export default function PlayHub() {
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">Playable now</span>
        <h1>Games you can play right here</h1>
        <p className="lead">
          Seven small games, one skill each. No timer, no score to chase, no ads, no account, and nothing
          leaves this device.
        </p>
      </section>

      <div className="card" style={{ borderColor: 'var(--accent)', background: 'var(--accent-soft)' }}>
        <h2 style={{ fontSize: '1.1rem' }}>Why there are no games for under 2</h2>
        <p className="mb0">
          The guidance this site cites does not support screens for babies. WHO recommends no sedentary
          screen time for 1-year-olds, and the Indian Academy of Pediatrics recommends no screen exposure
          of any type below 2 years. So for 0 to 2 the games stay parent-led physical play: peekaboo,
          songs with actions, a texture basket. Those are on the{' '}
          <Link href="/ages/0-12m/">0 to 12 month</Link> and <Link href="/ages/1-2y/">1 to 2 year</Link>{' '}
          pages, with steps and what each one develops. Playable screen games start at 2.
        </p>
      </div>

      <section className="mt3">
        <div className="grid two">
          {playableGames.map((g) => (
            <Link key={g.id} href={`/play/${g.id}/`} className="card card-link play-card">
              <span className="age">{g.ages}</span>
              <h3>{g.title}</h3>
              <p className="small muted mb0">{g.develops}</p>
              <span className="tag green" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>
                Play
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>How the games are built</h2>
        <ul className="tick">
          <li>One skill per game, so it is obvious what the child is practising.</li>
          <li>No timer and no score to beat, because time pressure turns play into a test.</li>
          <li>A wrong tap is a gentle shake, never a loss. Nothing is taken away.</li>
          <li>Every game ends with a clear win state and a next game, so it does not dead-end.</li>
          <li>Everything runs in the browser. No account, no server, no analytics.</li>
          <li>Each game names the guidance behind what it develops.</li>
        </ul>
      </section>

      <p className="mt3">
        <Link href="/games/">Prefer physical games? 34 of them, with materials and rules</Link>
      </p>
      <SourceRefs ids={['iap-screen', 'who-u5-activity', 'cdc-milestones', 'nipun-bharat', 'aap-literacy']} />
    </div>
  );
}
