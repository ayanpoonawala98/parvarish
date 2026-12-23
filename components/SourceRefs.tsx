import { sourceById } from '@/content/sources';

const CHECKED = 'Dec 2026';

export function SourceRefs({
  ids,
  heading = 'Sources',
  collapsed = false,
}: {
  ids: string[];
  heading?: string;
  collapsed?: boolean;
}) {
  const list = ids.map(sourceById).filter(Boolean);
  if (!list.length) return null;
  if (collapsed) {
    return (
      <details className="sources sources-collapsed">
        <summary>
          {heading} <span className="sources-count">{list.length}</span>
        </summary>
        <ol>
          {list.map((s) => (
            <li key={s!.id}>
              <a href={s!.url} target="_blank" rel="noopener noreferrer">
                {s!.org}: {s!.title}
              </a>{' '}
              <span className="muted">({s!.year}, checked {CHECKED})</span>
            </li>
          ))}
        </ol>
      </details>
    );
  }
  return (
    <section className="sources">
      <h2>{heading}</h2>
      <ol>
        {list.map((s) => (
          <li key={s!.id}>
            <a href={s!.url} target="_blank" rel="noopener noreferrer">
              {s!.org}: {s!.title}
            </a>{' '}
            <span className="muted">({s!.year}, checked {CHECKED})</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
