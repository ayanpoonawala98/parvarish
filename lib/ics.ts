// Calendar files, built in the browser. Two honest limits, stated on the page:
// this is a one-time export, not a live sync, and the site never reads a calendar.

export interface IcsEvent {
  uid: string;
  title: string;
  description?: string;
  /** Local wall-clock date and time, yyyy-mm-dd and HH:mm. Left floating on
   *  purpose, so the event lands at the time the parent picked. */
  date: string;
  time: string;
  minutes: number;
  daily?: boolean;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function stamp(date: string, time: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  return `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
}

function addMinutes(date: string, time: string, minutes: number): { date: string; time: string } {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const dt = new Date(y, m - 1, d, hh, mm + minutes);
  return {
    date: `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`,
    time: `${pad(dt.getHours())}:${pad(dt.getMinutes())}`,
  };
}

function fold(line: string): string {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 73) {
    out.push(rest.slice(0, 73));
    rest = ` ${rest.slice(73)}`;
  }
  out.push(rest);
  return out.join('\r\n');
}

function esc(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function buildIcs(events: IcsEvent[]): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Parvarish//Routine//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];
  const now = new Date();
  const dtstamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(
    now.getUTCHours(),
  )}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  for (const e of events) {
    const end = addMinutes(e.date, e.time, e.minutes);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${e.uid}@parvarish`);
    lines.push(`DTSTAMP:${dtstamp}`);
    lines.push(`DTSTART:${stamp(e.date, e.time)}`);
    lines.push(`DTEND:${stamp(end.date, end.time)}`);
    lines.push(fold(`SUMMARY:${esc(e.title)}`));
    if (e.description) lines.push(fold(`DESCRIPTION:${esc(e.description)}`));
    if (e.daily) lines.push('RRULE:FREQ=DAILY');
    lines.push('BEGIN:VALARM', 'TRIGGER:-PT10M', 'ACTION:DISPLAY', 'DESCRIPTION:Parvarish routine', 'END:VALARM');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}

/** Google's own "add event" template, prefilled. */
export function googleTemplateUrl(e: IcsEvent): string {
  const end = addMinutes(e.date, e.time, e.minutes);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${stamp(e.date, e.time)}/${stamp(end.date, end.time)}`,
    details: `${e.description ?? ''}${e.description ? ' ' : ''}(Added from Parvarish. One-time copy.)`,
  });
  if (e.daily) params.set('recur', 'RRULE:FREQ=DAILY');
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
