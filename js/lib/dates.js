// A day is kept as text, such as "2027-05-10", so it has no hour and no time zone.

const DAY_MS = 24 * 60 * 60 * 1000;

const readable = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function addDays(day, count) {
  return new Date(Date.parse(day) + count * DAY_MS).toISOString().slice(0, 10);
}

export function nightsBetween(arrival, departure) {
  return Math.round((Date.parse(departure) - Date.parse(arrival)) / DAY_MS);
}

export function formatDay(day) {
  return readable.format(new Date(day));
}
