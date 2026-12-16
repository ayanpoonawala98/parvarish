'use client';

import { useState } from 'react';
import { bands } from '../content/bands';
import { buildIcs, googleTemplateUrl, type IcsEvent } from '../lib/ics';
import { downloadFile } from '../lib/store';

interface Slot {
  id: string;
  label: string;
  time: string;
  minutes: number;
  detail: string;
}

const DEFAULT_SLOTS: Slot[] = [
  { id: 'morning', label: 'Wake up and breakfast', time: '07:00', minutes: 30, detail: 'Start the day with food and a few minutes of talk, not a screen.' },
  { id: 'reading', label: 'Read together', time: '07:45', minutes: 15, detail: 'Short and daily beats long and occasional. Your voice is the point at this age.' },
  { id: 'play', label: 'Outdoor or floor play', time: '17:00', minutes: 45, detail: 'Movement and free play, ideally outdoors. No instruction needed from you.' },
  { id: 'wind', label: 'Screens off, wind down', time: '19:30', minutes: 30, detail: 'Dim lights, tidy up, no screens. This is what makes bedtime easier.' },
  { id: 'bed', label: 'Story and lights out', time: '20:30', minutes: 30, detail: 'Same order every night. Predictability is what settles a child.' },
];

export function RoutinePlanner() {
  const [bandId, setBandId] = useState<string>('2-4y');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState<Slot[]>(DEFAULT_SLOTS);
  const [daily, setDaily] = useState(true);

  const band = bands.find((b) => b.id === bandId);

  const events: IcsEvent[] = slots.map((s) => ({
    uid: `${bandId}-${s.id}-${date}`,
    title: s.label,
    description: `${s.detail} (From Parvarish: a one-time copy, not a live sync.)`,
    date,
    time: s.time,
    minutes: s.minutes,
    daily,
  }));

  function setTime(id: string, time: string) {
    setSlots((list) => list.map((s) => (s.id === id ? { ...s, time } : s)));
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="section-label">Pick the day and the age</div>
        <div className="stack">
          <label className="small" htmlFor="band">
            Age band
          </label>
          <select id="band" className="search-select" value={bandId} onChange={(e) => setBandId(e.target.value)}>
            {bands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
          <label className="small" htmlFor="start">
            First day
          </label>
          <input id="start" className="search-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label className="small" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input type="checkbox" checked={daily} onChange={(e) => setDaily(e.target.checked)} />
            Repeat every day
          </label>
        </div>
        {band ? <p className="small muted mb0">{band.parentFocus[0]}</p> : null}
      </div>

      <div className="card">
        <div className="section-label">Your times</div>
        <p className="small muted" style={{ marginTop: 0 }}>
          You set the clock times, not us. Nothing here is a schedule a baby must follow.
        </p>
        <div className="stack">
          {slots.map((s) => (
            <div key={s.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <label className="small" htmlFor={`t-${s.id}`} style={{ minWidth: '12rem' }}>
                {s.label}
              </label>
              <input
                id={`t-${s.id}`}
                className="search-input"
                type="time"
                value={s.time}
                onChange={(e) => setTime(s.id, e.target.value)}
                style={{ width: 'auto' }}
              />
              <span className="small muted">{s.minutes} min</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-label">Send it to your calendar</div>
        <div className="chip-row">
          <button
            className="btn"
            type="button"
            onClick={() => downloadFile(`parvarish-routine-${date}.ics`, buildIcs(events), 'text/calendar')}
          >
            Download the whole routine (.ics)
          </button>
        </div>
        <ul className="clean" style={{ marginTop: '0.8rem' }}>
          {events.map((e) => (
            <li key={e.uid} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="small" style={{ minWidth: '10rem' }}>
                {e.time} · {e.title}
              </span>
              <a className="small" href={googleTemplateUrl(e)} target="_blank" rel="noreferrer noopener">
                Add to Google Calendar
              </a>
            </li>
          ))}
        </ul>
        <p className="small muted mb0">
          These are one-time copies. Change a time here and you must add it again; the site cannot read or
          update your calendar, and there is no live sync. The .ics file opens in Google Calendar, Apple
          Calendar and Outlook.
        </p>
      </div>
    </div>
  );
}
