import { SearchPanel } from '../components/SearchPanel';
import { Tile, TileGrid } from '../components/Tile';
import type { ArtName } from '../components/art';
import { bands } from '../content/bands';
import { featureSummary } from '../content/features';

const bandArt: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'child',
  '4-6y': 'blocks',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

export default function HomePage() {
  return (
    <div className="wrap">
      <section aria-label="Choose an age">
        <TileGrid>
          {bands.map((b) => (
            <Tile key={b.id} href={`/ages/${b.id}/`} art={bandArt[b.id] ?? 'child'} label={b.label} />
          ))}
        </TileGrid>
      </section>

      <section aria-label="What is here" style={{ marginTop: '1.6rem' }}>
        <TileGrid>
          <Tile href="/mind/" art="mind" label="Development" />
          <Tile href="/ages/2-4y/" art="hand" label="Activities" />
          <Tile href="/play/" art="dice" label="Games" />
          <Tile href="/learn/" art="pencil" label="Skills" />
          <Tile href="/cartoons/" art="star" label="Lessons" />
          <Tile href="/milestones/" art="shoe" label="Milestones" />
          <Tile href="/vaccines/" art="shield" label="Vaccines" />
          <Tile href="/first-aid/" art="hand" label="First aid" />
          <Tile href="/growth/" art="child" label="Growth" />
          <Tile href="/questions/" art="question" label="Answers" />
        </TileGrid>
      </section>

      <section style={{ marginTop: '1.6rem' }} aria-label="Ask">
        <SearchPanel compact />
      </section>

      <section aria-label="More" style={{ marginTop: '1.6rem' }}>
        <TileGrid>
          <Tile href="/products/" art="ball" label="Products" />
          <Tile href="/sources/" art="book" label="Sources" />
          <Tile href="/features/" art="shield" label={`${featureSummary.built} features`} />
          <Tile href="/compare/" art="star" label="Compare" />
        </TileGrid>
      </section>
    </div>
  );
}
