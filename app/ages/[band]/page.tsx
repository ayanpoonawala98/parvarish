import { notFound } from 'next/navigation';
import { bandIds, bandById } from '../../../content/bands';
import { BandView } from '../../../components/visual/BandView';

export function generateStaticParams() {
  return bandIds.map((band) => ({ band }));
}

export async function generateMetadata({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) return {};
  return { title: `${b.label}: what is forming, and what to do`, description: b.intro };
}

export default async function BandPage({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) notFound();
  return <BandView bandId={b.id} />;
}
