// Games as a working list, not an essay: the explorer stays a filterable tool,
// and the framing around it moves into the visual language so the page matches
// the rest of the site. Nothing here claims a game raises intelligence; the
// closing block says what the page cannot do.

import Link from 'next/link';
import { games } from '../../content/games';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { GamesExplorer } from '../../components/GamesExplorer';
import { Art } from '../../components/art';
import '../../components/visual.css';

export const metadata = {
  title: 'Mind games for children 0 to 10',
  description:
    'Games with rules, materials, time and what each one develops, for every age from babies to 10 year olds. Filter by time, cost and skill.',
};

export default function GamesPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="dice" size={52} />
        </span>
        <h1>Khel jo seekhate hain</h1>
        <p className="v-sub">
          {games.length} games, each with what you need, how to play, what it develops and the safety note
          where it matters. Filter by how much time you have and whether anything needs buying. Sources are
          cited, not a substitute for your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Abhi khelne ke liye
          <span className="v-h2en">Sixteen you can play on this page</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Matching, colour sorting, counting, patterns, words, a robot you program with arrows and more,
            each with one skill, no timer, a calm switch and nothing leaving the device.{' '}
            <Link href="/play/">Play them here</Link>.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Chhaanto
          <span className="v-h2en">Filter by time, cost and skill</span>
        </h2>
        <GamesExplorer games={games} />
      </section>

      <section className="v-block">
        <h2>
          Umar se
          <span className="v-h2en">Jump to an age band</span>
        </h2>
        <div className="chip-row no-print">
          {bands.map((b) => (
            <Link key={b.id} className="chip" href={`/ages/${b.id}/`}>
              {b.label}
            </Link>
          ))}
        </div>
        <p style={{ margin: '0.9rem 0 0', fontSize: '0.9rem' }}>
          <Link href="/products/">Toys and products that support these games</Link>
        </p>
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a claim that any game here raises intelligence or school marks: the games are worth
            playing because children play, and the skill named against each one is what the game practises,
            not a promised outcome. It is not a complete list, and it is not a schedule you have to keep
            up with. Where a game needs an adult nearby, the safety note says so, and that note is not a
            guarantee. If a child is not meeting milestones, no game list is the answer to that; the{' '}
            <Link href="/milestones/">milestones page</Link> is.
          </p>
        </div>
      </section>

      <SourceRefs ids={['iap-toys', 'cdc-milestones', 'ztt-resources', 'who-2020-activity', 'nipun-bharat']} collapsed />
    </div>
  );
}
