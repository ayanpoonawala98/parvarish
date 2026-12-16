import Link from 'next/link';
import { notFound } from 'next/navigation';
import { games } from '../../../content/games';
import { bands } from '../../../content/bands';
import { SourceRefs } from '../../../components/SourceRefs';

export function generateStaticParams() {
  return games.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = games.find((x) => x.id === id);
  if (!g) return {};
  return { title: g.title, description: g.develops };
}

const buyingWords = ['board game', 'cards', 'chess', 'carrom', 'dice', 'magnets', 'crayons', 'scissors', 'dough'];

function costOf(materials: string[]) {
  const joined = materials.join(' ').toLowerCase();
  if (joined.includes('none')) return 'No buying';
  return buyingWords.some((w) => joined.includes(w)) ? 'Some buying' : 'No buying';
}

const adapt: Record<string, { easy: string; hard: string }> = {
  motor: {
    easy: 'Make the target closer or bigger, and slow your own turn down so your child can watch first.',
    hard: 'Break it into two smaller steps and do the first one together, hand over hand, before letting go.',
  },
  language: {
    easy: 'Add a new word or a second question, and ask your child to tell it back in their own words.',
    hard: 'Use one word at a time with a gesture, and accept a sound or a point as the answer.',
  },
  thinking: {
    easy: 'Add one more object, one more rule or a time limit.',
    hard: 'Remove half the objects and do the first round yourself, narrating what you are doing.',
  },
  social: {
    easy: 'Add a third player, or let your child make the rules for a round.',
    hard: 'Play in pairs rather than a group, and keep the game short enough to end while it is still fun.',
  },
  'early-literacy': {
    easy: 'Move from sounds to letters, or from letters to writing the word.',
    hard: 'Stay with sounds and pictures, and skip the letters for now.',
  },
  'early-maths': {
    easy: 'Use bigger numbers or add a second step, such as counting two piles together.',
    hard: 'Use real objects your child can touch and move, and count out loud together.',
  },
};

export default async function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = games.find((x) => x.id === id);
  if (!g) notFound();
  const a = adapt[g.domains[0]] ?? adapt.thinking;

  return (
    <div className="wrap">
      <p className="small no-print" style={{ paddingTop: '1rem' }}>
        <Link href="/games/">← All games</Link>
      </p>
      <div className="chip-row">
        {g.bands.map((b) => (
          <Link key={b} className="chip" href={`/ages/${b}/`}>
            {bands.find((x) => x.id === b)?.label}
          </Link>
        ))}
        <span className="chip">{g.minutes.split(',')[0]}</span>
        <span className="chip">{costOf(g.materials)}</span>
      </div>

      <h1 style={{ marginTop: '0.8rem' }}>{g.title}</h1>
      <p className="lead" style={{ maxWidth: '40rem' }}>
        {g.develops}
      </p>

      <section className="card">
        <h2 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)' }}>
          You need
        </h2>
        <p className="mb0">{g.materials.join(' · ')}</p>
      </section>

      <section className="mt2">
        <h2>Do this</h2>
        <ol style={{ paddingLeft: '1.3rem', fontSize: '1.05rem' }}>
          {g.rules.map((r) => (
            <li key={r} style={{ marginBottom: '0.6rem' }}>
              {r}
            </li>
          ))}
        </ol>
      </section>

      <section className="card" style={{ background: 'var(--green-soft)', borderColor: 'transparent' }}>
        <h2 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green)' }}>
          What it develops
        </h2>
        <div className="chip-row" style={{ marginTop: 0 }}>
          {g.domains.map((d) => (
            <span key={d} className="chip" style={{ background: 'transparent' }}>
              {d}
            </span>
          ))}
        </div>
        {g.safety ? null : (
          <p className="small muted mb0" style={{ marginTop: '0.7rem' }}>
            Do it for a few minutes at a time and stop while it is still fun.
          </p>
        )}
      </section>

      {g.safety && (
        <div className="judgement">
          <strong>Safety.</strong> {g.safety}
        </div>
      )}

      <section className="mt2 grid two">
        <div className="card">
          <h3>Too easy?</h3>
          <p className="small mb0">{a.easy}</p>
        </div>
        <div className="card">
          <h3>Too hard?</h3>
          <p className="small mb0">{a.hard}</p>
        </div>
      </section>

      <SourceRefs ids={g.sources} />
    </div>
  );
}
