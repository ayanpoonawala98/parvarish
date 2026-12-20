import Link from 'next/link';
import { Art, type ArtName } from './art';
import './tiles.css';

/**
 * A tile: a drawing, a short label, nothing else. This is the unit the visual
 * pages are built from, so a section can show instead of explain.
 */
export function Tile({
  href,
  art,
  label,
  note,
}: {
  href: string;
  art?: ArtName;
  label: string;
  note?: string;
}) {
  return (
    <Link href={href} className={`tile${art ? '' : ' tile-plain'}`}>
      {art ? (
        <span className="tile-art">
          <Art name={art} />
        </span>
      ) : null}
      <span className="tile-label">{label}</span>
      {note ? <span className="tile-note">{note}</span> : null}
    </Link>
  );
}

export function TileGrid({ children }: { children: React.ReactNode }) {
  return <div className="tile-grid">{children}</div>;
}
