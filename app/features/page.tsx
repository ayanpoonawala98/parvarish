// The published feature list as tiles: one per group, one tile per feature, and
// the note inside the tile so the page stays an index rather than a wall of
// prose. Every tile opens something that works on the site today.

import Link from 'next/link';
import { featureList, featureGroups, featureCount } from '../../content/featureList';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: `${featureCount} features, all live`,
  description:
    'Every feature on this site, grouped and linked. Each tile opens something that works today.',
};

const groupArt: Record<string, ArtName> = {
  'Start here': 'star',
  'Development and mind': 'mind',
  'Mind, one capacity at a time': 'mind',
  Tools: 'pencil',
  Games: 'dice',
  'Playable games': 'dice',
  'Skills and learning': 'pencil',
  Reference: 'book',
  Access: 'phone',
  Concerns: 'question',
  'By age band': 'child',
};

export default function FeaturesPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Saare features</h1>
        <p className="v-sub">
          {featureCount} features, grouped. Every one of them opens something that works on this site
          today. The only one that needs anything from you is the AI box, which needs your own key.
        </p>
      </header>

      {featureGroups.map((group) => {
        const items = featureList.filter((f) => f.group === group);
        const entries: VEntry[] = items.map((f) => ({
          key: String(f.n),
          face: (
            <>
              <span className="v-art">
                <Art name={groupArt[group] ?? 'star'} size={28} />
              </span>
              <span className="v-label">
                <strong>{f.name}</strong>
                <span className="v-en">{group}</span>
              </span>
            </>
          ),
          body: (
            <>
              <p className="v-body-text" style={{ margin: 0 }}>
                {f.note}
              </p>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
                <Link href={f.href}>Kholo</Link>
              </p>
            </>
          ),
        }));

        return (
          <section className="v-block" key={group}>
            <h2>
              {group}
              <span className="v-h2en">
                {items.length} {items.length === 1 ? 'feature' : 'features'}
              </span>
            </h2>
            <VGroup entries={entries} />
          </section>
        );
      })}

      <p className="small muted" style={{ marginTop: '1.2rem' }}>
        The AI box needs your key. Nothing else on this site does. The <Link href="/about/">editorial
        rules</Link> explain what each label on a page means.
      </p>
    </div>
  );
}
