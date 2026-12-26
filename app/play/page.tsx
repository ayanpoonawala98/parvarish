// The games index in the same visual language as the rest of the site: the
// honest position on screen games before 2 stated on the surface rather than
// folded away, bands as visual headings, and the build rules as tick rows.

import Link from 'next/link';
import { bands } from '../../content/bands';
import { playGames } from '../../content/playGames';
import { PlaySourceRefs } from '../../components/play/PlaySourceRefs';
import { Art } from '../../components/art';
import { bandShort } from '../../components/visual/labels';
import '../../components/visual.css';
import './play.css';

export const metadata = {
  title: 'Playable games for children 2 to 10',
  description:
    'Sixteen games a child can play right now in the browser: matching, sorting, counting, memory, listening, patterns, sequencing, path planning, letter sounds, step programming and number puzzles. No account, no ads, no timer, nothing saved.',
};

const buildRules = [
  'Tap targets are 64 pixels or bigger, well past the 24 pixel accessibility minimum.',
  'No timers, no streaks, no losing. A wrong tap wobbles and says try again; nothing is taken away.',
  'The youngest two bands need no reading: every instruction is spoken by a parent or shown as a picture.',
  'Sound is off until a parent turns it on, and it is generated in the browser, so there are no audio files to download.',
  'A calm mode turns off every animation, and the site respects your phone\u2019s reduced-motion setting.',
  'Every game works offline once the page has loaded, and no game sends anything anywhere.',
];

export default function PlayPage() {
  const withGames = bands
    .map((band) => ({ band, list: playGames.filter((g) => g.bands.includes(band.id)) }))
    .filter((entry) => entry.list.length > 0);

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="dice" size={52} />
        </span>
        <h1>Khel</h1>
        <p className="v-sub">
          {playGames.length} games that run in this page. Nothing to install, no account, no ads, no
          timer and no score to beat. Nothing is saved and nothing leaves the phone.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Do saal se pehle nahi
          <span className="v-h2en">Why there are no screen games before 2</span>
        </h2>
        <div className="v-urgent">
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>No screen games before 2.</strong> WHO does not recommend sedentary screen time for
            1 year olds, and for 2 year olds at most an hour a day, less is better. The AAP says the
            same: before 18 to 24 months, screens are for video calls with family, not for games.
          </p>
          <p style={{ margin: 0 }}>
            For 0 to 2 the play that matters is in your hands, and{' '}
            <Link href="/games/">the physical games list</Link> has plenty of it.
          </p>
        </div>
      </section>

      {withGames.map(({ band, list }) => (
        <section className="v-block" key={band.id}>
          <h2>
            {bandShort(band.label)}
            <span className="v-h2en">
              {band.label} · {list.length} {list.length === 1 ? 'game' : 'games'}
            </span>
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
                  <Link className="row-link" href={`/play/${game.id}/`}>
                    Khelo →
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="v-block">
        <h2>
          Kaise bane hain
          <span className="v-h2en">How these games are built</span>
        </h2>
        <ul className="v-marks v-marks-yes">
          {buildRules.map((r) => (
            <li key={r}>
              <span className="m" aria-hidden="true">
                ✓
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <PlaySourceRefs
        ids={['who-u5-screen', 'aap-media-2016', 'hirsh-pasek-2015', 'co-use-2024-review', 'wcag-target-size']}
      />
    </div>
  );
}
