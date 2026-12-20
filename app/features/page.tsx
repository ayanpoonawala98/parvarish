import { Tile, TileGrid } from '../../components/Tile';
import { featureList, featureGroups, featureCount } from '../../content/featureList';

export const metadata = {
  title: `${featureCount} features, all live`,
  description:
    'Every feature on this site, grouped and linked. Each tile opens something that works today.',
};

export default function FeaturesPage() {
  return (
    <div className="wrap">
      {featureGroups.map((group) => {
        const items = featureList.filter((f) => f.group === group);
        return (
          <section key={group} style={{ marginTop: '1.6rem' }}>
            <div className="section-label">{group}</div>
            <TileGrid>
              {items.map((f) => (
                <Tile key={f.n} href={f.href} label={f.name} />
              ))}
            </TileGrid>
          </section>
        );
      })}

      <p className="small muted" style={{ marginTop: '1.8rem' }}>
        The AI box needs your key. Nothing else on this site does.
      </p>
    </div>
  );
}
