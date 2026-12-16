import { sourceById } from '../content/sources';

export function SourceRefs({ ids, heading = 'Sources' }: { ids: string[]; heading?: string }) {
  const list = ids.map(sourceById).filter(Boolean);
  if (!list.length) return null;
  return (
    <section className="sources">
      <h2>{heading}</h2>
      <ol>
        {list.map((s) => (
          <li key={s!.id}>
            <a href={s!.url} target="_blank" rel="noopener noreferrer">
              {s!.org}: {s!.title}
            </a>{' '}
            <span className="muted">({s!.year})</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
