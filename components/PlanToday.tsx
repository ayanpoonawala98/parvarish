'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { planBands } from '../content/learningPack';
import { activeChild } from '../lib/store';
import { Art } from './art';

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
    <div className="v-card" style={{ marginTop: '1rem' }}>
      <div className="v-face" style={{ cursor: 'default' }}>
        <span className="v-art">
          <Art name="pencil" size={30} />
        </span>
        <span className="v-label">
          <strong>Is hafte ka kadam</strong>
          <span className="v-en">
            This week&apos;s learning step{named ? ` for the child on this device (${bandId})` : ` (${bandId})`}
          </span>
        </span>
        <span className="v-line">{week.do}</span>
      </div>
      <details className="v-more" style={{ marginTop: '0.5rem' }}>
        <summary>Pura padho</summary>
        <p>
          <strong>Do:</strong> {week.do}
        </p>
        <p>
          <strong>Say:</strong> {week.say}
        </p>
        <p className="small" style={{ marginBottom: 0 }}>
          <Link href="/learning/plan/">The whole four-week plan</Link>
        </p>
      </details>
    </div>
  );
}
