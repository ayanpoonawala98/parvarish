import { notFound } from 'next/navigation';
import { playableGames, playableById } from '../../../content/playable';
import { PlayableGameView } from '../../../components/play/PlayableGame';

export function generateStaticParams() {
  return playableGames.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = playableById(id);
  if (!g) return {};
  return { title: `${g.title}: a playable game`, description: g.develops };
}

export default async function PlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = playableById(id);
  if (!g) notFound();
  return (
    <div className="wrap">
      <PlayableGameView id={id} />
    </div>
  );
}
