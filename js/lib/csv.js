const COLUMNS = ['Stay', 'Plant', 'Species', 'Plants', 'Room', 'Arrival', 'Departure', 'Total'];

function cell(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** A table of stays that a spreadsheet can open. */
export function toCsv(stays, { roomName, total }) {
  const lines = [COLUMNS.join(',')];
  for (const stay of stays) {
    const values = [stay.id, stay.plant, stay.species, stay.plants, roomName(stay), stay.arrival, stay.departure, total(stay)];
    lines.push(values.map(cell).join(','));
  }
  return lines.slice(0, stays.length).join('\n');
}
