import { sources } from '../../content/sources';
import type { Source } from '../../content/sources';
import { playSources } from '../../content/playSources';

const all: Source[] = [...sources, ...playSources];

export function PlaySourceRefs({ ids }: { ids: string[] }) {
  const list = ids.map((id) => all.find((s) => s.id === id)).filter((s): s is Source => Boolean(s));
  if (!list.length) return null;
  return (
    <section className="sources">
      <h2>What these games are built on</h2>
      <ol>
        {list.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.org}: {s.title}
            </a>{' '}
            <span className="muted">({s.year})</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
