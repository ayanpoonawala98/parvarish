import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bands } from '../../../content/bands';
import { playGameById, playGames } from '../../../content/playGames';
import { GameFrame } from '../../../components/play/GameFrame';
import { GameSwitch } from '../../../components/play/registry';
import { PlaySourceRefs } from '../../../components/play/PlaySourceRefs';
import '../play.css';

export function generateStaticParams() {
  return playGames.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = playGameById(id);
  if (!game) return {};
  return { title: `${game.titleHi} / ${game.title}`, description: game.develops };
}

export default async function PlayGamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const game = playGameById(id);
  if (!game) notFound();

  return (
    <div className="wrap">
      <p className="small no-print" style={{ paddingTop: '1rem' }}>
        <Link href="/play/">← All games</Link>
      </p>
      <div className="chip-row">
        {game.bands.map((b) => (
          <Link key={b} className="chip" href={`/ages/${b}/`}>
            {bands.find((x) => x.id === b)?.label ?? b}
          </Link>
        ))}
        <span className="chip">{game.minutes}</span>
      </div>
      <h1 style={{ marginTop: '0.8rem' }}>
        {game.titleHi} <span className="muted">/ {game.title}</span>
      </h1>
      <p className="lead" style={{ maxWidth: '40rem' }}>
        {game.develops}
      </p>

      <GameFrame game={game}>
        <GameSwitch id={game.id} />
      </GameFrame>

      <p className="small muted mt2" style={{ maxWidth: '40rem' }}>
        Nothing on this page is saved and nothing is sent anywhere. Leaving the game, or the tab, ends
        it. A parent can turn sound on at the top; it is off until then.
      </p>

      <PlaySourceRefs ids={game.sources} />
    </div>
  );
}
