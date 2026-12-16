'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { planBands } from '../content/learningPack';
import { activeChild } from '../lib/store';

interface Week {
  week: number;
  read: string;
  do: string;
  say: string;
}

/** Week one of the four-week plan, for whichever child is selected on this device. */
export function PlanToday() {
  const [bandId, setBandId] = useState('2-4y');
  const [named, setNamed] = useState(false);

  useEffect(() => {
    const child = activeChild();
    if (child) {
      setBandId(child.band);
      setNamed(true);
    }
  }, []);

  const bands = planBands as unknown as { id: string; weeks: Week[] }[];
  const band = bands.find((b) => b.id === bandId) ?? bands[0];
  const week = band?.weeks?.[0];

  if (!week) return null;

  return (
    <div className="card">
      <div className="section-label">
        This week&apos;s learning step {named ? `for the child on this device (${bandId})` : `(${bandId})`}
      </div>
      <p className="small mb0">
        <strong>Do:</strong> {week.do}
      </p>
      <p className="small muted mb0">
        <strong>Say:</strong> {week.say}
      </p>
      <p className="small" style={{ marginBottom: 0 }}>
        <Link href="/learning/plan/">The whole four-week plan</Link>
      </p>
    </div>
  );
}
