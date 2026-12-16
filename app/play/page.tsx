import Link from 'next/link';
import { bands } from '../../content/bands';
import { playGames } from '../../content/playGames';
import { PlaySourceRefs } from '../../components/play/PlaySourceRefs';
import './play.css';

export const metadata = {
  title: 'Playable games for children 2 to 10',
  description:
    'Sixteen games a child can play right now in the browser: matching, sorting, counting, memory, listening, patterns, sequencing, path planning, letter sounds, step programming and number puzzles. No account, no ads, no timer, nothing saved.',
};

export default function PlayPage() {
  const withGames = bands
    .map((band) => ({ band, list: playGames.filter((g) => g.bands.includes(band.id)) }))
    .filter((entry) => entry.list.length > 0);

  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">Play</span>
        <h1>Games a child can actually play</h1>
        <p className="lead">
          {playGames.length} games that run in this page. Nothing to install, no account, no ads, no
          timer and no score to beat. Nothing is saved and nothing leaves the phone.
        </p>
      </section>

      <details className="judgement policy-open">
        <summary className="section-label" style={{ cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center' }}>
          Why there are no screen games before 2
        </summary>
        <strong>No screen games before 2.</strong> WHO does not recommend sedentary screen time for
        1 year olds, and for 2 year olds at most an hour a day, less is better. The AAP says the same:
        before 18 to 24 months, screens are for video calls with family, not for games. For 0 to 2 the
        play that matters is in your hands, and{' '}
        <Link href="/games/">the physical games list</Link> has plenty of it.
      </details>

      {withGames.map(({ band, list }) => (
        <section key={band.id} className="mt3">
          <h2>
            {band.label} <span className="muted small">· {list.length} games</span>
          </h2>
          <div className="grid two">
            {list.map((game) => (
              <div className="card" key={game.id}>
                <span className="tag green">{game.minutes}</span>
                <h3 style={{ marginTop: '0.5rem' }}>
                  <Link href={`/play/${game.id}/`}>
                    {game.titleHi}
                    <span className="play-title-en">{game.title}</span>
                  </Link>
                </h3>
                <p className="small muted mb0">{game.develops}</p>
                <p className="small" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
                  <Link className="row-link" href={`/play/${game.id}/`}>Khelo →</Link>
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="mt3">
        <h2>How these games are built</h2>
        <ul className="tick">
          <li>Tap targets are 64 pixels or bigger, well past the 24 pixel accessibility minimum.</li>
          <li>No timers, no streaks, no losing. A wrong tap wobbles and says try again; nothing is taken away.</li>
          <li>The youngest two bands need no reading: every instruction is spoken by a parent or shown as a picture.</li>
          <li>Sound is off until a parent turns it on, and it is generated in the browser, so there are no audio files to download.</li>
          <li>A calm mode turns off every animation, and the site respects your phone's reduced-motion setting.</li>
          <li>Every game works offline once the page has loaded, and no game sends anything anywhere.</li>
        </ul>
      </section>

      <PlaySourceRefs
        ids={['who-u5-screen', 'aap-media-2016', 'hirsh-pasek-2015', 'co-use-2024-review', 'wcag-target-size']}
      />
    </div>
  );
}
