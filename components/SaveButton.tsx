'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'parvarish.saved.v1';

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function SaveButton({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSaved(read().includes(slug));
    setReady(true);
  }, [slug]);

  function toggle() {
    const list = read();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setSaved(next.includes(slug));
  }

  return (
    <button className="btn ghost no-print" type="button" onClick={toggle} aria-pressed={saved}>
      {ready && saved ? '★ Saved' : '☆ Save this answer'}
    </button>
  );
}

export function SavedList({
  items,
}: {
  items: { slug: string; question: string; short: string }[];
}) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSlugs(read());
    setReady(true);
  }, []);

  if (!ready) return <p className="muted">Loading your saved answers…</p>;

  const saved = items.filter((i) => slugs.includes(i.slug));

  if (!saved.length) {
    return (
      <div className="card">
        <p className="mb0">
          Nothing saved yet. On any answer, tap <strong>Save this answer</strong> and it will appear here.
          Saved answers stay on this device and are never sent anywhere.
        </p>
      </div>
    );
  }

  return (
    <ul className="clean">
      {saved.map((s) => (
        <li key={s.slug}>
          <Link href={`/questions/${s.slug}/`} style={{ textDecoration: 'none' }}>
            <strong style={{ color: 'var(--ink)' }}>{s.question}</strong>
            <div className="small muted">{s.short}</div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
